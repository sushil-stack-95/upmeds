import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ subdomain: string; filename: string }> }
) {
  try {
    const { subdomain, filename } = await context.params;
    if (!/^[a-z0-9-]+$/i.test(subdomain) || !/^[a-zA-Z0-9._-]+$/.test(filename)) {
      return NextResponse.json({ error: "Invalid file path." }, { status: 400 });
    }

    const cleanSub = subdomain.toLowerCase();
    const ext = path.extname(filename).toLowerCase();
    const mime = MIME_BY_EXT[ext];
    if (!mime) {
      return NextResponse.json({ error: "Unsupported file type." }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), "data", "uploads", cleanSub, path.basename(filename));
    const data = await fs.readFile(filePath);

    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": mime,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
}
