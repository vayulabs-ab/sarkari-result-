import type { Locale } from "@/lib/site-config";

export interface Dictionary {
  nav: {
    home: string;
    search: string;
    calendar: string;
    bodies: string;
    about: string;
    contact: string;
  };
  tabs: {
    overview: string;
    apply: string;
    syllabus: string;
    pattern: string;
    cutoff: string;
    admit_card: string;
    result: string;
  };
  updates: {
    notices: string;
    admitCardCity: string;
    answerKeyResult: string;
    verified: string;
    unverified: string;
  };
  common: {
    viewAll: string;
    applyNow: string;
    follow: string;
    following: string;
    searchPlaceholder: string;
    qualification: string;
    age: string;
    conductedBy: string;
    category: string;
    active: string;
    upcoming: string;
    all: string;
    readMore: string;
    readLess: string;
    lastDate: string;
    vacancies: string;
    noResults: string;
    noData: string;
    loading: string;
    submit: string;
    sendOtp: string;
    verifyOtp: string;
    whatsapp: string;
    sms: string;
    telegram: string;
    close: string;
    officialWebsite: string;
    notificationPdf: string;
    home: string;
  };
}

export const dictionary: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      search: "Search",
      calendar: "Calendar",
      bodies: "Bodies",
      about: "About",
      contact: "Contact",
    },
    tabs: {
      overview: "Overview",
      apply: "Apply",
      syllabus: "Syllabus",
      pattern: "Exam Pattern",
      cutoff: "Cutoff",
      admit_card: "Admit Card / City Info",
      result: "Result / Answer Key",
    },
    updates: {
      notices: "Notices",
      admitCardCity: "Admit Card / City Info",
      answerKeyResult: "Answer Key / Result",
      verified: "Verified",
      unverified: "Unverified",
    },
    common: {
      viewAll: "View all",
      applyNow: "Apply Now",
      follow: "Follow",
      following: "Following",
      searchPlaceholder: "Search exams, boards, jobs...",
      qualification: "Qualification",
      age: "Age",
      conductedBy: "Conducted by",
      category: "Category",
      active: "Active",
      upcoming: "Upcoming",
      all: "All",
      readMore: "Read more",
      readLess: "Read less",
      lastDate: "Last Date",
      vacancies: "Vacancies",
      noResults: "No results found. Try adjusting your filters.",
      noData: "No data available yet — check back soon.",
      loading: "Loading...",
      submit: "Submit",
      sendOtp: "Send OTP",
      verifyOtp: "Verify OTP",
      whatsapp: "WhatsApp",
      sms: "SMS",
      telegram: "Telegram",
      close: "Close",
      officialWebsite: "Official Website",
      notificationPdf: "Notification PDF",
      home: "Home",
    },
  },
  hi: {
    nav: {
      home: "होम",
      search: "खोजें",
      calendar: "कैलेंडर",
      bodies: "संस्थाएं",
      about: "हमारे बारे में",
      contact: "संपर्क करें",
    },
    tabs: {
      overview: "अवलोकन",
      apply: "आवेदन करें",
      syllabus: "पाठ्यक्रम",
      pattern: "परीक्षा पैटर्न",
      cutoff: "कटऑफ",
      admit_card: "प्रवेश पत्र / शहर जानकारी",
      result: "परिणाम / उत्तर कुंजी",
    },
    updates: {
      notices: "सूचनाएं",
      admitCardCity: "प्रवेश पत्र / शहर जानकारी",
      answerKeyResult: "उत्तर कुंजी / परिणाम",
      verified: "सत्यापित",
      unverified: "असत्यापित",
    },
    common: {
      viewAll: "सभी देखें",
      applyNow: "अभी आवेदन करें",
      follow: "फॉलो करें",
      following: "फॉलो कर रहे हैं",
      searchPlaceholder: "परीक्षा, बोर्ड, नौकरी खोजें...",
      qualification: "योग्यता",
      age: "आयु",
      conductedBy: "आयोजक",
      category: "श्रेणी",
      active: "सक्रिय",
      upcoming: "आगामी",
      all: "सभी",
      readMore: "और पढ़ें",
      readLess: "कम पढ़ें",
      lastDate: "अंतिम तिथि",
      vacancies: "रिक्तियां",
      noResults: "कोई परिणाम नहीं मिला। अपने फ़िल्टर बदलकर देखें।",
      noData: "अभी कोई डेटा उपलब्ध नहीं है — जल्द ही देखें।",
      loading: "लोड हो रहा है...",
      submit: "जमा करें",
      sendOtp: "OTP भेजें",
      verifyOtp: "OTP सत्यापित करें",
      whatsapp: "व्हाट्सएप",
      sms: "एसएमएस",
      telegram: "टेलीग्राम",
      close: "बंद करें",
      officialWebsite: "आधिकारिक वेबसाइट",
      notificationPdf: "अधिसूचना PDF",
      home: "होम",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionary[locale] ?? dictionary.en;
}

/** Falls back to the English value when a `_hi` field is null/empty. */
export function withFallback(
  locale: Locale,
  enValue: string | null | undefined,
  hiValue: string | null | undefined
): string {
  if (locale === "hi" && hiValue) return hiValue;
  return enValue ?? "";
}
