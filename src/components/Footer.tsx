"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { copy } from "@/data/translations";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { upCities } from "@/data/cities";
import { VisitCounterBadge } from "@/components/VisitCounterBadge";
import { EcosystemPromoStrip } from "@/components/EcosystemShowcase";

export function Footer() {
  const { lang } = useAppContext();
  const t = copy[lang];

  const upList = upCities.filter((c) => c.isUpCity);
  const stateMetroList = upCities.filter((c) => !c.isUpCity);

  return (
    <>
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <Link href="/" className="text-xl font-extrabold text-white">
                upmeds<span className="text-brand-500">.in</span>
              </Link>
              <p className="mt-2 text-xs leading-relaxed">{t.footerAbout}</p>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-bold text-sm mb-3">{t.footerLinks}</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/up-fsda-medical-store-website-rule" className="hover:text-white transition">
                    {lang === "hi" ? "UP FSDA नियम 3208 गाइड" : "UP FSDA Rule 3208 Guide"}
                  </Link>
                </li>
                <li>
                  <Link href="/hospital-pharmacy-website" className="hover:text-white transition">
                    {lang === "hi" ? "अस्पताल फार्मेसी वेबसाइट" : "Hospital Pharmacy Website"}
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-white transition">
                    {lang === "hi" ? "प्लान एवं रेट सूची" : "Plans & Pricing Sheet"}
                  </Link>
                </li>
                <li>
                  <Link href="/addons" className="hover:text-white transition">
                    {lang === "hi" ? "ग्रोथ, SEO व ई-कॉमर्स ऐड-ऑन" : "Growth, SEO & Optional Add-Ons"}
                  </Link>
                </li>
                <li>
                  <Link href="/doctor-portfolio" className="hover:text-white transition">
                    {lang === "hi" ? "डॉक्टर पोर्टफोलियो प्लान" : "Doctor Portfolio Website"}
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition">
                    {lang === "hi" ? "हमारे बारे में व अन्य वेबसाइट्स" : "About Creator & Network"}
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-white transition">
                    {lang === "hi" ? "सबडोमेन रजिस्टर करें" : "Register Subdomain"}
                  </Link>
                </li>
                <li>
                  <Link href="/marketing" className="hover:text-brand-500 transition">
                    {lang === "hi" ? "मार्केटिंग टीम पोर्टल" : "Marketing Team Portal"}
                  </Link>
                </li>
                <li>
                  <a
                    href="/downloads/upmeds-marketing-field.apk"
                    download="upmeds-marketing-field.apk"
                    className="hover:text-emerald-400 transition"
                  >
                    {lang === "hi" ? "फील्ड ऐप डाउनलोड (.APK)" : "Download Field App (.APK)"}
                  </a>
                </li>
                <li>
                  <Link href="/super-admin" className="hover:text-brand-500 transition">
                    {lang === "hi" ? "सुपर एडमिन" : "Super Admin"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white font-bold text-sm mb-3">{t.footerOfficial}</h4>
              <ul className="space-y-2 text-xs">
                {siteConfig.officialPortals.map((portal) => (
                  <li key={portal.url}>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand-500 transition"
                    >
                      {lang === "hi" ? portal.labelHi : portal.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div>
                <h4 className="text-white font-bold text-sm mb-2">{t.footerCities}</h4>
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  {upList.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/cities/${city.slug}`}
                      className="bg-slate-900 hover:bg-brand-800 hover:text-white border border-slate-800 px-2.5 py-1 rounded-lg transition"
                    >
                      {lang === "hi" ? city.nameHi : city.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm mb-2">
                  {lang === "hi" ? "मेट्रो व अन्य बड़े राज्य SEO पेज" : "Metro & Big State SEO Pages"}
                </h4>
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  {stateMetroList.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/cities/${city.slug}`}
                      className="bg-slate-900 hover:bg-brand-800 hover:text-white border border-slate-800 px-2.5 py-1 rounded-lg transition"
                    >
                      {lang === "hi" ? city.nameHi : city.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <EcosystemPromoStrip dark={true} />

          <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span>
              © 2026 upmeds.in — {t.footerRights}
            </span>
            <VisitCounterBadge
              siteKey="main"
              label={lang === "hi" ? "वेबसाइट विजिट" : "Website Visits"}
            />
            <span>{t.footerNote}</span>
          </div>
        </div>
      </footer>

      <a
        href={getWhatsAppUrl("Hi, I want to know more about upmeds.in pharmacy website")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-3 rounded-full shadow-xl transition hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="hidden sm:inline text-sm">WhatsApp</span>
      </a>
    </>
  );
}
