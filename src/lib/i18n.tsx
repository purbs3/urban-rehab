"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "hi";

type Translations = {
  [key: string]: {
    en: string;
    hi: string;
  };
};

export const translations: Translations = {
  // Navbar
  "nav.services": { en: "Services", hi: "सेवाएँ" },
  "nav.painmap": { en: "Pain Map", hi: "दर्द का नक्शा" },
  "nav.conditions": { en: "Conditions", hi: "बीमारियाँ" },
  "nav.shop": { en: "Shop", hi: "दुकान" },
  "nav.academy": { en: "Academy", hi: "एकेडमी" },
  "nav.packages": { en: "Packages", hi: "पैकेज" },
  "nav.partner": { en: "Partner with Us", hi: "पार्टनर बनें" },
  "nav.login": { en: "Patient Login", hi: "मरीज लॉगिन" },
  "nav.book": { en: "Book Now", hi: "अभी बुक करें" },

  // Hero Section
  "hero.badge": { en: "Patna's #1 Advanced Rehab Centre", hi: "पटना का #1 एडवांस्ड रिहैब सेंटर" },
  "hero.title1": { en: "Premium Care.", hi: "प्रीमियम केयर।" },
  "hero.title2": { en: "Anywhere.", hi: "कहीं भी।" },
  "hero.subtitle": { en: "Expert Physiotherapy & Advanced Rehabilitation in Patna – delivered at your Home, in our Clinic, or via Video Call. Clinical excellence, zero compromise.", hi: "पटना में एक्सपर्ट फिजियोथेरेपी और एडवांस्ड रिहैबिलिटेशन - आपके घर पर, हमारे क्लिनिक में, या वीडियो कॉल के माध्यम से। क्लीनिकल एक्सीलेंस, ज़ीरो कॉम्प्रोमाइज।" },
  "hero.stat1": { en: "Lives Restored", hi: "स्वस्थ हुए मरीज" },
  "hero.stat2": { en: "Expert Therapists", hi: "एक्सपर्ट थेरेपिस्ट" },
  "hero.stat3": { en: "Google Rating", hi: "गूगल रेटिंग" },
  "hero.trustedby": { en: "Trusted by", hi: "भरोसेमंद पार्टनर" },

  // Form Elements
  "form.available": { en: "Experts Available", hi: "एक्सपर्ट्स उपलब्ध हैं" },
  "form.callback": { en: "Request Callback in", hi: "कॉल बैक का अनुरोध करें" },
  "form.mins": { en: "5 Mins", hi: "5 मिनट में" },
  "form.name": { en: "Full Name", hi: "पूरा नाम" },
  "form.mobile": { en: "Mobile Number", hi: "मोबाइल नंबर" },
  "form.home": { en: "Home", hi: "घर पर" },
  "form.clinic": { en: "Clinic", hi: "क्लिनिक" },
  "form.video": { en: "Video", hi: "वीडियो कॉल" },
  "form.submit": { en: "Get Expert Care Now", hi: "अभी एक्सपर्ट केयर पाएं" },
  "form.free": { en: "Free Consult", hi: "फ्री कंसल्टेशन" },
  "form.noobligation": { en: "No Obligation", hi: "कोई बाध्यता नहीं" },
  "form.private": { en: "100% Private", hi: "100% सुरक्षित" },
  "form.success": { en: "You're All Set!", hi: "सब तैयार है!" },
  "form.successmsg": { en: "Our clinical expert will call you within", hi: "हमारे क्लीनिकल एक्सपर्ट आपको कॉल करेंगे" },

  // Services & Recovery
  "services.badge": { en: "Three Ways to Recover", hi: "रिकवरी के तीन तरीके" },
  "services.title": { en: "How Would You Like to", hi: "आप आज कैसे" },
  "services.title2": { en: "Recover Today?", hi: "रिकवर होना चाहेंगे?" },
  "services.subtitle": { en: "Choose the recovery mode that fits your lifestyle. Every option delivers the same gold-standard clinical excellence.", hi: "वह रिकवरी मोड चुनें जो आपकी जीवनशैली के अनुकूल हो। हर विकल्प में समान क्लीनिकल एक्सीलेंस मिलती है।" },

  // Shop
  "shop.badge": { en: "Rehab Essentials", hi: "रिहैब की ज़रूरी चीज़ें" },
  "shop.title": { en: "Shop Premium", hi: "प्रीमियम" },
  "shop.title2": { en: "Recovery Products", hi: "रिकवरी प्रोडक्ट्स खरीदें" },
  "shop.subtitle": { en: "Clinician-recommended equipment and accessories to accelerate your recovery journey.", hi: "आपकी रिकवरी यात्रा को तेज़ करने के लिए डॉक्टरों द्वारा अनुशंसित उपकरण और एक्सेसरीज़।" },
  "shop.addtocart": { en: "Add to Cart", hi: "कार्ट में जोड़ें" },
  "shop.bestseller": { en: "Best Seller", hi: "सबसे ज़्यादा बिकने वाला" },

  // Subscription (Urban Care+)
  "sub.badge": { en: "Urban Care+ Membership", hi: "अर्बन केयर+ मेंबरशिप" },
  "sub.title": { en: "Unlimited Care.", hi: "अनलिमिटेड केयर।" },
  "sub.title2": { en: "One Subscription.", hi: "एक सब्सक्रिप्शन।" },
  "sub.subtitle": { en: "Join Urban Care+ for priority access, exclusive discounts, gamified recovery tracking, and dedicated care management.", hi: "प्राथमिकता पहुंच, विशेष छूट, गेमिफाइड रिकवरी ट्रैकिंग और समर्पित केयर मैनेजमेंट के लिए अर्बन केयर+ से जुड़ें।" },
  "sub.monthly": { en: "Monthly", hi: "मासिक" },
  "sub.yearly": { en: "Yearly", hi: "वार्षिक" },
  "sub.subscribe": { en: "Subscribe Now", hi: "अभी सब्सक्राइब करें" },
  "sub.save": { en: "Save", hi: "बचत करें" },

  // ... (तुम्हारे पिछले ट्रांसलेशन्स के बाद)

  // Network Map
  "network.badge": { en: "National Expansion", hi: "राष्ट्रीय विस्तार" },
  "network.title1": { en: "Urban Rehab", hi: "अर्बन रिहैब" },
  "network.title2": { en: "Network", hi: "नेटवर्क" },
  "network.subtitle": {
    en: "Find Urban Rehab certified partner clinics. Click on a pin on the map to view the list of local centers.",
    hi: "अर्बन रिहैब के सर्टिफाइड पार्टनर क्लिनिक्स खोजें। मैप पर पिन पर क्लिक करके स्थानीय केंद्रों की सूची देखें।"
  },
  "network.mapHint": { en: "Tap on city pins on the map", hi: "मैप पर शहरों के पिन पर टैप करें" },
  "network.verifiedCenters": { en: "Verified Centers:", hi: "सत्यापित केंद्र:" },
  "network.comingSoon": {
    en: "The NPRC Global home-care network is launching soon in this district.",
    hi: "इस जिले में जल्द ही NPRC ग्लोबल होम-केयर नेटवर्क शुरू हो रहा है।"
  },
  "network.leadPhysio": { en: "Lead Physio:", hi: "मुख्य फिजियो:" },
  "network.callClinic": { en: "Call Clinic", hi: "क्लिनिक को कॉल करें" },

  // Patient Portal
  "portal.badge": { en: "Gamified Recovery", hi: "गेमिफाइड रिकवरी" },
  "portal.title": { en: "Your Personal", hi: "आपका पर्सनल" },
  "portal.title2": { en: "Recovery Dashboard", hi: "रिकवरी डैशबोर्ड" },
  "portal.subtitle": { en: "Track exercises, earn rewards, unlock badges, and stay motivated on your recovery journey with our gamified HEP portal.", hi: "हमारे गेमिफाइड एचईपी पोर्टल के साथ एक्सरसाइज ट्रैक करें, रिवॉर्ड जीतें, बैज अनलॉक करें और अपनी रिकवरी के लिए प्रेरित रहें।" },
  "portal.streak": { en: "Day Streak", hi: "दिनों का सिलसिला" },
  "portal.points": { en: "Points Earned", hi: "कमाए गए पॉइंट्स" },
  "portal.exercises": { en: "Exercises Done", hi: "की गई एक्सरसाइज" },
  "portal.badges": { en: "Badges Earned", hi: "अनलॉक हुए बैज" },
  "portal.todayexercises": { en: "Today's Exercises", hi: "आज की एक्सरसाइज" },
  "portal.completed": { en: "Completed", hi: "पूरा हुआ" },
  "portal.start": { en: "Start", hi: "शुरू करें" },

  // CTA Banner
  "cta.ready": { en: "Ready to Start Your Recovery?", hi: "अपनी रिकवरी शुरू करने के लिए तैयार हैं?" },
  "cta.subtitle": { en: "Don't let pain hold you back. Get expert, evidence-based care today. Your first consultation is on us.", hi: "दर्द को खुद पर हावी न होने दें। आज ही एक्सपर्ट और साक्ष्य-आधारित केयर पाएं। पहला कंसल्टेशन हमारी तरफ से फ्री है।" },
  "cta.book": { en: "Book Your Free Consultation", hi: "फ्री कंसल्टेशन बुक करें" }
};

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
