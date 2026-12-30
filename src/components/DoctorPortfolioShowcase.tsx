"use client";

import React from "react";
import Link from "next/link";
import {
  Award,
  Building2,
  Check,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Lock,
  MessageCircle,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { getWhatsAppUrl } from "@/config/site";
import { doctorSubdomainVsCustomRows } from "@/data/pricing";
import { ContactForm } from "@/components/ContactForm";

export function DoctorPortfolioShowcase() {
  const { lang, selectPlanAndScroll } = useAppContext();
  const isHi = lang === "hi";

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-slatebrand text-white py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav
            className="text-xs font-semibold text-slate-400 flex items-center gap-2"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-brand-500">Doctor Portfolio</span>
          </nav>

          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-100 bg-sky-900/80 border border-sky-700 px-3 py-1 rounded-full">
            <Stethoscope className="w-3.5 h-3.5" />
            {isHi
              ? "डॉक्टर गूगल प्रेजेंस • ₹100/माह से कम में लाइव"
              : "Doctor Google Presence • Under ₹100/Month"}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight max-w-4xl">
            {isHi
              ? "हर डॉक्टर के नाम से Google-Ready पोर्टफोलियो वेबसाइट — सिर्फ ₹1,000/वर्ष में!"
              : "Doctor Portfolio Website — Google Search Presence Starting at ₹1,000/Year"}
          </h1>

          <p className="text-slate-300 max-w-3xl text-base leading-relaxed">
            {isHi
              ? "डॉक्टर के नाम से सबडोमेन (drname.upmeds.in या डेडिकेटेड पोर्टफोलियो डोमेन) पर तुरंत लाइव पोर्टफोलियो बनाएं या अपना कस्टम .in / .com डोमेन जोड़ें। इसमें फोटो, मल्टीपल डिग्री, सर्टिफिकेट, अवार्ड्स, अस्पताल व क्लिनिक OPD टाइमिंग + क्लिनिक कॉन्टैक्ट, और अधिकतम 10 गैलरी फोटो शामिल हैं।"
              : "Launch a Google-indexed Doctor Portfolio on drname.upmeds.in (or our dedicated Doctor Portfolio domain) for under ₹100/month, or map your own custom .in / .com domain. Includes photo, multiple degrees, certifications, awards, hospital/clinic OPD timings, clinic phone, and up to 10 gallery photos — while keeping personal mobile, email & home address private."}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/sites/drarvind"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl text-sm shadow transition"
            >
              <span>
                {isHi ? "लाइव डेमो देखें: drarvind.upmeds.in" : "View Live Demo: drarvind.upmeds.in"}
              </span>
              <ExternalLink className="w-4 h-4" />
            </Link>
            <a
              href={getWhatsAppUrl(
                "Hi, mujhe Doctor Portfolio website (₹1,500–₹2,500 setup + ₹1,000/yr) ka demo chahiye"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold px-5 py-3 rounded-xl text-sm shadow transition"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>{isHi ? "WhatsApp पर डेमो बुक करें" : "Book Live Demo on WhatsApp"}</span>
            </a>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-bold px-5 py-3 rounded-xl text-sm transition"
            >
              <span>{isHi ? "अभी रजिस्टर करें" : "Create Portfolio Now"}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Subdomain vs Custom Domain Plans (2-Card Comparison) */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
              {isHi ? "डॉक्टर पोर्टफोलियो प्लान तुलना" : "Doctor Portfolio Pricing Plans"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slatebrand">
              {isHi
                ? "Subdomain Plan vs Custom Domain Plan चुनें"
                : "Choose Subdomain Portfolio vs Custom Domain Portfolio"}
            </h2>
            <p className="text-sm text-slate-600">
              {isHi
                ? "शुरुआती Google प्रेजेंस के लिए लो-कॉस्ट Subdomain प्लान (₹100/माह से कम) या व्यक्तिगत ब्रांडिंग के लिए Custom Domain प्लान।"
                : "Start with our ultra-affordable Subdomain plan for under ₹100/month, or choose a standalone Custom .in / .com Domain."}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Plan 1: Subdomain Budget Plan */}
            <div className="bg-white rounded-2xl border-2 border-brand-600 shadow-lg p-6 sm:p-8 flex flex-col justify-between relative">
              <span className="absolute -top-3 right-6 bg-emerald-600 text-white text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow">
                {isHi ? "अंडर ₹100/माह • सबसे लोकप्रिय" : "Under ₹100/Month • Best Value"}
              </span>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-brand-700 text-xs font-extrabold uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>{isHi ? "प्लान A — सबडोमेन पोर्टफोलियो" : "Plan A — Doctor Subdomain Portfolio"}</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  drname.upmeds.in{" "}
                  <span className="text-xs font-semibold text-slate-500 block mt-0.5">
                    {isHi
                      ? "(या हमारे डेडिकेटेड डॉक्टर पोर्टफोलियो डोमेन पर)"
                      : "(or on our dedicated Doctor Portfolio domain)"}
                  </span>
                </h3>

                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900">₹1,500 – ₹2,500</span>
                    <span className="text-xs font-bold text-slate-600">
                      {isHi ? "वन-टाइम मेकिंग व सेटअप" : "One-Time Making & Setup"}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-emerald-800 pt-1">
                    {isHi
                      ? "वार्षिक चार्ज: ₹1,000 / वर्ष (~₹83 / माह — ₹100 से कम!)"
                      : "Yearly Renewal: ₹1,000 / year (~₹83 / month — Under ₹100/mo!)"}
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
                  {[
                    isHi
                      ? "Google सर्च पर डॉक्टर के नाम से तुरंत पहचान (Physician Schema + Sitemap)"
                      : "Instant Google presence in Doctor's name (Physician Schema + Auto-Sitemap)",
                    isHi
                      ? "प्रोफाइल फोटो, बायो, अनुभव व NMC/काउंसिल रजिस्ट्रेशन"
                      : "Profile photo, bio, experience & NMC / State Council Reg No",
                    isHi
                      ? "मल्टीपल डिग्री, सर्टिफिकेट व अवार्ड अपलोड (JPG/PDF)"
                      : "Multiple Degrees, Certifications & Awards upload (JPG/PDF)",
                    isHi
                      ? "अस्पताल व क्लिनिक OPD टाइमिंग, फीस, मैप और क्लिनिक फोन"
                      : "All Hospitals & Clinics sitting schedule, Map & Clinic Contact",
                    isHi
                      ? "अधिकतम 10 क्लिनिक गैलरी फोटो + प्रिंटेबल QR पोस्टर"
                      : "Up to 10 clinic gallery photos + Printable Clinic QR Poster",
                    isHi
                      ? "पर्सनल नंबर, ईमेल व घर का पता पब्लिक से 100% सुरक्षित"
                      : "Personal email, mobile & permanent address 100% Admin-Private",
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => selectPlanAndScroll("Doctor Portfolio Website")}
                  className="flex-1 bg-brand-700 hover:bg-brand-800 text-white font-bold py-3 px-4 rounded-xl text-sm shadow cursor-pointer"
                >
                  {isHi ? "Subdomain Plan बुक करें" : "Choose Subdomain Plan"}
                </button>
                <Link
                  href="/sites/drarvind"
                  className="px-4 py-3 rounded-xl border border-slate-300 text-slate-800 font-bold text-sm hover:bg-slate-50"
                >
                  {isHi ? "डेमो देखें" : "Live Demo"}
                </Link>
              </div>
            </div>

            {/* Plan 2: Custom Domain Brand Plan */}
            <div className="bg-slatebrand text-white rounded-2xl border border-slate-700 shadow-lg p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-brand-500 text-xs font-extrabold uppercase">
                  <Globe className="w-4 h-4" />
                  <span>{isHi ? "प्लान B — कस्टम डोमेन ब्रांड" : "Plan B — Standalone Custom Domain"}</span>
                </div>
                <h3 className="text-xl font-extrabold text-white">
                  www.drname.in / .com{" "}
                  <span className="text-xs font-semibold text-slate-400 block mt-0.5">
                    {isHi
                      ? "(डॉक्टर का खुद का पर्सनल .in या .com डोमेन)"
                      : "(Dedicated personal .in or .com domain for your practice)"}
                  </span>
                </h3>

                <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-4 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-brand-500">₹4,000 – ₹6,000</span>
                    <span className="text-xs font-bold text-slate-300">
                      {isHi ? "वन-टाइम सेटअप + कस्टम DNS/SSL" : "One-Time Setup + Domain DNS/SSL"}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-emerald-400 pt-1">
                    {isHi
                      ? "वार्षिक रिन्यूअल: ₹3,000 – ₹3,500 / वर्ष (डोमेन + सर्वर + लोकल SEO)"
                      : "Yearly Renewal: ₹3,000 – ₹3,500 / year (Domain + Server + Local SEO)"}
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-200 pt-1">
                  {[
                    isHi
                      ? "Subdomain प्लान के सभी फीचर्स + आपका खुद का .in / .com डोमेन"
                      : "Everything in Subdomain Plan + Your own dedicated .in / .com domain",
                    isHi
                      ? "स्वतंत्र डोमेन अथॉरिटी — Google Business Profile से सीधी लिंकिंग"
                      : "Dedicated domain authority & direct Google Business Profile linking",
                    isHi
                      ? "मल्टी-क्लिनिक और शहर-आधारित लोकल SEO कीवर्ड ऑप्टिमाइजेशन"
                      : "City & specialty-targeted Google Search Console & Local SEO setup",
                    isHi
                      ? "प्रोफेशनल ईमेल और कस्टम डोमेन SSL सर्टिफिकेट शामिल"
                      : "Custom domain HTTPS SSL & dedicated VPS isolation included",
                    isHi
                      ? "सबडोमेन से कस्टम डोमेन पर कभी भी 1-क्लिक माइग्रेशन सपोर्ट"
                      : "Priority support + zero-downtime upgrade from subdomain anytime",
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-700 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => selectPlanAndScroll("Doctor Portfolio Website")}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl text-sm shadow cursor-pointer"
                >
                  {isHi ? "Custom Domain चुनें" : "Choose Custom Domain Plan"}
                </button>
              </div>
            </div>
          </div>

          {/* Side-by-Side Comparison Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-slatebrand text-white flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-extrabold text-sm sm:text-base">
                {isHi
                  ? "Subdomain Plan vs Custom Domain Plan — पूरी तुलना (Doctor Demo Pitch Sheet)"
                  : "Doctor Subdomain vs Custom Domain — Complete Comparison"}
              </h3>
              <span className="text-[11px] font-bold bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 px-3 py-1 rounded-full">
                {isHi ? "डेमो दिखाने के लिए तैयार" : "Ready for Doctor Demos"}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3.5 font-extrabold">
                      {isHi ? "फीचर / विवरण" : "Feature"}
                    </th>
                    <th className="px-5 py-3.5 font-extrabold text-brand-700">
                      {isHi ? "Subdomain Plan (₹1,000/yr)" : "Subdomain Plan (₹1,000/yr)"}
                    </th>
                    <th className="px-5 py-3.5 font-extrabold text-slate-900">
                      {isHi ? "Custom Domain Plan (.in/.com)" : "Custom Domain Plan (.in/.com)"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {doctorSubdomainVsCustomRows.map((row) => (
                    <tr key={row.featureEn} className={row.highlight ? "bg-emerald-50/40" : ""}>
                      <td className="px-5 py-3.5 font-bold text-slate-900">
                        {isHi ? row.featureHi : row.featureEn}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-brand-700">
                        {row.subdomainVal}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-slate-700">
                        {row.customDomainVal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: GraduationCap,
              title: "Multiple Degrees & Uploads",
              desc: "Add MBBS, MD, MS, DM, MCh or Fellowship details with institution, passing year, and uploaded degree image or PDF.",
            },
            {
              icon: FileCheck2,
              title: "Verified Certifications",
              desc: "Showcase ACLS, BLS, specialty board fellowships, and medical council credentials with downloadable proof.",
            },
            {
              icon: Award,
              title: "Awards & Recognitions",
              desc: "Highlight medical honors, conferences, and community health awards with event photos.",
            },
            {
              icon: Building2,
              title: "Hospital & Clinic Timings",
              desc: "List every hospital and clinic where the doctor sits — OPD days, timing, consultation fee, and public clinic phone.",
            },
            {
              icon: Lock,
              title: "Personal Contact Protected",
              desc: "Doctor personal email, personal mobile number, and permanent home address remain Admin-private and hidden from public pages.",
            },
            {
              icon: ImageIcon,
              title: "Clinic Gallery (Max 10 Photos)",
              desc: "Upload up to 10 high-resolution clinic chamber, diagnostics, and camp photographs directly from the admin panel.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{item.title}</span>
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
