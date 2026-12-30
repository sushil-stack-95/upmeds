import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PricingSection } from "@/components/PricingSection";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Pricing Plans — Retail, Wholesale & Hospital Pharmacy Websites",
  description:
    "Transparent pricing for UP FSDA Circular 3208 compliant websites: Small Retail (₹3,500–₹4,000), Standard Retail (₹10,000 setup + ₹1,500 server + ₹4,500/yr renewal), Wholesale Agency (₹15,000 setup + ₹6,000/yr renewal), Hospital Pharmacy (₹20,000 + ₹7,000) & SEO plans.",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
          { "@type": "ListItem", position: 2, name: "Pricing", item: `${siteConfig.siteUrl}/pricing` },
        ],
      },
      {
        "@type": "Service",
        name: "UP FSDA Compliant Pharmacy & Hospital Website Plans",
        provider: { "@type": "Organization", name: "upmeds.in", url: siteConfig.siteUrl },
        areaServed: "Uttar Pradesh, India",
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <nav className="text-xs font-semibold text-slate-500 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span>/</span>
            <span className="text-slatebrand">Pricing</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slatebrand">
            Category-Wise Pricing &amp; Annual Renewal Plans
          </h1>
          <p className="text-slate-600 max-w-3xl text-sm sm:text-base">
            Clear One-Time Making &amp; Setup + 1st Year Server + Yearly Renewal structure for Retail Medical Stores, Wholesale Agencies, and Hospital Pharmacies across Uttar Pradesh.
          </p>
        </div>
      </section>

      <PricingSection showHeader={false} />
      <ContactForm />
    </main>
  );
}
