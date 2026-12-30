"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ExternalLink,
  Menu,
  Plus,
  X,
} from "lucide-react";
import { useAppContext } from "@/components/LanguageProvider";
import { copy } from "@/data/translations";
import { getWhatsAppUrl } from "@/config/site";

interface DropdownItem {
  href: string;
  label: string;
  sub: string;
  external?: boolean;
  badge?: string;
}

interface NavGroup {
  id: string;
  label: string;
  href?: string;
  isButtonStyle?: boolean;
  items: DropdownItem[];
}

export function Navbar() {
  const { lang, setLang } = useAppContext();
  const isHi = lang === "hi";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);
  const t = copy[lang];

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const navGroups: NavGroup[] = [
    {
      id: "solutions",
      label: isHi ? "सॉल्यूशंस" : "Solutions",
      items: [
        {
          href: "/up-fsda-medical-store-website-rule",
          label: isHi ? "UP FSDA नियम 3208 गाइड" : "UP FSDA Medical Store Rule",
          sub: isHi ? "मेडिकल स्टोर व होलसेल पोर्टल" : "Circular 3208 compliance & store portal",
        },
        {
          href: "/hospital-pharmacy-website",
          label: isHi ? "अस्पताल फार्मेसी वेबसाइट" : "Hospital Pharmacy Website",
          sub: isHi ? "OPD डॉक्टर लिस्ट + PTR/PTC प्राइस टेबल" : "OPD doctors directory & IPD PTR/PTC",
        },
        {
          href: "/doctor-portfolio",
          label: isHi ? "डॉक्टर पोर्टफोलियो वेबसाइट" : "Doctor Portfolio Website",
          sub: isHi ? "₹1,000/वर्ष से शुरू • डिग्री व क्लिनिक टाइमिंग" : "From ₹1,000/yr • Degrees, awards & OPD timings",
          badge: isHi ? "नया" : "New",
        },
        {
          href: "/#demo",
          label: isHi ? "लाइव डेमो व थीम्स" : "Interactive Live Demo",
          sub: isHi ? "रिटेल, होलसेल व अस्पताल थीम देखें" : "Preview retail, wholesale & hospital layouts",
        },
        {
          href: "/#features",
          label: t.navFeatures,
          sub: isHi ? "Excel अपलोड, QR पोस्टर व SEO" : "Excel bulk upload, A4 QR & auto-SEO",
        },
      ],
    },
    {
      id: "pricing",
      label: isHi ? "प्लान व ऐड-ऑन" : "Pricing",
      href: "/pricing",
      items: [
        {
          href: "/pricing",
          label: isHi ? "स्टैंडर्ड व मेट्रो प्लान रेट" : "Standard & Metro Pricing",
          sub: isHi ? "रिटेल, होलसेल व अस्पताल प्लान तुलना" : "Setup, 1st yr server & renewal sheet",
        },
        {
          href: "/addons",
          label: isHi ? "ग्रोथ, SEO व ई-कॉमर्स ऐड-ऑन" : "All 8 Add-Ons in Detail",
          sub: isHi ? "ऑनलाइन ऑर्डर, कस्टम डोमेन, QR स्टैंडी" : "E-Commerce, SEO, Custom Domain & QR",
          badge: "8 Add-Ons",
        },
        {
          href: "/doctor-portfolio",
          label: isHi ? "डॉक्टर Subdomain vs Custom Domain" : "Doctor Subdomain vs Custom",
          sub: isHi ? "₹100/माह से कम vs कस्टम .in/.com" : "Under ₹100/mo vs dedicated .in/.com",
        },
        {
          href: "/#faq",
          label: t.navFaq,
          sub: isHi ? "अक्सर पूछे जाने वाले सवाल" : "Common compliance & billing questions",
        },
      ],
    },
    {
      id: "about",
      label: isHi ? "हमारे बारे में" : "About & Network",
      href: "/about",
      items: [
        {
          href: "/about",
          label: isHi ? "Sushil Kumar व सभी वेबसाइट्स" : "About Creator & Full Network",
          sub: isHi ? "10 लाइव प्लेटफ़ॉर्म और टेक स्टैक" : "Founder profile & 10 live websites",
        },
        {
          href: "https://preppilot.sushilkumar.tech/",
          label: "PrepPilot AI",
          sub: isHi ? "AI करियर व इंटरव्यू तैयारी" : "AI career & interview prep platform",
          external: true,
        },
        {
          href: "https://falcon.vpn.onlinetooldesk.com",
          label: "Falcon VPN",
          sub: isHi ? "फास्ट प्राइवेट VPN व गेमिंग शील्ड" : "Encrypted WireGuard VPN & privacy",
          external: true,
        },
        {
          href: "https://vibears.in",
          label: "Vibears Hub • Shayari • DivyaGranth",
          sub: isHi ? "शायरी, गीता/चालीसा, BalKadam व HomePulse" : "Poetry, spiritual texts, kids & home apps",
          external: true,
        },
      ],
    },
    {
      id: "portal",
      label: isHi ? "अकाउंट / लॉगिन" : "Account",
      isButtonStyle: true,
      items: [
        {
          href: "/register",
          label: isHi ? "नया सबडोमेन रजिस्टर करें" : "Register New Subdomain",
          sub: isHi ? "60 सेकंड में store.upmeds.in बनाएं" : "Create your store or doctor portal",
        },
        {
          href: "/login",
          label: isHi ? "स्टोर / सुपर एडमिन लॉगिन" : "Store / Admin Login",
          sub: isHi ? "स्टॉक, ऑर्डर व पोर्टफोलियो मैनेज करें" : "Manage stock, orders, portfolio & billing",
        },
        {
          href: "/marketing",
          label: isHi ? "मार्केटिंग फील्ड ऐप (.APK)" : "Marketing Team & Field APK",
          sub: isHi ? "विजिट एंट्री व Android ऐप डाउनलोड" : "Daily shop visits & Android app download",
        },
      ],
    },
  ];

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          onClick={() => {
            setMobileOpen(false);
            setOpenMenu(null);
          }}
        >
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

        {/* Clean Grouped Desktop Nav (Hover + Click Dropdowns) */}
        <nav
          className="hidden lg:flex items-center gap-1.5 text-sm font-semibold text-slate-700"
          aria-label="Main navigation"
        >
          <Link
            href="/#notice"
            className="px-3 py-2 rounded-xl hover:bg-slate-100 hover:text-brand-700 transition whitespace-nowrap"
          >
            {t.navNotice}
          </Link>

          {navGroups.map((group) => {
            const isOpen = openMenu === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenMenu(group.id)}
                onMouseLeave={() => setOpenMenu((curr) => (curr === group.id ? null : curr))}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : group.id)}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl transition whitespace-nowrap cursor-pointer ${
                    group.isButtonStyle
                      ? "bg-slate-100 hover:bg-brand-50 text-slate-900 border border-slate-200 font-bold"
                      : isOpen
                        ? "bg-brand-50 text-brand-700"
                        : "hover:bg-slate-100 hover:text-brand-700"
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-brand-700" : "text-slate-400"
                    }`}
                  />
                </button>

                {/* Invisible pt-2 hover bridge prevents gap flicker */}
                {isOpen && (
                  <div className="absolute left-0 top-full pt-2 w-80 z-50">
                    <div
                      role="menu"
                      className="bg-white rounded-2xl border border-slate-200 shadow-xl p-2 space-y-0.5"
                    >
                      {group.items.map((item) =>
                        item.external ? (
                          <a
                            key={item.href + item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpenMenu(null)}
                            role="menuitem"
                            className="flex items-start justify-between gap-2 px-3 py-2.5 rounded-xl hover:bg-brand-50/70 transition group"
                          >
                            <div>
                              <div className="text-xs font-extrabold text-slate-900 group-hover:text-brand-700 flex items-center gap-1.5">
                                <span>{item.label}</span>
                                <ExternalLink className="w-3 h-3 text-slate-400" />
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                                {item.sub}
                              </div>
                            </div>
                          </a>
                        ) : (
                          <Link
                            key={item.href + item.label}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            role="menuitem"
                            className="flex items-start justify-between gap-2 px-3 py-2.5 rounded-xl hover:bg-brand-50/70 transition group"
                          >
                            <div>
                              <div className="text-xs font-extrabold text-slate-900 group-hover:text-brand-700 flex items-center gap-1.5">
                                <span>{item.label}</span>
                                {item.badge && (
                                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                                {item.sub}
                              </div>
                            </div>
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Actions: Language + WhatsApp + Mobile Burger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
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
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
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
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-3 sm:px-4 py-2 rounded-xl shadow-sm transition whitespace-nowrap"
          >
            <span className="hidden sm:inline">{t.navWhatsapp}</span>
            <span className="sm:hidden">Demo</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Grouped Clean Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4 shadow-xl max-h-[80vh] overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.id} className="space-y-1">
              <div className="px-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                {group.label}
              </div>
              {group.items.map((item) =>
                item.external ? (
                  <a
                    key={item.href + item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-700 transition"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                ) : (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-700 transition"
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
