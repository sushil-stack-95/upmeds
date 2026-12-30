import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { AddonsDetailShowcase } from "@/components/AddonsDetailShowcase";

export const metadata: Metadata = {
  title: "Optional Growth, SEO, Counter QR, E-Commerce & Doctor Add-Ons (upmeds.in)",
  description:
    "Detailed guide and pricing for Optional Add-Ons on upmeds.in: One-Time SEO Setup, Annual SEO Maintenance, Custom Domain Upgrade (.in/.com), Multi-Branch Expansion, Managed Weekly Stock Upload, Acrylic Counter QR Standee, E-Commerce Online Ordering, and Doctor Portfolio Website.",
  alternates: {
    canonical: "/addons",
  },
};

export default function AddonsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Optional Growth, SEO & Counter Add-Ons — upmeds.in",
    url: `${siteConfig.siteUrl}/addons`,
    description:
      "Detailed specifications and pricing for SEO setup, custom domain upgrade, multi-branch expansion, managed weekly stock upload, counter QR standee, e-commerce module, and doctor portfolio websites.",
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AddonsDetailShowcase />
    </main>
  );
}
