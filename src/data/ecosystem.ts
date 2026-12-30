export type EcosystemCategory = "AI & Career" | "Privacy & VPN" | "Culture & Devotional" | "Smart Apps & Games";

export interface EcosystemProject {
  id: string;
  name: string;
  taglineEn: string;
  taglineHi: string;
  descEn: string;
  descHi: string;
  url: string;
  category: EcosystemCategory;
  badgeEn: string;
  badgeHi: string;
  accentBg: string;
}

export const creatorProfile = {
  name: "Sushil Kumar",
  roleEn: "Founder & Senior Full Stack + GenAI Systems Engineer",
  roleHi: "संस्थापक एवं सीनियर फुल-स्टैक + GenAI सिस्टम्स इंजीनियर",
  experienceEn: "7+ Years Engineering Experience",
  experienceHi: "7+ वर्षों का सॉफ्टवेयर इंजीनियरिंग अनुभव",
  bioEn:
    "Creator of upmeds.in and the Vibears / SushilKumar.tech digital ecosystem. Specialized in building scalable Next.js SaaS platforms, NestJS microservices, MongoDB & MySQL ACID architectures, RAG/GenAI pipelines, WireGuard VPN networks, and Android mobile apps for businesses and everyday users across India.",
  bioHi:
    "upmeds.in और Vibears / SushilKumar.tech डिजिटल इकोसिस्टम के निर्माता। Next.js SaaS प्लेटफॉर्म, NestJS माइक्रोसर्विसेज, MongoDB व MySQL ACID डेटाबेस, RAG/GenAI सिस्टम्स, WireGuard VPN और Android मोबाइल ऐप्स बनाने का 7+ वर्षों का अनुभव।",
  portfolioUrl: "https://sushilkumar.tech",
  githubUrl: "https://github.com/sushil-stack-95",
  linkedinUrl: "https://linkedin.com/in/sushil-kumar-96b903195",
  email: "support@upmeds.in",
};

export const ecosystemProjects: EcosystemProject[] = [
  {
    id: "vibears-hub",
    name: "Vibears Hub",
    taglineEn: "Culture, Poetry, Learning & Smart Apps",
    taglineHi: "कल्चर, शायरी, लर्निंग और स्मार्ट ऐप्स हब",
    descEn:
      "Central digital ecosystem connecting Vibears Shayari, DivyaGranth, BalKadam, and HomePulse under one roof.",
    descHi:
      "Vibears Shayari, DivyaGranth, BalKadam और HomePulse को एक साथ जोड़ने वाला मुख्य डिजिटल हब।",
    url: "https://vibears.in",
    category: "Culture & Devotional",
    badgeEn: "Ecosystem Hub",
    badgeHi: "मुख्य हब",
    accentBg: "bg-indigo-600",
  },
  {
    id: "prepilot",
    name: "PrepPilot",
    taglineEn: "AI Career, Interview & Prep Platform",
    taglineHi: "AI करियर व इंटरव्यू तैयारी प्लेटफॉर्म",
    descEn:
      "Smart preparation workspace helping students and developers practice interviews, tests, and tech skills faster.",
    descHi:
      "स्टूडेंट्स और डेवलपर्स के लिए इंटरव्यू, मॉक टेस्ट और करियर तैयारी का स्मार्ट AI प्लेटफॉर्म।",
    url: "https://preppilot.sushilkumar.tech",
    category: "AI & Career",
    badgeEn: "AI Prep",
    badgeHi: "AI तैयारी",
    accentBg: "bg-sky-600",
  },
  {
    id: "falcon-vpn",
    name: "Falcon VPN",
    taglineEn: "Fast Encrypted Private VPN & Gaming Shield",
    taglineHi: "तेज़ प्राइवेट VPN, ब्राउज़र और गेमिंग शील्ड",
    descEn:
      "Encrypted WireGuard & TLS 1.3 private VPN with ad-blocking cyber-shield for secure browsing, streaming, and low-ping gaming.",
    descHi:
      "सुरक्षित ब्राउज़िंग, प्राइवेसी सुरक्षा और लो-पिंग गेमिंग के लिए तेज़ एन्क्रिप्टेड WireGuard VPN व एड-ब्लॉकिंग शील्ड।",
    url: "https://falcon.vpn.onlinetooldesk.com",
    category: "Privacy & VPN",
    badgeEn: "VPN & Privacy",
    badgeHi: "VPN सुरक्षा",
    accentBg: "bg-emerald-600",
  },
  {
    id: "shayari",
    name: "Vibears Shayari",
    taglineEn: "Hindi & Hinglish Shayari, Photo Cards & 9:16 Reels",
    taglineHi: "हिंदी व हिंग्लिश शायरी, फोटो कार्ड व 9:16 रील स्टूडियो",
    descEn:
      "Create and share Hindi & Hinglish shayari posters, status photo cards, and 9:16 vertical reel visuals.",
    descHi:
      "हिंदी और हिंग्लिश शायरी, खूबसूरत फोटो कार्ड्स और 9:16 स्टेटस/रील्स बनाने व शेयर करने का प्लेटफॉर्म।",
    url: "https://shayari.vibears.in",
    category: "Culture & Devotional",
    badgeEn: "Poetry Studio",
    badgeHi: "शायरी स्टूडियो",
    accentBg: "bg-rose-600",
  },
  {
    id: "divyagranth",
    name: "DivyaGranth",
    taglineEn: "Daily Devotional Companion — Gita, Chalisa & Aarti",
    taglineHi: "दैनिक भक्ति साथी — श्रीमद्भगवद्गीता, चालीसा, आरती व भजन",
    descEn:
      "Calm digital reading space for Bhagavad Gita, Hanuman Chalisa, daily Aarti, Bhajans, and timeless sacred texts.",
    descHi:
      "भगवद्गीता, हनुमान चालीसा, आरती, भजन और पवित्र ग्रंथ पढ़ने के लिए शांत व सुंदर आध्यात्मिक प्लेटफॉर्म।",
    url: "https://divyagranth.vibears.in",
    category: "Culture & Devotional",
    badgeEn: "Spiritual",
    badgeHi: "आध्यात्मिक",
    accentBg: "bg-amber-600",
  },
  {
    id: "homepulse",
    name: "HomePulse",
    taglineEn: "Smart Home Utility & Finance Console",
    taglineHi: "स्मार्ट होम यूटिलिटी व फाइनेंस कंसोल",
    descEn:
      "Everyday household tracking, finance overview, and smart home utility management dashboard.",
    descHi:
      "दैनिक घरेलू खर्च, यूटिलिटी और फाइनेंस मैनेजमेंट के लिए आसान स्मार्ट कंसोल।",
    url: "https://homepulse.vibears.in",
    category: "Smart Apps & Games",
    badgeEn: "Home Utility",
    badgeHi: "होम यूटिलिटी",
    accentBg: "bg-teal-700",
  },
  {
    id: "games-blockblast",
    name: "BlockBlast 2D & Games",
    taglineEn: "Interactive Browser 2D Arcade Engine",
    taglineHi: "ब्राउज़र 2D आर्केड गेम व इंटरैक्टिव गेम्स",
    descEn:
      "Play smooth HTML5 Canvas 2D arcade puzzle games with Web Audio effects directly in your browser with zero download.",
    descHi:
      "बिना किसी डाउनलोड के सीधे ब्राउज़र में HTML5 Canvas आधारित मज़ेदार 2D पज़ल व आर्केड गेम्स खेलें।",
    url: "https://sushilkumar.tech/#banners",
    category: "Smart Apps & Games",
    badgeEn: "Play Online",
    badgeHi: "गेम्स खेलें",
    accentBg: "bg-violet-600",
  },
  {
    id: "aceround-ai",
    name: "AceRound AI",
    taglineEn: "AI Interview Assistant & Coding Copilot",
    taglineHi: "AI इंटरव्यू असिस्टेंट व कोडिंग कोपायलट",
    descEn:
      "Real-time AI interview preparation, technical system design practice, and coding copilot suite.",
    descHi:
      "टेक्निकल इंटरव्यू, सिस्टम डिज़ाइन प्रैक्टिस और कोडिंग सहायता के लिए रीयल-टाइम AI असिस्टेंट।",
    url: "https://interview.sushilkumar.tech",
    category: "AI & Career",
    badgeEn: "GenAI Tool",
    badgeHi: "GenAI टूल",
    accentBg: "bg-cyan-700",
  },
  {
    id: "balkadam",
    name: "BalKadam",
    taglineEn: "Kids Learning, Art, Yoga & Sanskar (1–6 Yrs)",
    taglineHi: "बच्चों की लर्निंग, आर्ट, योग व संस्कार (1–6 वर्ष)",
    descEn:
      "Safe interactive learning, creative art, yoga, and moral value stories crafted for young children.",
    descHi:
      "1 से 6 साल के बच्चों के लिए सुरक्षित लर्निंग, ड्रॉइंग, योग और संस्कार कहानियाँ।",
    url: "https://balkadam.vibears.in",
    category: "Culture & Devotional",
    badgeEn: "Kids Learning",
    badgeHi: "किड्स लर्निंग",
    accentBg: "bg-orange-600",
  },
  {
    id: "vibears-gifts",
    name: "Vibears Gifts",
    taglineEn: "300 DPI Personalized Custom Gifting India",
    taglineHi: "300 DPI पर्सनलाइज़्ड कस्टम गिफ्टिंग इंडिया",
    descEn:
      "Live canvas & SVG customizer for mugs, cushions, photo frames, and personalized Pan-India gifts.",
    descHi:
      "लाइव कैनवास डिज़ाइन के साथ कस्टम मग, फोटो फ्रेम और पर्सनलाइज़्ड गिफ्टिंग प्लेटफॉर्म।",
    url: "https://gifts.vibears.in",
    category: "Smart Apps & Games",
    badgeEn: "Custom Gifts",
    badgeHi: "कस्टम गिफ्ट्स",
    accentBg: "bg-pink-600",
  },
];
