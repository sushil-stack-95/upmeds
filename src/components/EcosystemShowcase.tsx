"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  ExternalLink,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import {
  creatorProfile,
  ecosystemProjects,
  type EcosystemCategory,
} from "@/data/ecosystem";
import { AdSenseSlot } from "@/components/AdSenseSlot";

const CATEGORIES: ("ALL" | EcosystemCategory)[] = [
  "ALL",
  "AI & Career",
  "Privacy & VPN",
  "Culture & Devotional",
  "Smart Apps & Games",
];

/**
 * Full About Creator + Cross-Platform Ecosystem Showcase page UI (/about).
 */
export function EcosystemShowcase() {
  const { lang } = useAppContext();
  const isHi = lang === "hi";
  const [category, setCategory] = useState<"ALL" | EcosystemCategory>("ALL");

  const filtered =
    category === "ALL"
      ? ecosystemProjects
      : ecosystemProjects.filter((p) => p.category === category);

  return (
    <>
      {/* About Creator Hero */}
      <section className="bg-slatebrand text-white py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <nav
              className="text-xs font-semibold text-slate-400 flex items-center gap-2"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <span className="text-brand-500">{isHi ? "हमारे बारे में" : "About Me & Network"}</span>
            </nav>

            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/80 border border-emerald-700/60 px-3 py-1 rounded-full">
              <UserCheck className="w-3.5 h-3.5" />
              <span>{isHi ? creatorProfile.experienceHi : creatorProfile.experienceEn}</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              {creatorProfile.name}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-brand-100">
              {isHi ? creatorProfile.roleHi : creatorProfile.roleEn}
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
              {isHi ? creatorProfile.bioHi : creatorProfile.bioEn}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={creatorProfile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl text-sm shadow transition"
              >
                <Globe className="w-4 h-4" />
                <span>{isHi ? "मुख्य पोर्टफोलियो: sushilkumar.tech" : "Portfolio: sushilkumar.tech"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={creatorProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold px-4 py-3 rounded-xl text-sm transition"
              >
                <Code2 className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={creatorProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold px-4 py-3 rounded-xl text-sm transition"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-brand-700 text-white flex items-center justify-center font-extrabold text-xl shrink-0">
                SK
              </div>
              <div>
                <div className="font-extrabold text-white text-base">{creatorProfile.name}</div>
                <div className="text-xs text-emerald-400 font-semibold">
                  upmeds.in &bull; Vibears.in &bull; Falcon VPN
                </div>
              </div>
            </div>
            <div className="space-y-2 text-xs text-slate-300 border-t border-slate-700 pt-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>UP FSDA Healthcare SaaS &amp; Multi-Subdomain Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{ecosystemProjects.length}+ Live Production Web &amp; AI Platforms</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>MongoDB + MySQL 8 InnoDB ACID + Android Field APK</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Live Websites & Partner Network */}
      <section className="py-14 bg-slate-50">
        <AdSenseSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_ABOUT} format="horizontal" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
                {isHi ? "हमारी अन्य लाइव वेबसाइट्स व ऐप्स" : "Explore Our Other Live Websites"}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slatebrand">
                {isHi
                  ? "PrepPilot, Falcon VPN, Vibears Hub, Shayari, DivyaGranth, HomePulse & Games"
                  : "PrepPilot, Falcon VPN, Vibears Hub, Shayari, DivyaGranth, HomePulse & Games"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                    category === cat
                      ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {cat === "ALL" ? (isHi ? "सभी (10)" : "All (10)") : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((proj) => (
              <a
                key={proj.id}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl border border-slate-200 hover:border-brand-400 p-6 shadow-sm transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider text-white px-2.5 py-1 rounded-full ${proj.accentBg}`}
                    >
                      {isHi ? proj.badgeHi : proj.badgeEn}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {proj.category}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slatebrand group-hover:text-brand-700 transition">
                      {proj.name}
                    </h3>
                    <div className="text-xs font-bold text-slate-600 mt-0.5">
                      {isHi ? proj.taglineHi : proj.taglineEn}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {isHi ? proj.descHi : proj.descEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-700">
                  <span className="font-mono text-[11px] text-slate-500 truncate max-w-[200px]">
                    {proj.url.replace(/^https?:\/\//, "")}
                  </span>
                  <span className="inline-flex items-center gap-1 shrink-0">
                    <span>{isHi ? "विजिट करें" : "Visit Site"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Compact About Me & Cross-Traffic Featured Platforms section for HomePortal.
 */
export function HomeEcosystemSection() {
  const { lang } = useAppContext();
  const isHi = lang === "hi";
  const featured = ecosystemProjects.slice(0, 8);

  return (
    <section id="about" className="scroll-mt-20 py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-slatebrand text-white rounded-2xl p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center shadow-lg">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <UserCheck className="w-4 h-4" />
              <span>
                {isHi ? "निर्माता के बारे में • Sushil Kumar" : "About the Creator • Sushil Kumar"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {isHi
                ? "Built by Sushil Kumar — Full Stack & GenAI Ecosystem"
                : "Built by Sushil Kumar — Healthcare, AI, VPN & Everyday Web Platforms"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              {isHi ? creatorProfile.bioHi : creatorProfile.bioEn}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm shadow transition"
            >
              <span>{isHi ? "सभी वेबसाइट्स देखें" : "About & All Platforms"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={creatorProfile.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white text-slate-900 hover:bg-slate-100 font-bold px-4 py-3 rounded-xl text-xs sm:text-sm transition"
            >
              <span>sushilkumar.tech</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Sponsored / Ecosystem Website Discovery Cards */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-0.5 rounded-full">
                {isHi ? "पार्टनर व फीचर्ड वेबसाइट्स" : "Featured Network & Partner Platforms"}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-slatebrand mt-2">
                {isHi
                  ? "PrepPilot, Falcon VPN, Games, Vibears Shayari, DivyaGranth & HomePulse एक्सप्लोर करें"
                  : "Discover PrepPilot, Falcon VPN, Games, Vibears Shayari, DivyaGranth & HomePulse"}
              </h3>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-700 hover:underline"
            >
              <span>{isHi ? "सभी 10 प्लेटफ़ॉर्म देखें" : "View All 10 Platforms"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featured.map((proj) => (
              <a
                key={proj.id}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white hover:border-brand-400 rounded-2xl p-4 border border-slate-200 shadow-sm transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase text-white px-2 py-0.5 rounded-full ${proj.accentBg}`}
                    >
                      {isHi ? proj.badgeHi : proj.badgeEn}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-700" />
                  </div>
                  <div className="font-extrabold text-sm text-slatebrand mt-2 group-hover:text-brand-700">
                    {proj.name}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {isHi ? proj.taglineHi : proj.taglineEn}
                  </p>
                </div>
                <div className="text-[11px] font-mono text-brand-700 truncate">
                  {proj.url.replace(/^https?:\/\//, "")}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Compact dark-theme cross-promo ribbon for Footers across main site & subdomains.
 */
export function EcosystemPromoStrip({ dark = true }: { dark?: boolean }) {
  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 flex flex-wrap items-center gap-2 text-[11px] ${
        dark
          ? "bg-slate-900/90 border-slate-800 text-slate-300"
          : "bg-slate-100 border-slate-200 text-slate-700"
      }`}
    >
      <span className="font-extrabold uppercase tracking-wider text-amber-400 shrink-0">
        More Platforms:
      </span>
      {ecosystemProjects.slice(0, 8).map((p) => (
        <a
          key={p.id}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border transition ${
            dark
              ? "bg-slate-800/80 border-slate-700 hover:border-emerald-500 text-slate-200 hover:text-white"
              : "bg-white border-slate-300 hover:border-brand-600 text-slate-800"
          }`}
        >
          <span>{p.name}</span>
        </a>
      ))}
    </div>
  );
}
