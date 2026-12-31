import mongoose, { Schema } from "mongoose";

const DoctorSubSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    degree: { type: String, required: true },
    department: { type: String, default: "General OPD" },
    opdTiming: { type: String, default: "" },
    fees: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
    homeAddress: { type: String, default: "" },
    contactNumber: { type: String, default: "" },
    emergencyContact: { type: String, default: "" },
  },
  { _id: false }
);

const BrandSubSchema = new Schema(
  {
    id: { type: String, required: true },
    brandName: { type: String, required: true },
    medicineName: { type: String, required: true },
    genericSalt: { type: String, default: "" },
    manufacturer: { type: String, default: "" },
    category: { type: String, default: "General" },
    ptr: { type: Number, default: 0 },
    ptc: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },
    isVisiblePublic: { type: Boolean, default: true },
    updatedAt: { type: String, default: "" },
  },
  { _id: false }
);

const NewArrivalSubSchema = new Schema(
  {
    id: { type: String, required: true },
    brandName: { type: String, required: true },
    productName: { type: String, required: true },
    genericSalt: { type: String, default: "" },
    manufacturer: { type: String, default: "" },
    slug: { type: String, required: true },
    seoTitle: { type: String, default: "" },
    inStock: { type: Boolean, default: true },
    highlightUntil: { type: String, default: "" },
    createdAt: { type: String, default: "" },
  },
  { _id: false }
);

const InquirySubSchema = new Schema(
  {
    id: { type: String, required: true },
    visitorName: { type: String, required: true },
    visitorPhone: { type: String, required: true },
    visitorEmail: { type: String, default: "" },
    message: { type: String, required: true },
    createdAt: { type: String, required: true },
  },
  { _id: false }
);

const StoreSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    subdomain: { type: String, required: true, unique: true, index: true },
    customDomain: { type: String, index: true, sparse: true },
    storeName: { type: String, required: true },
    city: { type: String, required: true, index: true },
    drugLicenseNo: { type: String, required: true },
    licenseHolderName: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
    contactPhone: { type: String, default: "" },
    whatsappNumber: { type: String, default: "" },
    adminEmail: { type: String, index: true, sparse: true },
    adminPasswordHash: { type: String, default: "" },
    owner: {
      name: String,
      designation: String,
      photoLabel: String,
    },
    pharmacist: {
      name: String,
      regNo: String,
      qualification: String,
    },
    location: {
      address: String,
      googleMapUrl: String,
    },
    gallery: [{ id: String, title: String, caption: String, imageUrl: String }],
    latestStock: {
      fileName: String,
      updatedAt: String,
      totalItems: Number,
    },
    stockHistory: [
      {
        id: String,
        fileName: String,
        updatedAt: String,
        totalItems: Number,
        summaryNote: String,
      },
    ],
    hospitalOps: {
      is24x7Pharmacy: { type: Boolean, default: true },
      emergencyPhone: { type: String, default: "" },
      dutyPharmacistDesk: { type: String, default: "" },
      tpaPanels: [String],
    },
    theme: {
      template: String,
      primaryColor: String,
      accentColor: String,
      surfaceMode: String,
      tagline: String,
    },
    billing: {
      planType: String,
      oneTimeSetup: String,
      firstYearServerDomain: String,
      renewalAmount: String,
      seoMaintenanceAnnual: String,
      seoEnabled: Boolean,
      ecommerceEnabled: { type: Boolean, default: false },
      status: String,
      expiresAt: String,
    },
    referral: {
      marketingMemberId: String,
      marketingMemberName: String,
      marketingMemberPhone: String,
      referralCode: String,
      matchedVisitId: String,
      linkedAt: String,
    },
    brands: [BrandSubSchema],
    newArrivals: [NewArrivalSubSchema],
    doctors: [DoctorSubSchema],
    ecommerce: {
      paymentConfig: {
        allowWhatsappOrder: { type: Boolean, default: true },
        allowCustomGateway: { type: Boolean, default: false },
        allowPayOnPickup: { type: Boolean, default: true },
        gatewayProvider: { type: String, default: "Razorpay / Custom Link" },
        gatewayUrl: { type: String, default: "" },
        gatewayKeyId: { type: String, default: "" },
        upiId: { type: String, default: "" },
        deliveryFee: { type: Number, default: 0 },
        freeDeliveryAbove: { type: Number, default: 499 },
        orderInstructions: { type: String, default: "" },
      },
      products: [
        {
          id: { type: String, required: true },
          name: { type: String, required: true },
          brandName: { type: String, default: "" },
          category: { type: String, default: "General" },
          packSize: { type: String, default: "1 Unit" },
          price: { type: Number, required: true },
          mrp: { type: Number, default: 0 },
          description: { type: String, default: "" },
          imageUrl: { type: String, default: "" },
          inStock: { type: Boolean, default: true },
          rxRequired: { type: Boolean, default: false },
          updatedAt: { type: String, default: "" },
        },
      ],
      orders: [
        {
          id: { type: String, required: true },
          orderNumber: { type: String, required: true },
          customerName: { type: String, required: true },
          customerPhone: { type: String, required: true },
          deliveryAddress: { type: String, default: "" },
          fulfillmentType: { type: String, default: "DELIVERY" },
          paymentMethod: { type: String, default: "WHATSAPP" },
          paymentRef: { type: String, default: "" },
          items: [
            {
              productId: { type: String, required: true },
              name: { type: String, required: true },
              packSize: { type: String, default: "" },
              price: { type: Number, required: true },
              qty: { type: Number, required: true },
              lineTotal: { type: Number, required: true },
            },
          ],
          subtotal: { type: Number, required: true },
          deliveryFee: { type: Number, default: 0 },
          totalAmount: { type: Number, required: true },
          status: { type: String, default: "NEW" },
          notes: { type: String, default: "" },
          prescriptionUrl: { type: String, default: "" },
          createdAt: { type: String, required: true },
        },
      ],
    },
    doctorPortfolio: {
      enabled: { type: Boolean, default: false },
      fullName: { type: String, default: "" },
      designation: { type: String, default: "" },
      specialty: { type: String, default: "" },
      registrationNo: { type: String, default: "" },
      experienceYears: { type: String, default: "" },
      photoUrl: { type: String, default: "" },
      bio: { type: String, default: "" },
      languages: { type: String, default: "English, Hindi" },
      specializations: [String],
      personalEmail: { type: String, default: "" },
      personalPhone: { type: String, default: "" },
      permanentAddress: { type: String, default: "" },
      degrees: [
        {
          id: String,
          title: String,
          issuer: String,
          year: String,
          description: String,
          fileUrl: String,
        },
      ],
      certifications: [
        {
          id: String,
          title: String,
          issuer: String,
          year: String,
          description: String,
          fileUrl: String,
        },
      ],
      awards: [
        {
          id: String,
          title: String,
          issuer: String,
          year: String,
          description: String,
          fileUrl: String,
        },
      ],
      practiceLocations: [
        {
          id: String,
          placeType: String,
          name: String,
          departmentOrRole: String,
          address: String,
          city: String,
          opdTiming: String,
          clinicContactNumber: String,
          consultationFee: String,
          googleMapUrl: String,
        },
      ],
      galleryPhotos: [
        {
          id: String,
          title: String,
          caption: String,
          imageUrl: String,
          uploadedAt: String,
        },
      ],
    },
    inquiries: [InquirySubSchema],
    createdAt: { type: String, required: true },
    updatedAt: { type: String, required: true },
  },
  { collection: "stores" }
);

const PaymentSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    storeId: { type: String, required: true, index: true },
    subdomain: { type: String, required: true, index: true },
    storeName: { type: String, required: true },
    planType: { type: String, required: true },
    paymentType: { type: String, required: true },
    serviceLabel: { type: String, required: true },
    amount: { type: Number, required: true },
    paymentMode: { type: String, required: true },
    transactionRef: { type: String, default: "" },
    paymentDate: { type: String, required: true },
    validFrom: { type: String, default: "" },
    validUntil: { type: String, default: "" },
    status: { type: String, default: "PAID" },
    notes: { type: String, default: "" },
    createdAt: { type: String, required: true },
  },
  { collection: "payments" }
);

const MarketingMemberSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    phone: { type: String, required: true, index: true },
    referralCode: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    status: { type: String, default: "ACTIVE" },
    createdAt: { type: String, required: true },
    updatedAt: { type: String, required: true },
  },
  { collection: "marketing_members" }
);

const MarketingVisitSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    marketingMemberId: { type: String, required: true, index: true },
    marketingMemberName: { type: String, required: true },
    marketingMemberPhone: { type: String, required: true },
    marketingMemberEmail: { type: String, required: true },
    visitDate: { type: String, required: true, index: true },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true, index: true },
    customerEmail: { type: String, default: "" },
    shopName: { type: String, required: true },
    shopAddress: { type: String, required: true },
    shopPhotoUrl: { type: String, default: "" },
    notes: { type: String, default: "" },
    followUpStatus: { type: String, default: "NEW" },
    convertedSubdomain: { type: String, default: "" },
    convertedStoreName: { type: String, default: "" },
    createdAt: { type: String, required: true },
  },
  { collection: "marketing_visits" }
);

const LeadInquirySchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    storeName: { type: String, required: true },
    mobile: { type: String, required: true },
    businessType: { type: String, required: true },
    includeSeo: { type: Boolean, default: false },
    message: { type: String, default: "" },
    lang: { type: String, default: "en" },
    createdAt: { type: String, required: true },
  },
  { collection: "lead_inquiries" }
);

const SiteVisitSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    count: { type: Number, default: 0 },
    updatedAt: { type: String, required: true },
  },
  { collection: "site_visits" }
);

export const StoreModel =
  mongoose.models.Store || mongoose.model("Store", StoreSchema);
export const PaymentModel =
  mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);
export const MarketingMemberModel =
  mongoose.models.MarketingMember ||
  mongoose.model("MarketingMember", MarketingMemberSchema);
export const MarketingVisitModel =
  mongoose.models.MarketingVisit ||
  mongoose.model("MarketingVisit", MarketingVisitSchema);
export const LeadInquiryModel =
  mongoose.models.LeadInquiry ||
  mongoose.model("LeadInquiry", LeadInquirySchema);
export const SiteVisitModel =
  mongoose.models.SiteVisit ||
  mongoose.model("SiteVisit", SiteVisitSchema);
