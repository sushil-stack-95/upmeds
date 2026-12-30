import { promises as fs } from "node:fs";
import path from "node:path";
import { connectMongo } from "@/lib/mongodb";
import { SiteVisitModel } from "@/models/schemas";

const VISITS_FILE = path.join(process.cwd(), "data", "site_visits.json");
let memoryVisits: Record<string, number> | null = null;

function sanitizeKey(raw: string): string {
  const clean = raw.trim().toLowerCase().replace(/[^a-z0-9.:_-]/g, "");
  return clean || "main";
}

async function readVisitsFile(): Promise<Record<string, number>> {
  if (memoryVisits) return memoryVisits;
  try {
    const raw = await fs.readFile(VISITS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Record<string, number>;
    if (parsed && typeof parsed === "object") {
      memoryVisits = parsed;
      return memoryVisits;
    }
  } catch {
    // initialize empty map
  }
  memoryVisits = {};
  return memoryVisits;
}

async function writeVisitsFile(map: Record<string, number>): Promise<void> {
  memoryVisits = map;
  try {
    await fs.mkdir(path.dirname(VISITS_FILE), { recursive: true });
    await fs.writeFile(VISITS_FILE, JSON.stringify(map, null, 2), "utf8");
  } catch {
    // ignore read-only FS
  }
}

export async function getVisitCount(rawKey: string): Promise<number> {
  const key = sanitizeKey(rawKey);
  if (await connectMongo()) {
    const doc = await SiteVisitModel.findOne({ key }).lean<{ count?: number } | null>();
    return Number(doc?.count || 0);
  }
  const map = await readVisitsFile();
  return Number(map[key] || 0);
}

export async function incrementVisitCount(rawKey: string): Promise<number> {
  const key = sanitizeKey(rawKey);
  const nowIso = new Date().toISOString();

  if (await connectMongo()) {
    const updated = await SiteVisitModel.findOneAndUpdate(
      { key },
      { $inc: { count: 1 }, $set: { updatedAt: nowIso } },
      { upsert: true, new: true }
    ).lean<{ count?: number } | null>();
    return Number(updated?.count || 1);
  }

  const map = await readVisitsFile();
  const nextCount = Number(map[key] || 0) + 1;
  await writeVisitsFile({ ...map, [key]: nextCount });
  return nextCount;
}
