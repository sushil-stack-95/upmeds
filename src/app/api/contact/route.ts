import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import { connectMongo } from "@/lib/mongodb";
import { LeadInquiryModel } from "@/models/schemas";

interface LeadPayload {
  name: string;
  storeName: string;
  mobile: string;
  businessType: string;
  includeSeo?: boolean;
  message?: string;
  lang?: string;
}

const VALID_TYPES = new Set([
  "Small Retail Store",
  "Standard Retail Pharmacy",
  "Wholesale Agency / Distributor",
  "Hospital Pharmacy",
]);

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<LeadPayload>;
    const name = String(body.name ?? "").trim();
    const storeName = String(body.storeName ?? "").trim();
    const mobile = String(body.mobile ?? "").trim();
    const businessType = String(body.businessType ?? "").trim();
    const includeSeo = Boolean(body.includeSeo);
    const message = String(body.message ?? "").trim().slice(0, 1000);
    const lang = body.lang === "hi" ? "hi" : "en";

    if (name.length < 2 || storeName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name and store/hospital name." },
        { status: 400 }
      );
    }

    const digits = mobile.replace(/[^\d]/g, "");
    if (digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile or WhatsApp number." },
        { status: 400 }
      );
    }

    if (!VALID_TYPES.has(businessType)) {
      return NextResponse.json(
        { error: "Please select a valid business category." },
        { status: 400 }
      );
    }

    const record = {
      id: `lead_${Date.now()}`,
      name,
      storeName,
      mobile,
      businessType,
      includeSeo,
      message,
      lang,
      createdAt: new Date().toISOString(),
    };

    if (await connectMongo()) {
      await LeadInquiryModel.create(record);
    } else {
      try {
        const dataDir = path.join(process.cwd(), "data");
        await fs.mkdir(dataDir, { recursive: true });
        await fs.appendFile(
          path.join(dataDir, "inquiries.jsonl"),
          `${JSON.stringify(record)}\n`,
          "utf8"
        );
      } catch {
        // Ignore read-only FS
      }
    }

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
