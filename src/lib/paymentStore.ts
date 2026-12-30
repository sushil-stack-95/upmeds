import { promises as fs } from "node:fs";
import path from "node:path";
import type {
  PaymentCategory,
  PaymentMode,
  PaymentRecord,
  PaymentStatus,
  PlanType,
} from "@/types/tenant";
import { connectMongo } from "@/lib/mongodb";
import { PaymentModel } from "@/models/schemas";

const DATA_FILE = path.join(process.cwd(), "data", "payments.json");
let memoryPayments: PaymentRecord[] | null = null;

const SEED_PAYMENTS: PaymentRecord[] = [
  {
    id: "pay_sharma_start",
    storeId: "store_sharmamedical",
    subdomain: "sharmamedical",
    storeName: "Sharma Medical & Surgical Store",
    planType: "STANDARD_RETAIL",
    paymentType: "STARTING_SETUP",
    serviceLabel: "Standard Retail Website Making & Services + 1st Yr Server",
    amount: 11500,
    paymentMode: "UPI",
    transactionRef: "UPI-436100998211",
    paymentDate: "2026-12-01",
    validFrom: "2026-12-01",
    validUntil: "2027-11-30",
    status: "PAID",
    notes: "₹10,000 One-time Setup + ₹1,500 1st Yr Subdomain & Server",
    createdAt: "2026-12-01T10:30:00.000Z",
  },
  {
    id: "pay_sharma_seo",
    storeId: "store_sharmamedical",
    subdomain: "sharmamedical",
    storeName: "Sharma Medical & Surgical Store",
    planType: "STANDARD_RETAIL",
    paymentType: "SEO_SETUP",
    serviceLabel: "One-Time Google SEO Foundation Setup",
    amount: 2500,
    paymentMode: "UPI",
    transactionRef: "UPI-436100998554",
    paymentDate: "2026-12-02",
    validFrom: "2026-12-02",
    validUntil: "2027-11-30",
    status: "PAID",
    notes: "Search Console + Schema + Sitemap (+₹500/yr renewal from 2nd yr)",
    createdAt: "2026-12-02T11:00:00.000Z",
  },
  {
    id: "pay_jeevandhara_start",
    storeId: "store_jeevandhara",
    subdomain: "jeevandhara",
    storeName: "Jeevan Dhara Multi-Specialty Hospital & Pharmacy",
    planType: "HOSPITAL_PHARMACY",
    paymentType: "STARTING_SETUP",
    serviceLabel: "Hospital Website Making (₹20,000) + Pharmacy PTR/PTC Module (₹7,000)",
    amount: 27000,
    paymentMode: "BANK_TRANSFER",
    transactionRef: "NEFT-HOSP-881203",
    paymentDate: "2026-12-12",
    validFrom: "2026-12-12",
    validUntil: "2027-12-11",
    status: "PAID",
    notes: "Includes Doctors Directory privacy & IPD/OPD PTR/PTC table",
    createdAt: "2026-12-12T12:00:00.000Z",
  },
  {
    id: "pay_birhana_start",
    storeId: "store_birhanadistributors",
    subdomain: "birhanadistributors",
    storeName: "Birhana Pharma Distributors Pvt. Ltd.",
    planType: "WHOLESALE_AGENCY",
    paymentType: "STARTING_SETUP",
    serviceLabel: "Wholesale Agency Setup (₹15,000) + 1st Yr Domain & Server (₹3,500)",
    amount: 18500,
    paymentMode: "BANK_TRANSFER",
    transactionRef: "IMPS-KNP-774510",
    paymentDate: "2026-12-10",
    validFrom: "2026-12-10",
    validUntil: "2027-12-09",
    status: "PAID",
    notes: "Includes 3-month stock history & B2B inquiry desk",
    createdAt: "2026-12-10T14:20:00.000Z",
  },
];

async function ensureMongoSeeded(): Promise<void> {
  const count = await PaymentModel.countDocuments();
  if (count === 0) {
    await PaymentModel.insertMany(SEED_PAYMENTS);
  }
}

async function readLocal(): Promise<PaymentRecord[]> {
  if (memoryPayments) return memoryPayments;
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as PaymentRecord[];
    if (Array.isArray(parsed)) {
      memoryPayments = parsed;
      return memoryPayments;
    }
  } catch {
    // Seed initial file
  }
  memoryPayments = structuredClone(SEED_PAYMENTS);
  await writeLocal(memoryPayments);
  return memoryPayments;
}

async function writeLocal(items: PaymentRecord[]): Promise<void> {
  memoryPayments = items;
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), "utf8");
  } catch {
    // Read-only fallback
  }
}

export async function listPayments(filters?: {
  subdomain?: string;
}): Promise<PaymentRecord[]> {
  const sub = filters?.subdomain?.trim().toLowerCase();

  if (await connectMongo()) {
    await ensureMongoSeeded();
    const query = sub ? { subdomain: sub } : {};
    return PaymentModel.find(query).sort({ paymentDate: -1, createdAt: -1 }).lean<PaymentRecord[]>();
  }

  const all = await readLocal();
  const filtered = sub
    ? all.filter((p) => p.subdomain.toLowerCase() === sub)
    : all;
  return [...filtered].sort((a, b) => b.paymentDate.localeCompare(a.paymentDate));
}

export async function addPaymentRecord(input: {
  storeId: string;
  subdomain: string;
  storeName: string;
  planType: PlanType;
  paymentType: PaymentCategory;
  serviceLabel: string;
  amount: number;
  paymentMode: PaymentMode;
  transactionRef?: string;
  paymentDate?: string;
  validFrom?: string;
  validUntil?: string;
  status?: PaymentStatus;
  notes?: string;
}): Promise<PaymentRecord> {
  const amount = Number(input.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Payment amount must be greater than 0.");
  }
  if (!input.serviceLabel.trim()) {
    throw new Error("Service description is required.");
  }

  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  const nextYearDate = new Date();
  nextYearDate.setFullYear(nextYearDate.getFullYear() + 1);

  const record: PaymentRecord = {
    id: `pay_${Date.now()}`,
    storeId: input.storeId,
    subdomain: input.subdomain.toLowerCase(),
    storeName: input.storeName,
    planType: input.planType,
    paymentType: input.paymentType,
    serviceLabel: input.serviceLabel.trim(),
    amount,
    paymentMode: input.paymentMode || "UPI",
    transactionRef: String(input.transactionRef || "").trim(),
    paymentDate: input.paymentDate?.trim() || today,
    validFrom: input.validFrom?.trim() || today,
    validUntil: input.validUntil?.trim() || nextYearDate.toISOString().slice(0, 10),
    status: input.status || "PAID",
    notes: String(input.notes || "").trim(),
    createdAt: now,
  };

  if (await connectMongo()) {
    await ensureMongoSeeded();
    await PaymentModel.create(record);
    return record;
  }

  const current = await readLocal();
  await writeLocal([record, ...current]);
  return record;
}

export async function updatePaymentStatus(
  id: string,
  status: PaymentStatus
): Promise<PaymentRecord> {
  if (await connectMongo()) {
    const updated = await PaymentModel.findOneAndUpdate(
      { id },
      { status },
      { new: true }
    ).lean<PaymentRecord | null>();
    if (!updated) throw new Error("Payment record not found.");
    return updated;
  }

  const current = await readLocal();
  const idx = current.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error("Payment record not found.");
  const updated: PaymentRecord = { ...current[idx], status };
  const next = [...current];
  next[idx] = updated;
  await writeLocal(next);
  return updated;
}
