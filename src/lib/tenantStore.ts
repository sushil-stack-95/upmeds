import { promises as fs } from "node:fs";
import path from "node:path";
import type {
  DoctorPortfolio,
  PlanType,
  PublicDoctorPortfolio,
  PublicTenantStore,
  TenantStore,
  ThemeTemplate,
} from "@/types/tenant";
import { PLAN_DEFAULTS } from "@/config/themes";
import { connectMongo } from "@/lib/mongodb";
import { StoreModel } from "@/models/schemas";
import { resolveAndMarkMarketingReferral } from "@/lib/marketingStore";
import { hashPassword, verifyPassword } from "@/lib/marketingAuth";

export { PLAN_DEFAULTS, THEME_PRESETS } from "@/config/themes";

const SEED_STORES: TenantStore[] = [
  {
    id: "store_sharmamedical",
    subdomain: "sharmamedical",
    storeName: "Sharma Medical & Surgical Store",
    city: "Lucknow",
    drugLicenseNo: "UP-LKO-20B-123456 / 21B-123457",
    licenseHolderName: "Ramesh Kumar Sharma",
    contactEmail: "sharmamedical.lko@example.com",
    contactPhone: "+91 98390 11223",
    whatsappNumber: "919839011223",
    owner: {
      name: "Ramesh Kumar Sharma",
      designation: "Proprietor & License Holder",
      photoLabel: "Store Proprietor",
    },
    pharmacist: {
      name: "Ankit Verma",
      regNo: "UPPC-784512",
      qualification: "B.Pharm (Registered Pharmacist)",
    },
    location: {
      address: "Shop 14, Medicine Market, Aminabad, Lucknow, Uttar Pradesh 226018",
      googleMapUrl: "https://maps.google.com/?q=Aminabad+Lucknow+Uttar+Pradesh",
    },
    gallery: [
      {
        id: "g1",
        title: "Billing & Dispensing Counter",
        caption: "QR Code displayed at front billing desk",
        imageUrl: "/gallery/pharmacy-counter.jpg",
      },
      {
        id: "g2",
        title: "Cold-Chain Insulin Fridge (2°C–8°C)",
        caption: "Digital temperature log monitored daily",
        imageUrl: "/gallery/cold-chain-fridge.jpg",
      },
      {
        id: "g3",
        title: "Organized Schedule H1 & General Racks",
        caption: "Batch & expiry FIFO arrangement",
        imageUrl: "/gallery/medicine-racks.jpg",
      },
    ],
    latestStock: {
      fileName: "sharma-weekly-stock-dec-2026.xlsx",
      updatedAt: "2026-12-29",
      totalItems: 420,
    },
    theme: {
      template: "retail-modern",
      primaryColor: "#0f766e",
      accentColor: "#059669",
      surfaceMode: "light",
      tagline: "100% Genuine Medicines • Cold-Chain & Surgical Care in Aminabad, Lucknow",
    },
    billing: {
      planType: "STANDARD_RETAIL",
      oneTimeSetup: "₹10,000",
      firstYearServerDomain: "₹1,500 (Subdomain + Server)",
      renewalAmount: "₹4,500 / yr",
      seoMaintenanceAnnual: "+₹500 / yr",
      seoEnabled: true,
      ecommerceEnabled: true,
      status: "ACTIVE",
      expiresAt: "2027-12-30",
    },
    ecommerce: {
      paymentConfig: {
        allowWhatsappOrder: true,
        allowCustomGateway: true,
        allowPayOnPickup: true,
        gatewayProvider: "Razorpay / UPI Payment Link",
        gatewayUrl: "https://razorpay.me/@sharmamedicaldemo",
        gatewayKeyId: "",
        upiId: "sharmamedical@upi",
        deliveryFee: 30,
        freeDeliveryAbove: 499,
        orderInstructions:
          "Same-day local delivery in Aminabad & Lucknow. Prescription items verified before dispatch.",
      },
      products: [
        {
          id: "prod_dolo_650",
          name: "Dolo 650mg Strip (15 Tablets)",
          brandName: "Dolo 650",
          category: "Fever & Pain",
          packSize: "15 Tablets",
          price: 30,
          mrp: 34,
          description: "Paracetamol IP 650mg fever and mild pain relief tablets.",
          inStock: true,
          rxRequired: false,
          updatedAt: "2026-12-29",
        },
        {
          id: "prod_ors_electral",
          name: "Electral ORS Hydration Sachet (21.8g)",
          brandName: "Electral",
          category: "Hydration & Wellness",
          packSize: "21.8g Sachet",
          price: 21,
          mrp: 24,
          description: "WHO formula Oral Rehydration Salts for electrolyte balance.",
          inStock: true,
          rxRequired: false,
          updatedAt: "2026-12-29",
        },
        {
          id: "prod_volini_75g",
          name: "Volini Pain Relief Gel (75g)",
          brandName: "Volini",
          category: "Pain Care",
          packSize: "75g Tube",
          price: 225,
          mrp: 245,
          description: "Topical diclofenac gel for joint, back, and sprain pain relief.",
          inStock: true,
          rxRequired: false,
          updatedAt: "2026-12-29",
        },
        {
          id: "prod_accu_check",
          name: "Accu-Chek Active 50 Test Strips",
          brandName: "Accu-Chek",
          category: "Diabetes Care",
          packSize: "50 Strips Box",
          price: 890,
          mrp: 999,
          description: "Blood glucose monitoring test strips (genuine cold-stored pack).",
          inStock: true,
          rxRequired: false,
          updatedAt: "2026-12-29",
        },
      ],
      orders: [],
    },
    referral: {
      marketingMemberId: "mkt_demo_rahul",
      marketingMemberName: "Rahul Srivastava",
      marketingMemberPhone: "9839044556",
      referralCode: "REF-RAHUL-01",
      matchedVisitId: "vis_demo_2",
      linkedAt: "2026-12-01T10:00:00.000Z",
    },
    brands: [
      {
        id: "b1",
        brandName: "Augmentin 625 Duo",
        medicineName: "Augmentin 625 Duo Tablet (10s)",
        genericSalt: "Amoxycillin 500mg + Clavulanic Acid 125mg",
        manufacturer: "GSK",
        category: "Antibiotic",
        ptr: 162.5,
        ptc: 204.0,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-29",
      },
      {
        id: "b2",
        brandName: "Telma 40",
        medicineName: "Telma 40 Tablet (15s)",
        genericSalt: "Telmisartan 40mg",
        manufacturer: "Glenmark",
        category: "Cardiac Care",
        ptr: 148.0,
        ptc: 185.0,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-29",
      },
      {
        id: "b3",
        brandName: "Lantus SoloStar",
        medicineName: "Lantus SoloStar 100IU/ml Pen",
        genericSalt: "Insulin Glargine",
        manufacturer: "Sanofi",
        category: "Cold Chain (2°C–8°C)",
        ptr: 545.0,
        ptc: 642.0,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-29",
      },
    ],
    newArrivals: [
      {
        id: "na1",
        brandName: "Dolo 650",
        productName: "Dolo 650mg Strip (15 Tablets)",
        genericSalt: "Paracetamol IP 650mg",
        manufacturer: "Micro Labs",
        slug: "dolo-650-strip",
        seoTitle: "Dolo 650 Tablet Available at Sharma Medical Store Lucknow",
        inStock: true,
        highlightUntil: "2027-01-30",
        createdAt: "2026-12-28",
      },
      {
        id: "na2",
        brandName: "Volini Duo Gel",
        productName: "Volini Duo Pain Relief Gel 75g",
        genericSalt: "Diclofenac Diethylamine + Methyl Salicylate",
        manufacturer: "Sun Pharma",
        slug: "volini-duo-gel",
        seoTitle: "Volini Duo Gel Available at Sharma Medical Store Lucknow",
        inStock: true,
        highlightUntil: "2027-01-30",
        createdAt: "2026-12-27",
      },
    ],
    doctors: [],
    inquiries: [
      {
        id: "inq1",
        visitorName: "Sandeep Tiwari",
        visitorPhone: "9839100001",
        visitorEmail: "sandeep@example.com",
        message: "Do you have Lantus SoloStar pen available right now?",
        createdAt: "2026-12-29T09:15:00.000Z",
      },
    ],
    createdAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-29T10:00:00.000Z",
  },
  {
    id: "store_vermaclinic",
    subdomain: "vermaclinic",
    storeName: "Verma Jan Seva Medical Store",
    city: "Prayagraj",
    drugLicenseNo: "UP-PRJ-20-445210 / 21-445211",
    licenseHolderName: "Dinesh Verma",
    contactEmail: "vermaclinic.prj@example.com",
    contactPhone: "+91 94152 22334",
    whatsappNumber: "919415222334",
    owner: {
      name: "Dinesh Verma",
      designation: "Proprietor",
      photoLabel: "Owner Verified",
    },
    pharmacist: {
      name: "Priya Mishra",
      regNo: "UPPC-662190",
      qualification: "D.Pharm (Registered Pharmacist)",
    },
    location: {
      address: "Katra Crossing, Near University Road, Prayagraj, UP 211002",
      googleMapUrl: "https://maps.google.com/?q=Katra+Prayagraj+Uttar+Pradesh",
    },
    gallery: [
      {
        id: "vg1",
        title: "Store Front & License Board",
        caption: "Visible UP FSDA Drug License display",
        imageUrl: "/gallery/pharmacy-counter.jpg",
      },
      {
        id: "vg2",
        title: "Organized Medicine Shelves",
        caption: "Batch-tracked authentic stock",
        imageUrl: "/gallery/medicine-racks.jpg",
      },
    ],
    latestStock: {
      fileName: "verma-weekly-stock.csv",
      updatedAt: "2026-12-28",
      totalItems: 185,
    },
    theme: {
      template: "retail-classic",
      primaryColor: "#1d4ed8",
      accentColor: "#0284c7",
      surfaceMode: "clinical",
      tagline: "Trusted Neighborhood Pharmacy in Katra, Prayagraj",
    },
    billing: {
      planType: "SMALL_RETAIL",
      oneTimeSetup: "₹3,500 – ₹4,000",
      firstYearServerDomain: "₹1,500 (Subdomain + Server)",
      renewalAmount: "₹3,000 / yr",
      seoMaintenanceAnnual: "+₹500 / yr",
      seoEnabled: false,
      status: "ACTIVE",
      expiresAt: "2027-12-30",
    },
    brands: [
      {
        id: "vb1",
        brandName: "Pan-D",
        medicineName: "Pan-D Capsule (15s)",
        genericSalt: "Pantoprazole 40mg + Domperidone 30mg",
        manufacturer: "Alkem",
        category: "Gastro",
        ptr: 158.0,
        ptc: 199.0,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-28",
      },
      {
        id: "vb2",
        brandName: "Azithral 500",
        medicineName: "Azithral 500 Tablet (5s)",
        genericSalt: "Azithromycin 500mg",
        manufacturer: "Alembic",
        category: "Antibiotic",
        ptr: 96.0,
        ptc: 119.5,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-28",
      },
    ],
    newArrivals: [],
    doctors: [],
    inquiries: [],
    createdAt: "2026-12-05T10:00:00.000Z",
    updatedAt: "2026-12-28T10:00:00.000Z",
  },
  {
    id: "store_birhanadistributors",
    subdomain: "birhanadistributors",
    storeName: "Birhana Pharma Distributors Pvt. Ltd.",
    city: "Kanpur",
    drugLicenseNo: "UP-KNP-20B-900120 / 21B-900121",
    licenseHolderName: "Rajesh Agrawal",
    contactEmail: "orders@birhanadistributors.example.com",
    contactPhone: "+91 98380 55443",
    whatsappNumber: "919838055443",
    owner: {
      name: "Rajesh Agrawal",
      designation: "Managing Director",
      photoLabel: "Authorized Stockist",
    },
    pharmacist: {
      name: "Mohit Bajpai",
      regNo: "UPPC-519044",
      qualification: "B.Pharm • Wholesale Competent Person",
    },
    location: {
      address: "Plot 22, Birhana Road Wholesale Medicine Market, Kanpur, UP 208001",
      googleMapUrl: "https://maps.google.com/?q=Birhana+Road+Kanpur+Uttar+Pradesh",
    },
    gallery: [
      {
        id: "wg1",
        title: "AC Wholesale Godown",
        caption: "3-month stock batch traceability",
        imageUrl: "/gallery/medicine-racks.jpg",
      },
      {
        id: "wg2",
        title: "B2B Dispatch Desk",
        caption: "Same-day supply across Kanpur & nearby districts",
        imageUrl: "/gallery/pharmacy-counter.jpg",
      },
      {
        id: "wg3",
        title: "2°C–8°C Biological Cold Storage",
        caption: "Temp-monitored wholesale insulin & vaccine bank",
        imageUrl: "/gallery/cold-chain-fridge.jpg",
      },
    ],
    latestStock: {
      fileName: "birhana-wholesale-master-sku.xlsx",
      updatedAt: "2026-12-29",
      totalItems: 2400,
    },
    theme: {
      template: "wholesale-b2b",
      primaryColor: "#b45309",
      accentColor: "#0f766e",
      surfaceMode: "warm",
      tagline: "Authorized Wholesale Stockist • Bulk B2B Supply & 3-Month Stock History",
    },
    billing: {
      planType: "WHOLESALE_AGENCY",
      oneTimeSetup: "₹15,000",
      firstYearServerDomain: "₹3,000 – ₹4,000 (Domain + Server)",
      renewalAmount: "₹6,000 / yr",
      seoMaintenanceAnnual: "+₹500 / yr",
      seoEnabled: true,
      status: "ACTIVE",
      expiresAt: "2027-12-30",
    },
    brands: [
      {
        id: "wb1",
        brandName: "Monocef 1g Inj",
        medicineName: "Monocef 1g Injection Vial",
        genericSalt: "Ceftriaxone 1000mg",
        manufacturer: "Aristo",
        category: "Injectable (Wholesale Box)",
        ptr: 48.2,
        ptc: 67.5,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-29",
      },
      {
        id: "wb2",
        brandName: "Glycomet-GP 2",
        medicineName: "Glycomet-GP 2 Tablet (15s)",
        genericSalt: "Glimepiride 2mg + Metformin 500mg SR",
        manufacturer: "USV",
        category: "Diabetic",
        ptr: 132.0,
        ptc: 165.0,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-29",
      },
    ],
    newArrivals: [
      {
        id: "wna1",
        brandName: "Telmikind-H",
        productName: "Telmikind-H Wholesale Pack (10x10)",
        genericSalt: "Telmisartan 40mg + Hydrochlorothiazide 12.5mg",
        manufacturer: "Mankind Pharma",
        slug: "telmikind-h-wholesale",
        seoTitle: "Telmikind-H Wholesale Stockist in Birhana Road Kanpur",
        inStock: true,
        highlightUntil: "2027-01-30",
        createdAt: "2026-12-29",
      },
    ],
    doctors: [],
    inquiries: [],
    createdAt: "2026-12-10T10:00:00.000Z",
    updatedAt: "2026-12-29T10:00:00.000Z",
  },
  {
    id: "store_jeevandhara",
    subdomain: "jeevandhara",
    storeName: "Jeevan Dhara Multi-Specialty Hospital & Pharmacy",
    city: "Varanasi",
    drugLicenseNo: "UP-VNS-20B-771001 / 21B-771002",
    licenseHolderName: "Dr. Arvind Mishra (Medical Director)",
    contactEmail: "pharmacy@jeevandharahospital.example.com",
    contactPhone: "+91 99180 77889",
    whatsappNumber: "919918077889",
    owner: {
      name: "Dr. Arvind Mishra",
      designation: "Managing Director & Chief Physician",
      photoLabel: "Hospital Director",
    },
    pharmacist: {
      name: "Shashank Pandey",
      regNo: "UPPC-889120",
      qualification: "M.Pharm • Chief IPD/OPD Pharmacist",
    },
    location: {
      address: "BHU Lanka Road, Near Trauma Centre Gate, Varanasi, UP 221005",
      googleMapUrl: "https://maps.google.com/?q=Lanka+BHU+Varanasi+Uttar+Pradesh",
    },
    gallery: [
      {
        id: "hg1",
        title: "24x7 IPD & Emergency Pharmacy Counter",
        caption: "PTR & PTC transparency table verified",
        imageUrl: "/gallery/hospital-pharmacy.jpg",
      },
      {
        id: "hg2",
        title: "Cold-Chain ICU Injectables Storage",
        caption: "Digital 2°C–8°C critical care inventory",
        imageUrl: "/gallery/cold-chain-fridge.jpg",
      },
      {
        id: "hg3",
        title: "Hospital Central Medicine Racks",
        caption: "Multi-specialty OPD & IPD stock",
        imageUrl: "/gallery/medicine-racks.jpg",
      },
    ],
    latestStock: {
      fileName: "jeevandhara-hospital-ptr-ptc.xlsx",
      updatedAt: "2026-12-29",
      totalItems: 890,
    },
    hospitalOps: {
      is24x7Pharmacy: true,
      emergencyPhone: "+91 99180 77889",
      dutyPharmacistDesk: "24x7 IPD & Trauma Pharmacy Counter • Reg: UPPC-889120",
      tpaPanels: [
        "Ayushman Bharat (PM-JAY)",
        "CGHS",
        "ECHS",
        "Star Health",
        "HDFC ERGO",
        "ICICI Lombard",
        "New India Assurance",
      ],
    },
    theme: {
      template: "hospital-care",
      primaryColor: "#881337",
      accentColor: "#0d9488",
      surfaceMode: "clinical",
      tagline: "24x7 IPD/OPD Hospital Pharmacy • Transparent PTR/PTC & Specialist OPD Directory",
    },
    billing: {
      planType: "HOSPITAL_PHARMACY",
      oneTimeSetup: "₹20,000 + ₹7,000",
      firstYearServerDomain: "₹4,000 – ₹6,000 (Base Server up to 5,000 SKUs)",
      renewalAmount: "₹8,000+ / yr (Domain, Server & Service)",
      seoMaintenanceAnnual: "+₹1,000 – ₹1,500 / yr",
      seoEnabled: true,
      status: "ACTIVE",
      expiresAt: "2027-12-30",
    },
    brands: [
      {
        id: "hb1",
        brandName: "Monocef 1g IV",
        medicineName: "Monocef 1g Injection Vial",
        genericSalt: "Ceftriaxone 1000mg",
        manufacturer: "Aristo",
        category: "IPD Critical Care",
        ptr: 48.2,
        ptc: 67.5,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-29",
      },
      {
        id: "hb2",
        brandName: "Pantocid IV",
        medicineName: "Pantocid IV 40mg Vial",
        genericSalt: "Pantoprazole 40mg",
        manufacturer: "Sun Pharma",
        category: "IPD Gastro",
        ptr: 38.4,
        ptc: 54.0,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-29",
      },
      {
        id: "hb3",
        brandName: "Meronem 1g",
        medicineName: "Meronem 1g IV Injection",
        genericSalt: "Meropenem 1000mg",
        manufacturer: "Pfizer",
        category: "ICU Antibiotic",
        ptr: 1490.0,
        ptc: 1850.0,
        inStock: true,
        isVisiblePublic: true,
        updatedAt: "2026-12-29",
      },
    ],
    newArrivals: [
      {
        id: "hna1",
        brandName: "Enoxarin 40",
        productName: "Enoxarin 40mg Pre-filled Syringe",
        genericSalt: "Enoxaparin Sodium 40mg",
        manufacturer: "Abbott",
        slug: "enoxarin-40-syringe",
        seoTitle: "Enoxarin 40mg Available at Jeevan Dhara Hospital Pharmacy Varanasi",
        inStock: true,
        highlightUntil: "2027-01-30",
        createdAt: "2026-12-29",
      },
    ],
    doctors: [
      {
        id: "d1",
        name: "Dr. Arvind Mishra",
        degree: "MBBS, MD (General Medicine)",
        department: "Internal Medicine",
        opdTiming: "Mon–Sat • 10:00 AM – 2:00 PM",
        fees: "₹500",
        isActive: true,
        homeAddress: "PRIVATE: B-42 Ravindrapuri Colony, Varanasi",
        contactNumber: "PRIVATE: +91 99180 11111",
        emergencyContact: "PRIVATE: +91 99180 22222",
      },
      {
        id: "d2",
        name: "Dr. Neha Gupta",
        degree: "MBBS, MS (Obs & Gynae)",
        department: "Obstetrics & Gynaecology",
        opdTiming: "Mon–Sat • 4:00 PM – 7:00 PM",
        fees: "₹600",
        isActive: true,
        homeAddress: "PRIVATE: Lane 8, Mahmoorganj, Varanasi",
        contactNumber: "PRIVATE: +91 99180 33333",
        emergencyContact: "PRIVATE: +91 99180 44444",
      },
    ],
    inquiries: [],
    createdAt: "2026-12-12T10:00:00.000Z",
    updatedAt: "2026-12-29T10:00:00.000Z",
  },
  {
    id: "store_drarvind",
    subdomain: "drarvind",
    storeName: "Dr. Arvind Mishra — Consultant Physician & Diabetologist",
    city: "Varanasi",
    drugLicenseNo: "UPMC-44219 (NMC Registered Practitioner)",
    licenseHolderName: "Dr. Arvind Mishra",
    contactEmail: "clinic@drarvindmishra.example.com",
    contactPhone: "+91 542 236 7788",
    whatsappNumber: "919918077001",
    owner: {
      name: "Dr. Arvind Mishra",
      designation: "MBBS, MD (General Medicine)",
      photoLabel: "Doctor Profile",
    },
    pharmacist: {
      name: "Dr. Arvind Mishra",
      regNo: "UPMC-44219",
      qualification: "MD (Medicine) • Fellowship Diabetology",
    },
    location: {
      address: "Mishra Polyclinic, Ravindrapuri Extension, Varanasi, UP 221005",
      googleMapUrl: "https://maps.google.com/?q=Ravindrapuri+Varanasi+Uttar+Pradesh",
    },
    gallery: [
      {
        id: "dg1",
        title: "OPD Consultation Chamber",
        caption: "Morning OPD & Diabetes Clinic",
        imageUrl: "/gallery/hospital-pharmacy.jpg",
      },
      {
        id: "dg2",
        title: "Diagnostics & Pharmacy Support Desk",
        caption: "ECG & Point-of-Care Screening",
        imageUrl: "/gallery/pharmacy-counter.jpg",
      },
    ],
    latestStock: {
      fileName: "drarvind-profile-2026.json",
      updatedAt: "2026-12-30",
      totalItems: 0,
    },
    theme: {
      template: "doctor-portfolio",
      primaryColor: "#0369a1",
      accentColor: "#0f766e",
      surfaceMode: "clinical",
      tagline:
        "MBBS, MD (Medicine) • 14+ Years Clinical Experience in Diabetes, Cardiac & Critical Care",
    },
    billing: {
      planType: "DOCTOR_PORTFOLIO",
      oneTimeSetup: "₹1,500 – ₹2,500",
      firstYearServerDomain: "₹1,000 / yr Subdomain (< ₹100/mo)",
      renewalAmount: "₹1,000 / yr (Subdomain) • ₹3,000–₹3,500 / yr (Custom)",
      seoMaintenanceAnnual: "+₹500 / yr",
      seoEnabled: true,
      ecommerceEnabled: false,
      status: "ACTIVE",
      expiresAt: "2027-12-30",
    },
    doctorPortfolio: {
      enabled: true,
      fullName: "Dr. Arvind Mishra",
      designation: "Senior Consultant Physician & Diabetologist",
      specialty: "Internal Medicine, Diabetes & Hypertension Care",
      registrationNo: "UPMC-44219",
      experienceYears: "14+ Years Experience",
      photoUrl: "/gallery/hospital-pharmacy.jpg",
      bio: "Experienced Internal Medicine & Metabolic Specialist serving patients across Varanasi and Purvanchal. Special focus on evidence-based Type 2 Diabetes reversal/management, Resistant Hypertension, Thyroid disorders, and preventive cardiac screening.",
      languages: "English, Hindi, Bhojpuri",
      specializations: [
        "Type 1 & Type 2 Diabetes Care",
        "Hypertension & Cardiac Risk",
        "Thyroid & Metabolic Disorders",
        "Fever, Infections & Critical Care",
        "Geriatric Preventive Health",
      ],
      personalEmail: "PRIVATE: arvind.personal@example.com",
      personalPhone: "PRIVATE: +91 99180 11111",
      permanentAddress: "PRIVATE: B-42 Ravindrapuri Colony, Lane 3, Varanasi, UP 221005",
      degrees: [
        {
          id: "deg1",
          title: "MBBS",
          issuer: "King George's Medical University (KGMU), Lucknow",
          year: "2010",
          description: "Honours in General Medicine & Pharmacology",
          fileUrl: "",
        },
        {
          id: "deg2",
          title: "MD (General Medicine)",
          issuer: "Institute of Medical Sciences (IMS-BHU), Varanasi",
          year: "2014",
          description: "Postgraduate Thesis on Glycemic Variability & Vascular Risk",
          fileUrl: "",
        },
        {
          id: "deg3",
          title: "Post-Doctoral Fellowship in Diabetology",
          issuer: "Christian Medical College (CMC) / Distance Fellowship",
          year: "2016",
          description: "Specialized training in Insulin Pump & Diabetic Foot Care",
          fileUrl: "",
        },
      ],
      certifications: [
        {
          id: "cert1",
          title: "ACLS & BLS Provider Certification",
          issuer: "American Heart Association (AHA)",
          year: "2024",
          description: "Advanced Cardiac Life Support",
          fileUrl: "",
        },
        {
          id: "cert2",
          title: "Certificate Course in Evidence-Based Management of Thyroid",
          issuer: "RSSDI / Endocrine Society of India",
          year: "2022",
          description: "Clinical endocrinology update",
          fileUrl: "",
        },
      ],
      awards: [
        {
          id: "awd1",
          title: "UP Chikitsa Ratna Samman",
          issuer: "Purvanchal Physicians Association, Varanasi",
          year: "2023",
          description: "Recognized for community diabetes awareness camps",
          fileUrl: "",
        },
        {
          id: "awd2",
          title: "Best Clinical Case Presentation",
          issuer: "APICON State Chapter",
          year: "2021",
          description: "First prize for ICU sepsis stewardship study",
          fileUrl: "",
        },
      ],
      practiceLocations: [
        {
          id: "loc1",
          placeType: "HOSPITAL",
          name: "Jeevan Dhara Multi-Specialty Hospital",
          departmentOrRole: "Senior Consultant — Department of Internal Medicine",
          address: "BHU Lanka Road, Near Trauma Centre Gate",
          city: "Varanasi, UP",
          opdTiming: "Mon–Sat • 10:00 AM – 2:00 PM",
          clinicContactNumber: "+91 542 236 7788",
          consultationFee: "₹500",
          googleMapUrl: "https://maps.google.com/?q=Lanka+BHU+Varanasi",
        },
        {
          id: "loc2",
          placeType: "CLINIC",
          name: "Mishra Polyclinic & Diabetes Care Centre",
          departmentOrRole: "Chief Physician (Evening OPD)",
          address: "Shop 12, Ground Floor, Ravindrapuri Extension",
          city: "Varanasi, UP",
          opdTiming: "Mon–Sat • 5:30 PM – 8:30 PM (Sunday Closed)",
          clinicContactNumber: "+91 99180 77001",
          consultationFee: "₹400",
          googleMapUrl: "https://maps.google.com/?q=Ravindrapuri+Varanasi",
        },
      ],
      galleryPhotos: [
        {
          id: "dgal1",
          title: "Consultation Chamber — Jeevan Dhara Hospital",
          caption: "Morning OPD consultation desk",
          imageUrl: "/gallery/hospital-pharmacy.jpg",
          uploadedAt: "2026-12-29",
        },
        {
          id: "dgal2",
          title: "Diagnostics & Patient Counseling Area",
          caption: "HbA1c & blood pressure screening point",
          imageUrl: "/gallery/pharmacy-counter.jpg",
          uploadedAt: "2026-12-29",
        },
        {
          id: "dgal3",
          title: "Clinical Pharmacy Support Wing",
          caption: "Cold-chain insulin & emergency supplies",
          imageUrl: "/gallery/cold-chain-fridge.jpg",
          uploadedAt: "2026-12-29",
        },
      ],
    },
    brands: [],
    newArrivals: [],
    doctors: [],
    inquiries: [],
    createdAt: "2026-12-15T10:00:00.000Z",
    updatedAt: "2026-12-30T10:00:00.000Z",
  },
];

const DATA_FILE = path.join(process.cwd(), "data", "tenants.json");
let memoryStores: TenantStore[] | null = null;

async function readStoresFile(): Promise<TenantStore[]> {
  if (memoryStores) return memoryStores;

  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as TenantStore[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      memoryStores = parsed;
      return memoryStores;
    }
  } catch {
    // Seed initial file below
  }

  memoryStores = structuredClone(SEED_STORES);
  await writeStoresFile(memoryStores);
  return memoryStores;
}

async function writeStoresFile(stores: TenantStore[]): Promise<void> {
  memoryStores = stores;
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(stores, null, 2), "utf8");
  } catch {
    // Read-only filesystem fallback keeps in-memory store working
  }
}

async function ensureMongoSeeded(): Promise<void> {
  const count = await StoreModel.countDocuments();
  if (count === 0) {
    await StoreModel.insertMany(SEED_STORES);
  }
}

export async function listAllStores(): Promise<TenantStore[]> {
  if (await connectMongo()) {
    await ensureMongoSeeded();
    return StoreModel.find().sort({ createdAt: -1 }).lean<TenantStore[]>();
  }
  return readStoresFile();
}

export async function getStoreBySubdomainOrDomain(
  tenantKey: string
): Promise<TenantStore | undefined> {
  const normalized = tenantKey.trim().toLowerCase().replace(/^www\./, "");
  if (await connectMongo()) {
    await ensureMongoSeeded();
    const all = await StoreModel.find().lean<TenantStore[]>();
    return all.find(
      (s) =>
        s.subdomain.toLowerCase() === normalized ||
        (s.customDomain &&
          s.customDomain.toLowerCase().replace(/^www\./, "") === normalized)
    );
  }

  const stores = await readStoresFile();
  return stores.find(
    (s) =>
      s.subdomain.toLowerCase() === normalized ||
      (s.customDomain &&
        s.customDomain.toLowerCase().replace(/^www\./, "") === normalized)
  );
}

export const DEFAULT_ECOMMERCE_CONFIG = {
  allowWhatsappOrder: true,
  allowCustomGateway: false,
  allowPayOnPickup: true,
  gatewayProvider: "Razorpay / Custom Link",
  gatewayUrl: "",
  gatewayKeyId: "",
  upiId: "",
  deliveryFee: 0,
  freeDeliveryAbove: 499,
  orderInstructions: "",
};

export const DEFAULT_DOCTOR_PORTFOLIO: DoctorPortfolio = {
  enabled: false,
  fullName: "",
  designation: "Consultant Physician",
  specialty: "General Medicine",
  registrationNo: "",
  experienceYears: "",
  photoUrl: "",
  bio: "",
  languages: "English, Hindi",
  specializations: [],
  personalEmail: "",
  personalPhone: "",
  permanentAddress: "",
  degrees: [],
  certifications: [],
  awards: [],
  practiceLocations: [],
  galleryPhotos: [],
};

export function sanitizeStoreForAdmin(store: TenantStore): TenantStore {
  const { adminPasswordHash: _hash, ...rest } = store;
  void _hash;
  return {
    ...rest,
    billing: {
      ...rest.billing,
      ecommerceEnabled: Boolean(rest.billing?.ecommerceEnabled),
    },
    ecommerce: {
      paymentConfig: {
        ...DEFAULT_ECOMMERCE_CONFIG,
        ...(rest.ecommerce?.paymentConfig || {}),
      },
      products: Array.isArray(rest.ecommerce?.products) ? rest.ecommerce.products : [],
      orders: Array.isArray(rest.ecommerce?.orders) ? rest.ecommerce.orders : [],
    },
    doctorPortfolio: {
      ...DEFAULT_DOCTOR_PORTFOLIO,
      ...(rest.doctorPortfolio || {}),
      specializations: Array.isArray(rest.doctorPortfolio?.specializations)
        ? rest.doctorPortfolio.specializations
        : [],
      degrees: Array.isArray(rest.doctorPortfolio?.degrees) ? rest.doctorPortfolio.degrees : [],
      certifications: Array.isArray(rest.doctorPortfolio?.certifications)
        ? rest.doctorPortfolio.certifications
        : [],
      awards: Array.isArray(rest.doctorPortfolio?.awards) ? rest.doctorPortfolio.awards : [],
      practiceLocations: Array.isArray(rest.doctorPortfolio?.practiceLocations)
        ? rest.doctorPortfolio.practiceLocations
        : [],
      galleryPhotos: Array.isArray(rest.doctorPortfolio?.galleryPhotos)
        ? rest.doctorPortfolio.galleryPhotos
        : [],
    },
  };
}

/**
 * Strips private Doctor fields (homeAddress, contactNumber, emergencyContact,
 * doctorPortfolio personalEmail/personalPhone/permanentAddress),
 * private inquiries, customer orders, and admin credentials before returning store data to public routes.
 */
export function toPublicTenantStore(store: TenantStore): PublicTenantStore {
  const {
    inquiries: _inquiries,
    doctors,
    adminPasswordHash: _hash,
    adminEmail: _adminEmail,
    ecommerce,
    doctorPortfolio,
    ...rest
  } = store;
  void _inquiries;
  void _hash;
  void _adminEmail;
  const ecommerceEnabled = Boolean(store.billing?.ecommerceEnabled);

  let publicPortfolio: PublicDoctorPortfolio | undefined;
  if (doctorPortfolio?.enabled) {
    const {
      personalEmail: _pe,
      personalPhone: _pp,
      permanentAddress: _pa,
      ...pubFields
    } = doctorPortfolio;
    void _pe;
    void _pp;
    void _pa;
    publicPortfolio = {
      ...pubFields,
      specializations: Array.isArray(pubFields.specializations) ? pubFields.specializations : [],
      degrees: Array.isArray(pubFields.degrees) ? pubFields.degrees : [],
      certifications: Array.isArray(pubFields.certifications) ? pubFields.certifications : [],
      awards: Array.isArray(pubFields.awards) ? pubFields.awards : [],
      practiceLocations: Array.isArray(pubFields.practiceLocations)
        ? pubFields.practiceLocations
        : [],
      galleryPhotos: Array.isArray(pubFields.galleryPhotos)
        ? pubFields.galleryPhotos.slice(0, 10)
        : [],
    };
  }

  return {
    ...rest,
    billing: {
      ...rest.billing,
      ecommerceEnabled,
    },
    ecommerce: ecommerceEnabled
      ? {
          paymentConfig: {
            ...DEFAULT_ECOMMERCE_CONFIG,
            ...(ecommerce?.paymentConfig || {}),
          },
          products: Array.isArray(ecommerce?.products) ? ecommerce.products : [],
        }
      : undefined,
    doctorPortfolio: publicPortfolio,
    doctors: doctors
      .filter((d) => d.isActive)
      .map(({ homeAddress: _h, contactNumber: _c, emergencyContact: _e, ...pub }) => {
        void _h;
        void _c;
        void _e;
        return pub;
      }),
  };
}

export async function createTenantStore(input: {
  subdomain: string;
  customDomain?: string;
  storeName: string;
  city: string;
  drugLicenseNo: string;
  licenseHolderName: string;
  contactEmail: string;
  contactPhone: string;
  planType: PlanType;
  template: ThemeTemplate;
  primaryColor: string;
  accentColor: string;
  surfaceMode: "light" | "warm" | "clinical";
  tagline: string;
  seoEnabled: boolean;
  ecommerceEnabled?: boolean;
  ownerName: string;
  pharmacistName: string;
  pharmacistRegNo: string;
  address: string;
  referralCode?: string;
  referralMemberId?: string;
  adminEmail?: string;
  adminPassword?: string;
}): Promise<TenantStore> {
  const stores = await listAllStores();
  const cleanSub = input.subdomain
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "");

  if (!cleanSub || cleanSub.length < 3) {
    throw new Error("Subdomain must be at least 3 alphanumeric characters.");
  }

  if (["www", "admin", "api", "mail", "ftp"].includes(cleanSub)) {
    throw new Error("This subdomain is reserved.");
  }

  if (stores.some((s) => s.subdomain.toLowerCase() === cleanSub)) {
    throw new Error(`Subdomain "${cleanSub}.upmeds.in" already exists.`);
  }

  const defaults = PLAN_DEFAULTS[input.planType];
  const now = new Date();
  const nextYear = new Date(now);
  nextYear.setFullYear(nextYear.getFullYear() + 1);

  const { referral } = await resolveAndMarkMarketingReferral({
    referralCode: input.referralCode,
    memberId: input.referralMemberId,
    customerPhone: input.contactPhone,
    convertedSubdomain: cleanSub,
    convertedStoreName: input.storeName.trim(),
    applyConversion: true,
  });

  const created: TenantStore = {
    id: `store_${cleanSub}_${Date.now()}`,
    subdomain: cleanSub,
    customDomain: input.customDomain?.trim().toLowerCase() || undefined,
    storeName: input.storeName.trim(),
    city: input.city.trim(),
    drugLicenseNo: input.drugLicenseNo.trim(),
    licenseHolderName: input.licenseHolderName.trim(),
    contactEmail: input.contactEmail.trim(),
    contactPhone: input.contactPhone.trim(),
    whatsappNumber: input.contactPhone.replace(/[^\d]/g, ""),
    adminEmail: (input.adminEmail || input.contactEmail).trim().toLowerCase(),
    adminPasswordHash: input.adminPassword
      ? hashPassword(input.adminPassword)
      : hashPassword("Store@123"),
    owner: {
      name: input.ownerName.trim() || input.licenseHolderName.trim(),
      designation: "Proprietor & License Holder",
      photoLabel: "Owner Verified",
    },
    pharmacist: {
      name: input.pharmacistName.trim() || "Registered Pharmacist",
      regNo: input.pharmacistRegNo.trim() || "UPPC-PENDING",
      qualification: "Registered Pharmacist",
    },
    location: {
      address: input.address.trim() || `${input.city.trim()}, Uttar Pradesh`,
      googleMapUrl: `https://maps.google.com/?q=${encodeURIComponent(
        `${input.storeName} ${input.city} Uttar Pradesh`
      )}`,
    },
    gallery: [
      {
        id: `gal_${Date.now()}_1`,
        title: "Main Dispensing Counter",
        caption: "UP FSDA QR Code & Drug License display",
        imageUrl:
          input.planType === "HOSPITAL_PHARMACY"
            ? "/gallery/hospital-pharmacy.jpg"
            : "/gallery/pharmacy-counter.jpg",
      },
      {
        id: `gal_${Date.now()}_2`,
        title: "Organized Medicine Shelves",
        caption: "Batch & expiry FIFO stocked pharmacy racks",
        imageUrl: "/gallery/medicine-racks.jpg",
      },
    ],
    latestStock: {
      fileName: `${cleanSub}-initial-stock.xlsx`,
      updatedAt: now.toISOString().slice(0, 10),
      totalItems: 0,
    },
    theme: {
      template: input.template || defaults.template,
      primaryColor: input.primaryColor || defaults.primaryColor,
      accentColor: input.accentColor || defaults.accentColor,
      surfaceMode: input.surfaceMode || "light",
      tagline:
        input.tagline.trim() ||
        `UP FSDA Compliant Pharmacy in ${input.city.trim()}`,
    },
    billing: {
      planType: input.planType,
      oneTimeSetup: defaults.oneTimeSetup,
      firstYearServerDomain: defaults.firstYearServerDomain,
      renewalAmount: defaults.renewalAmount,
      seoMaintenanceAnnual: defaults.seoMaintenanceAnnual,
      seoEnabled: input.seoEnabled,
      ecommerceEnabled: Boolean(input.ecommerceEnabled),
      status: "ACTIVE",
      expiresAt: nextYear.toISOString().slice(0, 10),
    },
    ecommerce: {
      paymentConfig: { ...DEFAULT_ECOMMERCE_CONFIG },
      products: [],
      orders: [],
    },
    doctorPortfolio: {
      ...DEFAULT_DOCTOR_PORTFOLIO,
      enabled:
        input.planType === "DOCTOR_PORTFOLIO" || input.template === "doctor-portfolio",
      fullName: input.ownerName.trim() || input.storeName.trim(),
      registrationNo: input.pharmacistRegNo.trim() || input.drugLicenseNo.trim(),
      personalEmail: input.contactEmail.trim(),
      personalPhone: input.contactPhone.trim(),
      permanentAddress: input.address.trim(),
      practiceLocations:
        input.planType === "DOCTOR_PORTFOLIO" || input.template === "doctor-portfolio"
          ? [
              {
                id: `loc_${Date.now()}`,
                placeType: "CLINIC",
                name: input.storeName.trim(),
                departmentOrRole: "Consultant OPD",
                address: input.address.trim() || input.city.trim(),
                city: input.city.trim(),
                opdTiming: "Mon–Sat • 10:00 AM – 2:00 PM & 5:00 PM – 8:00 PM",
                clinicContactNumber: input.contactPhone.trim(),
                consultationFee: "₹500",
                googleMapUrl: `https://maps.google.com/?q=${encodeURIComponent(
                  `${input.storeName} ${input.city}`
                )}`,
              },
            ]
          : [],
    },
    referral,
    brands: [],
    newArrivals: [],
    doctors: [],
    inquiries: [],
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };

  if (await connectMongo()) {
    await StoreModel.create(created);
    return created;
  }

  await writeStoresFile([created, ...stores]);
  return created;
}

export async function updateTenantStore(
  subdomain: string,
  updater: (store: TenantStore) => TenantStore
): Promise<TenantStore> {
  if (await connectMongo()) {
    await ensureMongoSeeded();
    const existing = await StoreModel.findOne({
      subdomain: subdomain.toLowerCase(),
    }).lean<TenantStore | null>();
    if (!existing) {
      throw new Error(`Store "${subdomain}" not found.`);
    }
    const updated = updater({
      ...existing,
      updatedAt: new Date().toISOString(),
    });
    await StoreModel.updateOne({ id: existing.id }, { $set: updated });
    return updated;
  }

  const stores = await readStoresFile();
  const idx = stores.findIndex(
    (s) => s.subdomain.toLowerCase() === subdomain.toLowerCase()
  );
  if (idx === -1) {
    throw new Error(`Store "${subdomain}" not found.`);
  }
  const updated = updater({
    ...stores[idx],
    updatedAt: new Date().toISOString(),
  });
  const next = [...stores];
  next[idx] = updated;
  await writeStoresFile(next);
  return updated;
}

export async function authenticateStoreAdmin(
  identifier: string,
  password: string
): Promise<TenantStore> {
  const cleanId = identifier.trim().toLowerCase();
  const stores = await listAllStores();
  const store = stores.find(
    (s) =>
      s.subdomain.toLowerCase() === cleanId ||
      (s.adminEmail || s.contactEmail).toLowerCase() === cleanId
  );

  if (!store) {
    throw new Error("Invalid store email/subdomain or password.");
  }

  // Seeded demo stores without custom hash accept default demo password Store@123
  const valid = store.adminPasswordHash
    ? verifyPassword(password, store.adminPasswordHash)
    : password === "Store@123";

  if (!valid) {
    throw new Error("Invalid store email/subdomain or password.");
  }

  return store;
}

export async function updateStoreAdminPassword(
  subdomain: string,
  newPassword: string,
  adminEmail?: string
): Promise<TenantStore> {
  if (newPassword.length < 6) {
    throw new Error("Store admin password must be at least 6 characters.");
  }
  return updateTenantStore(subdomain, (store) => ({
    ...store,
    adminEmail: adminEmail ? adminEmail.trim().toLowerCase() : store.adminEmail || store.contactEmail,
    adminPasswordHash: hashPassword(newPassword),
  }));
}
