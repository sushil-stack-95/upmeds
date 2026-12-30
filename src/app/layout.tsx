import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/components/LanguageProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.brandTitle,
    template: "%s | upmeds.in",
  },
  description:
    "Get your UP FSDA Circular FSDA/OC/2026-27/3208 compliant medical store, wholesale agency, or hospital pharmacy website live in 24 hours on storename.upmeds.in. Includes Drug License, Pharmacist photo, Weekly Stock Upload, PTR/PTC & Counter QR Code.",
  keywords: [
    "UP FSDA medical store website",
    "FSDA circular 3208",
    "FSDA/OC/2026-27/3208",
    "pharmacy website Uttar Pradesh",
    "hospital pharmacy website PTR PTC",
    "medical store QR code website",
    "upmeds.in",
    "Lucknow",
    "Prayagraj",
    "Kanpur",
    "Varanasi",
    "Noida",
    "Agra",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: "upmeds.in — UP FSDA Compliant Medical Store & Hospital Websites in 24 Hours",
    description:
      "Unique subdomain websites (storename.upmeds.in) with Drug License, Pharmacist Profile, Excel Bulk Upload, Auto-SEO New Brands, Doctors Directory & Printable A4 QR Poster.",
  },
  twitter: {
    card: "summary_large_image",
    title: "upmeds.in — UP FSDA Compliant Medical Store & Hospital Websites",
    description:
      "Launch your UP FSDA Circular 3208 compliant pharmacy or hospital website in 24 hours with Drug License, Pharmacist Profile, Excel Stock & A4 QR Poster.",
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoDevanagari.variable}`}>
      <body className="font-sans bg-slate-50 text-slate-800 antialiased overflow-x-hidden">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
