"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  FileSpreadsheet,
  MapPin,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import type { PublicTenantStore } from "@/types/tenant";
import { resolveGalleryImage } from "@/config/themes";
import { TenantContactBox } from "@/components/tenant/TenantContactBox";
import { TenantDoctorPortfolioView } from "@/components/tenant/TenantDoctorPortfolioView";
import { TenantShell } from "@/components/tenant/TenantShell";
import { TenantShopView } from "@/components/tenant/TenantShopView";
import { TenantStockView } from "@/components/tenant/TenantStockView";

export function TenantStorefront({
  store,
  basePath,
}: {
  store: PublicTenantStore;
  basePath: string;
}) {
  const { primaryColor, accentColor, template, tagline } = store.theme;
  const isHospital =
    template === "hospital-care" || store.billing.planType === "HOSPITAL_PHARMACY";
  const isDoctorPortfolio =
    (template === "doctor-portfolio" || store.billing.planType === "DOCTOR_PORTFOLIO") &&
    Boolean(store.doctorPortfolio?.enabled);
  const isClassic = template === "retail-classic";
  const hostLabel = store.customDomain || `${store.subdomain}.upmeds.in`;

  if (isDoctorPortfolio) {
    return (
      <TenantShell store={store} basePath={basePath} activePage="home">
        <TenantDoctorPortfolioView store={store} basePath={basePath} />
      </TenantShell>
    );
  }

  const linkTo = (sub: string) => (basePath ? `${basePath}/${sub}` : `/${sub}`);

  const previewArrivals = store.newArrivals.slice(0, 3);
  const previewDoctors = store.doctors.slice(0, 3);
  const previewGallery = store.gallery.slice(0, 2);
  const hospitalOps = isHospital
    ? {
        is24x7Pharmacy: store.hospitalOps?.is24x7Pharmacy ?? true,
        emergencyPhone: store.hospitalOps?.emergencyPhone || store.contactPhone,
        dutyPharmacistDesk:
          store.hospitalOps?.dutyPharmacistDesk ||
          `24x7 IPD & Emergency Counter • Reg: ${store.pharmacist.regNo}`,
        tpaPanels:
          store.hospitalOps?.tpaPanels && store.hospitalOps.tpaPanels.length > 0
            ? store.hospitalOps.tpaPanels
            : [
                "Ayushman Bharat (PM-JAY)",
                "CGHS",
                "ECHS",
                "Star Health",
                "HDFC ERGO",
                "ICICI Lombard",
              ],
      }
    : null;

  return (
    <TenantShell store={store} basePath={basePath} activePage="home">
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
                style={
                  isClassic
                    ? { backgroundColor: `${primaryColor}15`, color: primaryColor }
                    : undefined
                }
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

            <p
              className={`text-sm sm:text-base max-w-2xl ${
                isClassic ? "text-slate-600" : "text-slate-200"
              }`}
            >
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
                href={linkTo("qr")}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
                  isClassic
                    ? "border-slate-300 text-slate-800 hover:bg-slate-100"
                    : "border-white/30 text-white hover:bg-white/10"
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>Print Counter QR Poster</span>
              </Link>
              {store.billing?.ecommerceEnabled && (
                <Link
                  href={linkTo("shop")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order Online</span>
                </Link>
              )}
            </div>
          </div>

          {/* Compliance Identity Card */}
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

            <Link
              href={linkTo("stock")}
              className="bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-xl p-3 flex items-center justify-between gap-2 text-xs transition"
            >
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-700 shrink-0" />
                <div>
                  <div className="font-bold text-emerald-950">Weekly Stock Updated</div>
                  <div className="text-[11px] text-emerald-800">
                    {store.latestStock.updatedAt} &bull;{" "}
                    {store.latestStock.totalItems || store.brands.length} SKUs
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase bg-emerald-600 text-white px-2.5 py-1 rounded-full">
                <span>View Stock</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>

            {isHospital && hospitalOps && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-extrabold text-rose-900">
                    {hospitalOps.is24x7Pharmacy
                      ? "24×7 IPD & Emergency Pharmacy Open"
                      : "Hospital OPD/IPD Dispensing Desk"}
                  </div>
                  <div className="text-[11px] text-rose-800">{hospitalOps.dutyPharmacistDesk}</div>
                </div>
                <a
                  href={`tel:${hospitalOps.emergencyPhone.replace(/[^\d+]/g, "")}`}
                  className="font-extrabold text-[11px] bg-rose-700 hover:bg-rose-800 text-white px-3 py-1.5 rounded-lg"
                >
                  Emergency: {hospitalOps.emergencyPhone}
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Hospital Cashless & TPA Empanelment Panels */}
        {isHospital && hospitalOps && hospitalOps.tpaPanels.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-rose-800">
                Cashless Insurance, Govt Panels &amp; Empanelments
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Approved IPD / OPD TPA panels &amp; emergency desk support available at {store.storeName}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {hospitalOps.tpaPanels.map((panel) => (
                <span
                  key={panel}
                  className="text-xs font-bold bg-slate-50 text-slate-800 border border-slate-200 px-3 py-1.5 rounded-full"
                >
                  {panel}
                </span>
              ))}
            </div>
          </section>
        )}
        {/* New Brand Arrivals Preview + View More */}
        {previewArrivals.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                New Brand Arrivals (Auto-SEO Pages)
              </h2>
              <Link
                href={linkTo("brands")}
                style={{ color: primaryColor }}
                className="inline-flex items-center gap-1 text-xs font-extrabold hover:underline"
              >
                <span>View More ({store.newArrivals.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div
              className={
                previewArrivals.length === 1
                  ? "grid grid-cols-1 max-w-xl gap-4"
                  : "grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              }
            >
              {previewArrivals.map((item) => (
                <Link
                  key={item.id}
                  href={linkTo(`brands/${item.slug}`)}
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
                  <div
                    className="text-xs font-bold flex items-center gap-1"
                    style={{ color: primaryColor }}
                  >
                    <span>View Availability &amp; Details</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Hospital Doctors Directory Preview + View More */}
        {isHospital && previewDoctors.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Stethoscope className="w-5 h-5" style={{ color: primaryColor }} />
                  OPD Doctors Directory
                </h2>
                <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
                  Doctor Personal Mobile &amp; Home Address Protected
                </span>
              </div>
              <Link
                href={linkTo("doctors")}
                style={{ color: primaryColor }}
                className="inline-flex items-center gap-1 text-xs font-extrabold hover:underline"
              >
                <span>View All Doctors ({store.doctors.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {store.doctorPortfolio?.enabled && (
                <Link
                  href={linkTo("portfolio")}
                  style={{ color: primaryColor }}
                  className="inline-flex items-center gap-1 text-xs font-extrabold hover:underline"
                >
                  <span>Full Doctor Portfolio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {previewDoctors.map((doc) => (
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

        {/* Optional Super-Admin Enabled Online Order Shop Preview */}
        <TenantShopView store={store} basePath={basePath} previewLimit={4} />

        {/* Medicine Brands / PTR & PTC Compact Preview + View More */}
        <TenantStockView store={store} basePath={basePath} previewLimit={5} />

        {/* Gallery Preview + Address & Contact Grid */}
        <section className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            {previewGallery.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-extrabold text-slate-900 text-lg">
                    Store &amp; Facility Gallery
                  </h3>
                  <Link
                    href={linkTo("gallery")}
                    style={{ color: primaryColor }}
                    className="inline-flex items-center gap-1 text-xs font-extrabold hover:underline"
                  >
                    <span>View All Photos ({store.gallery.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {previewGallery.map((g, idx) => (
                    <Link
                      key={g.id}
                      href={linkTo("gallery")}
                      className="group rounded-xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-slate-400 transition flex flex-col"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200 relative">
                        <img
                          src={resolveGalleryImage(g.imageUrl, idx, isHospital)}
                          alt={g.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <span
                          style={{ backgroundColor: primaryColor }}
                          className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wide text-white px-2 py-0.5 rounded-full shadow-sm"
                        >
                          Verified Photo
                        </span>
                      </div>
                      <div className="p-3.5 space-y-1">
                        <div className="font-bold text-sm text-slate-900">{g.title}</div>
                        <div className="text-xs text-slate-500">{g.caption}</div>
                      </div>
                    </Link>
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
              <div className="flex flex-wrap gap-2">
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
                <Link
                  href={linkTo("gallery")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <span>Full Gallery &amp; Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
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
    </TenantShell>
  );
}
