import type { Locale } from "@/lib/site-config";

interface Copy {
  en: string;
  hi: string;
}

const categoryCopy: Record<string, Copy> = {
  ssc: {
    en: "The Staff Selection Commission (SSC) conducts some of India's highest-volume recruitment exams for Group B and Group C posts across central government ministries and departments — including CGL, CHSL, MTS, GD Constable, and Stenographer. Millions of graduates and 10th/12th-pass candidates apply every cycle, which makes staying on top of notification dates, tier-wise exam schedules, and answer-key windows critical.",
    hi: "कर्मचारी चयन आयोग (SSC) केंद्र सरकार के मंत्रालयों और विभागों में ग्रुप B और ग्रुप C पदों के लिए भारत की सबसे बड़ी भर्ती परीक्षाएं आयोजित करता है — जिसमें CGL, CHSL, MTS, GD कांस्टेबल और स्टेनोग्राफर शामिल हैं। हर चक्र में लाखों स्नातक और 10वीं/12वीं पास उम्मीदवार आवेदन करते हैं, जिससे अधिसूचना तिथियों, टियर-वार परीक्षा कार्यक्रम और उत्तर कुंजी विंडो पर नज़र रखना ज़रूरी हो जाता है।",
  },
  railway: {
    en: "The Railway Recruitment Boards (RRB) and RRC hire for Non-Technical Popular Categories (NTPC), Group D, Assistant Loco Pilot (ALP), and technician posts across Indian Railways — one of the world's largest employers. Railway exams typically draw enormous applicant pools, so tracking city intimation slips, exam date shifts, and zone-wise admit card releases early makes a real difference.",
    hi: "रेलवे भर्ती बोर्ड (RRB) और RRC भारतीय रेलवे में गैर-तकनीकी लोकप्रिय श्रेणियों (NTPC), ग्रुप D, सहायक लोको पायलट (ALP), और तकनीशियन पदों के लिए भर्ती करते हैं — जो दुनिया के सबसे बड़े नियोक्ताओं में से एक है। रेलवे परीक्षाओं में आमतौर पर बहुत बड़ी संख्या में आवेदक होते हैं, इसलिए शहर सूचना पर्ची, परीक्षा तिथि बदलाव और ज़ोन-वार प्रवेश पत्र जारी होने पर जल्दी नज़र रखना वाकई फर्क डालता है।",
  },
  banking: {
    en: "Banking recruitment — led by IBPS (PO, Clerk, SO, RRB) and individual bank drives like SBI PO/Clerk — is one of the most consistent government-adjacent job pipelines for graduates, with a predictable annual notification cycle across prelims, mains, and interview stages. Cutoffs and vacancy counts shift meaningfully by state and category each year, which is why year-over-year comparison matters.",
    hi: "बैंकिंग भर्ती — जिसका नेतृत्व IBPS (PO, Clerk, SO, RRB) और SBI PO/Clerk जैसी व्यक्तिगत बैंक भर्तियां करती हैं — स्नातकों के लिए सबसे स्थिर सरकारी-संबद्ध नौकरी के रास्तों में से एक है, जिसमें प्रारंभिक, मुख्य और साक्षात्कार चरणों में एक अनुमानित वार्षिक अधिसूचना चक्र होता है। कटऑफ और रिक्ति संख्या हर साल राज्य और श्रेणी के अनुसार काफी बदलती है, इसलिए वर्ष-दर-वर्ष तुलना मायने रखती है।",
  },
  upsc: {
    en: "The Union Public Service Commission (UPSC) conducts Civil Services Examination (CSE) along with Engineering Services, Combined Defence Services, and other specialized exams that lead to IAS, IPS, IFS, and central services roles. The CSE journey spans Prelims, Mains, and Interview across nearly a year, so accurate stage-wise dates and syllabus tracking are essential for serious aspirants.",
    hi: "संघ लोक सेवा आयोग (UPSC) सिविल सेवा परीक्षा (CSE) के साथ-साथ इंजीनियरिंग सेवा, संयुक्त रक्षा सेवा और अन्य विशेष परीक्षाएं आयोजित करता है जो IAS, IPS, IFS और केंद्रीय सेवाओं की भूमिकाओं तक ले जाती हैं। CSE की यात्रा लगभग एक वर्ष में प्रारंभिक, मुख्य और साक्षात्कार तक फैली होती है, इसलिए गंभीर उम्मीदवारों के लिए सटीक चरण-वार तिथियां और पाठ्यक्रम ट्रैकिंग आवश्यक है।",
  },
  teaching: {
    en: "Teacher recruitment exams — CTET, state TETs, and direct recruitment drives by state education boards — qualify candidates for government school teaching posts from primary through senior secondary level. Eligibility and exam patterns vary by state and teaching level, so checking the specific notification for age limits, subject papers, and application windows matters more here than in most other categories.",
    hi: "शिक्षक भर्ती परीक्षाएं — CTET, राज्य TET, और राज्य शिक्षा बोर्डों द्वारा सीधी भर्ती अभियान — प्राथमिक से लेकर वरिष्ठ माध्यमिक स्तर तक सरकारी स्कूल शिक्षण पदों के लिए उम्मीदवारों को योग्य बनाते हैं। पात्रता और परीक्षा पैटर्न राज्य और शिक्षण स्तर के अनुसार अलग-अलग होते हैं, इसलिए यहां आयु सीमा, विषय पत्र और आवेदन विंडो के लिए विशिष्ट अधिसूचना की जांच करना अन्य अधिकांश श्रेणियों की तुलना में अधिक मायने रखता है।",
  },
  "state-psc": {
    en: "State Public Service Commissions — including MPPSC (Madhya Pradesh), UPPSC (Uttar Pradesh), and RPSC (Rajasthan) — conduct their own civil services, judicial, and administrative recruitment exams modeled on the UPSC pattern but scoped to state cadres. Notification cycles, age relaxations, and domicile requirements differ by state, so it's worth tracking your specific state PSC rather than assuming central-exam rules apply.",
    hi: "राज्य लोक सेवा आयोग — जिसमें MPPSC (मध्य प्रदेश), UPPSC (उत्तर प्रदेश), और RPSC (राजस्थान) शामिल हैं — UPSC पैटर्न पर आधारित लेकिन राज्य संवर्गों तक सीमित अपनी स्वयं की सिविल सेवा, न्यायिक और प्रशासनिक भर्ती परीक्षाएं आयोजित करते हैं। अधिसूचना चक्र, आयु में छूट और अधिवास आवश्यकताएं राज्य के अनुसार भिन्न होती हैं, इसलिए यह मान लेने के बजाय कि केंद्रीय परीक्षा नियम लागू होते हैं, अपने विशिष्ट राज्य PSC पर नज़र रखना उचित है।",
  },
  other: {
    en: "This section covers exam-conducting bodies that don't fall neatly into SSC, Railway, Banking, UPSC, or State PSC — including NTA-run entrance tests, smaller state boards, and specialized central agencies. Coverage here grows as new bodies are added; each still gets the same verified notification, admit card, and result tracking as every other category on this site.",
    hi: "यह सेक्शन उन परीक्षा-आयोजक संस्थाओं को कवर करता है जो SSC, रेलवे, बैंकिंग, UPSC, या राज्य PSC में स्पष्ट रूप से फिट नहीं होतीं — जिसमें NTA द्वारा संचालित प्रवेश परीक्षाएं, छोटे राज्य बोर्ड, और विशेष केंद्रीय एजेंसियां शामिल हैं। नई संस्थाओं के जुड़ने के साथ यह कवरेज बढ़ती है; यहां भी इस साइट की हर अन्य श्रेणी जितनी ही सत्यापित अधिसूचना, प्रवेश पत्र और परिणाम ट्रैकिंग मिलती है।",
  },
};

const genericCategoryCopy: Copy = {
  en: "Browse verified notifications, key dates, admit cards, and results for every active and upcoming exam cycle in this category — tracked from the official source and updated as soon as a change is confirmed.",
  hi: "इस श्रेणी में हर सक्रिय और आगामी परीक्षा चक्र के लिए सत्यापित अधिसूचनाएं, मुख्य तिथियां, प्रवेश पत्र और परिणाम देखें — आधिकारिक स्रोत से ट्रैक किया गया और पुष्टि होते ही अपडेट किया गया।",
};

export function getCategoryCopy(slug: string, name: string, locale: Locale): string {
  const entry = categoryCopy[slug] ?? genericCategoryCopy;
  const text = locale === "hi" ? entry.hi : entry.en;
  return text;
}

const qualificationCopy: Record<string, Copy> = {
  "10th": {
    en: "10th-pass government jobs open doors straight after secondary school — SSC MTS, GD Constable, Railway Group D, and several state-level posts don't require a degree, making this category a fast entry point into government service. Age limits and physical-standard requirements (for uniformed posts) tend to be the deciding factors, so check them carefully before applying.",
    hi: "10वीं पास सरकारी नौकरियां माध्यमिक स्कूल के तुरंत बाद रास्ता खोलती हैं — SSC MTS, GD कांस्टेबल, रेलवे ग्रुप D, और कई राज्य-स्तरीय पद डिग्री की मांग नहीं करते, जिससे यह श्रेणी सरकारी सेवा में तेज़ प्रवेश बिंदु बन जाती है। आयु सीमा और शारीरिक-मानक आवश्यकताएं (वर्दीधारी पदों के लिए) आमतौर पर निर्णायक कारक होती हैं, इसलिए आवेदन करने से पहले उन्हें ध्यान से जांचें।",
  },
  "12th": {
    en: "12th-pass exams sit between the 10th-level and graduate categories — SSC CHSL, Railway NTPC (Undergraduate), and several State PSC clerical posts fall here. These roles often see the highest applicant volumes of any qualification tier, so early notification tracking and a clear grasp of the tier-wise exam pattern genuinely help.",
    hi: "12वीं पास परीक्षाएं 10वीं-स्तर और स्नातक श्रेणियों के बीच आती हैं — SSC CHSL, रेलवे NTPC (अंडरग्रेजुएट), और कई राज्य PSC लिपिकीय पद यहां आते हैं। इन भूमिकाओं में अक्सर किसी भी योग्यता स्तर के सबसे अधिक आवेदक देखे जाते हैं, इसलिए जल्दी अधिसूचना ट्रैकिंग और टियर-वार परीक्षा पैटर्न की स्पष्ट समझ वाकई मदद करती है।",
  },
  graduate: {
    en: "Graduate-level government exams are the largest and most competitive category — SSC CGL, banking (IBPS/SBI PO & Clerk), Railway NTPC (Graduate), and most State PSC executive posts require a bachelor's degree. This tier typically has the widest range of post options and pay scales, so filtering by conducting body and category helps narrow down what's genuinely relevant.",
    hi: "स्नातक-स्तरीय सरकारी परीक्षाएं सबसे बड़ी और सबसे प्रतिस्पर्धी श्रेणी हैं — SSC CGL, बैंकिंग (IBPS/SBI PO व Clerk), रेलवे NTPC (ग्रेजुएट), और अधिकांश राज्य PSC कार्यकारी पदों के लिए स्नातक डिग्री आवश्यक है। इस स्तर में आमतौर पर पदों और वेतनमानों की सबसे व्यापक रेंज होती है, इसलिए आयोजक संस्था और श्रेणी के अनुसार फ़िल्टर करने से वास्तव में प्रासंगिक चीज़ को छांटने में मदद मिलती है।",
  },
  pg: {
    en: "Post-graduate government exams — UPSC specialist and technical services, RBI Grade B, and select State PSC roles requiring a master's degree — tend to be fewer in number but come with higher pay scales and more specialized eligibility criteria. Reading the qualification clause of each notification closely matters more here than in any other tier.",
    hi: "स्नातकोत्तर सरकारी परीक्षाएं — UPSC विशेषज्ञ और तकनीकी सेवाएं, RBI ग्रेड B, और परास्नातक डिग्री की मांग करने वाली चुनिंदा राज्य PSC भूमिकाएं — संख्या में कम होती हैं लेकिन उच्च वेतनमान और अधिक विशिष्ट पात्रता मानदंडों के साथ आती हैं। हर अधिसूचना के योग्यता खंड को ध्यान से पढ़ना यहां किसी भी अन्य स्तर की तुलना में अधिक मायने रखता है।",
  },
};

export function getQualificationCopy(qualification: string, locale: Locale): string {
  const entry = qualificationCopy[qualification];
  if (!entry) return "";
  return locale === "hi" ? entry.hi : entry.en;
}

// A handful of rotating openers keep 30+ state pages from reading as one
// mail-merged template while we don't have a bespoke per-state description
// field in the schema.
const stateOpeners: Copy[] = [
  {
    en: "State government recruitment in {state} spans police and administrative services, state PSC civil posts, teacher recruitment boards, and public sector undertakings headquartered in the state.",
    hi: "{state} में राज्य सरकार की भर्ती पुलिस और प्रशासनिक सेवाओं, राज्य PSC नागरिक पदों, शिक्षक भर्ती बोर्डों, और राज्य में मुख्यालय वाले सार्वजनिक क्षेत्र के उपक्रमों तक फैली है।",
  },
  {
    en: "{state}'s state-level exams cover everything from PSC-administered civil services to police constable and sub-inspector recruitment, alongside teacher eligibility drives run by the state education board.",
    hi: "{state} की राज्य-स्तरीय परीक्षाएं PSC द्वारा प्रशासित सिविल सेवाओं से लेकर पुलिस कांस्टेबल और सब-इंस्पेक्टर भर्ती तक सब कुछ कवर करती हैं, साथ ही राज्य शिक्षा बोर्ड द्वारा चलाए जाने वाले शिक्षक पात्रता अभियान भी।",
  },
  {
    en: "Government job openings specific to {state} — from the state Public Service Commission's flagship civil services exam to police, forest, and revenue department recruitment — are tracked here as they're notified.",
    hi: "{state} के लिए विशिष्ट सरकारी नौकरी के अवसर — राज्य लोक सेवा आयोग की प्रमुख सिविल सेवा परीक्षा से लेकर पुलिस, वन और राजस्व विभाग की भर्ती तक — यहां अधिसूचित होते ही ट्रैक किए जाते हैं।",
  },
];

export function getStateCopy(slug: string, stateName: string, locale: Locale): string {
  // Deterministic pick per slug (not random) so the same state always gets
  // the same copy across renders/requests.
  const hash = Array.from(slug).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const entry = stateOpeners[hash % stateOpeners.length];
  const template = locale === "hi" ? entry.hi : entry.en;
  return template.replace("{state}", stateName);
}
