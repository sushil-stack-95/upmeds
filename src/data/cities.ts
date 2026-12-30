export interface UpCitySeoData {
  slug: string;
  name: string;
  nameHi: string;
  region: string;
  hubs: string[];
  hospitalFocus: string;
  metaTitle: string;
  metaDescription: string;
}

export const upCities: UpCitySeoData[] = [
  {
    slug: "lucknow",
    name: "Lucknow",
    nameHi: "लखनऊ",
    region: "Central Uttar Pradesh",
    hubs: ["Aminabad Medicine Market", "Chowk", "Gomti Nagar", "Alambagh", "Indira Nagar", "KGMU & PGI Belt"],
    hospitalFocus: "High concentration of super-specialty hospitals & SGPGI/KGMU referral pharmacies needing PTR/PTC compliance.",
    metaTitle: "UP FSDA Medical Store & Hospital Pharmacy Website in Lucknow | upmeds.in",
    metaDescription: "Get your UP FSDA Circular FSDA/OC/2026-27/3208 compliant medical store, wholesale agency (Aminabad), or hospital pharmacy website live in Lucknow within 24 hours.",
  },
  {
    slug: "prayagraj",
    name: "Prayagraj",
    nameHi: "प्रयागराज",
    region: "Eastern Uttar Pradesh",
    hubs: ["Civil Lines", "Katra", "Chowk Medicine Market", "Naini", "George Town", "SRN Hospital Area"],
    hospitalFocus: "Busy medical corridors around SRN Hospital, Tej Bahadur Sapru Hospital, and Civil Lines nursing homes.",
    metaTitle: "UP FSDA Medical Store & Hospital Pharmacy Website in Prayagraj | upmeds.in",
    metaDescription: "Launch your Prayagraj medical store or hospital pharmacy compliance website on storename.upmeds.in with Drug License, Pharmacist photo, Weekly Stock & Counter QR.",
  },
  {
    slug: "kanpur",
    name: "Kanpur",
    nameHi: "कानपुर",
    region: "Central Uttar Pradesh",
    hubs: ["Birhana Road Wholesale Market", "Swaroop Nagar", "Kakadeo", "Kidwai Nagar", "Govind Nagar", "Hallet Hospital Belt"],
    hospitalFocus: "Major wholesale medicine hub (Birhana Road) plus LLR/Hallet hospital pharmacies requiring B2B catalog & PTR/PTC displays.",
    metaTitle: "UP FSDA Medical Store & Wholesale Pharmacy Website in Kanpur | upmeds.in",
    metaDescription: "Birhana Road wholesale agencies and Kanpur retail/hospital pharmacies: go live in 24 hours with UP FSDA Circular 3208 compliant websites on upmeds.in.",
  },
  {
    slug: "varanasi",
    name: "Varanasi",
    nameHi: "वाराणसी",
    region: "Purvanchal, Uttar Pradesh",
    hubs: ["BHU Lanka Area", "Saptasagar Medicine Mandi", "Sigra", "Godowlia", "Mahmoorganj", "Pandeypur"],
    hospitalFocus: "Saptasagar wholesale mandi and BHU/Trauma Centre surrounding pharmacies serving Purvanchal patients.",
    metaTitle: "UP FSDA Medical Store & Hospital Pharmacy Website in Varanasi | upmeds.in",
    metaDescription: "Varanasi medical stores, Saptasagar wholesale agencies & BHU-area hospital pharmacies: get your UP FSDA compliant website live on upmeds.in.",
  },
  {
    slug: "noida",
    name: "Noida",
    nameHi: "नोएडा",
    region: "Delhi NCR / Western UP",
    hubs: ["Sector 18", "Sector 62", "Sector 27", "Greater Noida", "Noida Extension", "Multi-Specialty Hospital Belt"],
    hospitalFocus: "Corporate hospitals, polyclinics, and high-volume urban pharmacies needing Google SEO visibility & Doctors Directory.",
    metaTitle: "UP FSDA Medical Store & Hospital Pharmacy Website in Noida | upmeds.in",
    metaDescription: "Noida & Greater Noida pharmacies and corporate hospital pharmacies: launch your UP FSDA compliant website with Google SEO & Doctors Directory on upmeds.in.",
  },
  {
    slug: "agra",
    name: "Agra",
    nameHi: "आगरा",
    region: "Braj Region, Uttar Pradesh",
    hubs: ["Fountain Medicine Market", "Sanjay Place", "Kamla Nagar", "SN Medical College Belt", "Dayalbagh", "Sikandra"],
    hospitalFocus: "Fountain wholesale pharmacy market and SN Medical College corridor clinics & retail pharmacies.",
    metaTitle: "UP FSDA Medical Store & Hospital Pharmacy Website in Agra | upmeds.in",
    metaDescription: "Get your Agra medical store, Fountain Market wholesale agency, or hospital pharmacy website live in 24 hours under UP FSDA Circular 3208.",
  },
  {
    slug: "gorakhpur",
    name: "Gorakhpur",
    nameHi: "गोरखपुर",
    region: "Purvanchal, Uttar Pradesh",
    hubs: ["Bhalotia Market", "Golghar", "AIIMS Gorakhpur Belt", "BRD Medical College Road", "Betiahata"],
    hospitalFocus: "High density of nursing homes & pharmacies around BRD Medical College, AIIMS Gorakhpur, and Betiahata.",
    metaTitle: "UP FSDA Medical Store & Hospital Pharmacy Website in Gorakhpur | upmeds.in",
    metaDescription: "Gorakhpur retail stores, Bhalotia Market wholesalers & hospital pharmacies: comply with UP FSDA Circular 3208 in 24 hours on upmeds.in.",
  },
  {
    slug: "meerut",
    name: "Meerut",
    nameHi: "मेरठ",
    region: "Western Uttar Pradesh",
    hubs: ["Khair Nagar Medicine Market", "Garh Road", "Shastri Nagar", "LLRM Medical College Belt", "Begum Bridge"],
    hospitalFocus: "Khair Nagar wholesale distributors and Garh Road medical corridors needing B2B catalogs & hospital PTR/PTC tables.",
    metaTitle: "UP FSDA Medical Store & Hospital Pharmacy Website in Meerut | upmeds.in",
    metaDescription: "Meerut & Khair Nagar medical stores, wholesale agencies, and hospital pharmacies: go live in 24 hours with UP FSDA compliant websites on upmeds.in.",
  },
];

export function getCityBySlug(slug: string): UpCitySeoData | undefined {
  return upCities.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}
