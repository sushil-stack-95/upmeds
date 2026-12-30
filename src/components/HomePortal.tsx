"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileSpreadsheet,
  Image as ImageIcon,
  MapPin,
  QrCode,
  Search,
  ShieldAlert,
} from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { copy, faqItems } from "@/data/translations";
import { getWhatsAppUrl } from "@/config/site";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { PricingSection } from "@/components/PricingSection";
import { ContactForm } from "@/components/ContactForm";
import { HomeEcosystemSection } from "@/components/EcosystemShowcase";
import { AdSenseSlot } from "@/components/AdSenseSlot";

const featureIcons = [ImageIcon, FileSpreadsheet, Search, ShieldAlert, MapPin, QrCode];

export function HomePortal() {
  const { lang } = useAppContext();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = copy[lang];

  return (
    <main>
      {/* ===================== HERO SECTION ===================== */}
      <section id="top" className="hero-pattern bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-800 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slatebrand leading-[1.15]">
              {t.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.heroSubtitlePre}
              <span className="font-semibold text-brand-700">storename.upmeds.in</span>
              {t.heroSubtitlePost}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={getWhatsAppUrl("Hi, mujhe upmeds.in par apne Medical Store / Hospital ki website banwani hai")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition text-sm sm:text-base"
              >
                <span>{t.heroCtaWa}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slatebrand border border-slate-300 font-bold px-6 py-3.5 rounded-xl shadow-sm transition text-sm sm:text-base"
              >
                {t.heroCtaPricing}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm font-semibold text-slate-600">
              {[t.trustMobile, t.trustHttps, t.trustInspection, t.trustSeo].map((pill) => (
                <span key={pill} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-brand-600 stroke-[2.5]" aria-hidden="true" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-slatebrand rounded-2xl p-5 sm:p-6 text-white shadow-2xl border border-slate-700 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-mono bg-slate-800 px-2.5 py-1 rounded-lg text-brand-100">
                  sharmamedical.upmeds.in
                </span>
              </div>

              <div className="bg-slate-800/80 rounded-xl p-4 flex items-center gap-4 border border-slate-700">
                <div className="w-12 h-12 rounded-xl bg-brand-700 flex items-center justify-center font-extrabold text-lg shrink-0">
                  Rx
                </div>
                <div>
                  <p className="font-bold text-sm sm:text-base">Sharma Medical Store</p>
                  <p className="text-xs text-slate-300">DL: UP-LKO-20B-123456 &bull; Verified</p>
                  <p className="text-[11px] text-emerald-400 font-semibold mt-0.5">
                    {lang === "hi" ? "● फार्मासिस्ट सक्रिय • स्टॉक अपडेटेड" : "● Pharmacist Active • Stock Updated"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-800/70 rounded-xl p-3 border border-slate-700">
                  <p className="text-slate-400 mb-1">
                    {lang === "hi" ? "मेडिसिन ब्रांड्स" : "Medicine Brands"}
                  </p>
                  <p className="font-bold text-white text-sm">Excel Bulk + CRUD</p>
                  <p className="text-[10px] text-brand-500 mt-1">/brands/volini-spray</p>
                </div>
                <div className="bg-slate-800/70 rounded-xl p-3 border border-slate-700">
                  <p className="text-slate-400 mb-1">
                    {lang === "hi" ? "काउंटर QR पोस्टर" : "Counter QR Poster"}
                  </p>
                  <p className="font-bold text-white text-sm">
                    {lang === "hi" ? "प्रिंट-रेडी A4" : "Print-Ready A4"}
                  </p>
                  <p className="text-[10px] text-emerald-400 mt-1">
                    {lang === "hi" ? "स्कैन एवं वेरिफाई" : "Scan & Verify"}
                  </p>
                </div>
              </div>

              <div className="bg-brand-900/60 border border-brand-700/60 rounded-xl p-3 flex items-center justify-between text-xs">
                <span className="text-brand-100 font-semibold">
                  {lang === "hi" ? "अस्पताल मोड: डॉक्टर्स डायरेक्टरी" : "Hospital Mode: Doctors Directory"}
                </span>
                <span className="bg-brand-700 px-2 py-0.5 rounded-md font-bold">
                  {lang === "hi" ? "पब्लिक / प्राइवेट" : "Public / Private"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== UP FSDA NOTICE SECTION ===================== */}
      <section id="notice" className="scroll-mt-20 py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
              {t.noticeTag}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slatebrand">
              {t.noticeTitle}
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">{t.noticeDesc}</p>
            <p className="mt-2 text-xs text-slate-500">
              {t.noticeVerify}{" "}
              <a
                href="https://fsdaup.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-700 underline"
              >
                fsdaup.gov.in
              </a>{" "}
              &bull;{" "}
              <Link
                href="/up-fsda-medical-store-website-rule"
                className="font-semibold text-brand-700 underline"
              >
                {lang === "hi" ? "पूर्ण नियम व चेकलिस्ट पढ़ें" : "Read Full Compliance Checklist"}
              </Link>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold mb-4">
                01
              </div>
              <h3 className="font-bold text-slatebrand text-base mb-2">{t.n1Title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.n1Desc}</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold mb-4">
                02
              </div>
              <h3 className="font-bold text-slatebrand text-base mb-2">{t.n2Title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.n2Desc}</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold mb-4">
                03
              </div>
              <h3 className="font-bold text-slatebrand text-base mb-2">{t.n3Title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.n3Desc}</p>
            </div>

            <div className="bg-rose-50 rounded-2xl p-6 border border-rose-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold mb-4">
                04
              </div>
              <h3 className="font-bold text-rose-950 text-base mb-2">{t.n4Title}</h3>
              <p className="text-sm text-rose-900/90 leading-relaxed">{t.n4Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FEATURES SECTION ===================== */}
      <section id="features" className="scroll-mt-20 py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
              {t.featTag}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slatebrand">
              {t.featTitle}
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">{t.featDesc}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.features.map((feat, idx) => {
              const Icon = featureIcons[idx] || QrCode;
              const darkIcon = idx === 3;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl p-6 bg-slate-50 border border-slate-200 hover:border-brand-500 transition"
                >
                  <div
                    className={`w-11 h-11 rounded-xl text-white flex items-center justify-center mb-4 ${
                      darkIcon ? "bg-slatebrand" : "bg-brand-700"
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-slatebrand text-lg mb-2">{feat.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== INTERACTIVE DEMO ===================== */}
      <InteractiveDemo />

      {/* ===================== PRICING & DIY COMPARISON ===================== */}
      <PricingSection showHeader />

      {/* ===================== FAQ ACCORDION ===================== */}
      <section id="faq" className="scroll-mt-20 py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
              FAQ
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slatebrand">
              {t.faqTitle}
            </h2>
          </div>

          <div className="space-y-3">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.qEn}
                  className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-slatebrand text-sm sm:text-base cursor-pointer"
                  >
                    <span>{lang === "hi" ? item.qHi : item.qEn}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-700 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={`faq-panel-${idx}`} className="px-6 pb-4 text-sm text-slate-600 leading-relaxed">
                      {lang === "hi" ? item.aHi : item.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== ABOUT CREATOR & ECOSYSTEM PROMO ===================== */}
      <HomeEcosystemSection />

      {/* Conditional AdSense Unit (renders only when AdSense slot is filled & active) */}
      <AdSenseSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} format="horizontal" />

      {/* ===================== CONTACT FORM ===================== */}
      <ContactForm />
    </main>
  );
}
