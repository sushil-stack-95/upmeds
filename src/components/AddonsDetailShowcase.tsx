"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  MessageCircle,
  QrCode,
  Search,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { getWhatsAppUrl } from "@/config/site";
import { optionalAddOns } from "@/data/pricing";
import { ContactForm } from "@/components/ContactForm";

const ADDON_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "seo-foundation-setup": Search,
  "annual-seo-maintenance": TrendingUp,
  "custom-domain-upgrade": Globe,
  "multi-branch-expansion": Building2,
  "managed-weekly-stock": FileSpreadsheet,
  "acrylic-qr-standee": QrCode,
  "ecommerce-online-ordering": ShoppingBag,
  "doctor-portfolio-website": Stethoscope,
};

export function AddonsDetailShowcase() {
  const { lang } = useAppContext();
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
            <Link href="/pricing" className="hover:text-white">
              Pricing
            </Link>
            <span>/</span>
            <span className="text-brand-500">Growth, SEO &amp; Optional Add-Ons</span>
          </nav>

          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200 bg-amber-900/50 border border-amber-600/40 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            {isHi
              ? "फार्मेसी, अस्पताल व डॉक्टर ग्रोथ मॉड्यूल्स"
              : "Pharmacy, Hospital & Doctor Growth Modules"}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight max-w-4xl">
            {isHi
              ? "Optional Growth, SEO, E-Commerce & Doctor Portfolio Add-Ons — पूरा विवरण"
              : "Optional Growth, SEO, Counter QR, E-Commerce & Doctor Portfolio Add-Ons"}
          </h1>

          <p className="text-slate-300 max-w-3xl text-base leading-relaxed">
            {isHi
              ? "हर मेडिकल स्टोर, होलसेल एजेंसी, अस्पताल और डॉक्टर अपनी जरूरत के अनुसार इन वैकल्पिक सेवाओं को जोड़ सकते हैं — SEO सेटअप, कस्टम .in/.com डोमेन, साप्ताहिक स्टॉक अपलोड, ऑनलाइन ऑर्डर (MySQL ACID) और डॉक्टर पोर्टफोलियो।"
              : "Explore full deliverables, pricing, live demos, and use-cases for every optional add-on module — from Google SEO setup and Custom .in/.com Domains to Managed Stock Uploads, E-Commerce Ordering (MySQL ACID), and Doctor Portfolios."}
          </p>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {optionalAddOns.map((addon) => (
              <a
                key={addon.slug}
                href={`#${addon.slug}`}
                className="text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 px-3 py-1.5 rounded-full transition"
              >
                {isHi ? addon.titleHi : addon.titleEn}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Add-On Sections */}
      <section className="py-14 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {optionalAddOns.map((addon, idx) => {
            const Icon = ADDON_ICONS[addon.slug] || Sparkles;
            const highlights = isHi ? addon.highlightsHi : addon.highlightsEn;
            const waText = `Hi, I want details / activation for "${addon.titleEn}" (${addon.priceEn}) on upmeds.in.`;

            return (
              <article
                key={addon.slug}
                id={addon.slug}
                className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 border border-brand-100 flex items-center justify-center font-extrabold text-xs">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                      #{idx + 1} &bull; {isHi ? addon.badgeHi : addon.badgeEn}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slatebrand">
                      {isHi ? addon.titleHi : addon.titleEn}
                    </h2>
                    <p className="text-sm font-extrabold text-brand-700 mt-1">
                      {isHi ? addon.priceHi : addon.priceEn}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isHi ? addon.descHi : addon.descEn}
                  </p>

                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      {isHi ? "क्या-क्या शामिल है:" : "What's Included:"}
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                      {highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 bg-slate-50 border border-slate-200/80 rounded-xl p-3"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      {isHi ? "किसके लिए सबसे उपयुक्त" : "Best Recommended For"}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-1 leading-relaxed">
                      {isHi ? addon.bestForHi : addon.bestForEn}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200">
                    <a
                      href={getWhatsAppUrl(waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow-sm transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{isHi ? "WhatsApp पर एक्टिवेट करें" : "Request Add-On on WhatsApp"}</span>
                    </a>

                    {addon.demoHref && (
                      <Link
                        href={addon.demoHref}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition"
                      >
                        <span>{isHi ? addon.demoLabelHi : addon.demoLabelEn}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    <Link
                      href="/register"
                      className="w-full inline-flex items-center justify-center gap-1 text-xs font-bold text-brand-700 hover:underline py-1.5"
                    >
                      <span>{isHi ? "नया सबडोमेन रजिस्टर करें" : "Register New Portal"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Inquiry Form */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
