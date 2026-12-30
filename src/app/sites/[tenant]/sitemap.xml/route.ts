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

  const urls = [
    `<url><loc>${base}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
    `<url><loc>${base}/stock</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>`,
    `<url><loc>${base}/brands</loc><changefreq>weekly</changefreq><priority>0.85</priority></url>`,
    `<url><loc>${base}/gallery</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>`,
    ...(store.billing?.ecommerceEnabled
      ? [`<url><loc>${base}/shop</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>`]
      : []),
    ...(store.doctorPortfolio?.enabled
      ? [`<url><loc>${base}/portfolio</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>`]
      : []),
    ...(store.doctors.length > 0
      ? [`<url><loc>${base}/doctors</loc><changefreq>weekly</changefreq><priority>0.85</priority></url>`]
      : []),
    `<url><loc>${base}/qr</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>`,
    ...store.newArrivals.map(
      (b) =>
        `<url><loc>${base}/brands/${b.slug}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
