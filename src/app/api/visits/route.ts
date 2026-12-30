import { NextRequest, NextResponse } from "next/server";
import { getVisitCount, incrementVisitCount } from "@/lib/visitCounter";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const key = req.nextUrl.searchParams.get("key") || "main";
  const count = await getVisitCount(key);
  return NextResponse.json({ key, count });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const key = String(body?.key || "main");
    if (!/^[a-z0-9.:_-]{2,80}$/i.test(key)) {
      return NextResponse.json({ error: "Invalid site visit key." }, { status: 400 });
    }
    const count = await incrementVisitCount(key);
    return NextResponse.json({ ok: true, key, count }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Could not record visit." }, { status: 500 });
  }
}
