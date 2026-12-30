export type BusinessTypeOption =
  | "Small Retail Store"
  | "Standard Retail Pharmacy"
  | "Wholesale Agency / Distributor"
  | "Hospital Pharmacy";

export interface PricingTier {
  id: string;
  selectValue: BusinessTypeOption;
  popular?: boolean;
  dark?: boolean;
  nameEn: string;
  nameHi: string;
  subEn: string;
  subHi: string;
  setupPrice: string;
  setupLabelEn: string;
  setupLabelHi: string;
  firstYearServerEn: string;
  firstYearServerHi: string;
  renewalEn: string;
  renewalHi: string;
  seoAddonEn: string;
  seoAddonHi: string;
  featuresEn: string[];
  featuresHi: string[];
}

export const pricingTiers: PricingTier[] = [
  {
    id: "small-retail",
    selectValue: "Small Retail Store",
    nameEn: "Small Retail Store",
    nameHi: "छोटा रिटेल स्टोर",
    subEn: "Local / Mohalla medical store",
    subHi: "मोहल्ला / लोकल मेडिकल स्टोर",
    setupPrice: "₹3,500 – ₹4,000",
    setupLabelEn: "One-Time Making & Setup",
    setupLabelHi: "वन-टाइम मेकिंग व सेटअप",
    firstYearServerEn: "1st Year Server & Subdomain: ₹1,500",
    firstYearServerHi: "पहला वर्ष सर्वर व सबडोमेन: ₹1,500",
    renewalEn: "Renewal (2nd Yr+): ₹3,000 / yr",
    renewalHi: "रिन्यूअल (दूसरे वर्ष से): ₹3,000 / वर्ष",
    seoAddonEn: "Optional SEO Maint. (2nd Yr+): +₹500 / yr",
    seoAddonHi: "वैकल्पिक SEO मेंटेनेंस (2nd Yr+): +₹500 / वर्ष",
    featuresEn: [
      "Unique Subdomain (store.upmeds.in)",
      "Drug License & Pharmacist Profile",
      "Weekly Stock PDF + Printable A4 QR Poster",
    ],
    featuresHi: [
      "यूनिक सबडोमेन (store.upmeds.in)",
      "ड्रग लाइसेंस व फार्मासिस्ट प्रोफाइल",
      "साप्ताहिक स्टॉक PDF + प्रिंट-रेडी A4 QR पोस्टर",
    ],
  },
  {
    id: "standard-retail",
    selectValue: "Standard Retail Pharmacy",
    popular: true,
    nameEn: "Standard Retail Pharmacy",
    nameHi: "स्टैंडर्ड रिटेल फार्मेसी",
    subEn: "Full-featured pharmacy with Excel & SEO",
    subHi: "Excel, गैलरी और SEO के साथ मुख्य रिटेल स्टोर",
    setupPrice: "₹10,000",
    setupLabelEn: "One-Time Setup (Making & Other Services)",
    setupLabelHi: "वन-टाइम सेटअप (मेकिंग व अन्य सेवाएं)",
    firstYearServerEn: "1st Year Server & Subdomain: ₹1,500",
    firstYearServerHi: "पहला वर्ष सर्वर व सबडोमेन: ₹1,500",
    renewalEn: "Renewal (2nd Yr+): ₹4,500 / yr",
    renewalHi: "रिन्यूअल (दूसरे वर्ष से): ₹4,500 / वर्ष",
    seoAddonEn: "Optional SEO Maint. (2nd Yr+): +₹500 / yr",
    seoAddonHi: "वैकल्पिक SEO मेंटेनेंस (2nd Yr+): +₹500 / वर्ष",
    featuresEn: [
      "Excel Bulk Brand Upload + Single CRUD",
      "New Brand Arrivals + Auto-SEO (/brands/[slug])",
      "Owner Photo, Gallery, Google Map & Contact Form",
    ],
    featuresHi: [
      "Excel बल्क ब्रांड अपलोड + सिंगल CRUD",
      "नए ब्रांड्स + ऑटो-SEO (/brands/[slug]) पेज",
      "मालिक फोटो, गैलरी, Google मैप व Contact फॉर्म",
    ],
  },
  {
    id: "wholesale-agency",
    selectValue: "Wholesale Agency / Distributor",
    nameEn: "Wholesale Agency",
    nameHi: "होलसेल एजेंसी",
    subEn: "Distributors, C&F & stockists",
    subHi: "डिस्ट्रीब्यूटर, स्टॉकिस्ट एवं थोक विक्रेता",
    setupPrice: "₹15,000",
    setupLabelEn: "One-Time Setup (Making & Other Services)",
    setupLabelHi: "वन-टाइम सेटअप (मेकिंग व अन्य सेवाएं)",
    firstYearServerEn: "1st Year Server & Domain: ₹3,000 – ₹4,000",
    firstYearServerHi: "पहला वर्ष सर्वर व डोमेन: ₹3,000 – ₹4,000",
    renewalEn: "Renewal (2nd Yr+): ₹6,000 / yr",
    renewalHi: "रिन्यूअल (दूसरे वर्ष से): ₹6,000 / वर्ष",
    seoAddonEn: "Optional SEO Maint. (2nd Yr+): +₹500 / yr",
    seoAddonHi: "वैकल्पिक SEO मेंटेनेंस (2nd Yr+): +₹500 / वर्ष",
    featuresEn: [
      "Multi-Brand Catalog & Large SKU Excel Sync",
      "B2B Inquiry Routing + Email Alerts",
      "3-Month Stock PDF/Excel History Backup",
    ],
    featuresHi: [
      "मल्टी-ब्रांड कैटलॉग व बड़े SKU Excel सिंक",
      "B2B इन्क्वायरी व तुरंत ईमेल अलर्ट",
      "3 माह के स्टॉक PDF/Excel डेटा हिस्ट्री बैकअप",
    ],
  },
  {
    id: "hospital-pharmacy",
    selectValue: "Hospital Pharmacy",
    dark: true,
    nameEn: "Hospital Pharmacy",
    nameHi: "अस्पताल फार्मेसी",
    subEn: "Hospital website + IPD/OPD pharmacy",
    subHi: "अस्पताल वेबसाइट + IPD/OPD फार्मेसी",
    setupPrice: "₹20,000 + ₹7,000",
    setupLabelEn: "Website Making + Pharmacy Module Add-on",
    setupLabelHi: "वेबसाइट मेकिंग + फार्मेसी मॉड्यूल ऐड-ऑन",
    firstYearServerEn: "1st Year Server: Depends on backend & data",
    firstYearServerHi: "पहला वर्ष सर्वर: बैकएंड व डेटा के अनुसार",
    renewalEn: "Renewal (2nd Yr+): ₹8,000+ / yr (Domain, Server & Service)",
    renewalHi: "रिन्यूअल (2nd Yr+): ₹8,000+ / वर्ष (डोमेन, सर्वर व सर्विस)",
    seoAddonEn: "Annual SEO Maint.: +₹1,000 – ₹1,500 / yr",
    seoAddonHi: "वार्षिक SEO मेंटेनेंस: +₹1,000 – ₹1,500 / वर्ष",
    featuresEn: [
      "Doctors Directory (Public OPD / Private Contact)",
      "Mandatory Hospital PTR & PTC Price Table",
      "Multi-Counter QR + High-Traffic Data Isolation",
    ],
    featuresHi: [
      "डॉक्टर्स डायरेक्टरी (Public OPD / Private कॉन्टैक्ट)",
      "अनिवार्य अस्पताल PTR एवं PTC प्राइस टेबल",
      "मल्टी-काउंटर QR + हाई-ट्रैफिक डेटा आइसोलेशन",
    ],
  },
];

export interface ComparisonRow {
  itemEn: string;
  itemHi: string;
  diyEn: string;
  diyHi: string;
  upmedsEn: string;
  upmedsHi: string;
  highlight?: boolean;
}

export const diyComparisonRows: ComparisonRow[] = [
  {
    itemEn: "Domain + Cloud Hosting + MongoDB Server (1st Yr)",
    itemHi: "डोमेन + क्लाउड होस्टिंग + MongoDB सर्वर (पहला वर्ष)",
    diyEn: "₹4,000 – ₹7,000 / yr",
    diyHi: "₹4,000 – ₹7,000 / वर्ष",
    upmedsEn: "₹1,500 (Standard) • ₹3k–₹4k (Wholesale)",
    upmedsHi: "₹1,500 (स्टैंडर्ड) • ₹3k–₹4k (होलसेल)",
  },
  {
    itemEn: "Website Making, Admin Panel & Compliance Setup",
    itemHi: "वेबसाइट मेकिंग, एडमिन पैनल व FSDA सेटअप",
    diyEn: "₹18,000 – ₹30,000+ (Custom Agency)",
    diyHi: "₹18,000 – ₹30,000+ (कस्टम एजेंसी)",
    upmedsEn: "₹10,000 Standard (Small starts ₹3,500)",
    upmedsHi: "₹10,000 स्टैंडर्ड (छोटा स्टोर ₹3,500 से)",
  },
  {
    itemEn: "Excel Bulk Upload, Auto-SEO Pages & A4 QR Poster",
    itemHi: "Excel बल्क अपलोड, ऑटो-SEO पेज व A4 QR पोस्टर",
    diyEn: "₹5,000 – ₹10,000+ Extra Add-ons",
    diyHi: "₹5,000 – ₹10,000+ अतिरिक्त चार्ज",
    upmedsEn: "Included in Setup",
    upmedsHi: "सेटअप में शामिल",
  },
  {
    itemEn: "SSL Security, Backups & FSDA Rule Updates",
    itemHi: "SSL सुरक्षा, बैकअप व FSDA नियम अपडेट्स",
    diyEn: "₹3,000 – ₹5,000 / yr",
    diyHi: "₹3,000 – ₹5,000 / वर्ष",
    upmedsEn: "Included",
    upmedsHi: "शामिल",
  },
  {
    itemEn: "Total 1st Year Estimate (Standard Retail Equivalent)",
    itemHi: "पहले वर्ष का कुल अनुमानित खर्च (स्टैंडर्ड रिटेल)",
    diyEn: "~₹30,000 – ₹52,000+",
    diyHi: "~₹30,000 – ₹52,000+",
    upmedsEn: "₹11,500 (₹10,000 Setup + ₹1,500 Server)",
    upmedsHi: "₹11,500 (₹10,000 सेटअप + ₹1,500 सर्वर)",
    highlight: true,
  },
  {
    itemEn: "2nd Year+ Renewal (Server + Domain + Maintenance)",
    itemHi: "दूसरे वर्ष से रिन्यूअल (सर्वर + डोमेन + मेंटेनेंस)",
    diyEn: "₹8,000 – ₹14,000+ / yr",
    diyHi: "₹8,000 – ₹14,000+ / वर्ष",
    upmedsEn: "₹4,500/yr Standard • ₹6,000/yr Wholesale • ₹8,000+/yr Hospital",
    upmedsHi: "₹4,500/वर्ष स्टैंडर्ड • ₹6,000/वर्ष होलसेल • ₹8,000+/वर्ष अस्पताल",
  },
];

export const optionalAddOns = [
  {
    titleEn: "One-Time SEO Foundation Setup",
    titleHi: "वन-टाइम SEO फाउंडेशन सेटअप",
    priceEn: "₹2,000 – ₹3,000 (Pharmacy) • Custom (Hospital)",
    priceHi: "₹2,000 – ₹3,000 (फार्मेसी) • कस्टम (अस्पताल)",
    descEn: "Google Search Console indexing, Meta Tags, dynamic Sitemap, LocalBusiness Schema & Google Maps linking.",
    descHi: "Google Search Console इंडेक्सिंग, Meta Tags, डायनामिक Sitemap, LocalBusiness Schema व Google Maps लिंकिंग।",
  },
  {
    titleEn: "Annual SEO Maintenance (2nd Yr+)",
    titleHi: "वार्षिक SEO मेंटेनेंस (दूसरे वर्ष से)",
    priceEn: "+₹500 / yr (Pharmacy & Wholesale) • +₹1,000 – ₹1,500 / yr (Hospital)",
    priceHi: "+₹500 / वर्ष (फार्मेसी व होलसेल) • +₹1,000 – ₹1,500 / वर्ष (अस्पताल)",
    descEn: "Ongoing local ranking checks, new brand URL indexing, schema updates, and seasonal Google Business optimization.",
    descHi: "निरंतर लोकल रैंकिंग जांच, नए ब्रांड URL इंडेक्सिंग, स्कीमा अपडेट व Google Business ऑप्टिमाइजेशन।",
  },
  {
    titleEn: "Custom Domain Upgrade (.in / .com)",
    titleHi: "कस्टम डोमेन अपग्रेड (.in / .com)",
    priceEn: "+₹1,500 – ₹2,000 Setup • ₹2,500 1st Yr",
    priceHi: "+₹1,500 – ₹2,000 सेटअप • ₹2,500 पहला वर्ष",
    descEn: "Run your store on your own dedicated domain (e.g. www.apnamedical.in) instead of storename.upmeds.in.",
    descHi: "storename.upmeds.in के बजाय अपने खुद के डोमेन (जैसे www.apnamedical.in) पर वेबसाइट चलाएं।",
  },
  {
    titleEn: "Multi-Branch / Chain Expansion",
    titleHi: "मल्टी-ब्रांच / चेन विस्तार",
    priceEn: "Base Plan + ₹3,500 / extra branch",
    priceHi: "बेस प्लान + ₹3,500 / अतिरिक्त ब्रांच",
    descEn: "Unified management for medical store chains with branch-wise Drug License, Pharmacist & stock lists.",
    descHi: "एक से अधिक दुकानों के लिए ब्रांच-वार ड्रग लाइसेंस, फार्मासिस्ट और स्टॉक लिस्ट का एकीकृत प्रबंधन।",
  },
  {
    titleEn: "Managed Weekly Stock Upload",
    titleHi: "मैनेज्ड साप्ताहिक स्टॉक अपलोड सेवा",
    priceEn: "₹500 – ₹1,000 / month",
    priceHi: "₹500 – ₹1,000 / माह",
    descEn: "Send your weekly Marg/Tally/Excel export on WhatsApp and our team formats & uploads it for you.",
    descHi: "WhatsApp पर अपना Marg/Tally/Excel स्टॉक भेजें और हमारी टीम हर सप्ताह उसे अपडेट करेगी।",
  },
  {
    titleEn: "Laminated Acrylic Counter QR Standee",
    titleHi: "लेमिनेटेड एक्रिलिक काउंटर QR स्टैंडी",
    priceEn: "₹300 – ₹500 / piece (Extra Hospital Counter: +₹2,500/yr)",
    priceHi: "₹300 – ₹500 / पीस (अतिरिक्त अस्पताल काउंटर: +₹2,500/वर्ष)",
    descEn: "Durable physical QR display for billing counters, plus printable A4 PDF included free in every plan.",
    descHi: "बिलिंग काउंटर के लिए टिकाऊ QR स्टैंडी (प्रिंट-रेडी A4 PDF हर प्लान में मुफ्त शामिल है)।",
  },
];
