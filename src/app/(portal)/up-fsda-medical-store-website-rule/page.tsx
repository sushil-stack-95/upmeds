import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ExternalLink, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "UP FSDA Circular FSDA/OC/2026-27/3208 — Medical Store Website Rule",
  description:
    "Complete compliance checklist for UP FSDA Circular FSDA/OC/2026-27/3208 (Oct 1, 2026): Mandatory public website, Drug License display, Registered Pharmacist photo, Weekly Stock upload, Counter QR & Hospital PTR/PTC.",
  alternates: {
    canonical: "/up-fsda-medical-store-website-rule",
  },
};

const checklist = [
  "Dedicated standalone public website (no login barrier; Facebook, WhatsApp, or Google Maps alone are not sufficient).",
  "Clear display of Pharmacy Name, Drug License Number(s), License Holder / Proprietor Name & Shop Address.",
  "Registered Pharmacist full name, UP Pharmacy Council registration number, and visible photograph.",
  "Weekly medicine stock availability list (PDF / Excel / searchable web table) showing Last Updated Date.",
  "Printable scannable QR code poster pasted prominently at the billing counter pointing to your live URL.",
  "Hospital IPD/OPD pharmacies must additionally display Brand Name, Generic Salt, Manufacturer, PTR (Price to Retailer), and PTC (Price to Consumer).",
];

export default function ComplianceRulePage() {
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
            name: "UP FSDA Website Rule 3208",
            item: `${siteConfig.siteUrl}/up-fsda-medical-store-website-rule`,
          },
        ],
      },
      {
        "@type": "Article",
        headline: "UP FSDA Circular FSDA/OC/2026-27/3208 Compliance Checklist for Medical Stores & Hospital Pharmacies",
        datePublished: "2026-10-01",
        author: { "@type": "Organization", name: "upmeds.in" },
        publisher: { "@type": "Organization", name: "upmeds.in", url: siteConfig.siteUrl },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-white border-b border-slate-200 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="text-xs font-semibold text-slate-500 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span>/</span>
            <span className="text-slatebrand">UP FSDA Rule 3208</span>
          </nav>

          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            Circular: {siteConfig.circularCode} ({siteConfig.circularDate})
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slatebrand leading-tight">
            UP FSDA Mandatory Website Rule for Medical Stores &amp; Hospital Pharmacies
          </h1>

          <p className="text-slate-600 text-base leading-relaxed">
            Under Uttar Pradesh Food Safety &amp; Drug Administration (FSDA) digital transparency guidelines, every licensed retail medical store, wholesale distributor, and hospital pharmacy in UP must maintain a publicly accessible website displaying license, pharmacist, and weekly stock records.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-xl font-extrabold text-slatebrand">6-Point Inspection Compliance Checklist</h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-brand-50 border border-brand-100 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-slatebrand text-base">Official Government Reference Links</h3>
              <p className="text-xs text-slate-600 mt-1">
                Always verify official circulars and drug licensing notices directly on government portals.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              {siteConfig.officialPortals.map((portal) => (
                <a
                  key={portal.url}
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white border border-brand-200 text-brand-800 px-3.5 py-2 rounded-xl hover:bg-brand-100 transition"
                >
                  <span>{portal.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}
