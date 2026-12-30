"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  ExternalLink,
  FileSpreadsheet,
  MapPin,
  Phone,
  QrCode,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import type { PublicTenantStore } from "@/types/tenant";
import { TenantContactBox } from "@/components/tenant/TenantContactBox";

const SURFACE_BG: Record<PublicTenantStore["theme"]["surfaceMode"], string> = {
  light: "bg-slate-50",
  warm: "bg-amber-50/40",
  clinical: "bg-sky-50/40",
};

export function TenantStorefront({
  store,
  basePath,
}: {
  store: PublicTenantStore;
  basePath: string;
}) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const { primaryColor, accentColor, template, surfaceMode, tagline } = store.theme;
  const isHospital = template === "hospital-care" || store.billing.planType === "HOSPITAL_PHARMACY";
  const isWholesale = template === "wholesale-b2b";
  const isClassic = template === "retail-classic";

  const categories = useMemo(() => {
    const set = new Set<string>();
    store.brands.forEach((b) => {
      if (b.isVisiblePublic && b.category) set.add(b.category);
    });
    return ["ALL", ...Array.from(set)];
  }, [store.brands]);

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return store.brands.filter((b) => {
      if (!b.isVisiblePublic) return false;
      if (categoryFilter !== "ALL" && b.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        b.brandName.toLowerCase().includes(q) ||
        b.medicineName.toLowerCase().includes(q) ||
        b.genericSalt.toLowerCase().includes(q) ||
        b.manufacturer.toLowerCase().includes(q)
      );
    });
  }, [store.brands, query, categoryFilter]);

  const hostLabel = store.customDomain || `${store.subdomain}.upmeds.in`;
  const waHref = `https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${store.storeName}, I saw your website (${hostLabel}) and want to check medicine availability.`
  )}`;

  const brandHref = (slug: string) =>
    basePath ? `${basePath}/brands/${slug}` : `/brands/${slug}`;
  const qrHref = basePath ? `${basePath}/qr` : "/qr";
  const adminHref = basePath ? `${basePath}/admin` : "/admin";

  return (
    <div
      className={`min-h-screen text-slate-800 ${SURFACE_BG[surfaceMode] || "bg-slate-50"}`}
      style={
        {
          "--tenant-primary": primaryColor,
          "--tenant-accent": accentColor,
        } as React.CSSProperties
      }
    >
      {/* Top Tenant Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div
              style={{ backgroundColor: primaryColor }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-white flex items-center justify-center font-extrabold text-sm shrink-0 shadow-sm"
            >
              {isHospital ? <Building2 className="w-5 h-5" /> : "Rx"}
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-slate-900 text-xs sm:text-base truncate">
                {store.storeName}
              </div>
              <div className="text-[11px] font-semibold text-slate-500 truncate">
                DL: {store.drugLicenseNo} &bull; {store.city}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={qrHref}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              <QrCode className="w-4 h-4" />
              <span>Counter QR</span>
            </Link>
            <Link
              href={adminHref}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Store Admin</span>
              <span className="sm:hidden">Admin</span>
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
      </header>

      {/* Suspended Notice Banner */}
      {store.billing.status === "SUSPENDED" && (
        <div className="bg-rose-600 text-white text-center text-xs font-bold py-2 px-4">
          This store portal is currently paused pending annual renewal. Contact support at upmeds.in.
        </div>
      )}

      {/* Template-Driven Hero Banner */}
      <section
        style={
          isClassic
            ? { backgroundColor: "#ffffff", borderBottom: "1px solid #e2e8f0" }
            : {
                background: `linear-gradient(135deg, ${primaryColor} 0%, #0f172a 100%)`,
              }
        }
        className={isClassic ? "py-10" : "py-12 sm:py-16 text-white"}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={isClassic ? { backgroundColor: `${primaryColor}15`, color: primaryColor } : undefined}
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                  isClassic ? "" : "bg-white/15 text-white border border-white/20"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                UP FSDA Circular 3208 Compliant
              </span>
              <span
                className={`text-[11px] font-mono px-2.5 py-1 rounded-full ${
                  isClassic ? "bg-slate-100 text-slate-700" : "bg-black/25 text-slate-200"
                }`}
              >
                {hostLabel} &bull; Theme: {template}
              </span>
            </div>

            <h1
              className={`text-2xl sm:text-4xl font-extrabold leading-tight ${
                isClassic ? "text-slate-900" : "text-white"
              }`}
            >
              {store.storeName}
            </h1>

            <p className={`text-sm sm:text-base max-w-2xl ${isClassic ? "text-slate-600" : "text-slate-200"}`}>
              {tagline}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={store.location.googleMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={isClassic ? { backgroundColor: primaryColor, color: "#fff" } : undefined}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  isClassic
                    ? "shadow-sm"
                    : "bg-white text-slate-900 hover:bg-slate-100 shadow"
                }`}
              >
                <MapPin className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>
              <Link
                href={qrHref}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
                  isClassic
                    ? "border-slate-300 text-slate-800 hover:bg-slate-100"
                    : "border-white/30 text-white hover:bg-white/10"
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>Print Counter QR Poster</span>
              </Link>
            </div>
          </div>

          {/* Compliance Identity Card (Owner + Pharmacist + Weekly Stock) */}
          <div className="lg:col-span-5 bg-white text-slate-800 rounded-2xl p-5 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Drug License Verified
                </div>
                <div className="font-extrabold text-sm text-slate-900 mt-0.5">
                  {store.drugLicenseNo}
                </div>
              </div>
              <BadgeCheck style={{ color: primaryColor }} className="w-6 h-6 shrink-0" />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                <div className="text-slate-500 font-semibold">Owner / Proprietor</div>
                <div className="font-bold text-slate-900 mt-1">{store.owner.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{store.owner.designation}</div>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                <div className="text-slate-500 font-semibold flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" style={{ color: accentColor }} />
                  Pharmacist
                </div>
                <div className="font-bold text-slate-900 mt-1">{store.pharmacist.name}</div>
                <div className="text-[11px] font-semibold mt-0.5" style={{ color: primaryColor }}>
                  Reg: {store.pharmacist.regNo}
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-700 shrink-0" />
                <div>
                  <div className="font-bold text-emerald-950">Weekly Stock Updated</div>
                  <div className="text-[11px] text-emerald-800">
                    {store.latestStock.updatedAt} &bull; {store.latestStock.totalItems || store.brands.length} SKUs
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                Active
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* New Brand Arrivals (Auto-SEO) */}
        {store.newArrivals.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                New Brand Arrivals (Auto-SEO Pages)
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                Click any brand for details
              </span>
            </div>
            <div
              className={
                store.newArrivals.length === 1
                  ? "grid grid-cols-1 max-w-xl gap-4"
                  : "grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              }
            >
              {store.newArrivals.map((item) => (
                <Link
                  key={item.id}
                  href={brandHref(item.slug)}
                  className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-slate-400 shadow-sm transition flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                        className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full"
                      >
                        NEW ARRIVAL
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        /brands/{item.slug}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base mt-2">{item.productName}</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {item.genericSalt} &bull; {item.manufacturer}
                    </p>
                  </div>
                  <div className="text-xs font-bold flex items-center gap-1" style={{ color: primaryColor }}>
                    <span>View Availability &amp; Details</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Hospital Doctors Directory (Public Fields Only) */}
        {isHospital && store.doctors.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <Stethoscope className="w-5 h-5" style={{ color: primaryColor }} />
                OPD Doctors Directory
              </h2>
              <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
                Doctor Personal Mobile &amp; Home Address Protected
              </span>
            </div>
            <div
              className={
                store.newArrivals.length === 1
                  ? "grid grid-cols-1 max-w-xl gap-4"
                  : "grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              }
            >
              {store.doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{doc.name}</h3>
                      <p className="text-xs font-semibold" style={{ color: primaryColor }}>
                        {doc.degree}
                      </p>
                    </div>
                    <span className="text-xs font-extrabold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg">
                      {doc.fees}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600">{doc.department}</div>
                  <div className="text-xs font-semibold text-slate-700 pt-1 border-t border-slate-100">
                    OPD: {doc.opdTiming}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Medicine Brands / PTR & PTC Catalog */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                {isHospital
                  ? "Hospital Pharmacy PTR / PTC & Stock List"
                  : isWholesale
                    ? "Wholesale B2B Multi-Brand Catalog"
                    : "Available Medicine Brands & Stock"}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Last Updated: {store.latestStock.updatedAt} &bull; Showing {filteredBrands.length} items
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search brand or salt..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm outline-none focus:border-slate-500"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "ALL" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3">Brand / Medicine</th>
                  <th className="px-5 py-3">Generic Salt</th>
                  <th className="px-5 py-3">Manufacturer</th>
                  {(isHospital || isWholesale) && <th className="px-5 py-3">PTR</th>}
                  <th className="px-5 py-3">{isHospital ? "PTC (MRP)" : "MRP"}</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {filteredBrands.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                      No matching medicines found. Upload stock via Store Admin Excel import.
                    </td>
                  </tr>
                ) : (
                  filteredBrands.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3">
                        <div className="font-bold text-slate-900">{b.medicineName}</div>
                        <div className="text-[11px] text-slate-500">{b.category}</div>
                      </td>
                      <td className="px-5 py-3 text-slate-600">{b.genericSalt}</td>
                      <td className="px-5 py-3 text-slate-600">{b.manufacturer}</td>
                      {(isHospital || isWholesale) && (
                        <td className="px-5 py-3 font-semibold text-amber-700">₹{b.ptr.toFixed(2)}</td>
                      )}
                      <td className="px-5 py-3 font-bold text-slate-900">₹{b.ptc.toFixed(2)}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            b.inStock
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-rose-50 text-rose-700 border border-rose-200"
                          }`}
                        >
                          {b.inStock ? "In Stock" : "Out of Stock"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Gallery + Address & Contact Grid */}
        <section className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            {!isClassic && store.gallery.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-extrabold text-slate-900 text-lg">Store &amp; Facility Gallery</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {store.gallery.map((g) => (
                    <div
                      key={g.id}
                      className="rounded-xl p-4 border border-slate-200 bg-slate-50 space-y-1"
                    >
                      <div
                        style={{ color: primaryColor }}
                        className="text-xs font-extrabold uppercase tracking-wide"
                      >
                        Verified Photo Slot
                      </div>
                      <div className="font-bold text-sm text-slate-900">{g.title}</div>
                      <div className="text-xs text-slate-500">{g.caption}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
              <h3 className="font-extrabold text-slate-900 text-lg">Address &amp; Google Maps</h3>
              <p className="text-sm text-slate-600">{store.location.address}</p>
              <p className="text-xs text-slate-500">
                Phone: {store.contactPhone} &bull; Email: {store.contactEmail}
              </p>
              <a
                href={store.location.googleMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: primaryColor }}
                className="inline-flex items-center gap-2 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm hover:opacity-95 transition"
              >
                <MapPin className="w-4 h-4" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <TenantContactBox
              subdomain={store.subdomain}
              storeName={store.storeName}
              primaryColor={primaryColor}
            />
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <strong className="text-white">{store.storeName}</strong> &bull; DL: {store.drugLicenseNo}
          </div>
          <div className="flex items-center gap-4">
            <Link href={qrHref} className="hover:text-white underline">
              Printable A4 QR
            </Link>
            <Link href={adminHref} className="hover:text-white underline">
              Store Admin
            </Link>
            <Link href="/" className="text-teal-400 hover:text-teal-300 font-semibold">
              Powered by upmeds.in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
