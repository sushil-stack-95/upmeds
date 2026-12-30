"use client";

import React from "react";
import { Check, Sparkles } from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { copy } from "@/data/translations";
import { diyComparisonRows, optionalAddOns, pricingTiers } from "@/data/pricing";

export function PricingSection({ showHeader = true }: { showHeader?: boolean }) {
  const { lang, selectPlanAndScroll } = useAppContext();
  const t = copy[lang];

  return (
    <section id="pricing" className="scroll-mt-20 py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
              {t.priceTag}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slatebrand">
              {t.priceTitle}
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">{t.priceDesc}</p>
          </div>
        )}

        {/* 4 Core Plans */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingTiers.map((tier) => {
            const isDark = Boolean(tier.dark);
            const isPopular = Boolean(tier.popular);
            const features = lang === "hi" ? tier.featuresHi : tier.featuresEn;

            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 flex flex-col relative ${
                  isDark
                    ? "bg-slatebrand text-white shadow-lg border border-slate-700"
                    : isPopular
                      ? "bg-white border-2 border-brand-600 shadow-lg"
                      : "bg-white border border-slate-200 shadow-sm"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-700 text-white text-[11px] font-bold px-3 py-0.5 rounded-full uppercase whitespace-nowrap">
                    {t.popular}
                  </span>
                )}

                <h3 className={`font-bold text-lg ${isDark ? "text-white" : "text-slatebrand"}`}>
                  {lang === "hi" ? tier.nameHi : tier.nameEn}
                </h3>
                <p className={`text-xs mt-1 ${isDark ? "text-slate-300" : "text-slate-500"}`}>
                  {lang === "hi" ? tier.subHi : tier.subEn}
                </p>

                <div className={`my-5 pb-5 border-b ${isDark ? "border-slate-700" : "border-slate-100"}`}>
                  <div className={`text-2xl font-extrabold ${isDark ? "text-brand-500" : "text-brand-700"}`}>
                    {tier.setupPrice}
                  </div>
                  <div className={`text-xs font-semibold mt-0.5 ${isDark ? "text-slate-300" : "text-slate-500"}`}>
                    {lang === "hi" ? tier.setupLabelHi : tier.setupLabelEn}
                  </div>
                </div>

                <div className={`space-y-2 text-xs font-semibold mb-4 p-3 rounded-xl ${isDark ? "bg-slate-800/90 text-slate-200" : "bg-slate-50 text-slate-700 border border-slate-200/80"}`}>
                  <div>{lang === "hi" ? tier.firstYearServerHi : tier.firstYearServerEn}</div>
                  <div className={isDark ? "text-emerald-300" : "text-brand-700"}>
                    {lang === "hi" ? tier.renewalHi : tier.renewalEn}
                  </div>
                  <div className={isDark ? "text-amber-300" : "text-amber-700"}>
                    {lang === "hi" ? tier.seoAddonHi : tier.seoAddonEn}
                  </div>
                </div>

                <ul className={`space-y-2 text-xs sm:text-sm flex-1 ${isDark ? "text-slate-200" : "text-slate-600"}`}>
                  {features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? "text-brand-500" : "text-brand-700"}`} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => selectPlanAndScroll(tier.selectValue)}
                  className={`mt-6 w-full text-center font-bold py-2.5 rounded-xl text-sm transition cursor-pointer ${
                    isDark
                      ? "bg-brand-600 hover:bg-brand-500 text-white"
                      : isPopular
                        ? "bg-brand-700 hover:bg-brand-800 text-white shadow"
                        : "bg-slate-100 hover:bg-slate-200 text-slatebrand"
                  }`}
                >
                  {t.btnGetStarted}
                </button>
              </div>
            );
          })}
        </div>

        {/* SEO Add-On Highlight Box */}
        <div className="mt-8 bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 rounded-2xl p-6 grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.seoBadge}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-amber-950">{t.seoTitle}</h3>
            <p className="text-sm text-amber-900 leading-relaxed">
              {t.seoDescPre}
              <strong>{t.seoDescStrong}</strong>
              {t.seoDescPost}
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <button
              type="button"
              onClick={() => selectPlanAndScroll("Standard Retail Pharmacy", true)}
              className="inline-flex items-center justify-center bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-3 rounded-xl text-sm shadow transition cursor-pointer"
            >
              {t.seoCta}
            </button>
          </div>
        </div>

        {/* Optional Add-ons Grid */}
        <div className="mt-10">
          <h3 className="text-lg sm:text-xl font-extrabold text-slatebrand mb-4">{t.addonsTitle}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {optionalAddOns.map((addon) => (
              <div key={addon.titleEn} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                <div className="font-bold text-slatebrand text-sm">
                  {lang === "hi" ? addon.titleHi : addon.titleEn}
                </div>
                <div className="text-xs font-extrabold text-brand-700 mt-1">
                  {lang === "hi" ? addon.priceHi : addon.priceEn}
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {lang === "hi" ? addon.descHi : addon.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Updated DIY vs upmeds.in Comparison Table */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-extrabold text-slatebrand text-lg">{t.cmpTitle}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{t.cmpSub}</p>
            </div>
            <span className="text-xs font-semibold text-brand-700 bg-brand-50 px-3 py-1 rounded-full">
              {t.cmpNeg}
            </span>
          </div>
          {/* Mobile Stacked Cards (No Horizontal Clipping) */}
          <div className="md:hidden divide-y divide-slate-200">
            {diyComparisonRows.map((row) => (
              <div
                key={row.itemEn}
                className={`p-4 space-y-2 text-xs ${row.highlight ? "bg-brand-50/70" : ""}`}
              >
                <div className="font-extrabold text-slatebrand">
                  {lang === "hi" ? row.itemHi : row.itemEn}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                    <div className="text-[10px] font-bold uppercase text-slate-400">
                      {t.cmpCol2}
                    </div>
                    <div className={`mt-1 ${row.highlight ? "font-extrabold text-rose-700" : "text-slate-600"}`}>
                      {lang === "hi" ? row.diyHi : row.diyEn}
                    </div>
                  </div>
                  <div className="bg-brand-50 border border-brand-200 rounded-xl p-2.5">
                    <div className="text-[10px] font-bold uppercase text-brand-700">
                      {t.cmpCol3}
                    </div>
                    <div className={`mt-1 ${row.highlight ? "font-extrabold text-brand-800" : "font-semibold text-brand-700"}`}>
                      {lang === "hi" ? row.upmedsHi : row.upmedsEn}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Comparison Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3.5">{t.cmpCol1}</th>
                  <th className="px-6 py-3.5">{t.cmpCol2}</th>
                  <th className="px-6 py-3.5 text-brand-800">{t.cmpCol3}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {diyComparisonRows.map((row) => (
                  <tr key={row.itemEn} className={row.highlight ? "bg-brand-50/70" : ""}>
                    <td className={`px-6 py-3.5 ${row.highlight ? "font-extrabold text-slatebrand" : "font-semibold"}`}>
                      {lang === "hi" ? row.itemHi : row.itemEn}
                    </td>
                    <td className={`px-6 py-3.5 ${row.highlight ? "font-extrabold text-rose-700" : "text-slate-600"}`}>
                      {lang === "hi" ? row.diyHi : row.diyEn}
                    </td>
                    <td className={`px-6 py-3.5 ${row.highlight ? "font-extrabold text-brand-800" : "font-semibold text-brand-700"}`}>
                      {lang === "hi" ? row.upmedsHi : row.upmedsEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
