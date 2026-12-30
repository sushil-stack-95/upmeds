import { headers } from "next/headers";

const ROOT_HOSTS = new Set(["upmeds.in", "www.upmeds.in", "localhost", "127.0.0.1"]);

export async function getTenantBasePath(tenantSlug: string): Promise<string> {
  const h = await headers();
  const rawHost = (h.get("x-forwarded-host") || h.get("host") || "").split(":")[0].toLowerCase().replace(/^www\./, "");
  const extraRoots = (
    process.env.PORTFOLIO_WILDCARD_DOMAINS ||
    process.env.NEXT_PUBLIC_PORTFOLIO_DOMAINS ||
    ""
  )
    .split(",")
    .map((d) => d.trim().toLowerCase().replace(/^www\./, ""))
    .filter(Boolean);

  if (!rawHost || ROOT_HOSTS.has(rawHost) || extraRoots.includes(rawHost)) {
    return `/sites/${tenantSlug}`;
  }
  return "";
}
