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

export const optionalAddOns = [
  {
    titleEn: "One-Time SEO Foundation Setup",
    titleHi: "वन-टाइम SEO फाउंडेशन सेटअप",
    priceEn: "₹2,000 – ₹3,000 (Standard) • ₹3,500 – ₹5,000 (Metro/Hospital)",
    priceHi: "₹2,000 – ₹3,000 (स्टैंडर्ड) • ₹3,500 – ₹5,000 (मेट्रो/अस्पताल)",
    descEn: "Google Search Console indexing, Meta Tags, dynamic Sitemap, LocalBusiness Schema & Google Maps linking.",
    descHi: "Google Search Console इंडेक्सिंग, Meta Tags, डायनामिक Sitemap, LocalBusiness Schema व Google Maps लिंकिंग।",
  },
  {
    titleEn: "Annual SEO Maintenance (2nd Yr+)",
    titleHi: "वार्षिक SEO मेंटेनेंस (दूसरे वर्ष से)",
    priceEn: "+₹500/yr (Standard) • +₹1,000/yr (Metro Pharmacy) • +₹1,500–₹3,000/yr (Hospital)",
    priceHi: "+₹500/वर्ष (स्टैंडर्ड) • +₹1,000/वर्ष (मेट्रो फार्मेसी) • +₹1,500–₹3,000/वर्ष (अस्पताल)",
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
  {
    titleEn: "Optional E-Commerce & Online Order Add-On",
    titleHi: "वैकल्पिक ई-कॉमर्स व ऑनलाइन ऑर्डर ऐड-ऑन",
    priceEn: "₹4,000 – ₹6,000 (Standard) • ₹7,000 – ₹10,000 (Metro) + ₹1,500/yr Maint.",
    priceHi: "₹4,000 – ₹6,000 (स्टैंडर्ड) • ₹7,000 – ₹10,000 (मेट्रो) + ₹1,500/वर्ष मेंटेनेंस",
    descEn: "Super-Admin activated online shop per store: product listing, cart, WhatsApp Order & Pharmacy Custom Payment Gateway / UPI integration.",
    descHi: "सुपर एडमिन द्वारा अनुमोदित ऑनलाइन शॉप मॉड्यूल: प्रोडक्ट लिस्टिंग, कार्ट, WhatsApp ऑर्डर व फार्मेसी कस्टम पेमेंट गेटवे / UPI इंटीग्रेशन।",
  },
  {
    titleEn: "Doctor Portfolio Website (Subdomain / Custom Domain)",
    titleHi: "डॉक्टर पोर्टफोलियो वेबसाइट (सबडोमेन / कस्टम डोमेन)",
    priceEn: "₹1,500 – ₹2,500 Setup + ₹1,000/yr (< ₹100/month) • Custom Domain: ₹4,000 – ₹6,000 Setup",
    priceHi: "₹1,500 – ₹2,500 सेटअप + ₹1,000/वर्ष (₹100/माह से कम) • कस्टम डोमेन: ₹4,000 – ₹6,000 सेटअप",
    descEn: "Doctor photo, multiple degrees & certificate uploads, awards, hospital/clinic OPD timings & clinic contact, private home/mobile protection, and max 10 gallery photos.",
    descHi: "डॉक्टर फोटो, मल्टीपल डिग्री व सर्टिफिकेट अपलोड, अवार्ड्स, अस्पताल/क्लिनिक टाइमिंग व कॉन्टैक्ट, प्राइवेट नंबर सुरक्षा और अधिकतम 10 गैलरी फोटो।",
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
