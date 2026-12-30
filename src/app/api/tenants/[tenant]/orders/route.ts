import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_ECOMMERCE_CONFIG,
  getStoreBySubdomainOrDomain,
  sanitizeStoreForAdmin,
  updateTenantStore,
} from "@/lib/tenantStore";
import { requireStoreOrSuperAdmin } from "@/lib/rbacAuth";
import type {
  EcommerceOrder,
  EcommerceOrderItem,
  EcommerceOrderStatus,
  EcommercePaymentMethod,
} from "@/types/tenant";

const VALID_STATUSES: EcommerceOrderStatus[] = [
  "NEW",
  "CONFIRMED",
  "DISPATCHED",
  "DELIVERED",
  "CANCELLED",
];

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  const { tenant } = await context.params;
  const cleanTenant = decodeURIComponent(tenant);
  const auth = await requireStoreOrSuperAdmin(cleanTenant);
  if ("errorResponse" in auth) return auth.errorResponse;

  const store = await getStoreBySubdomainOrDomain(cleanTenant);
  if (!store) {
    return NextResponse.json({ error: "Store not found." }, { status: 404 });
  }

  return NextResponse.json({ orders: store.ecommerce?.orders || [] });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const cleanTenant = decodeURIComponent(tenant);
    const store = await getStoreBySubdomainOrDomain(cleanTenant);
    if (!store) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    if (store.billing?.status === "SUSPENDED") {
      return NextResponse.json({ error: "Store is currently inactive." }, { status: 403 });
    }
    if (!store.billing?.ecommerceEnabled) {
      return NextResponse.json(
        { error: "Online ordering is not enabled for this pharmacy." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const customerName = String(body.customerName || "").trim();
    const customerPhone = String(body.customerPhone || "").replace(/[^\d+]/g, "").trim();
    const fulfillmentType = body.fulfillmentType === "PICKUP" ? "PICKUP" : "DELIVERY";
    const deliveryAddress = String(body.deliveryAddress || "").trim();
    const paymentMethod = String(body.paymentMethod || "WHATSAPP") as EcommercePaymentMethod;
    const notes = String(body.notes || "").trim();
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (customerName.length < 2) {
      return NextResponse.json({ error: "Customer name is required." }, { status: 400 });
    }
    if (customerPhone.replace(/[^\d]/g, "").length < 10) {
      return NextResponse.json({ error: "Valid 10-digit mobile number is required." }, { status: 400 });
    }
    if (fulfillmentType === "DELIVERY" && deliveryAddress.length < 5) {
      return NextResponse.json(
        { error: "Delivery address is required for home delivery." },
        { status: 400 }
      );
    }

    const config = {
      ...DEFAULT_ECOMMERCE_CONFIG,
      ...(store.ecommerce?.paymentConfig || {}),
    };

    if (paymentMethod === "WHATSAPP" && !config.allowWhatsappOrder) {
      return NextResponse.json({ error: "WhatsApp ordering is disabled." }, { status: 400 });
    }
    if (paymentMethod === "CUSTOM_GATEWAY" && !config.allowCustomGateway) {
      return NextResponse.json({ error: "Custom payment gateway is disabled." }, { status: 400 });
    }
    if (paymentMethod === "PAY_ON_PICKUP" && !config.allowPayOnPickup) {
      return NextResponse.json({ error: "Pay on pickup/delivery is disabled." }, { status: 400 });
    }
    if (!["WHATSAPP", "CUSTOM_GATEWAY", "PAY_ON_PICKUP"].includes(paymentMethod)) {
      return NextResponse.json({ error: "Invalid payment method." }, { status: 400 });
    }

    const products = store.ecommerce?.products || [];
    const productMap = new Map(products.map((p) => [p.id, p]));
    const orderItems: EcommerceOrderItem[] = [];

    for (const rawItem of rawItems) {
      const productId = String(rawItem?.productId || "");
      const qty = Math.floor(Number(rawItem?.qty || 0));
      if (!productId || qty <= 0 || qty > 100) continue;

      const prod = productMap.get(productId);
      if (!prod) {
        return NextResponse.json(
          { error: "One or more selected products were not found." },
          { status: 400 }
        );
      }
      if (!prod.inStock) {
        return NextResponse.json(
          { error: `${prod.name} is currently out of stock.` },
          { status: 400 }
        );
      }
      orderItems.push({
        productId: prod.id,
        name: prod.name,
        packSize: prod.packSize,
        price: prod.price,
        qty,
        lineTotal: Math.round(prod.price * qty * 100) / 100,
      });
    }

    if (orderItems.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one product to place an order." },
        { status: 400 }
      );
    }

    const subtotal = Math.round(orderItems.reduce((sum, item) => sum + item.lineTotal, 0) * 100) / 100;
    const freeThreshold = Number(config.freeDeliveryAbove || 0);
    const feeBase = Number(config.deliveryFee || 0);
    const deliveryFee =
      fulfillmentType === "PICKUP" || (freeThreshold > 0 && subtotal >= freeThreshold)
        ? 0
        : feeBase;
    const totalAmount = Math.round((subtotal + deliveryFee) * 100) / 100;

    const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
    const newOrder: EcommerceOrder = {
      id: `ord_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      orderNumber,
      customerName,
      customerPhone,
      deliveryAddress: fulfillmentType === "PICKUP" ? "Store Counter Pickup" : deliveryAddress,
      fulfillmentType,
      paymentMethod,
      paymentRef: body.paymentRef ? String(body.paymentRef).trim() : "",
      items: orderItems,
      subtotal,
      deliveryFee,
      totalAmount,
      status: "NEW",
      notes,
      createdAt: new Date().toISOString(),
    };

    await updateTenantStore(cleanTenant, (curr) => {
      const ecom = curr.ecommerce || {
        paymentConfig: config,
        products: [],
        orders: [],
      };
      return {
        ...curr,
        ecommerce: {
          paymentConfig: ecom.paymentConfig || config,
          products: Array.isArray(ecom.products) ? ecom.products : [],
          orders: [newOrder, ...(Array.isArray(ecom.orders) ? ecom.orders : [])].slice(0, 500),
        },
      };
    });

    const itemLines = orderItems
      .map((i) => `- ${i.name} (${i.packSize}) x ${i.qty} = ₹${i.lineTotal}`)
      .join("\n");
    const waText = [
      `*New Online Order (${orderNumber}) — ${store.storeName}*`,
      `Customer: ${customerName} (${customerPhone})`,
      `Fulfillment: ${fulfillmentType}${fulfillmentType === "DELIVERY" ? ` — ${deliveryAddress}` : ""}`,
      `Payment Mode: ${paymentMethod}`,
      ``,
      `*Items:*`,
      itemLines,
      ``,
      `Subtotal: ₹${subtotal}`,
      `Delivery Fee: ₹${deliveryFee}`,
      `*Total Payable: ₹${totalAmount}*`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waPhone = (store.whatsappNumber || store.contactPhone).replace(/[^\d]/g, "");
    const whatsappUrl = waPhone
      ? `https://wa.me/${waPhone}?text=${encodeURIComponent(waText)}`
      : "";

    let paymentRedirectUrl = "";
    if (paymentMethod === "CUSTOM_GATEWAY") {
      const rawUrl = (config.gatewayUrl || "").trim();
      if (rawUrl.startsWith("https://") || rawUrl.startsWith("http://")) {
        paymentRedirectUrl = rawUrl;
      } else if (config.upiId?.trim()) {
        paymentRedirectUrl = `upi://pay?pa=${encodeURIComponent(
          config.upiId.trim()
        )}&pn=${encodeURIComponent(store.storeName)}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent(
          orderNumber
        )}`;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        order: newOrder,
        whatsappUrl,
        paymentRedirectUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to place order.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const cleanTenant = decodeURIComponent(tenant);
    const auth = await requireStoreOrSuperAdmin(cleanTenant);
    if ("errorResponse" in auth) return auth.errorResponse;

    const existing = await getStoreBySubdomainOrDomain(cleanTenant);
    if (!existing) {
      return NextResponse.json({ error: "Store not found." }, { status: 404 });
    }
    if (!existing.billing?.ecommerceEnabled) {
      return NextResponse.json(
        { error: "E-Commerce add-on is not enabled for this store." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const orderId = String(body.orderId || "").trim();
    const status = String(body.status || "").trim() as EcommerceOrderStatus;
    if (!orderId || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Valid orderId and status are required." },
        { status: 400 }
      );
    }

    const updated = await updateTenantStore(cleanTenant, (store) => {
      const ecom = store.ecommerce || {
        paymentConfig: { ...DEFAULT_ECOMMERCE_CONFIG },
        products: [],
        orders: [],
      };
      return {
        ...store,
        ecommerce: {
          paymentConfig: ecom.paymentConfig || { ...DEFAULT_ECOMMERCE_CONFIG },
          products: Array.isArray(ecom.products) ? ecom.products : [],
          orders: (Array.isArray(ecom.orders) ? ecom.orders : []).map((ord) =>
            ord.id === orderId
              ? {
                  ...ord,
                  status,
                  paymentRef:
                    typeof body.paymentRef === "string" ? body.paymentRef.trim() : ord.paymentRef,
                }
              : ord
          ),
        },
      };
    });

    return NextResponse.json({ ok: true, store: sanitizeStoreForAdmin(updated) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update order status.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
