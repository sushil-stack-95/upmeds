import { promises as fs } from "node:fs";
import path from "node:path";
import type {
  MarketingMember,
  MarketingVisit,
  PublicMarketingMember,
  VisitFollowUpStatus,
} from "@/types/marketing";
import type { StoreReferral } from "@/types/tenant";
import { hashPassword, verifyPassword } from "@/lib/marketingAuth";
import { connectMongo } from "@/lib/mongodb";
import { MarketingMemberModel, MarketingVisitModel } from "@/models/schemas";

interface MarketingDb {
  members: MarketingMember[];
  visits: MarketingVisit[];
}

const DATA_FILE = path.join(process.cwd(), "data", "marketing.json");
let memoryDb: MarketingDb | null = null;

function makeReferralCode(name: string): string {
  const prefix =
    name
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 5) || "REP";
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `REF-${prefix}-${rand}`;
}

function buildSeedDb(): MarketingDb {
  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  const demoMemberId = "mkt_demo_rahul";

  return {
    members: [
      {
        id: demoMemberId,
        name: "Rahul Srivastava",
        email: "rahul.field@upmeds.in",
        phone: "9839044556",
        referralCode: "REF-RAHUL-01",
        passwordHash: hashPassword("Field@123"),
        status: "ACTIVE",
        createdAt: now,
        updatedAt: now,
      },
    ],
    visits: [
      {
        id: "vis_demo_1",
        marketingMemberId: demoMemberId,
        marketingMemberName: "Rahul Srivastava",
        marketingMemberPhone: "9839044556",
        marketingMemberEmail: "rahul.field@upmeds.in",
        visitDate: today,
        customerName: "Mahesh Gupta",
        customerPhone: "9415011223",
        customerEmail: "guptamedical@example.com",
        shopName: "Gupta Medical Hall",
        shopAddress: "Near Chowk Ghantaghar, Lucknow, UP",
        shopPhotoUrl: "",
        notes: "Interested in Standard Retail ₹10,000 plan + ₹500/yr SEO. Asked for evening WhatsApp callback.",
        followUpStatus: "DEMO_SENT",
        createdAt: now,
      },
      {
        id: "vis_demo_2",
        marketingMemberId: demoMemberId,
        marketingMemberName: "Rahul Srivastava",
        marketingMemberPhone: "9839044556",
        marketingMemberEmail: "rahul.field@upmeds.in",
        visitDate: today,
        customerName: "Ramesh Kumar Sharma",
        customerPhone: "9839011223",
        customerEmail: "sharmamedical.lko@example.com",
        shopName: "Sharma Medical & Surgical Store",
        shopAddress: "Shop 14, Medicine Market, Aminabad, Lucknow",
        shopPhotoUrl: "",
        notes: "Onboarded Standard Retail + SEO plan.",
        followUpStatus: "CONVERTED",
        convertedSubdomain: "sharmamedical",
        convertedStoreName: "Sharma Medical & Surgical Store",
        createdAt: now,
      },
    ],
  };
}

async function ensureMongoSeeded(): Promise<void> {
  const count = await MarketingMemberModel.countDocuments();
  if (count === 0) {
    const seed = buildSeedDb();
    await MarketingMemberModel.insertMany(seed.members);
    await MarketingVisitModel.insertMany(seed.visits);
  }
}

async function readDb(): Promise<MarketingDb> {
  if (memoryDb) return memoryDb;

  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as MarketingDb;
    if (Array.isArray(parsed.members) && Array.isArray(parsed.visits)) {
      memoryDb = parsed;
      return memoryDb;
    }
  } catch {
    // Seed initial file
  }

  memoryDb = buildSeedDb();
  await writeDb(memoryDb);
  return memoryDb;
}

async function writeDb(db: MarketingDb): Promise<void> {
  memoryDb = db;
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // Fallback to memory on read-only FS
  }
}

export function toPublicMember(member: MarketingMember): PublicMarketingMember {
  const { passwordHash: _p, ...rest } = member;
  void _p;
  return rest;
}

export async function listMarketingMembers(): Promise<
  (PublicMarketingMember & { visitCount: number; convertedCount: number })[]
> {
  if (await connectMongo()) {
    await ensureMongoSeeded();
    const [members, visits] = await Promise.all([
      MarketingMemberModel.find().sort({ createdAt: -1 }).lean<MarketingMember[]>(),
      MarketingVisitModel.find().lean<MarketingVisit[]>(),
    ]);
    return members.map((m) => ({
      ...toPublicMember(m),
      visitCount: visits.filter((v) => v.marketingMemberId === m.id).length,
      convertedCount: visits.filter(
        (v) => v.marketingMemberId === m.id && v.followUpStatus === "CONVERTED"
      ).length,
    }));
  }

  const db = await readDb();
  return db.members.map((m) => ({
    ...toPublicMember(m),
    visitCount: db.visits.filter((v) => v.marketingMemberId === m.id).length,
    convertedCount: db.visits.filter(
      (v) => v.marketingMemberId === m.id && v.followUpStatus === "CONVERTED"
    ).length,
  }));
}

export async function getMarketingMemberById(
  id: string
): Promise<PublicMarketingMember | undefined> {
  if (await connectMongo()) {
    await ensureMongoSeeded();
    const found = await MarketingMemberModel.findOne({ id }).lean<MarketingMember | null>();
    return found ? toPublicMember(found) : undefined;
  }
  const db = await readDb();
  const found = db.members.find((m) => m.id === id);
  return found ? toPublicMember(found) : undefined;
}

export async function registerMarketingMember(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
}): Promise<PublicMarketingMember> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.trim();
  const password = input.password;

  if (name.length < 2) throw new Error("Full name is required.");
  if (!email.includes("@")) throw new Error("Valid email address is required.");
  const normalizedPhone = phone.replace(/[^\d]/g, "");
  if (normalizedPhone.length < 10) {
    throw new Error("Valid 10-digit phone number is required.");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }

  const now = new Date().toISOString();
  const created: MarketingMember = {
    id: `mkt_${Date.now()}`,
    name,
    email,
    phone,
    referralCode: makeReferralCode(name),
    passwordHash: hashPassword(password),
    status: "ACTIVE",
    createdAt: now,
    updatedAt: now,
  };

  if (await connectMongo()) {
    await ensureMongoSeeded();
    const existing = await MarketingMemberModel.findOne({
      $or: [{ email }, { phone }],
    }).lean();
    if (existing) {
      throw new Error("A marketing user with this email or phone already exists.");
    }
    await MarketingMemberModel.create(created);
    return toPublicMember(created);
  }

  const db = await readDb();
  if (
    db.members.some(
      (m) =>
        m.email.toLowerCase() === email ||
        m.phone.replace(/[^\d]/g, "") === normalizedPhone
    )
  ) {
    throw new Error("A marketing user with this email or phone already exists.");
  }

  await writeDb({ ...db, members: [created, ...db.members] });
  return toPublicMember(created);
}

export async function authenticateMarketingMember(input: {
  identifier: string;
  password: string;
}): Promise<PublicMarketingMember> {
  const idClean = input.identifier.trim().toLowerCase();
  const digits = input.identifier.replace(/[^\d]/g, "");

  let member: MarketingMember | undefined;
  if (await connectMongo()) {
    await ensureMongoSeeded();
    const all = await MarketingMemberModel.find().lean<MarketingMember[]>();
    member = all.find(
      (m) =>
        m.email.toLowerCase() === idClean ||
        (digits.length >= 10 && m.phone.replace(/[^\d]/g, "") === digits)
    );
  } else {
    const db = await readDb();
    member = db.members.find(
      (m) =>
        m.email.toLowerCase() === idClean ||
        (digits.length >= 10 && m.phone.replace(/[^\d]/g, "") === digits)
    );
  }

  if (!member || !verifyPassword(input.password, member.passwordHash)) {
    throw new Error("Invalid email/phone or password.");
  }
  if (member.status === "DISABLED") {
    throw new Error("Your marketing account is disabled. Contact Admin.");
  }

  return toPublicMember(member);
}

export async function updateMarketingMemberPassword(
  memberId: string,
  newPassword: string
): Promise<PublicMarketingMember> {
  if (newPassword.length < 6) {
    throw new Error("New password must be at least 6 characters.");
  }

  if (await connectMongo()) {
    const updated = await MarketingMemberModel.findOneAndUpdate(
      { id: memberId },
      { passwordHash: hashPassword(newPassword), updatedAt: new Date().toISOString() },
      { new: true }
    ).lean<MarketingMember | null>();
    if (!updated) throw new Error("Marketing team member not found.");
    return toPublicMember(updated);
  }

  const db = await readDb();
  const idx = db.members.findIndex((m) => m.id === memberId);
  if (idx === -1) throw new Error("Marketing team member not found.");

  const updated: MarketingMember = {
    ...db.members[idx],
    passwordHash: hashPassword(newPassword),
    updatedAt: new Date().toISOString(),
  };
  const nextMembers = [...db.members];
  nextMembers[idx] = updated;
  await writeDb({ ...db, members: nextMembers });
  return toPublicMember(updated);
}

export async function toggleMarketingMemberStatus(
  memberId: string,
  status: "ACTIVE" | "DISABLED"
): Promise<PublicMarketingMember> {
  if (await connectMongo()) {
    const updated = await MarketingMemberModel.findOneAndUpdate(
      { id: memberId },
      { status, updatedAt: new Date().toISOString() },
      { new: true }
    ).lean<MarketingMember | null>();
    if (!updated) throw new Error("Marketing team member not found.");
    return toPublicMember(updated);
  }

  const db = await readDb();
  const idx = db.members.findIndex((m) => m.id === memberId);
  if (idx === -1) throw new Error("Marketing team member not found.");

  const updated: MarketingMember = {
    ...db.members[idx],
    status,
    updatedAt: new Date().toISOString(),
  };
  const nextMembers = [...db.members];
  nextMembers[idx] = updated;
  await writeDb({ ...db, members: nextMembers });
  return toPublicMember(updated);
}

export async function addMarketingVisit(input: {
  marketingMemberId: string;
  visitDate?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shopName: string;
  shopAddress: string;
  shopPhotoUrl?: string;
  notes?: string;
  followUpStatus?: VisitFollowUpStatus;
}): Promise<MarketingVisit> {
  const member = await getMarketingMemberById(input.marketingMemberId);
  if (!member) {
    throw new Error("Referenced marketing team member not found.");
  }

  const customerName = input.customerName.trim();
  const customerPhone = input.customerPhone.trim();
  const shopName = input.shopName.trim();
  const shopAddress = input.shopAddress.trim();

  if (customerName.length < 2) throw new Error("Customer name is required.");
  if (customerPhone.replace(/[^\d]/g, "").length < 10) {
    throw new Error("Valid 10-digit customer phone is required.");
  }
  if (shopName.length < 2) throw new Error("Dukan / shop name is required.");
  if (shopAddress.length < 4) throw new Error("Dukan / shop address is required.");

  const now = new Date().toISOString();
  const visit: MarketingVisit = {
    id: `vis_${Date.now()}`,
    marketingMemberId: member.id,
    marketingMemberName: member.name,
    marketingMemberPhone: member.phone,
    marketingMemberEmail: member.email,
    visitDate: input.visitDate?.trim() || now.slice(0, 10),
    customerName,
    customerPhone,
    customerEmail: input.customerEmail?.trim() || undefined,
    shopName,
    shopAddress,
    shopPhotoUrl: input.shopPhotoUrl || undefined,
    notes: String(input.notes || "").trim(),
    followUpStatus: input.followUpStatus || "NEW",
    createdAt: now,
  };

  if (await connectMongo()) {
    await MarketingVisitModel.create(visit);
    return visit;
  }

  const db = await readDb();
  await writeDb({ ...db, visits: [visit, ...db.visits] });
  return visit;
}

export async function listMarketingVisits(filters?: {
  memberId?: string;
  date?: string;
}): Promise<MarketingVisit[]> {
  let visits: MarketingVisit[];
  if (await connectMongo()) {
    await ensureMongoSeeded();
    visits = await MarketingVisitModel.find().sort({ createdAt: -1 }).lean<MarketingVisit[]>();
  } else {
    const db = await readDb();
    visits = db.visits;
  }

  return visits.filter((v) => {
    if (filters?.memberId && v.marketingMemberId !== filters.memberId) return false;
    if (filters?.date && v.visitDate !== filters.date) return false;
    return true;
  });
}

export async function updateMarketingVisitStatus(
  visitId: string,
  followUpStatus: VisitFollowUpStatus,
  notes?: string
): Promise<MarketingVisit> {
  if (await connectMongo()) {
    const existing = await MarketingVisitModel.findOne({ id: visitId }).lean<MarketingVisit | null>();
    if (!existing) throw new Error("Visit record not found.");
    const updated = await MarketingVisitModel.findOneAndUpdate(
      { id: visitId },
      {
        followUpStatus,
        notes: notes !== undefined ? notes : existing.notes,
      },
      { new: true }
    ).lean<MarketingVisit | null>();
    if (!updated) throw new Error("Visit record not found.");
    return updated;
  }

  const db = await readDb();
  const idx = db.visits.findIndex((v) => v.id === visitId);
  if (idx === -1) throw new Error("Visit record not found.");

  const updated: MarketingVisit = {
    ...db.visits[idx],
    followUpStatus,
    notes: notes !== undefined ? notes : db.visits[idx].notes,
  };
  const nextVisits = [...db.visits];
  nextVisits[idx] = updated;
  await writeDb({ ...db, visits: nextVisits });
  return updated;
}

/**
 * Checks marketing reference either by explicit referralCode / memberId,
 * or automatically matches customerPhone against logged marketing_visits.
 */
export async function resolveAndMarkMarketingReferral(input: {
  referralCode?: string;
  memberId?: string;
  customerPhone?: string;
  convertedSubdomain?: string;
  convertedStoreName?: string;
  applyConversion?: boolean;
}): Promise<{ referral?: StoreReferral; matchedVisit?: MarketingVisit }> {
  const members = await listMarketingMembers();
  const visits = await listMarketingVisits();

  let matchedMember: PublicMarketingMember | undefined;
  let matchedVisit: MarketingVisit | undefined;

  const codeClean = input.referralCode?.trim().toUpperCase();
  if (codeClean) {
    matchedMember = members.find(
      (m) =>
        m.referralCode.toUpperCase() === codeClean ||
        m.phone.replace(/[^\d]/g, "") === codeClean.replace(/[^\d]/g, "")
    );
  }

  if (!matchedMember && input.memberId) {
    matchedMember = members.find((m) => m.id === input.memberId);
  }

  const phoneDigits = (input.customerPhone || "").replace(/[^\d]/g, "").slice(-10);
  if (phoneDigits.length === 10) {
    matchedVisit = visits.find((v) => {
      const vDigits = v.customerPhone.replace(/[^\d]/g, "").slice(-10);
      if (vDigits !== phoneDigits) return false;
      if (matchedMember) return v.marketingMemberId === matchedMember.id;
      return true;
    });
    if (!matchedMember && matchedVisit) {
      matchedMember = members.find((m) => m.id === matchedVisit?.marketingMemberId);
    }
  }

  if (!matchedMember) {
    return {};
  }

  if (
    input.applyConversion &&
    matchedVisit &&
    input.convertedSubdomain &&
    input.convertedStoreName
  ) {
    if (await connectMongo()) {
      await MarketingVisitModel.updateOne(
        { id: matchedVisit.id },
        {
          followUpStatus: "CONVERTED",
          convertedSubdomain: input.convertedSubdomain,
          convertedStoreName: input.convertedStoreName,
        }
      );
    } else {
      const db = await readDb();
      const idx = db.visits.findIndex((v) => v.id === matchedVisit?.id);
      if (idx !== -1) {
        const nextVisits = [...db.visits];
        nextVisits[idx] = {
          ...nextVisits[idx],
          followUpStatus: "CONVERTED",
          convertedSubdomain: input.convertedSubdomain,
          convertedStoreName: input.convertedStoreName,
        };
        await writeDb({ ...db, visits: nextVisits });
      }
    }
  }

  return {
    referral: {
      marketingMemberId: matchedMember.id,
      marketingMemberName: matchedMember.name,
      marketingMemberPhone: matchedMember.phone,
      referralCode: matchedMember.referralCode,
      matchedVisitId: matchedVisit?.id,
      linkedAt: new Date().toISOString(),
    },
    matchedVisit,
  };
}
