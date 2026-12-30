import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { creatorProfile } from "@/data/ecosystem";
import { EcosystemShowcase } from "@/components/EcosystemShowcase";

export const metadata: Metadata = {
  title: "About Sushil Kumar & Digital Network — PrepPilot, Falcon VPN, Vibears & Games",
  description:
    "About Sushil Kumar (Founder of upmeds.in & Vibears.in). Explore live platforms: PrepPilot AI, Falcon VPN, BlockBlast 2D Games, Vibears Shayari, DivyaGranth, HomePulse, BalKadam & AceRound AI.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: creatorProfile.name,
    jobTitle: creatorProfile.roleEn,
    url: creatorProfile.portfolioUrl,
    sameAs: [creatorProfile.githubUrl, creatorProfile.linkedinUrl, siteConfig.siteUrl],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EcosystemShowcase />
    </main>
  );
}
