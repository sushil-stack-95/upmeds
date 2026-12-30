export const siteConfig = {
  name: "upmeds.in",
  brandTitle: "upmeds.in — UP FSDA Compliant Medical Store & Hospital Pharmacy Websites",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://upmeds.in",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || "+91 99999 99999",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@upmeds.in",
  circularCode: "FSDA/OC/2026-27/3208",
  circularDate: "October 1, 2026",
  officialPortals: [
    {
      label: "fsdaup.gov.in (UP FSDA)",
      labelHi: "fsdaup.gov.in (UP FSDA आधिकारिक पोर्टल)",
      url: "https://fsdaup.gov.in",
    },
    {
      label: "UP Drug Licensing Portal",
      labelHi: "UP ड्रग लाइसेंसिंग पोर्टल",
      url: "https://fsdaup.gov.in/drug-licensing",
    },
    {
      label: "cdsco.gov.in (CDSCO)",
      labelHi: "cdsco.gov.in (CDSCO पोर्टल)",
      url: "https://cdsco.gov.in",
    },
  ],
} as const;

export function getWhatsAppUrl(message: string): string {
  const cleanNum = siteConfig.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`;
}
