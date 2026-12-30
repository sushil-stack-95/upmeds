import { NextRequest, NextResponse } from "next/server";

const ROOT_HOSTS = new Set([
  "upmeds.in",
  "www.upmeds.in",
  "localhost",
  "127.0.0.1",
]);

function getPortfolioWildcardDomains(): string[] {
  const raw = process.env.PORTFOLIO_WILDCARD_DOMAINS || process.env.NEXT_PUBLIC_PORTFOLIO_DOMAINS || "";
  return raw
    .split(",")
    .map((d) => d.trim().toLowerCase().replace(/^www\./, ""))
    .filter(Boolean);
}

function stripPort(hostHeader: string): string {
  return hostHeader.split(":")[0].trim().toLowerCase();
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Never intercept Next internals, API routes, or static files (except tenant sitemap)
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    pathname === "/icon.svg" ||
    pathname === "/opengraph-image" ||
    (pathname.includes(".") && pathname !== "/sitemap.xml" && pathname !== "/robots.txt")
  ) {
    return NextResponse.next();
  }

  const rawHost = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  const host = stripPort(rawHost);
  const cleanHost = host.replace(/^www\./, "");
  const portfolioDomains = getPortfolioWildcardDomains();

  if (!host || ROOT_HOSTS.has(host)) {
    return NextResponse.next();
  }

  // Visiting a dedicated Doctor Portfolio base domain directly shows /doctor-portfolio landing page
  if (portfolioDomains.includes(cleanHost)) {
    if (pathname.startsWith("/doctor-portfolio") || pathname.startsWith("/sites/")) {
      return NextResponse.next();
    }
    const url = req.nextUrl.clone();
    url.pathname = pathname === "/" ? "/doctor-portfolio" : pathname;
    return NextResponse.rewrite(url);
  }

  // Super Admin subdomain: admin.upmeds.in or admin.localhost
  if (host === "admin.upmeds.in" || host === "admin.localhost") {
    if (pathname.startsWith("/super-admin")) {
      return NextResponse.next();
    }
    const url = req.nextUrl.clone();
    url.pathname = pathname === "/" ? "/super-admin" : `/super-admin${pathname}`;
    return NextResponse.rewrite(url);
  }

  // Extract tenant subdomain from *.upmeds.in, *.localhost, or any configured *.portfolioDomain
  let tenantKey: string | null = null;
  if (host.endsWith(".upmeds.in")) {
    tenantKey = host.slice(0, -".upmeds.in".length);
  } else if (host.endsWith(".localhost")) {
    tenantKey = host.slice(0, -".localhost".length);
  } else {
    const matchedRoot = portfolioDomains.find((d) => cleanHost.endsWith(`.${d}`));
    if (matchedRoot) {
      tenantKey = cleanHost.slice(0, -(matchedRoot.length + 1));
    } else {
      // Custom domain support (e.g. www.drarvindmishra.in)
      tenantKey = host;
    }
  }

  if (!tenantKey || tenantKey === "www") {
    return NextResponse.next();
  }

  if (pathname.startsWith(`/sites/${tenantKey}`)) {
    return NextResponse.next();
  }

  const rewriteUrl = req.nextUrl.clone();
  rewriteUrl.pathname =
    pathname === "/" ? `/sites/${tenantKey}` : `/sites/${tenantKey}${pathname}`;
  return NextResponse.rewrite(rewriteUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
