export type BusinessTypeOption =
  | "Small Retail Store"
  | "Standard Retail Pharmacy"
  | "Wholesale Agency / Distributor"
  | "Hospital Pharmacy"
  | "Doctor Portfolio Website";

export type PricingRegion = "standard" | "metro";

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
    firstYearServerEn: "1st Year Server & DB: ₹4,000 – ₹6,000 (Base up to 5,000 SKUs)",
    firstYearServerHi: "पहला वर्ष सर्वर व DB: ₹4,000 – ₹6,000 (बेस 5,000 SKU तक)",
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

export const metroPricingTiers: PricingTier[] = [
  {
    id: "metro-small-retail",
    selectValue: "Small Retail Store",
    nameEn: "Metro Retail Starter",
    nameHi: "मेट्रो रिटेल स्टार्टर",
    subEn: "Tier-1 / NCR neighborhood pharmacy",
    subHi: "मेट्रो / दिल्ली NCR लोकल मेडिकल स्टोर",
    setupPrice: "₹5,000 – ₹6,000",
    setupLabelEn: "One-Time Making & Compliance Setup",
    setupLabelHi: "वन-टाइम मेकिंग व कम्प्लायंस सेटअप",
    firstYearServerEn: "1st Year Server & Subdomain: ₹2,000",
    firstYearServerHi: "पहला वर्ष सर्वर व सबडोमेन: ₹2,000",
    renewalEn: "Renewal (2nd Yr+): ₹4,000 / yr",
    renewalHi: "रिन्यूअल (दूसरे वर्ष से): ₹4,000 / वर्ष",
    seoAddonEn: "Metro Local SEO Maint. (2nd Yr+): +₹1,000 / yr",
    seoAddonHi: "मेट्रो लोकल SEO मेंटेनेंस (2nd Yr+): +₹1,000 / वर्ष",
    featuresEn: [
      "Subdomain or Custom Domain Ready",
      "Drug License & Pharmacist Profile",
      "Weekly Stock List + Printable A4 QR Poster",
    ],
    featuresHi: [
      "सबडोमेन या कस्टम डोमेन रेडी",
      "ड्रग लाइसेंस व फार्मासिस्ट प्रोफाइल",
      "साप्ताहिक स्टॉक लिस्ट + A4 QR पोस्टर",
    ],
  },
  {
    id: "metro-standard-retail",
    selectValue: "Standard Retail Pharmacy",
    popular: true,
    nameEn: "Metro Standard Pharmacy",
    nameHi: "मेट्रो स्टैंडर्ड फार्मेसी",
    subEn: "High-competition Metro store + Local SEO",
    subHi: "हाई-कॉम्पिटिशन मेट्रो स्टोर + लोकल SEO",
    setupPrice: "₹14,000",
    setupLabelEn: "One-Time Setup (Making, Custom Branding & Services)",
    setupLabelHi: "वन-टाइम सेटअप (मेकिंग, कस्टम ब्रांडिंग व सेवाएं)",
    firstYearServerEn: "1st Year High-Speed Server & Domain: ₹2,500",
    firstYearServerHi: "पहला वर्ष हाई-स्पीड सर्वर व डोमेन: ₹2,500",
    renewalEn: "Renewal (2nd Yr+): ₹6,000 / yr",
    renewalHi: "रिन्यूअल (दूसरे वर्ष से): ₹6,000 / वर्ष",
    seoAddonEn: "Metro Local SEO Maint. (2nd Yr+): +₹1,000 / yr",
    seoAddonHi: "मेट्रो लोकल SEO मेंटेनेंस (2nd Yr+): +₹1,000 / वर्ष",
    featuresEn: [
      "Excel Bulk Upload + New Arrivals Auto-SEO",
      "Custom Domain Support + Multi-Slot Gallery",
      "Google Maps & High-Intent Local Search Schema",
    ],
    featuresHi: [
      "Excel बल्क अपलोड + नए ब्रांड्स ऑटो-SEO",
      "कस्टम डोमेन सपोर्ट + मल्टी-स्लॉट गैलरी",
      "Google मैप्स व लोकल सर्च Schema",
    ],
  },
  {
    id: "metro-wholesale-agency",
    selectValue: "Wholesale Agency / Distributor",
    nameEn: "Metro Wholesale / C&F",
    nameHi: "मेट्रो होलसेल / C&F एजेंसी",
    subEn: "Metro distributors, stockists & chains",
    subHi: "मेट्रो डिस्ट्रीब्यूटर, स्टॉकिस्ट एवं चेन",
    setupPrice: "₹20,000",
    setupLabelEn: "One-Time Setup (Making & B2B Portal)",
    setupLabelHi: "वन-टाइम सेटअप (मेकिंग व B2B पोर्टल)",
    firstYearServerEn: "1st Year Server & Domain: ₹4,500 – ₹5,500",
    firstYearServerHi: "पहला वर्ष सर्वर व डोमेन: ₹4,500 – ₹5,500",
    renewalEn: "Renewal (2nd Yr+): ₹8,000 / yr",
    renewalHi: "रिन्यूअल (दूसरे वर्ष से): ₹8,000 / वर्ष",
    seoAddonEn: "Metro B2B SEO Maint. (2nd Yr+): +₹1,000 / yr",
    seoAddonHi: "मेट्रो B2B SEO मेंटेनेंस (2nd Yr+): +₹1,000 / वर्ष",
    featuresEn: [
      "Large SKU Catalog + PTR/PTC Wholesale Sync",
      "Priority B2B Lead Routing & Email Alerts",
      "3-Month Stock History & Multi-Branch Ready",
    ],
    featuresHi: [
      "बड़ा SKU कैटलॉग व PTR/PTC होलसेल सिंक",
      "प्रायोरिटी B2B लीड व ईमेल अलर्ट",
      "3 माह स्टॉक हिस्ट्री व मल्टी-ब्रांच रेडी",
    ],
  },
  {
    id: "metro-hospital-pharmacy",
    selectValue: "Hospital Pharmacy",
    dark: true,
    nameEn: "Metro Hospital Pharmacy",
    nameHi: "मेट्रो अस्पताल फार्मेसी",
    subEn: "Multi-specialty Metro hospital + IPD/OPD",
    subHi: "मल्टी-स्पेशलिटी मेट्रो अस्पताल + IPD/OPD",
    setupPrice: "₹28,000 + ₹10,000",
    setupLabelEn: "Hospital Website Making + Pharmacy Module",
    setupLabelHi: "अस्पताल वेबसाइट मेकिंग + फार्मेसी मॉड्यूल",
    firstYearServerEn: "1st Year Server: Scalable Backend & High-Traffic DB",
    firstYearServerHi: "पहला वर्ष सर्वर: स्केलेबल बैकएंड व हाई-ट्रैफिक DB",
    renewalEn: "Renewal (2nd Yr+): ₹12,000+ / yr (Domain, Server & SLA)",
    renewalHi: "रिन्यूअल (2nd Yr+): ₹12,000+ / वर्ष (डोमेन, सर्वर व SLA)",
    seoAddonEn: "Metro Hospital SEO Maint.: +₹2,000 – ₹3,000 / yr",
    seoAddonHi: "मेट्रो अस्पताल SEO मेंटेनेंस: +₹2,000 – ₹3,000 / वर्ष",
    featuresEn: [
      "Multi-Department Doctors Directory (Privacy Locked)",
      "IPD / OPD / Emergency PTR & PTC Transparency",
      "Dedicated DB Isolation + Priority Support SLA",
    ],
    featuresHi: [
      "मल्टी-डिपार्टमेंट डॉक्टर्स डायरेक्टरी (प्राइवेसी लॉक्ड)",
      "IPD / OPD / इमरजेंसी PTR व PTC टेबल",
      "डेडिकेटेड DB आइसोलेशन + प्रायोरिटी सपोर्ट",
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
    upmedsEn: "₹1,500 (Standard) • ₹3,000 – ₹4,000 (Wholesale)",
    upmedsHi: "₹1,500 (स्टैंडर्ड) • ₹3,000 – ₹4,000 (होलसेल)",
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

export const metroDiyComparisonRows: ComparisonRow[] = [
  {
    itemEn: "Domain + High-Speed Cloud Hosting + MongoDB (1st Yr)",
    itemHi: "डोमेन + हाई-स्पीड क्लाउड होस्टिंग + MongoDB (पहला वर्ष)",
    diyEn: "₹6,000 – ₹10,000 / yr",
    diyHi: "₹6,000 – ₹10,000 / वर्ष",
    upmedsEn: "₹2,500 (Metro Standard) • ₹4,500 – ₹5,500 (Wholesale)",
    upmedsHi: "₹2,500 (मेट्रो स्टैंडर्ड) • ₹4,500 – ₹5,500 (होलसेल)",
  },
  {
    itemEn: "Metro Agency Custom Website Making & Admin Panel",
    itemHi: "मेट्रो एजेंसी कस्टम वेबसाइट मेकिंग व एडमिन पैनल",
    diyEn: "₹30,000 – ₹55,000+ (Metro Agency)",
    diyHi: "₹30,000 – ₹55,000+ (मेट्रो एजेंसी)",
    upmedsEn: "₹14,000 Metro Standard (Starter ₹5,000)",
    upmedsHi: "₹14,000 मेट्रो स्टैंडर्ड (स्टार्टर ₹5,000 से)",
  },
  {
    itemEn: "Excel Bulk Upload, Auto-SEO Pages & A4 QR Poster",
    itemHi: "Excel बल्क अपलोड, ऑटो-SEO पेज व A4 QR पोस्टर",
    diyEn: "₹8,000 – ₹15,000+ Extra Add-ons",
    diyHi: "₹8,000 – ₹15,000+ अतिरिक्त चार्ज",
    upmedsEn: "Included in Setup",
    upmedsHi: "सेटअप में शामिल",
  },
  {
    itemEn: "Total 1st Year Estimate (Metro Standard Pharmacy)",
    itemHi: "पहले वर्ष का कुल अनुमानित खर्च (मेट्रो स्टैंडर्ड)",
    diyEn: "~₹44,000 – ₹80,000+",
    diyHi: "~₹44,000 – ₹80,000+",
    upmedsEn: "₹16,500 (₹14,000 Setup + ₹2,500 Server)",
    upmedsHi: "₹16,500 (₹14,000 सेटअप + ₹2,500 सर्वर)",
    highlight: true,
  },
  {
    itemEn: "2nd Year+ Renewal (Server + Domain + Metro SLA)",
    itemHi: "दूसरे वर्ष से रिन्यूअल (सर्वर + डोमेन + मेट्रो SLA)",
    diyEn: "₹12,000 – ₹22,000+ / yr",
    diyHi: "₹12,000 – ₹22,000+ / वर्ष",
    upmedsEn: "₹6,000/yr Standard • ₹8,000/yr Wholesale • ₹12,000+/yr Hospital",
    upmedsHi: "₹6,000/वर्ष स्टैंडर्ड • ₹8,000/वर्ष होलसेल • ₹12,000+/वर्ष अस्पताल",
  },
];

export interface OptionalAddOn {
  slug: string;
  badgeEn: string;
  badgeHi: string;
  titleEn: string;
  titleHi: string;
  priceEn: string;
  priceHi: string;
  descEn: string;
  descHi: string;
  highlightsEn: string[];
  highlightsHi: string[];
  bestForEn: string;
  bestForHi: string;
  demoHref?: string;
  demoLabelEn?: string;
  demoLabelHi?: string;
}

export const optionalAddOns: OptionalAddOn[] = [
  {
    slug: "seo-foundation-setup",
    badgeEn: "Google Search Setup",
    badgeHi: "Google सर्च सेटअप",
    titleEn: "One-Time SEO Foundation Setup",
    titleHi: "वन-टाइम SEO फाउंडेशन सेटअप",
    priceEn: "₹2,000 – ₹3,000 (Standard) • ₹3,500 – ₹5,000 (Metro/Hospital)",
    priceHi: "₹2,000 – ₹3,000 (स्टैंडर्ड) • ₹3,500 – ₹5,000 (मेट्रो/अस्पताल)",
    descEn: "Google Search Console indexing, Meta Tags, dynamic Sitemap, LocalBusiness Schema & Google Maps linking.",
    descHi: "Google Search Console इंडेक्सिंग, Meta Tags, डायनामिक Sitemap, LocalBusiness Schema व Google Maps लिंकिंग।",
    highlightsEn: [
      "Google Search Console verification & dynamic sitemap.xml submission",
      "City + Store Name + Drug License optimized Meta Titles & Descriptions",
      "Structured Pharmacy / LocalBusiness JSON-LD Schema for rich Google results",
      "Google Maps & Google Business Profile deep-linking + Auto-SEO New Brands routing (/brands/[slug])",
    ],
    highlightsHi: [
      "Google Search Console वेरिफिकेशन व डायनामिक sitemap.xml सबमिशन",
      "शहर + स्टोर नाम + ड्रग लाइसेंस के अनुसार Meta Titles और Descriptions",
      "रिच Google रिजल्ट्स के लिए Pharmacy / LocalBusiness JSON-LD Schema",
      "Google Maps लिंकिंग + नए ब्रांड्स के लिए ऑटो-SEO (/brands/[slug]) पेज सेटअप",
    ],
    bestForEn: "Medical stores and hospitals launching fresh online who want fast local Google visibility.",
    bestForHi: "वे मेडिकल स्टोर व अस्पताल जो अपने शहर की Google सर्च में जल्दी ऊपर आना चाहते हैं।",
  },
  {
    slug: "annual-seo-maintenance",
    badgeEn: "Ongoing Ranking",
    badgeHi: "वार्षिक SEO सुरक्षा",
    titleEn: "Annual SEO Maintenance (2nd Yr+)",
    titleHi: "वार्षिक SEO मेंटेनेंस (दूसरे वर्ष से)",
    priceEn: "+₹500/yr (Standard) • +₹1,000/yr (Metro Pharmacy) • +₹1,500–₹3,000/yr (Hospital)",
    priceHi: "+₹500/वर्ष (स्टैंडर्ड) • +₹1,000/वर्ष (मेट्रो फार्मेसी) • +₹1,500–₹3,000/वर्ष (अस्पताल)",
    descEn: "Ongoing local ranking checks, new brand URL indexing, schema updates, and seasonal Google Business optimization.",
    descHi: "निरंतर लोकल रैंकिंग जांच, नए ब्रांड URL इंडेक्सिंग, स्कीमा अपडेट व Google Business ऑप्टिमाइजेशन।",
    highlightsEn: [
      "Quarterly Search Console crawl health & indexing audit",
      "Continuous indexing of newly uploaded medicines & New Brand Arrival pages",
      "Local city keyword & Google Business Profile updates",
      "Schema.org & mobile Core Web Vitals compatibility updates",
    ],
    highlightsHi: [
      "तिमाही Google Search Console क्रॉल हेल्थ व इंडेक्सिंग जांच",
      "हर नए अपलोड किए गए ब्रांड व New Arrival पेज की लगातार Google इंडेक्सिंग",
      "लोकल शहर कीवर्ड व Google Business प्रोफाइल अपडेट",
      "Schema.org व मोबाइल स्पीड (Core Web Vitals) अपडेट्स",
    ],
    bestForEn: "Pharmacies, wholesalers & hospitals staying ahead of local competitors year after year.",
    bestForHi: "रिटेल फार्मेसी, होलसेलर व अस्पताल जो साल भर लोकल सर्च में आगे बने रहना चाहते हैं।",
  },
  {
    slug: "custom-domain-upgrade",
    badgeEn: "Standalone Brand",
    badgeHi: "खुद का डोमेन",
    titleEn: "Custom Domain Upgrade (.in / .com)",
    titleHi: "कस्टम डोमेन अपग्रेड (.in / .com)",
    priceEn: "+₹1,500 – ₹2,000 Setup • ₹2,500 1st Yr",
    priceHi: "+₹1,500 – ₹2,000 सेटअप • ₹2,500 पहला वर्ष",
    descEn: "Run your store on your own dedicated domain (e.g. www.apnamedical.in) instead of storename.upmeds.in.",
    descHi: "storename.upmeds.in के बजाय अपने खुद के डोमेन (जैसे www.apnamedical.in) पर वेबसाइट चलाएं।",
    highlightsEn: [
      "Complete DNS A & CNAME configuration for your own .in / .com domain",
      "Automated HTTPS SSL certificate & www-to-root canonical normalization",
      "Zero-downtime migration while keeping all stock, brands, QR & Google links intact",
      "Full brand trust on visiting cards, carry bags, WhatsApp & counter boards",
    ],
    highlightsHi: [
      "आपके खुद के .in / .com डोमेन के लिए पूरा DNS A और CNAME सेटअप",
      "ऑटोमैटिक HTTPS SSL सर्टिफिकेट व कैनोनिकल URL नॉर्मलाइजेशन",
      "बिना डेटा या स्टॉक खोए सबडोमेन से कस्टम डोमेन पर आसान शिफ्टिंग",
      "विजिटिंग कार्ड, कैरी बैग व साइन बोर्ड पर प्रोफेशनल ब्रांड पहचान",
    ],
    bestForEn: "Established medical stores, wholesale distributors, and hospitals building an independent brand.",
    bestForHi: "स्थापित मेडिकल स्टोर, थोक विक्रेता और अस्पताल जो अपना स्वतंत्र ब्रांड बनाना चाहते हैं।",
  },
  {
    slug: "multi-branch-expansion",
    badgeEn: "Store Chains",
    badgeHi: "मल्टी-ब्रांच चेन",
    titleEn: "Multi-Branch / Chain Expansion",
    titleHi: "मल्टी-ब्रांच / चेन विस्तार",
    priceEn: "Base Plan + ₹3,500 / extra branch",
    priceHi: "बेस प्लान + ₹3,500 / अतिरिक्त ब्रांच",
    descEn: "Unified management for medical store chains with branch-wise Drug License, Pharmacist & stock lists.",
    descHi: "एक से अधिक दुकानों के लिए ब्रांच-वार ड्रग लाइसेंस, फार्मासिस्ट और स्टॉक लिस्ट का एकीकृत प्रबंधन।",
    highlightsEn: [
      "Separate Drug License (Form 20/21) & Registered Pharmacist display per outlet",
      "Branch-specific weekly stock upload, Google Maps & counter QR code poster",
      "Consolidated multi-branch billing & centralized Super Admin monitoring",
      "Consistent brand theme across every city or locality branch",
    ],
    highlightsHi: [
      "हर ब्रांच के लिए अलग ड्रग लाइसेंस व रजिस्टर्ड फार्मासिस्ट की जानकारी (FSDA अनुरूप)",
      "ब्रांच के अनुसार साप्ताहिक स्टॉक अपलोड, Google मैप व अलग QR पोस्टर",
      "सभी ब्रांच की एक साथ मैनेजमेंट और कंसोलिडेटेड बिलिंग",
      "सभी आउटलेट्स पर एक जैसी प्रोफेशनल थीम व पहचान",
    ],
    bestForEn: "Pharmacy groups running 2 or more outlets in the same city or across districts.",
    bestForHi: "वे फार्मेसी ग्रुप जिनकी एक से अधिक शाखाएं (2+ दुकानें) संचालित होती हैं।",
  },
  {
    slug: "managed-weekly-stock",
    badgeEn: "Done-For-You Ops",
    badgeHi: "मैनेज्ड स्टॉक सेवा",
    titleEn: "Managed Weekly Stock Upload",
    titleHi: "मैनेज्ड साप्ताहिक स्टॉक अपलोड सेवा",
    priceEn: "₹500 – ₹1,000 / month",
    priceHi: "₹500 – ₹1,000 / माह",
    descEn: "Send your weekly Marg/Tally/Excel export on WhatsApp and our team formats & uploads it for you.",
    descHi: "WhatsApp पर अपना Marg/Tally/Excel स्टॉक भेजें और हमारी टीम हर सप्ताह उसे अपडेट करेगी।",
    highlightsEn: [
      "Direct WhatsApp submission of Marg ERP, Tally, Vyapar or Medeil stock exports",
      "Weekly cleanup & mapping into Brand Name, Salt, Manufacturer, PTR & PTC columns",
      "Keeps Weekly Stock Updated timestamp fresh for UP FSDA Circular 3208 checks",
      "Ideal when counter staff is busy and wants zero computer formatting hassle",
    ],
    highlightsHi: [
      "Marg ERP, Tally, Vyapar या Excel फाइल सीधे WhatsApp पर भेजने की सुविधा",
      "हमारी टीम खुद Brand, Salt, PTR व PTC कॉलम फॉर्मेट करके वेबसाइट पर अपलोड करेगी",
      "UP FSDA निरीक्षण के लिए साप्ताहिक स्टॉक तारीख हमेशा ताजा बनी रहेगी",
      "व्यस्त दुकानदारों के लिए बिना किसी तकनीकी झंझट के समय की बचत",
    ],
    bestForEn: "High-footfall retail pharmacies and busy wholesale agencies saving staff time.",
    bestForHi: "अधिक भीड़ वाले मेडिकल स्टोर व व्यस्त होलसेल एजेंसी जो स्टाफ का समय बचाना चाहते हैं।",
  },
  {
    slug: "acrylic-qr-standee",
    badgeEn: "Physical Counter Display",
    badgeHi: "काउंटर QR डिस्प्ले",
    titleEn: "Laminated Acrylic Counter QR Standee",
    titleHi: "लेमिनेटेड एक्रिलिक काउंटर QR स्टैंडी",
    priceEn: "₹300 – ₹500 / piece (Extra Hospital Counter: +₹2,500/yr)",
    priceHi: "₹300 – ₹500 / पीस (अतिरिक्त अस्पताल काउंटर: +₹2,500/वर्ष)",
    descEn: "Durable physical QR display for billing counters, plus printable A4 PDF included free in every plan.",
    descHi: "बिलिंग काउंटर के लिए टिकाऊ QR स्टैंडी (प्रिंट-रेडी A4 PDF हर प्लान में मुफ्त शामिल है)।",
    highlightsEn: [
      "Print-ready A4 QR Poster (/qr) included 100% free in every upmeds.in plan",
      "Optional hard laminated acrylic countertop standee with Store Name & DL number",
      "Extra Hospital IPD/OPD/Emergency dispensing counter QR licensing (+₹2,500/yr)",
      "Inspectors & patients can scan instantly to verify Pharmacist, License & Stock",
    ],
    highlightsHi: [
      "प्रिंट-रेडी A4 QR पोस्टर (/qr) हर प्लान में पूरी तरह मुफ्त शामिल है",
      "काउंटर के लिए मजबूत लेमिनेटेड एक्रिलिक स्टैंडी (स्टोर नाम व DL नंबर के साथ)",
      "अस्पतालों में अतिरिक्त IPD/OPD/इमरजेंसी काउंटर के लिए QR ऐड-ऑन (+₹2,500/वर्ष)",
      "स्कैन करते ही ड्रग लाइसेंस, फार्मासिस्ट व स्टॉक तुरंत मोबाइल पर दिखता है",
    ],
    bestForEn: "Billing counters, OPD dispensing windows, and FSDA inspection readiness.",
    bestForHi: "मेडिकल स्टोर बिलिंग काउंटर और अस्पताल के IPD/OPD दवा काउंटर के लिए।",
    demoHref: "/sites/sharmamedical/qr",
    demoLabelEn: "View Sample A4 QR Poster",
    demoLabelHi: "सैंपल A4 QR पोस्टर देखें",
  },
  {
    slug: "ecommerce-online-ordering",
    badgeEn: "Online Orders + ACID DB",
    badgeHi: "ऑनलाइन ऑर्डर + MySQL ACID",
    titleEn: "Optional E-Commerce & Online Order Add-On",
    titleHi: "वैकल्पिक ई-कॉमर्स व ऑनलाइन ऑर्डर ऐड-ऑन",
    priceEn: "₹4,000 – ₹6,000 (Standard) • ₹7,000 – ₹10,000 (Metro) + ₹1,500/yr Maint.",
    priceHi: "₹4,000 – ₹6,000 (स्टैंडर्ड) • ₹7,000 – ₹10,000 (मेट्रो) + ₹1,500/वर्ष मेंटेनेंस",
    descEn: "Super-Admin activated online shop per store: product listing, cart, WhatsApp Order & Pharmacy Custom Payment Gateway / UPI integration.",
    descHi: "सुपर एडमिन द्वारा अनुमोदित ऑनलाइन शॉप मॉड्यूल: प्रोडक्ट लिस्टिंग, कार्ट, WhatsApp ऑर्डर व फार्मेसी कस्टम पेमेंट गेटवे / UPI इंटीग्रेशन।",
    highlightsEn: [
      "Strictly gated by Super Admin — enabled only for approved pharmacies & hospitals",
      "Dedicated /shop storefront with Search, Category filters, MRP discount & Rx Required badges",
      "Dual Checkout: Instant WhatsApp Order summary + Pharmacy's Custom Payment Gateway / UPI deep-link / Counter Pickup",
      "Backed by MySQL 8 InnoDB ACID transactions (BEGIN/COMMIT/ROLLBACK) with 1-click Rollback & Audit Trail in Admin",
    ],
    highlightsHi: [
      "सुपर एडमिन कंट्रोल — सिर्फ अनुमति प्राप्त स्टोर के लिए ही ऑनलाइन शॉप चालू होगी",
      "सर्च, कैटेगरी फिल्टर, MRP डिस्काउंट व Rx बैज के साथ समर्पित /shop पेज",
      "WhatsApp ऑर्डर + फार्मेसी का अपना कस्टम पेमेंट गेटवे / UPI लिंक / काउंटर पिकअप",
      "MySQL 8 InnoDB ACID ट्रांजैक्शन (BEGIN/COMMIT/ROLLBACK) व 1-क्लिक रोलबैक सपोर्ट",
    ],
    bestForEn: "Pharmacies offering local home delivery, OTC wellness orders, and direct UPI/gateway payments.",
    bestForHi: "वे फार्मेसी जो होम डिलीवरी, OTC उत्पाद व ऑनलाइन पेमेंट स्वीकार करना चाहती हैं।",
    demoHref: "/sites/sharmamedical/shop",
    demoLabelEn: "Open Live Demo Shop",
    demoLabelHi: "लाइव डेमो शॉप देखें",
  },
  {
    slug: "doctor-portfolio-website",
    badgeEn: "Under ₹100/Month Plan",
    badgeHi: "₹100/माह से कम प्लान",
    titleEn: "Doctor Portfolio Website (Subdomain / Custom Domain)",
    titleHi: "डॉक्टर पोर्टफोलियो वेबसाइट (सबडोमेन / कस्टम डोमेन)",
    priceEn: "₹1,500 – ₹2,500 Setup + ₹1,000/yr (< ₹100/month) • Custom Domain: ₹4,000 – ₹6,000 Setup",
    priceHi: "₹1,500 – ₹2,500 सेटअप + ₹1,000/वर्ष (₹100/माह से कम) • कस्टम डोमेन: ₹4,000 – ₹6,000 सेटअप",
    descEn: "Doctor photo, multiple degrees & certificate uploads, awards, hospital/clinic OPD timings & clinic contact, private home/mobile protection, and max 10 gallery photos.",
    descHi: "डॉक्टर फोटो, मल्टीपल डिग्री व सर्टिफिकेट अपलोड, अवार्ड्स, अस्पताल/क्लिनिक टाइमिंग व कॉन्टैक्ट, प्राइवेट नंबर सुरक्षा और अधिकतम 10 गैलरी फोटो।",
    highlightsEn: [
      "Low-cost Subdomain Plan (₹1,500 – ₹2,500 Setup + ₹1,000/yr) or Custom .in/.com Domain Plan",
      "Upload Doctor Portrait, Multiple Degrees, Certifications & Awards (JPG/PNG/PDF)",
      "List all Hospitals & Clinics with OPD timings, fees & public Clinic Contact Number",
      "Doctor Personal Email, Personal Mobile & Permanent Address stay 100% Admin-Private + Max 10 Gallery Photos",
    ],
    highlightsHi: [
      "सस्ता Subdomain प्लान (₹1,500 – ₹2,500 सेटअप + ₹1,000/वर्ष) या Custom .in/.com डोमेन प्लान",
      "डॉक्टर फोटो, मल्टीपल डिग्री, सर्टिफिकेट व अवार्ड अपलोड (JPG/PNG/PDF)",
      "सभी अस्पताल व क्लिनिक की OPD टाइमिंग, फीस व क्लिनिक कॉन्टैक्ट नंबर की सूची",
      "पर्सनल ईमेल, मोबाइल व स्थायी पता पब्लिक से सुरक्षित + अधिकतम 10 क्लिनिक गैलरी फोटो",
    ],
    bestForEn: "Consultants, Physicians, Surgeons & Polyclinics building Google search trust under ₹100/month.",
    bestForHi: "कंसल्टेंट डॉक्टर, सर्जन व क्लिनिक जो ₹100/माह से कम में अपनी Google पहचान बनाना चाहते हैं।",
    demoHref: "/doctor-portfolio",
    demoLabelEn: "Compare Plans & Live Demo",
    demoLabelHi: "प्लान तुलना व लाइव डेमो देखें",
  },
];

export interface DoctorPlanComparisonRow {
  featureEn: string;
  featureHi: string;
  subdomainVal: string;
  customDomainVal: string;
  highlight?: boolean;
}

export const doctorSubdomainVsCustomRows: DoctorPlanComparisonRow[] = [
  {
    featureEn: "Website URL / Identity",
    featureHi: "वेबसाइट URL / पहचान",
    subdomainVal: "drname.upmeds.in (or Dedicated Portfolio Domain)",
    customDomainVal: "www.drname.in / www.clinicname.com (Apna Domain)",
  },
  {
    featureEn: "One-Time Making & Setup Charge",
    featureHi: "वन-टाइम मेकिंग व सेटअप चार्ज",
    subdomainVal: "₹1,500 – ₹2,500 (Early-Bird Budget Rate)",
    customDomainVal: "₹4,000 – ₹6,000 (Domain Setup + Custom Branding)",
  },
  {
    featureEn: "Annual Renewal (Hosting + SSL + Maintenance)",
    featureHi: "वार्षिक रिन्यूअल (होस्टिंग + SSL + मेंटेनेंस)",
    subdomainVal: "₹1,000 / year",
    customDomainVal: "₹3,000 – ₹3,500 / year (Domain + Server + SEO)",
    highlight: true,
  },
  {
    featureEn: "Effective Monthly Cost",
    featureHi: "महीने का औसत खर्च",
    subdomainVal: "~₹83 / month (₹100/month se bhi kam!)",
    customDomainVal: "~₹250 – ₹290 / month",
    highlight: true,
  },
  {
    featureEn: "Google Search Presence & Physician Schema",
    featureHi: "Google सर्च प्रेजेंस व Physician स्कीमा",
    subdomainVal: "Included (Auto-Sitemap + Doctor Rich Schema)",
    customDomainVal: "Included + Dedicated Custom Domain Authority",
  },
  {
    featureEn: "Degrees, Certifications & Awards Uploads",
    featureHi: "मल्टीपल डिग्री, सर्टिफिकेट व अवार्ड अपलोड",
    subdomainVal: "Unlimited Degrees / Certs / Awards (JPG/PDF)",
    customDomainVal: "Unlimited Degrees / Certs / Awards (JPG/PDF)",
  },
  {
    featureEn: "Hospital & Clinic OPD Timings + Clinic Phone",
    featureHi: "अस्पताल व क्लिनिक OPD टाइमिंग + क्लिनिक नंबर",
    subdomainVal: "Multiple Hospitals & Clinics + Google Maps",
    customDomainVal: "Multiple Hospitals & Clinics + Google Maps",
  },
  {
    featureEn: "Personal Email, Mobile & Home Address Privacy",
    featureHi: "पर्सनल ईमेल, मोबाइल व स्थायी पता सुरक्षा",
    subdomainVal: "100% Hidden from Public (Admin-Only Private)",
    customDomainVal: "100% Hidden from Public (Admin-Only Private)",
  },
  {
    featureEn: "Clinic & Activity Photo Gallery",
    featureHi: "क्लिनिक व एक्टिविटी फोटो गैलरी",
    subdomainVal: "Up to 10 Photos",
    customDomainVal: "Up to 10 Photos",
  },
  {
    featureEn: "Upgrade Path",
    featureHi: "अपग्रेड विकल्प",
    subdomainVal: "Anytime map to your own .in / .com Custom Domain",
    customDomainVal: "Dedicated Brand Domain Live from Day 1",
  },
];
