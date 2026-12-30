import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { faqItems } from "@/data/translations";
import { HomePortal } from "@/components/HomePortal";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: "upmeds.in — UP FSDA Pharmacy Compliance SaaS",
        url: siteConfig.siteUrl,
        description:
          "Multi-tenant SEO-first SaaS platform providing UP FSDA Circular FSDA/OC/2026-27/3208 compliant websites for medical stores, wholesale agencies, and hospital pharmacies across Uttar Pradesh.",
        areaServed: [
          "Uttar Pradesh",
          "Lucknow",
          "Prayagraj",
          "Kanpur",
          "Varanasi",
          "Noida",
          "Agra",
          "Gorakhpur",
          "Meerut",
        ],
        telephone: siteConfig.supportPhone,
        email: siteConfig.contactEmail,
        priceRange: "₹3,500 - ₹27,000+",
      },
      {
        "@type": "SoftwareApplication",
        name: "upmeds.in Multi-Tenant Pharmacy & Hospital Portal",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: siteConfig.siteUrl,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: "3500",
          highPrice: "27000",
          offerCount: "4",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.qEn,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.aEn,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePortal />
    </>
  );
}
