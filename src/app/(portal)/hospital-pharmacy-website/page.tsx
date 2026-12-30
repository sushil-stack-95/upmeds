import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Lock, TableProperties, QrCode, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Hospital & In-Patient Pharmacy Website (PTR/PTC + Doctors Directory)",
  description:
    "UP FSDA compliant Hospital Website + IPD/OPD Pharmacy Module (₹20,000 + ₹7,000 setup, ₹8,000+/yr renewal, +₹1,000–₹1,500/yr Hospital SEO). Includes PTR/PTC price transparency and private Doctor contact protection.",
  alternates: {
    canonical: "/hospital-pharmacy-website",
  },
};

export default function HospitalPharmacyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hospital Pharmacy Website",
            item: `${siteConfig.siteUrl}/hospital-pharmacy-website`,
          },
        ],
      },
      {
        "@type": "Service",
        name: "Hospital Website & IPD/OPD Pharmacy Compliance Module",
        provider: { "@type": "Organization", name: "upmeds.in", url: siteConfig.siteUrl },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "27000",
          description: "₹20,000 Hospital Website Making + ₹7,000 Pharmacy Module Add-on; ₹8,000+/yr renewal.",
        },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-slatebrand text-white py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="text-xs font-semibold text-slate-400 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-brand-500">Hospital Pharmacy Website</span>
          </nav>

          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-100 bg-brand-900/80 border border-brand-700 px-3 py-1 rounded-full">
            <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            Hospital + IPD/OPD Pharmacy Solution
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight max-w-4xl">
            UP FSDA Compliant Hospital Website with PTR/PTC Pharmacy &amp; Doctors Directory
          </h1>

          <p className="text-slate-300 max-w-3xl text-base leading-relaxed">
            Built for multi-specialty hospitals, nursing homes, and trauma centers across Uttar Pradesh. Combines your public hospital website, OPD Doctors Directory, and mandatory in-patient pharmacy PTR/PTC &amp; weekly stock compliance.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-5">
              <div className="text-xs text-slate-400 font-semibold">One-Time Setup</div>
              <div className="text-2xl font-extrabold text-brand-500 mt-1">₹20,000 + ₹7,000</div>
              <div className="text-xs text-slate-300 mt-1">Hospital Website Making + Pharmacy Module</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-5">
              <div className="text-xs text-slate-400 font-semibold">1st Year Server &amp; 2nd Yr+ Renewal</div>
              <div className="text-2xl font-extrabold text-white mt-1">₹8,000+ / yr</div>
              <div className="text-xs text-slate-300 mt-1">1st yr server depends on backend &amp; data; renewal covers domain, server &amp; service</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-5">
              <div className="text-xs text-slate-400 font-semibold">Hospital Local SEO Plan</div>
              <div className="text-2xl font-extrabold text-amber-400 mt-1">+₹1,000 – ₹1,500 / yr</div>
              <div className="text-xs text-slate-300 mt-1">Doctor, department &amp; local Google Search ranking maintenance</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
            <Lock className="w-7 h-7 text-brand-700" aria-hidden="true" />
            <h2 className="font-bold text-lg text-slatebrand">Public vs. Private Doctor Data</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Public visitors only see Doctor photo, name, degree, department, OPD timing, and fees. Home address, personal mobile, and emergency contact are projected out of public APIs and locked inside Hospital Admin.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
            <TableProperties className="w-7 h-7 text-brand-700" aria-hidden="true" />
            <h2 className="font-bold text-lg text-slatebrand">Smart PTR &amp; PTC Price Table</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Upload hospital pharmacy stock via Excel (.xlsx/.csv) showing Brand Name, Generic Salt, Manufacturer, PTR (Price to Retailer), and PTC (Price to Consumer) with instant search.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
            <QrCode className="w-7 h-7 text-brand-700" aria-hidden="true" />
            <h2 className="font-bold text-lg text-slatebrand">IPD / OPD / Emergency Counters</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Generate counter-specific A4 QR posters for IPD, OPD, and Emergency pharmacy counters (+₹2,500/yr per additional counter) with unified audit logs.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-brand-50 border border-brand-100 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-bold text-slatebrand">
                <CheckCircle2 className="w-5 h-5 text-brand-700" aria-hidden="true" />
                <span>Need a custom Hospital Management or dedicated VPS deployment?</span>
              </div>
              <p className="text-xs text-slate-600">
                1st year server cost scales transparently with your hospital&apos;s backend workload, patient traffic, and PDF/image storage.
              </p>
            </div>
            <Link
              href="/pricing"
              className="bg-brand-700 hover:bg-brand-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition"
            >
              Compare All Plans
            </Link>
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}
