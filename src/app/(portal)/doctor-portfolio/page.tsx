import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { DoctorPortfolioShowcase } from "@/components/DoctorPortfolioShowcase";

export const metadata: Metadata = {
  title: "Doctor Portfolio Website — ₹1,000/yr Subdomain vs Custom Domain (upmeds.in)",
  description:
    "Launch a Doctor Portfolio Website starting at ₹1,500 – ₹2,500 setup & ₹1,000/year (under ₹100/month) on drname.upmeds.in or your custom .in/.com domain. Compare Subdomain vs Custom Domain plans, upload degrees/awards/certifications, clinic timings, and up to 10 gallery photos.",
  alternates: {
    canonical: "/doctor-portfolio",
  },
};

export default function DoctorPortfolioLandingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Doctor Portfolio Website Builder — upmeds.in",
    provider: { "@type": "Organization", name: "upmeds.in", url: siteConfig.siteUrl },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "1500",
      description:
        "Doctor Subdomain Portfolio: ₹1,500 – ₹2,500 Setup + ₹1,000/year (Under ₹100/month). Custom Domain Portfolio: ₹4,000 – ₹6,000 Setup + ₹3,000 – ₹3,500/year.",
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DoctorPortfolioShowcase />
    </main>
  );
}
