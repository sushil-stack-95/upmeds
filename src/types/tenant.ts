export type ThemeTemplate =
  | "retail-classic"
  | "retail-modern"
  | "wholesale-b2b"
  | "hospital-care"
  | "doctor-portfolio";

export type PlanType =
  | "SMALL_RETAIL"
  | "STANDARD_RETAIL"
  | "WHOLESALE_AGENCY"
  | "HOSPITAL_PHARMACY"
  | "DOCTOR_PORTFOLIO";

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
  ecommerceEnabled?: boolean;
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

export interface PortfolioCredentialItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description?: string;
  fileUrl?: string;
}

export interface DoctorPracticeLocation {
  id: string;
  placeType: "HOSPITAL" | "CLINIC";
  name: string;
  departmentOrRole: string;
  address: string;
  city: string;
  opdTiming: string;
  clinicContactNumber: string;
  consultationFee: string;
  googleMapUrl?: string;
}

export interface DoctorGalleryPhoto {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  uploadedAt: string;
}

export interface DoctorPortfolio {
  enabled: boolean;
  fullName: string;
  designation: string;
  specialty: string;
  registrationNo: string;
  experienceYears: string;
  photoUrl: string;
  bio: string;
  languages: string;
  specializations: string[];
  // Private personal contact details (Admin / Owner ONLY — stripped from public routes)
  personalEmail: string;
  personalPhone: string;
  permanentAddress: string;
  degrees: PortfolioCredentialItem[];
  certifications: PortfolioCredentialItem[];
  awards: PortfolioCredentialItem[];
  practiceLocations: DoctorPracticeLocation[];
  galleryPhotos: DoctorGalleryPhoto[]; // Strict max 10 photos
}

export type PublicDoctorPortfolio = Omit<
  DoctorPortfolio,
  "personalEmail" | "personalPhone" | "permanentAddress"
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

export interface EcommerceProduct {
  id: string;
  name: string;
  brandName: string;
  category: string;
  packSize: string;
  price: number;
  mrp: number;
  description: string;
  imageUrl?: string;
  inStock: boolean;
  rxRequired?: boolean;
  updatedAt: string;
}

export interface EcommercePaymentConfig {
  allowWhatsappOrder: boolean;
  allowCustomGateway: boolean;
  allowPayOnPickup: boolean;
  gatewayProvider: string;
  gatewayUrl: string;
  gatewayKeyId?: string;
  upiId?: string;
  deliveryFee: number;
  freeDeliveryAbove: number;
  orderInstructions?: string;
}

export interface EcommerceOrderItem {
  productId: string;
  name: string;
  packSize: string;
  price: number;
  qty: number;
  lineTotal: number;
}

export type EcommerceOrderStatus =
  | "NEW"
  | "CONFIRMED"
  | "DISPATCHED"
  | "DELIVERED"
  | "CANCELLED"
  | "ROLLED_BACK";

export type EcommercePaymentMethod =
  | "WHATSAPP"
  | "CUSTOM_GATEWAY"
  | "PAY_ON_PICKUP";

export interface EcommerceOrderEvent {
  id: number;
  fromStatus: string;
  toStatus: string;
  actorRole: string;
  actorNote: string;
  createdAt: string;
}

export interface EcommerceOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  fulfillmentType: "DELIVERY" | "PICKUP";
  paymentMethod: EcommercePaymentMethod;
  paymentRef?: string;
  items: EcommerceOrderItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  status: EcommerceOrderStatus;
  notes?: string;
  prescriptionUrl?: string;
  events?: EcommerceOrderEvent[];
  createdAt: string;
}

export interface StockHistoryEntry {
  id: string;
  fileName: string;
  updatedAt: string;
  totalItems: number;
  summaryNote?: string;
}

export interface HospitalOps {
  is24x7Pharmacy: boolean;
  emergencyPhone: string;
  dutyPharmacistDesk: string;
  tpaPanels: string[];
}

export interface StoreEcommerce {
  paymentConfig: EcommercePaymentConfig;
  products: EcommerceProduct[];
  orders: EcommerceOrder[];
}

export interface PublicStoreEcommerce {
  paymentConfig: EcommercePaymentConfig;
  products: EcommerceProduct[];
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
    imageUrl?: string;
  }[];
  latestStock: {
    fileName: string;
    updatedAt: string;
    totalItems: number;
  };
  stockHistory?: StockHistoryEntry[];
  hospitalOps?: HospitalOps;
  theme: StoreTheme;
  billing: StoreBilling;
  referral?: StoreReferral;
  ecommerce?: StoreEcommerce;
  doctorPortfolio?: DoctorPortfolio;
  brands: MedicineBrand[];
  newArrivals: NewBrandArrival[];
  doctors: DoctorRecord[];
  inquiries: StoreInquiry[];
  createdAt: string;
  updatedAt: string;
}

export interface PublicTenantStore
  extends Omit<TenantStore, "doctors" | "inquiries" | "ecommerce" | "doctorPortfolio"> {
  doctors: PublicDoctorRecord[];
  ecommerce?: PublicStoreEcommerce;
  doctorPortfolio?: PublicDoctorPortfolio;
}
