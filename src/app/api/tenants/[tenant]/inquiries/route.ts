import { NextRequest, NextResponse } from "next/server";
import { updateTenantStore } from "@/lib/tenantStore";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  try {
    const { tenant } = await context.params;
    const body = await req.json();
    const visitorName = String(body.visitorName || "").trim();
    const visitorPhone = String(body.visitorPhone || "").trim();
    const message = String(body.message || "").trim();

    if (visitorName.length < 2 || visitorPhone.length < 8 || !message) {
      return NextResponse.json(
        { error: "Please provide your name, valid phone number, and message." },
        { status: 400 }
      );
    }

    const updated = await updateTenantStore(decodeURIComponent(tenant), (store) => ({
      ...store,
      inquiries: [
        {
          id: `inq_${Date.now()}`,
          visitorName,
          visitorPhone,
          visitorEmail: String(body.visitorEmail || "").trim(),
          message,
          createdAt: new Date().toISOString(),
        },
        ...store.inquiries,
      ],
    }));

    return NextResponse.json({ ok: true, count: updated.inquiries.length }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to submit inquiry.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
