"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Plus } from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { copy } from "@/data/translations";
import { getWhatsAppUrl } from "@/config/site";

export function Navbar() {
  const { lang, setLang } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = copy[lang];

  const navLinks = [
    { href: "/#notice", label: t.navNotice },
    { href: "/#features", label: t.navFeatures },
    { href: "/#demo", label: t.navDemo },
    { href: "/pricing", label: t.navPricing },
    { href: "/addons", label: lang === "hi" ? "ऐड-ऑन सेवाएं" : "Add-Ons" },
    { href: "/hospital-pharmacy-website", label: lang === "hi" ? "अस्पताल" : "Hospital" },
    { href: "/doctor-portfolio", label: lang === "hi" ? "डॉक्टर पोर्टफोलियो" : "Doctor Portfolio" },
    { href: "/about", label: lang === "hi" ? "हमारे बारे में" : "About" },
    { href: "/register", label: lang === "hi" ? "रजिस्टर करें" : "Register" },
    { href: "/login", label: lang === "hi" ? "लॉगिन" : "Login" },
    { href: "/#faq", label: t.navFaq },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setMobileOpen(false)}>
          <span className="w-9 h-9 rounded-xl bg-brand-700 text-white flex items-center justify-center shadow-sm">
            <Plus className="w-5 h-5 stroke-[2.75]" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg sm:text-xl font-extrabold tracking-tight text-slatebrand">
              upmeds<span className="text-brand-700">.in</span>
            </span>
            <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {t.brandSub}
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-600" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand-700 transition">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200" role="group" aria-label="Language toggle">
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
                lang === "en"
                  ? "bg-brand-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
                lang === "hi"
                  ? "bg-brand-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              हिं
            </button>
          </div>

          <a
            href={getWhatsAppUrl("Hi, I want a demo of upmeds.in UP FSDA website")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-3 sm:px-4 py-2 rounded-xl shadow-sm transition"
          >
            <span className="hidden sm:inline">{t.navWhatsapp}</span>
            <span className="sm:hidden">Demo</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-700 transition"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/register"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-700"
          >
            {lang === "hi" ? "नया सबडोमेन रजिस्टर करें" : "Register Subdomain"}
          </Link>
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 border border-slate-200"
          >
            {lang === "hi" ? "स्टोर / एडमिन लॉगिन" : "Store / Admin Login"}
          </Link>
          <Link
            href="/up-fsda-medical-store-website-rule"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-brand-700 bg-brand-50"
          >
            {lang === "hi" ? "UP FSDA सर्कुलर 3208 गाइड" : "UP FSDA Circular 3208 Guide"}
          </Link>
        </div>
      )}
    </header>
  );
}
