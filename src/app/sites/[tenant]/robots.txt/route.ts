import { NextRequest, NextResponse } from "next/server";
import { getStoreBySubdomainOrDomain } from "@/lib/tenantStore";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ tenant: string }> }
) {
  const { tenant } = await context.params;
  const store = await getStoreBySubdomainOrDomain(decodeURIComponent(tenant));
  if (!store) {
    return new NextResponse("Not found", { status: 404 });
  }

  const base = store.customDomain
    ? `https://${store.customDomain}`
    : `https://${store.subdomain}.upmeds.in`;

  const body = [
    "User-Agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    `Sitemap: ${base}/sitemap.xml`,
    "",
  ].join("\n");

  return new NextResponse(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
