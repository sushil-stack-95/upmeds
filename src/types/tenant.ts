export type ThemeTemplate =
  | "retail-classic"
  | "retail-modern"
  | "wholesale-b2b"
  | "hospital-care";

export type PlanType =
  | "SMALL_RETAIL"
  | "STANDARD_RETAIL"
  | "WHOLESALE_AGENCY"
  | "HOSPITAL_PHARMACY";

export interface StoreTheme {
  template: ThemeTemplate;
  primaryColor: string;
  accentColor: string;
  surfaceMode: "light" | "warm" | "clinical";
  tagline: string;
}

export interface StoreBilling {
  planType: PlanType;
  oneTimeSetup: string;
  firstYearServerDomain: string;
  renewalAmount: string;
  seoMaintenanceAnnual: string;
  seoEnabled: boolean;
  status: "ACTIVE" | "SUSPENDED";
  expiresAt: string;
}

export interface StoreReferral {
  marketingMemberId: string;
  marketingMemberName: string;
  marketingMemberPhone: string;
  referralCode: string;
  matchedVisitId?: string;
  linkedAt: string;
}

export type PaymentCategory =
  | "STARTING_SETUP"
  | "FIRST_YEAR_SERVER"
  | "ANNUAL_RENEWAL"
  | "SEO_SETUP"
  | "SEO_RENEWAL"
  | "ADDON_SERVICE";

export type PaymentMode = "UPI" | "BANK_TRANSFER" | "CASH" | "RAZORPAY";
export type PaymentStatus = "PAID" | "PENDING" | "REFUNDED";

export interface PaymentRecord {
  id: string;
  storeId: string;
  subdomain: string;
  storeName: string;
  planType: PlanType;
  paymentType: PaymentCategory;
  serviceLabel: string;
  amount: number;
  paymentMode: PaymentMode;
  transactionRef: string;
  paymentDate: string;
  validFrom: string;
  validUntil: string;
  status: PaymentStatus;
  notes: string;
  createdAt: string;
}

export interface DoctorRecord {
  id: string;
  name: string;
  degree: string;
  department: string;
  opdTiming: string;
  fees: string;
  isActive: boolean;
  homeAddress: string;
  contactNumber: string;
  emergencyContact: string;
}

export type PublicDoctorRecord = Omit<
  DoctorRecord,
  "homeAddress" | "contactNumber" | "emergencyContact"
>;

export interface MedicineBrand {
  id: string;
  brandName: string;
  medicineName: string;
  genericSalt: string;
  manufacturer: string;
  category: string;
  ptr: number;
  ptc: number;
  inStock: boolean;
  isVisiblePublic: boolean;
  updatedAt: string;
}

export interface NewBrandArrival {
  id: string;
  brandName: string;
  productName: string;
  genericSalt: string;
  manufacturer: string;
  slug: string;
  seoTitle: string;
  inStock: boolean;
  highlightUntil: string;
  createdAt: string;
}

export interface StoreInquiry {
  id: string;
  visitorName: string;
  visitorPhone: string;
  visitorEmail: string;
  message: string;
  createdAt: string;
}

export interface TenantStore {
  id: string;
  subdomain: string;
  customDomain?: string;
  storeName: string;
  city: string;
  drugLicenseNo: string;
  licenseHolderName: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  adminEmail?: string;
  adminPasswordHash?: string;
  owner: {
    name: string;
    designation: string;
    photoLabel: string;
  };
  pharmacist: {
    name: string;
    regNo: string;
    qualification: string;
  };
  location: {
    address: string;
    googleMapUrl: string;
  };
  gallery: {
    id: string;
    title: string;
    caption: string;
  }[];
  latestStock: {
    fileName: string;
    updatedAt: string;
    totalItems: number;
  };
  theme: StoreTheme;
  billing: StoreBilling;
  referral?: StoreReferral;
  brands: MedicineBrand[];
  newArrivals: NewBrandArrival[];
  doctors: DoctorRecord[];
  inquiries: StoreInquiry[];
  createdAt: string;
  updatedAt: string;
}

export interface PublicTenantStore
  extends Omit<TenantStore, "doctors" | "inquiries"> {
  doctors: PublicDoctorRecord[];
}
