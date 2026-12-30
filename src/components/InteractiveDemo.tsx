"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, QrCode, Store, ShieldCheck, FileSpreadsheet, Sparkles, ExternalLink } from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { copy } from "@/data/translations";

type DemoTab = "retail" | "hospital" | "qr";

export function InteractiveDemo() {
  const { lang } = useAppContext();
  const [tab, setTab] = useState<DemoTab>("retail");
  const t = copy[lang];

  return (
    <section id="demo" className="scroll-mt-20 py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
            {t.demoTag}
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slatebrand">
            {t.demoTitle}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">{t.demoDesc}</p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setTab("retail")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition border ${
              tab === "retail"
                ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <Store className="w-4 h-4" />
            {lang === "hi" ? "रिटेल मेडिकल स्टोर" : "Retail Medical Store"}
          </button>

          <button
            type="button"
            onClick={() => setTab("hospital")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition border ${
              tab === "hospital"
                ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <Building2 className="w-4 h-4" />
            {lang === "hi" ? "अस्पताल (PTR/PTC व डॉक्टर्स)" : "Hospital (PTR/PTC & Doctors)"}
          </button>

          <button
            type="button"
            onClick={() => setTab("qr")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition border ${
              tab === "qr"
                ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <QrCode className="w-4 h-4" />
            {lang === "hi" ? "A4 काउंटर QR पोस्टर" : "Printable A4 QR Poster"}
          </button>
        </div>

        {/* Browser Preview Shell */}
        <div className="bg-slatebrand rounded-2xl border border-slate-700 shadow-2xl overflow-hidden max-w-5xl mx-auto">
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-700 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <span className="text-xs font-mono text-brand-100 bg-slate-800 px-3 py-1 rounded-lg truncate">
              {tab === "retail" && "https://sharmamedical.upmeds.in"}
              {tab === "hospital" && "https://jeevandhara.upmeds.in"}
              {tab === "qr" && "https://sharmamedical.upmeds.in/qr-poster.pdf"}
            </span>
            <span className="text-[11px] font-semibold text-emerald-400 hidden sm:inline">
              HTTPS • Sample Tenant
            </span>
          </div>

          {tab === "retail" && (
            <div className="p-6 sm:p-8 text-white grid md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-700 flex items-center justify-center font-extrabold text-lg">
                    Rx
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Sharma Medical &amp; Surgical Store</h3>
                    <p className="text-xs text-slate-300">
                      DL: UP-LKO-20B-123456 &bull; 21B-123457 &bull; Aminabad, Lucknow
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3.5">
                    <div className="text-slate-400 mb-1">
                      {lang === "hi" ? "स्टोर मालिक (Proprietor)" : "Store Owner (Proprietor)"}
                    </div>
                    <div className="font-bold text-white">Ramesh Kumar Sharma</div>
                    <div className="text-[11px] text-brand-500 mt-1">Photo Verified on Public Page</div>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3.5">
                    <div className="text-slate-400 mb-1">
                      {lang === "hi" ? "रजिस्टर्ड फार्मासिस्ट" : "Registered Pharmacist"}
                    </div>
                    <div className="font-bold text-white">Ankit Verma (B.Pharm)</div>
                    <div className="text-[11px] text-emerald-400 mt-1">UPPC Reg: 784512 &bull; Active</div>
                  </div>
                </div>

                <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-4">
                  <div className="flex items-center justify-between text-xs mb-2.5">
                    <span className="font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      {lang === "hi" ? "नए ब्रांड अराइवल (Auto-SEO)" : "New Brand Arrivals (Auto-SEO)"}
                    </span>
                    <span className="text-[11px] text-slate-400">/brands/[slug]</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-brand-900/80 border border-brand-700 px-2.5 py-1 rounded-lg">
                      <span className="text-amber-300 font-bold mr-1">NEW</span> Dolo 650 Strip
                    </span>
                    <span className="bg-brand-900/80 border border-brand-700 px-2.5 py-1 rounded-lg">
                      <span className="text-amber-300 font-bold mr-1">NEW</span> Volini Duo Gel
                    </span>
                    <span className="bg-brand-900/80 border border-brand-700 px-2.5 py-1 rounded-lg">
                      <span className="text-amber-300 font-bold mr-1">NEW</span> Pan-D Capsule
                    </span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 bg-slate-800/70 border border-slate-700 rounded-xl p-4 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                    {lang === "hi" ? "साप्ताहिक स्टॉक व Excel ब्रांड" : "Weekly Stock & Excel Brands"}
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                    Updated Today
                  </span>
                </div>
                <div className="divide-y divide-slate-700 text-slate-200">
                  <div className="py-2 flex justify-between">
                    <span>Augmentin 625 Duo</span>
                    <span className="text-emerald-400 font-semibold">In Stock</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span>Telma 40 Tablet</span>
                    <span className="text-emerald-400 font-semibold">In Stock</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span>Lantus Solostar Pen (2°C–8°C)</span>
                    <span className="text-emerald-400 font-semibold">Cold Chain</span>
                  </div>
                </div>
                <div className="pt-1 text-[11px] text-slate-400">
                  Uploaded via Admin Excel (.xlsx/.csv) &bull; Instant Public Search
                </div>
              </div>
            </div>
          )}

          {tab === "hospital" && (
            <div className="p-6 sm:p-8 text-white space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-lg">Jeevan Dhara Multi-Specialty Hospital &amp; Pharmacy</h3>
                  <p className="text-xs text-slate-300">
                    IPD/OPD Pharmacy PTR &amp; PTC Transparency + Privacy-Protected Doctors Directory
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Doctor Phone &amp; Home Address Hidden From Public
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-brand-500 uppercase tracking-wider text-[11px]">
                    {lang === "hi" ? "पब्लिक डॉक्टर्स डायरेक्टरी" : "Public Doctors Directory"}
                  </div>
                  <div className="p-3 bg-slate-900/70 rounded-lg border border-slate-700/80 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-sm">Dr. Arvind Mishra</p>
                      <p className="text-slate-300">MD (General Medicine) &bull; 10 AM – 2 PM</p>
                      <p className="text-[11px] text-emerald-400 mt-0.5">OPD Fee: ₹500</p>
                    </div>
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">
                      Private No. Locked
                    </span>
                  </div>
                  <div className="p-3 bg-slate-900/70 rounded-lg border border-slate-700/80 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-sm">Dr. Neha Gupta</p>
                      <p className="text-slate-300">MS (Obs &amp; Gynae) &bull; 4 PM – 7 PM</p>
                      <p className="text-[11px] text-emerald-400 mt-0.5">OPD Fee: ₹600</p>
                    </div>
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">
                      Private No. Locked
                    </span>
                  </div>
                </div>

                <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 overflow-x-auto">
                  <div className="font-bold text-rose-400 uppercase tracking-wider text-[11px] mb-2">
                    {lang === "hi" ? "अस्पताल फार्मेसी PTR / PTC टेबल" : "Hospital Pharmacy PTR / PTC Table"}
                  </div>
                  <table className="w-full text-left text-xs">
                    <thead className="text-slate-400 border-b border-slate-700">
                      <tr>
                        <th className="py-1.5 pr-2">Brand / Generic Salt</th>
                        <th className="py-1.5 pr-2">Mfr</th>
                        <th className="py-1.5 pr-2">PTR</th>
                        <th className="py-1.5">PTC (MRP)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/70">
                      <tr>
                        <td className="py-2 pr-2">Monocef 1g Inj (Ceftriaxone)</td>
                        <td className="py-2 pr-2 text-slate-300">Aristo</td>
                        <td className="py-2 pr-2 text-amber-300">₹48.20</td>
                        <td className="py-2 font-bold text-emerald-400">₹67.50</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-2">Pantocid IV (Pantoprazole)</td>
                        <td className="py-2 pr-2 text-slate-300">Sun Pharma</td>
                        <td className="py-2 pr-2 text-amber-300">₹38.40</td>
                        <td className="py-2 font-bold text-emerald-400">₹54.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {tab === "qr" && (
            <div className="p-6 sm:p-10 bg-slate-900 flex justify-center">
              <div className="bg-white text-slatebrand rounded-xl p-6 sm:p-8 max-w-md w-full text-center shadow-xl border-4 border-brand-700 space-y-3">
                <div className="inline-block bg-brand-700 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  UP FSDA Compliant Counter Display
                </div>
                <h3 className="text-xl font-extrabold">SHARMA MEDICAL STORE</h3>
                <p className="text-xs font-semibold text-slate-600">
                  DL No: UP-LKO-20B-123456 &bull; Pharmacist Reg: 784512
                </p>
                <div className="mx-auto w-36 h-36 rounded-xl border-2 border-slate-300 bg-slate-50 flex flex-col items-center justify-center">
                  <QrCode className="w-24 h-24 text-slatebrand" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold text-brand-700">
                  {lang === "hi"
                    ? "स्टॉक लिस्ट, लाइसेंस व फार्मासिस्ट विवरण देखने के लिए स्कैन करें"
                    : "Scan to View Weekly Stock, Drug License & Pharmacist Details"}
                </p>
                <div className="bg-slate-100 rounded-lg py-1.5 px-3 text-xs font-mono font-bold text-slate-700">
                  sharmamedical.upmeds.in
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Multi-Subdomain & Multi-Theme Launcher */}
        <div className="mt-8 max-w-5xl mx-auto bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs sm:text-sm">
            <div className="font-extrabold text-slatebrand">
              {lang === "hi"
                ? "लाइव मल्टी-सबडोमेन व अलग-अलग थीम डेमो खोलें:"
                : "Explore Live Multi-Subdomain Portals & Themes:"}
            </div>
            <div className="text-slate-500 text-xs mt-0.5">
              {lang === "hi"
                ? "हर स्टोर का अपना अलग टेम्पलेट, रंग और डेटा आइसोलेशन है।"
                : "Each subdomain runs inside the same app with its own template, colors, and isolated admin."}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <Link
              href="/sites/sharmamedical"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100"
            >
              <span>sharmamedical (Teal)</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <Link
              href="/sites/vermaclinic"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100"
            >
              <span>vermaclinic (Blue)</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <Link
              href="/sites/birhanadistributors"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
            >
              <span>birhanadistributors (B2B)</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <Link
              href="/sites/jeevandhara"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100"
            >
              <span>jeevandhara (Hospital)</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <Link
              href="/super-admin"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slatebrand text-white hover:bg-slate-800"
            >
              <span>Super Admin</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
