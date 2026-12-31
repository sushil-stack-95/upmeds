import { promises as fs } from "node:fs";
import path from "node:path";
import type { RowDataPacket } from "mysql2/promise";
import { ensureOrderTables, isMysqlConfigured, withMysqlTransaction } from "@/lib/mysql";
import type {
  EcommerceOrder,
  EcommerceOrderEvent,
  EcommerceOrderItem,
  EcommerceOrderStatus,
  EcommercePaymentMethod,
} from "@/types/tenant";

interface OrderRow extends RowDataPacket {
  id: string;
  order_number: string;
  store_id: string;
  subdomain: string;
  customer_name: string;
  customer_phone: string;
  delivery_address: string;
  fulfillment_type: "DELIVERY" | "PICKUP";
  payment_method: EcommercePaymentMethod;
  payment_ref: string;
  subtotal: string | number;
  delivery_fee: string | number;
  total_amount: string | number;
  status: EcommerceOrderStatus;
  notes: string;
  prescription_url?: string;
  created_at: string;
}

interface OrderItemRow extends RowDataPacket {
  order_id: string;
  product_id: string;
  product_name: string;
  pack_size: string;
  unit_price: string | number;
  qty: number;
  line_total: string | number;
}

interface OrderEventRow extends RowDataPacket {
  id: number;
  order_id: string;
  from_status: string;
  to_status: string;
  actor_role: string;
  actor_note: string;
  created_at: string;
}

const ORDERS_DATA_FILE = path.join(process.cwd(), "data", "orders.json");
let memoryOrdersBySubdomain: Record<string, EcommerceOrder[]> | null = null;

async function readOrdersFile(): Promise<Record<string, EcommerceOrder[]>> {
  if (memoryOrdersBySubdomain) return memoryOrdersBySubdomain;
  try {
    const raw = await fs.readFile(ORDERS_DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Record<string, EcommerceOrder[]>;
    if (parsed && typeof parsed === "object") {
      memoryOrdersBySubdomain = parsed;
      return memoryOrdersBySubdomain;
    }
  } catch {
    // initialize empty store
  }
  memoryOrdersBySubdomain = {};
  return memoryOrdersBySubdomain;
}

async function writeOrdersFile(map: Record<string, EcommerceOrder[]>): Promise<void> {
  memoryOrdersBySubdomain = map;
  try {
    await fs.mkdir(path.dirname(ORDERS_DATA_FILE), { recursive: true });
    await fs.writeFile(ORDERS_DATA_FILE, JSON.stringify(map, null, 2), "utf8");
  } catch {
    // ignore read-only FS
  }
}

export async function listOrdersBySubdomain(subdomain: string): Promise<EcommerceOrder[]> {
  const cleanSub = subdomain.trim().toLowerCase();

  if (isMysqlConfigured()) {
    const pool = await ensureOrderTables();
    if (!pool) return [];

    const [orderRows] = await pool.query<OrderRow[]>(
      `SELECT * FROM ecommerce_orders WHERE subdomain = ? ORDER BY created_at DESC LIMIT 500`,
      [cleanSub]
    );
    if (orderRows.length === 0) return [];

    const ids = orderRows.map((o) => o.id);
    const placeholders = ids.map(() => "?").join(",");

    const [itemRows] = await pool.query<OrderItemRow[]>(
      `SELECT * FROM ecommerce_order_items WHERE order_id IN (${placeholders}) ORDER BY id ASC`,
      ids
    );
    const [eventRows] = await pool.query<OrderEventRow[]>(
      `SELECT * FROM ecommerce_order_events WHERE order_id IN (${placeholders}) ORDER BY id ASC`,
      ids
    );

    const itemsByOrder = new Map<string, EcommerceOrderItem[]>();
    for (const r of itemRows) {
      const list = itemsByOrder.get(r.order_id) || [];
      list.push({
        productId: r.product_id,
        name: r.product_name,
        packSize: r.pack_size,
        price: Number(r.unit_price),
        qty: Number(r.qty),
        lineTotal: Number(r.line_total),
      });
      itemsByOrder.set(r.order_id, list);
    }

    const eventsByOrder = new Map<string, EcommerceOrderEvent[]>();
    for (const ev of eventRows) {
      const list = eventsByOrder.get(ev.order_id) || [];
      list.push({
        id: Number(ev.id),
        fromStatus: ev.from_status,
        toStatus: ev.to_status,
        actorRole: ev.actor_role,
        actorNote: ev.actor_note,
        createdAt: ev.created_at,
      });
      eventsByOrder.set(ev.order_id, list);
    }

    return orderRows.map((o) => ({
      id: o.id,
      orderNumber: o.order_number,
      customerName: o.customer_name,
      customerPhone: o.customer_phone,
      deliveryAddress: o.delivery_address,
      fulfillmentType: o.fulfillment_type,
      paymentMethod: o.payment_method,
      paymentRef: o.payment_ref,
      items: itemsByOrder.get(o.id) || [],
      subtotal: Number(o.subtotal),
      deliveryFee: Number(o.delivery_fee),
      totalAmount: Number(o.total_amount),
      status: o.status,
      notes: o.notes,
      prescriptionUrl: o.prescription_url || "",
      events: eventsByOrder.get(o.id) || [],
      createdAt: o.created_at,
    }));
  }

  const all = await readOrdersFile();
  return all[cleanSub] || [];
}

export async function createOrderAtomic(input: {
  storeId: string;
  subdomain: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  fulfillmentType: "DELIVERY" | "PICKUP";
  paymentMethod: EcommercePaymentMethod;
  paymentRef?: string;
  items: EcommerceOrderItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  notes?: string;
  prescriptionUrl?: string;
}): Promise<EcommerceOrder> {
  const cleanSub = input.subdomain.trim().toLowerCase();
  const id = `ord_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const nowIso = new Date().toISOString();

  if (input.items.length === 0) {
    throw new Error("Order must contain at least one item.");
  }
  for (const item of input.items) {
    if (!item.productId || item.qty <= 0 || item.price <= 0) {
      throw new Error(`Invalid item quantity or price for ${item.name || "product"}.`);
    }
  }
  if (input.totalAmount < 0) {
    throw new Error("Order total cannot be negative.");
  }

  const order: EcommerceOrder = {
    id,
    orderNumber: input.orderNumber,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    deliveryAddress: input.deliveryAddress,
    fulfillmentType: input.fulfillmentType,
    paymentMethod: input.paymentMethod,
    paymentRef: input.paymentRef || "",
    items: input.items,
    subtotal: input.subtotal,
    deliveryFee: input.deliveryFee,
    totalAmount: input.totalAmount,
    status: "NEW",
    notes: input.notes || "",
    prescriptionUrl: input.prescriptionUrl || "",
    events: [
      {
        id: 1,
        fromStatus: "NONE",
        toStatus: "NEW",
        actorRole: "PUBLIC",
        actorNote: `Order placed via ${input.paymentMethod}`,
        createdAt: nowIso,
      },
    ],
    createdAt: nowIso,
  };

  if (isMysqlConfigured()) {
    return withMysqlTransaction(async (conn) => {
      await conn.execute(
        `INSERT INTO ecommerce_orders (
          id, order_number, store_id, subdomain, customer_name, customer_phone,
          delivery_address, fulfillment_type, payment_method, payment_ref,
          subtotal, delivery_fee, total_amount, status, notes, prescription_url, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          order.id,
          order.orderNumber,
          input.storeId,
          cleanSub,
          order.customerName,
          order.customerPhone,
          order.deliveryAddress,
          order.fulfillmentType,
          order.paymentMethod,
          order.paymentRef || "",
          order.subtotal,
          order.deliveryFee,
          order.totalAmount,
          order.status,
          order.notes || "",
          order.prescriptionUrl || "",
          nowIso,
          nowIso,
        ]
      );

      for (const item of order.items) {
        await conn.execute(
          `INSERT INTO ecommerce_order_items (
            order_id, product_id, product_name, pack_size, unit_price, qty, line_total
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            order.id,
            item.productId,
            item.name,
            item.packSize || "",
            item.price,
            item.qty,
            item.lineTotal,
          ]
        );
      }

      await conn.execute(
        `INSERT INTO ecommerce_order_events (
          order_id, from_status, to_status, actor_role, actor_note, created_at
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          order.id,
          "NONE",
          "NEW",
          "PUBLIC",
          `Order created (${order.paymentMethod})`,
          nowIso,
        ]
      );

      return order;
    });
  }

  const all = await readOrdersFile();
  const prevList = all[cleanSub] || [];
  const next = {
    ...all,
    [cleanSub]: [order, ...prevList].slice(0, 500),
  };
  await writeOrdersFile(next);
  return order;
}

export async function updateOrderStatusAtomic(input: {
  subdomain: string;
  orderId: string;
  status: EcommerceOrderStatus;
  paymentRef?: string;
  actorRole: string;
  actorNote?: string;
}): Promise<EcommerceOrder> {
  const cleanSub = input.subdomain.trim().toLowerCase();
  const nowIso = new Date().toISOString();

  if (isMysqlConfigured()) {
    await withMysqlTransaction(async (conn) => {
      const [rows] = await conn.query<OrderRow[]>(
        `SELECT id, status, payment_ref FROM ecommerce_orders WHERE id = ? AND subdomain = ? FOR UPDATE`,
        [input.orderId, cleanSub]
      );
      if (rows.length === 0) {
        throw new Error("Order not found for this pharmacy.");
      }

      const prev = rows[0];
      const nextRef =
        typeof input.paymentRef === "string" ? input.paymentRef.trim() : prev.payment_ref;

      await conn.execute(
        `UPDATE ecommerce_orders SET status = ?, payment_ref = ?, updated_at = ? WHERE id = ? AND subdomain = ?`,
        [input.status, nextRef, nowIso, input.orderId, cleanSub]
      );

      await conn.execute(
        `INSERT INTO ecommerce_order_events (
          order_id, from_status, to_status, actor_role, actor_note, created_at
        ) VALUES (?, ?, ?, ?, ?, ?)`,
        [
          input.orderId,
          prev.status,
          input.status,
          input.actorRole,
          (input.actorNote || "").trim() ||
            (input.status === "ROLLED_BACK"
              ? "Order rolled back / reverted via Store Admin"
              : `Status updated to ${input.status}`),
          nowIso,
        ]
      );
    });

    const refreshed = await listOrdersBySubdomain(cleanSub);
    const found = refreshed.find((o) => o.id === input.orderId);
    if (!found) {
      throw new Error("Order not found after update.");
    }
    return found;
  }

  const all = await readOrdersFile();
  const list = all[cleanSub] || [];
  const idx = list.findIndex((o) => o.id === input.orderId);
  if (idx === -1) {
    throw new Error("Order not found for this pharmacy.");
  }

  const existing = list[idx];
  const nextEvent: EcommerceOrderEvent = {
    id: (existing.events?.length || 0) + 1,
    fromStatus: existing.status,
    toStatus: input.status,
    actorRole: input.actorRole,
    actorNote:
      (input.actorNote || "").trim() ||
      (input.status === "ROLLED_BACK"
        ? "Order rolled back / reverted via Store Admin"
        : `Status updated to ${input.status}`),
    createdAt: nowIso,
  };
  const updatedOrder: EcommerceOrder = {
    ...existing,
    status: input.status,
    paymentRef:
      typeof input.paymentRef === "string" ? input.paymentRef.trim() : existing.paymentRef,
    events: [...(existing.events || []), nextEvent],
  };

  const nextList = list.map((o, i) => (i === idx ? updatedOrder : o));
  await writeOrdersFile({ ...all, [cleanSub]: nextList });
  return updatedOrder;
}

export function getOrderStorageEngineLabel(): string {
  return isMysqlConfigured()
    ? "MySQL 8 InnoDB (ACID Transactions + Row Lock + Audit Trail)"
    : "Local Transactional Store (Set MYSQL_HOST to enable MySQL InnoDB)";
}
