"use client";

import React from "react";
import Link from "next/link";
import {
  Award,
  BadgeCheck,
  Building2,
  Clock,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Image as ImageIcon,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { PublicTenantStore } from "@/types/tenant";
import { TenantContactBox } from "@/components/tenant/TenantContactBox";

export function TenantDoctorPortfolioView({
  store,
  basePath,
}: {
  store: PublicTenantStore;
  basePath: string;
}) {
  const portfolio = store.doctorPortfolio;
  if (!portfolio || !portfolio.enabled) {
    return null;
  }

  const { primaryColor, accentColor } = store.theme;
  const linkTo = (sub: string) => (basePath ? `${basePath}/${sub}` : `/${sub}`);
  const firstLocation = portfolio.practiceLocations[0];
  const waNumber = (store.whatsappNumber || firstLocation?.clinicContactNumber || "").replace(
    /[^\d]/g,
    ""
  );
  const waHref = waNumber
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent(
        `Hello Dr. ${portfolio.fullName.replace(/^Dr\.?\s*/i, "")}, I would like to book an OPD appointment.`
      )}`
    : "";

  const initials = portfolio.fullName
    .replace(/^Dr\.?\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");

  return (
    <div>
      {/* Doctor Hero Section */}
      <section
        style={{ background: `linear-gradient(135deg, ${primaryColor} 0%, #0f172a 100%)` }}
        className="text-white py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 border border-white/20 px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Doctor Portfolio &bull; {portfolio.registrationNo || store.city}</span>
              </span>
              {portfolio.experienceYears && (
                <span className="text-xs font-bold bg-black/25 text-emerald-300 px-3 py-1 rounded-full">
                  {portfolio.experienceYears}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              {portfolio.fullName}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-sky-100">
              {portfolio.designation}
              {portfolio.specialty ? ` — ${portfolio.specialty}` : ""}
            </p>
            {portfolio.bio && (
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {portfolio.bio}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm shadow transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book OPD via WhatsApp</span>
                </a>
              )}
              {firstLocation?.clinicContactNumber && (
                <a
                  href={`tel:${firstLocation.clinicContactNumber.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold px-5 py-3 rounded-xl text-xs sm:text-sm shadow transition"
                >
                  <Phone className="w-4 h-4" />
                  <span>Clinic: {firstLocation.clinicContactNumber}</span>
                </a>
              )}
              <Link
                href={linkTo("qr")}
                className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-bold px-4 py-3 rounded-xl text-xs sm:text-sm transition"
              >
                <QrCode className="w-4 h-4" />
                <span>Clinic QR Poster</span>
              </Link>
              <Link
                href={linkTo("admin")}
                className="inline-flex items-center gap-2 border border-white/25 bg-black/20 hover:bg-black/35 text-sky-100 font-bold px-4 py-3 rounded-xl text-xs sm:text-sm transition"
              >
                <span>Update Profile / Login</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Portrait + Quick Snapshot Card */}
          <div className="lg:col-span-4">
            <div className="bg-white text-slate-800 rounded-2xl p-5 shadow-2xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-4">
                {portfolio.photoUrl ? (
                  <img
                    src={portfolio.photoUrl}
                    alt={portfolio.fullName}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-200 shrink-0"
                  />
                ) : (
                  <div
                    style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                    className="w-20 h-20 rounded-2xl flex items-center justify-center font-extrabold text-2xl shrink-0"
                  >
                    {initials || <Stethoscope className="w-8 h-8" />}
                  </div>
                )}
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">
                    Medical Registration
                  </div>
                  <div className="font-extrabold text-slate-900 text-sm">
                    {portfolio.registrationNo || "Verified Practitioner"}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-600 mt-1">
                    <Languages className="w-3.5 h-3.5" style={{ color: accentColor }} />
                    <span>{portfolio.languages || "English, Hindi"}</span>
                  </div>
                </div>
              </div>

              {portfolio.specializations.length > 0 && (
                <div className="pt-3 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-2">
                    Clinical Focus
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {portfolio.specializations.map((spec) => (
                      <span
                        key={spec}
                        style={{ backgroundColor: `${primaryColor}12`, color: primaryColor }}
                        className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 font-semibold flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Doctor personal mobile &amp; home address protected</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Practice Locations (Hospitals & Clinics + Timings + Clinic Phone) */}
        {portfolio.practiceLocations.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Building2 className="w-6 h-6" style={{ color: primaryColor }} />
              <span>Hospital &amp; Clinic OPD Timings</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {portfolio.practiceLocations.map((loc) => (
                <div
                  key={loc.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                        className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full"
                      >
                        {loc.placeType === "HOSPITAL" ? "Hospital Attachment" : "Private Clinic"}
                      </span>
                      <h3 className="font-extrabold text-lg text-slate-900 mt-2">{loc.name}</h3>
                      {loc.departmentOrRole && (
                        <p className="text-xs font-semibold text-slate-500">
                          {loc.departmentOrRole}
                        </p>
                      )}
                    </div>
                    {loc.consultationFee && (
                      <span className="text-sm font-extrabold bg-slate-100 text-slate-900 px-3 py-1 rounded-xl">
                        {loc.consultationFee}
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-slate-600 flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                    <span>
                      {loc.address}
                      {loc.city ? `, ${loc.city}` : ""}
                    </span>
                  </div>

                  <div className="text-xs font-bold text-slate-800 flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                    <Clock className="w-4 h-4 shrink-0" style={{ color: primaryColor }} />
                    <span>OPD Timing: {loc.opdTiming}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {loc.clinicContactNumber && (
                      <a
                        href={`tel:${loc.clinicContactNumber.replace(/\s+/g, "")}`}
                        style={{ backgroundColor: primaryColor }}
                        className="inline-flex items-center gap-1.5 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Clinic Contact: {loc.clinicContactNumber}</span>
                      </a>
                    )}
                    {loc.googleMapUrl && (
                      <a
                        href={loc.googleMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Directions</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Academic Degrees */}
        {portfolio.degrees.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <GraduationCap className="w-6 h-6" style={{ color: primaryColor }} />
              <span>Medical Degrees &amp; Education</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {portfolio.degrees.map((deg) => (
                <div
                  key={deg.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-base text-slate-900">{deg.title}</span>
                      {deg.year && (
                        <span className="text-xs font-mono font-bold bg-slate-100 px-2.5 py-0.5 rounded-lg text-slate-700">
                          {deg.year}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-slate-600 mt-1">{deg.issuer}</div>
                    {deg.description && (
                      <p className="text-xs text-slate-500 mt-1.5">{deg.description}</p>
                    )}
                  </div>
                  {deg.fileUrl && (
                    <a
                      href={deg.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: primaryColor }}
                      className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                    >
                      <FileCheck2 className="w-3.5 h-3.5" />
                      <span>View Verified Degree Certificate</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications & Awards */}
        {(portfolio.certifications.length > 0 || portfolio.awards.length > 0) && (
          <section className="grid lg:grid-cols-2 gap-8">
            {portfolio.certifications.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-emerald-700" />
                  <span>Certifications &amp; Fellowships</span>
                </h2>
                <div className="space-y-3">
                  {portfolio.certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-slate-900">{cert.title}</span>
                        {cert.year && (
                          <span className="font-mono font-bold text-slate-500">{cert.year}</span>
                        )}
                      </div>
                      <div className="text-slate-600">{cert.issuer}</div>
                      {cert.description && <div className="text-slate-500">{cert.description}</div>}
                      {cert.fileUrl && (
                        <a
                          href={cert.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: primaryColor }}
                          className="inline-flex items-center gap-1 font-bold underline pt-1"
                        >
                          <span>View Certificate</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {portfolio.awards.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-600" />
                  <span>Awards &amp; Honors</span>
                </h2>
                <div className="space-y-3">
                  {portfolio.awards.map((awd) => (
                    <div
                      key={awd.id}
                      className="rounded-xl border border-amber-200/70 bg-amber-50/40 p-4 space-y-1 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-slate-900">{awd.title}</span>
                        {awd.year && (
                          <span className="font-mono font-bold text-amber-800">{awd.year}</span>
                        )}
                      </div>
                      <div className="text-slate-700 font-semibold">{awd.issuer}</div>
                      {awd.description && <div className="text-slate-600">{awd.description}</div>}
                      {awd.fileUrl && (
                        <a
                          href={awd.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: primaryColor }}
                          className="inline-flex items-center gap-1 font-bold underline pt-1"
                        >
                          <span>View Award Photo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Doctor Gallery (Max 10 Photos) */}
        {portfolio.galleryPhotos.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <ImageIcon className="w-6 h-6" style={{ color: primaryColor }} />
                <span>Clinic &amp; Activity Gallery ({portfolio.galleryPhotos.length}/10)</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {portfolio.galleryPhotos.slice(0, 10).map((g) => (
                <div
                  key={g.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col"
                >
                  <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                    <img src={g.imageUrl} alt={g.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="font-bold text-sm text-slate-900">{g.title}</div>
                    {g.caption && <div className="text-xs text-slate-500">{g.caption}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Appointment Inquiry Form */}
        <section className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-extrabold text-slate-900 text-lg">Primary Consultation Location</h3>
            <p className="text-sm text-slate-600">
              {firstLocation ? `${firstLocation.name} — ${firstLocation.address}` : store.location.address}
            </p>
            <p className="text-xs text-slate-500">
              Clinic Desk Phone: {firstLocation?.clinicContactNumber || store.contactPhone}
            </p>
            <a
              href={firstLocation?.googleMapUrl || store.location.googleMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: primaryColor }}
              className="inline-flex items-center gap-2 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm"
            >
              <MapPin className="w-4 h-4" />
              <span>Open in Google Maps</span>
            </a>
          </div>
          <div className="lg:col-span-7">
            <TenantContactBox
              subdomain={store.subdomain}
              storeName={portfolio.fullName}
              primaryColor={primaryColor}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
