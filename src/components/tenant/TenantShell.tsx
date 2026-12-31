"use client";

import React from "react";
import Link from "next/link";
import { Building2, Phone, QrCode, Settings, Stethoscope } from "lucide-react";
import type { PublicTenantStore } from "@/types/tenant";
import { VisitCounterBadge } from "@/components/VisitCounterBadge";
import { EcosystemPromoStrip } from "@/components/EcosystemShowcase";

const SURFACE_BG: Record<PublicTenantStore["theme"]["surfaceMode"], string> = {
  light: "bg-slate-50",
  warm: "bg-amber-50/40",
  clinical: "bg-sky-50/40",
};

export type TenantPageKey =
  | "home"
  | "stock"
  | "brands"
  | "doctors"
  | "portfolio"
  | "shop"
  | "gallery";

export function TenantShell({
  store,
  basePath,
  activePage,
  children,
}: {
  store: PublicTenantStore;
  basePath: string;
  activePage: TenantPageKey;
  children: React.ReactNode;
}) {
  const { primaryColor, accentColor, template, surfaceMode } = store.theme;
  const isHospital =
    template === "hospital-care" || store.billing.planType === "HOSPITAL_PHARMACY";
  const isDoctorPortfolio =
    template === "doctor-portfolio" || store.billing.planType === "DOCTOR_PORTFOLIO";

  const hostLabel = store.customDomain || `${store.subdomain}.upmeds.in`;
  const waHref = `https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(
    isDoctorPortfolio
      ? `Hello ${store.doctorPortfolio?.fullName || store.storeName}, I saw your portfolio (${hostLabel}) and want to inquire about OPD timing.`
      : `Hi ${store.storeName}, I saw your website (${hostLabel}) and want to check medicine availability.`
  )}`;

  const linkTo = (sub: string) => {
    if (!sub) return basePath || "/";
    return basePath ? `${basePath}/${sub}` : `/${sub}`;
  };

  const navItems: { key: TenantPageKey; label: string; sub: string; show: boolean }[] = [
    { key: "home", label: isDoctorPortfolio ? "Doctor Portfolio" : "Home", sub: "", show: true },
    {
      key: "portfolio",
      label: "Doctor Portfolio",
      sub: "portfolio",
      show: !isDoctorPortfolio && Boolean(store.doctorPortfolio?.enabled),
    },
    {
      key: "stock",
      label: isHospital ? "PTR/PTC Stock" : "Medicine Stock",
      sub: "stock",
      show: !isDoctorPortfolio,
    },
    { key: "brands", label: "New Brands", sub: "brands", show: !isDoctorPortfolio && store.newArrivals.length > 0 },
    { key: "doctors", label: "Doctors", sub: "doctors", show: isHospital && store.doctors.length > 0 },
    { key: "shop", label: "Order Online", sub: "shop", show: Boolean(store.billing?.ecommerceEnabled) },
    { key: "gallery", label: "Gallery & Map", sub: "gallery", show: true },
  ];

  return (
    <div
      className={`min-h-screen text-slate-800 flex flex-col ${SURFACE_BG[surfaceMode] || "bg-slate-50"}`}
      style={
        {
          "--tenant-primary": primaryColor,
          "--tenant-accent": accentColor,
        } as React.CSSProperties
      }
    >
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <Link href={linkTo("")} className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div
              style={{ backgroundColor: primaryColor }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-white flex items-center justify-center font-extrabold text-sm shrink-0 shadow-sm"
            >
              {isDoctorPortfolio ? (
                <Stethoscope className="w-5 h-5" />
              ) : isHospital ? (
                <Building2 className="w-5 h-5" />
              ) : (
                "Rx"
              )}
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-slate-900 text-xs sm:text-base truncate">
                {store.storeName}
              </div>
              <div className="text-[11px] font-semibold text-slate-500 truncate">
                {isDoctorPortfolio
                  ? `Reg: ${store.doctorPortfolio?.registrationNo || store.drugLicenseNo}`
                  : `DL: ${store.drugLicenseNo}`}{" "}
                &bull; {store.city}
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 text-xs font-bold" aria-label="Store navigation">
            {navItems
              .filter((item) => item.show)
              .map((item) => (
                <Link
                  key={item.key}
                  href={linkTo(item.sub)}
                  style={
                    activePage === item.key
                      ? { backgroundColor: `${primaryColor}15`, color: primaryColor }
                      : undefined
                  }
                  className={`px-3 py-1.5 rounded-xl transition ${
                    activePage === item.key
                      ? ""
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={linkTo("qr")}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              <QrCode className="w-4 h-4" />
              <span>Counter QR</span>
            </Link>
            <Link
              href={linkTo("admin")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isDoctorPortfolio ? "Doctor Login / Edit" : "Store Admin"}
              </span>
              <span className="sm:hidden">{isDoctorPortfolio ? "Edit" : "Admin"}</span>
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: accentColor }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95 transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Mobile Sub-page Strip */}
        <div className="lg:hidden border-t border-slate-100 px-4 py-1.5 flex items-center gap-1.5 overflow-x-auto text-[11px] font-bold">
          {navItems
            .filter((item) => item.show)
            .map((item) => (
              <Link
                key={item.key}
                href={linkTo(item.sub)}
                style={
                  activePage === item.key
                    ? { backgroundColor: primaryColor, color: "#fff" }
                    : undefined
                }
                className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition ${
                  activePage === item.key
                    ? ""
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
        </div>
      </header>

      {store.billing.status === "SUSPENDED" && (
        <div className="bg-rose-600 text-white text-center text-xs font-bold py-2 px-4">
          This store portal is currently paused pending annual renewal. Contact support at upmeds.in.
        </div>
      )}

      <div className="flex-1">{children}</div>

      <footer className="bg-slate-900 text-slate-300 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <div>
              <strong className="text-white">{store.storeName}</strong> &bull;{" "}
              {isDoctorPortfolio
                ? `Reg: ${store.doctorPortfolio?.registrationNo || store.drugLicenseNo}`
                : `DL: ${store.drugLicenseNo}`}
            </div>
            <VisitCounterBadge
              siteKey={`tenant:${store.subdomain}`}
              label="Website Visits"
            />
            <div className="flex flex-wrap items-center gap-4">
              <Link href={linkTo("stock")} className="hover:text-white underline">
                Medicine Stock
              </Link>
              <Link href={linkTo("gallery")} className="hover:text-white underline">
                Gallery &amp; Map
              </Link>
              <Link href={linkTo("qr")} className="hover:text-white underline">
                Printable A4 QR
              </Link>
              <Link href={linkTo("admin")} className="hover:text-white underline">
                Store Admin
              </Link>
              <Link href="https://upmeds.in" className="text-teal-400 hover:text-teal-300 font-semibold">
                Powered by upmeds.in
              </Link>
            </div>
          </div>
          <EcosystemPromoStrip dark={true} />
        </div>
      </footer>
    </div>
  );
}
