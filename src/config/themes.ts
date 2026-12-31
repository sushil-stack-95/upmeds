import type { PlanType, ThemeTemplate } from "@/types/tenant";

export const PLAN_DEFAULTS: Record<
  PlanType,
  {
    label: string;
    template: ThemeTemplate;
    oneTimeSetup: string;
    firstYearServerDomain: string;
    renewalAmount: string;
    seoMaintenanceAnnual: string;
    primaryColor: string;
    accentColor: string;
  }
> = {
  SMALL_RETAIL: {
    label: "Small Retail Store",
    template: "retail-classic",
    oneTimeSetup: "₹3,500 – ₹4,000",
    firstYearServerDomain: "₹1,500 (Subdomain + Server)",
    renewalAmount: "₹3,000 / yr",
    seoMaintenanceAnnual: "+₹500 / yr",
    primaryColor: "#1d4ed8",
    accentColor: "#0284c7",
  },
  STANDARD_RETAIL: {
    label: "Standard Retail Pharmacy",
    template: "retail-modern",
    oneTimeSetup: "₹10,000",
    firstYearServerDomain: "₹1,500 (Subdomain + Server)",
    renewalAmount: "₹4,500 / yr",
    seoMaintenanceAnnual: "+₹500 / yr",
    primaryColor: "#0f766e",
    accentColor: "#059669",
  },
  WHOLESALE_AGENCY: {
    label: "Wholesale Agency / Distributor",
    template: "wholesale-b2b",
    oneTimeSetup: "₹15,000",
    firstYearServerDomain: "₹3,000 – ₹4,000 (Domain + Server)",
    renewalAmount: "₹6,000 / yr",
    seoMaintenanceAnnual: "+₹500 / yr",
    primaryColor: "#b45309",
    accentColor: "#0f766e",
  },
  HOSPITAL_PHARMACY: {
    label: "Hospital Pharmacy",
    template: "hospital-care",
    oneTimeSetup: "₹20,000 + ₹7,000",
    firstYearServerDomain: "₹4,000 – ₹6,000 (Base Server up to 5,000 SKUs)",
    renewalAmount: "₹8,000+ / yr (Domain, Server & Service)",
    seoMaintenanceAnnual: "+₹1,000 – ₹1,500 / yr",
    primaryColor: "#881337",
    accentColor: "#0d9488",
  },
  DOCTOR_PORTFOLIO: {
    label: "Doctor Portfolio Website",
    template: "doctor-portfolio",
    oneTimeSetup: "₹1,500 – ₹2,500",
    firstYearServerDomain: "₹1,000 / yr Subdomain (< ₹100/mo)",
    renewalAmount: "₹1,000 / yr (Subdomain) • ₹3,000–₹3,500 / yr (Custom Domain)",
    seoMaintenanceAnnual: "+₹500 / yr",
    primaryColor: "#0369a1",
    accentColor: "#0f766e",
  },
};

export const THEME_PRESETS: {
  id: string;
  name: string;
  primaryColor: string;
  accentColor: string;
  surfaceMode: "light" | "warm" | "clinical";
}[] = [
  { id: "teal", name: "Pharmacy Teal", primaryColor: "#0f766e", accentColor: "#059669", surfaceMode: "light" },
  { id: "blue", name: "Medical Blue", primaryColor: "#1d4ed8", accentColor: "#0284c7", surfaceMode: "clinical" },
  { id: "amber", name: "Wholesale Amber", primaryColor: "#b45309", accentColor: "#0f766e", surfaceMode: "warm" },
  { id: "crimson", name: "Hospital Rose", primaryColor: "#881337", accentColor: "#0d9488", surfaceMode: "clinical" },
  { id: "emerald", name: "Care Emerald", primaryColor: "#047857", accentColor: "#0d9488", surfaceMode: "light" },
  { id: "indigo", name: "Metro Indigo", primaryColor: "#3730a3", accentColor: "#0891b2", surfaceMode: "light" },
];

export const GALLERY_PRESET_IMAGES = [
  { label: "Pharmacy Dispensing Counter", url: "/gallery/pharmacy-counter.jpg" },
  { label: "Cold-Chain Insulin Fridge (2°C–8°C)", url: "/gallery/cold-chain-fridge.jpg" },
  { label: "Organized Medicine Racks", url: "/gallery/medicine-racks.jpg" },
  { label: "24x7 Hospital OPD/IPD Pharmacy", url: "/gallery/hospital-pharmacy.jpg" },
];

export function resolveGalleryImage(
  imageUrl: string | undefined,
  index: number,
  isHospital = false
): string {
  const trimmed = (imageUrl || "").trim();
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://")
  ) {
    return trimmed.replace(/\/gallery\/([^.]+)\.png$/, "/gallery/$1.jpg");
  }
  if (isHospital && index === 0) {
    return "/gallery/hospital-pharmacy.jpg";
  }
  const fallbacks = [
    "/gallery/pharmacy-counter.jpg",
    "/gallery/cold-chain-fridge.jpg",
    "/gallery/medicine-racks.jpg",
    "/gallery/hospital-pharmacy.jpg",
  ];
  return fallbacks[index % fallbacks.length];
}
