export type ZodiacSignKey =
  | 'Aries'
  | 'Taurus'
  | 'Gemini'
  | 'Cancer'
  | 'Leo'
  | 'Virgo'
  | 'Libra'
  | 'Scorpio'
  | 'Sagittarius'
  | 'Capricorn'
  | 'Aquarius'
  | 'Pisces';

export type PlanetKey =
  | 'Sun'
  | 'Moon'
  | 'Mars'
  | 'Mercury'
  | 'Jupiter'
  | 'Venus'
  | 'Saturn'
  | 'Rahu'
  | 'Ketu';

export interface BirthChartLanguageOption {
  code: string;
  englishName: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  group: 'Indian Languages' | 'Global Languages';
}

export interface AstrologyChartTranslationBundle {
  langCode: string;
  languageLabel: string;
  dir: 'ltr' | 'rtl';
  reportTitle: string;
  reportSubtitle: string;
  brandTagline: string;
  seekerLabel: string;
  genderLabel: string;
  dobLabel: string;
  tobLabel: string;
  pobLabel: string;
  coordsLabel: string;
  timezoneLabel: string;
  ayanamsaLabel: string;
  vedicHeading: string;
  lalKitabHeading: string;
  westernHeading: string;
  lagnaLabel: string;
  moonRashiLabel: string;
  nakshatraLabel: string;
  padaLabel: string;
  mahadashaLabel: string;
  yearsLabel: string;
  karmicFocusLabel: string;
  balancedLabel: string;
  sunSignLabel: string;
  moonSignLabel: string;
  risingLabel: string;
  mcLabel: string;
  houseWord: string;
  degreeLabel: string;
  planetColLabel: string;
  signColLabel: string;
  dignityColLabel: string;
  statusColLabel: string;
  elementColLabel: string;
  modalityColLabel: string;
  pageOfLabel: string;
  footerNote: string;
  signs: Record<ZodiacSignKey, string>;
  planets: Record<PlanetKey, string>;
  dignities: Record<'Exalted' | 'Own Sign' | 'Debilitated' | 'Neutral', string>;
  lalKitabStatuses: Record<
    'Pakka Ghar' | 'Exalted House' | 'Debilitated House' | 'Active House',
    string
  >;
  elements: Record<'Fire' | 'Earth' | 'Air' | 'Water', string>;
  modalities: Record<'Cardinal' | 'Fixed' | 'Mutable', string>;
}

export const BIRTH_CHART_LANGUAGE_OPTIONS: BirthChartLanguageOption[] = [
  { code: 'en', englishName: 'English', nativeName: 'English', dir: 'ltr', group: 'Global Languages' },
  { code: 'hi', englishName: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', group: 'Indian Languages' },
  { code: 'bn', englishName: 'Bengali', nativeName: 'বাংলা', dir: 'ltr', group: 'Indian Languages' },
  { code: 'sa', englishName: 'Sanskrit', nativeName: 'संस्कृतम्', dir: 'ltr', group: 'Indian Languages' },
  { code: 'mr', englishName: 'Marathi', nativeName: 'मराठी', dir: 'ltr', group: 'Indian Languages' },
  { code: 'gu', englishName: 'Gujarati', nativeName: 'ગુજરાતી', dir: 'ltr', group: 'Indian Languages' },
  { code: 'ta', englishName: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr', group: 'Indian Languages' },
  { code: 'te', englishName: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr', group: 'Indian Languages' },
  { code: 'kn', englishName: 'Kannada', nativeName: 'ಕನ್ನಡ', dir: 'ltr', group: 'Indian Languages' },
  { code: 'ml', englishName: 'Malayalam', nativeName: 'മലയാളം', dir: 'ltr', group: 'Indian Languages' },
  { code: 'pa', englishName: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', dir: 'ltr', group: 'Indian Languages' },
  { code: 'or', englishName: 'Odia', nativeName: 'ଓଡ଼ିଆ', dir: 'ltr', group: 'Indian Languages' },
  { code: 'ne', englishName: 'Nepali', nativeName: 'नेपाली', dir: 'ltr', group: 'Indian Languages' },
  { code: 'es', englishName: 'Spanish', nativeName: 'Español', dir: 'ltr', group: 'Global Languages' },
  { code: 'fr', englishName: 'French', nativeName: 'Français', dir: 'ltr', group: 'Global Languages' },
  { code: 'de', englishName: 'German', nativeName: 'Deutsch', dir: 'ltr', group: 'Global Languages' },
  { code: 'pt', englishName: 'Portuguese', nativeName: 'Português', dir: 'ltr', group: 'Global Languages' },
  { code: 'ar', englishName: 'Arabic', nativeName: 'العربية', dir: 'rtl', group: 'Global Languages' },
  { code: 'ru', englishName: 'Russian', nativeName: 'Русский', dir: 'ltr', group: 'Global Languages' },
  { code: 'ja', englishName: 'Japanese', nativeName: '日本語', dir: 'ltr', group: 'Global Languages' },
  { code: 'zh', englishName: 'Chinese', nativeName: '中文', dir: 'ltr', group: 'Global Languages' },
];

export const ENGLISH_BASE_BUNDLE: AstrologyChartTranslationBundle = {
  langCode: 'en',
  languageLabel: 'English',
  dir: 'ltr',
  reportTitle: 'Sacred Birth Chart Dossier',
  reportSubtitle: 'Vedic Janma Kundali · Lal-Kitab Bhav Chalit · Western Natal Wheel',
  brandTagline: 'AtmaSaadhaan — From Blockages to Bliss · Chandra Prakash Kediya',
  seekerLabel: 'Seeker',
  genderLabel: 'Gender',
  dobLabel: 'Date of Birth',
  tobLabel: 'Time of Birth',
  pobLabel: 'Place of Birth',
  coordsLabel: 'Coordinates',
  timezoneLabel: 'Time Zone',
  ayanamsaLabel: 'Lahiri Ayanamsa',
  vedicHeading: '1. Vedic Janma Kundali (Sidereal)',
  lalKitabHeading: '2. Lal-Kitab Bhav Chalit (Houses 1–12)',
  westernHeading: '3. Western Natal Chart (Tropical)',
  lagnaLabel: 'Lagna (Ascendant)',
  moonRashiLabel: 'Moon Rashi',
  nakshatraLabel: 'Nakshatra',
  padaLabel: 'Pada',
  mahadashaLabel: 'Birth Balance Mahadasha',
  yearsLabel: 'yrs',
  karmicFocusLabel: 'Karmic Focus Houses',
  balancedLabel: 'Balanced Pakka Ghar Alignment',
  sunSignLabel: 'Sun Sign',
  moonSignLabel: 'Moon Sign',
  risingLabel: 'Rising (ASC)',
  mcLabel: 'Midheaven (MC)',
  houseWord: 'House',
  degreeLabel: 'Degree',
  planetColLabel: 'Planet / Graha',
  signColLabel: 'Sign / Rashi',
  dignityColLabel: 'Dignity',
  statusColLabel: 'Lal-Kitab Status',
  elementColLabel: 'Element',
  modalityColLabel: 'Modality',
  pageOfLabel: 'Page',
  footerNote:
    'Prepared at AtmaSaadhaan (atmasaadhaan@gmail.com) · Personalized remedies & guidance available in 1-on-1 consultation.',
  signs: {
    Aries: 'Mesha (Aries)',
    Taurus: 'Vrishabha (Taurus)',
    Gemini: 'Mithuna (Gemini)',
    Cancer: 'Karka (Cancer)',
    Leo: 'Simha (Leo)',
    Virgo: 'Kanya (Virgo)',
    Libra: 'Tula (Libra)',
    Scorpio: 'Vrishchika (Scorpio)',
    Sagittarius: 'Dhanu (Sagittarius)',
    Capricorn: 'Makara (Capricorn)',
    Aquarius: 'Kumbha (Aquarius)',
    Pisces: 'Meena (Pisces)',
  },
  planets: {
    Sun: 'Sun (Surya)',
    Moon: 'Moon (Chandra)',
    Mars: 'Mars (Mangal)',
    Mercury: 'Mercury (Budh)',
    Jupiter: 'Jupiter (Guru)',
    Venus: 'Venus (Shukra)',
    Saturn: 'Saturn (Shani)',
    Rahu: 'Rahu',
    Ketu: 'Ketu',
  },
  dignities: {
    Exalted: 'Exalted',
    'Own Sign': 'Own Sign',
    Debilitated: 'Debilitated',
    Neutral: 'Neutral',
  },
  lalKitabStatuses: {
    'Pakka Ghar': 'Pakka Ghar',
    'Exalted House': 'Exalted House',
    'Debilitated House': 'Debilitated House',
    'Active House': 'Active House',
  },
  elements: { Fire: 'Fire', Earth: 'Earth', Air: 'Air', Water: 'Water' },
  modalities: { Cardinal: 'Cardinal', Fixed: 'Fixed', Mutable: 'Mutable' },
};

const BUILTIN_OVERRIDES: Record<string, Partial<AstrologyChartTranslationBundle>> = {
  hi: {
    languageLabel: 'हिन्दी (Hindi)',
    reportTitle: 'पवित्र जन्म कुंडली विवरणिका',
    reportSubtitle: 'वैदिक जन्म कुंडली · लाल किताब भाव चालित · पाश्चात्य जन्म चक्र',
    brandTagline: 'आत्मसाधन — From Blockages to Bliss · चंद्र प्रकाश केडिया',
    seekerLabel: 'जातक / साधक',
    genderLabel: 'लिंग',
    dobLabel: 'जन्म तिथि',
    tobLabel: 'जन्म समय',
    pobLabel: 'जन्म स्थान',
    coordsLabel: 'अक्षांश / देशांतर',
    timezoneLabel: 'समय क्षेत्र',
    ayanamsaLabel: 'लाहिड़ी अयनांश',
    vedicHeading: '१. वैदिक जन्म कुंडली (निरयण)',
    lalKitabHeading: '२. लाल किताब भाव चालित कुंडली (भाव १–१२)',
    westernHeading: '३. पाश्चात्य जन्म चक्र (सायन)',
    lagnaLabel: 'लग्न राशि',
    moonRashiLabel: 'चन्द्र राशि',
    nakshatraLabel: 'नक्षत्र',
    padaLabel: 'पद',
    mahadashaLabel: 'जन्म शेष महादशा',
    yearsLabel: 'वर्ष',
    karmicFocusLabel: 'कर्मिक ध्यान भाव',
    balancedLabel: 'संतुलित पक्का घर स्थिति',
    sunSignLabel: 'सूर्य राशि',
    moonSignLabel: 'चन्द्र राशि',
    risingLabel: 'उदय लग्न',
    mcLabel: 'दशम भाव (MC)',
    houseWord: 'भाव',
    degreeLabel: 'अंश',
    planetColLabel: 'ग्रह',
    signColLabel: 'राशि',
    dignityColLabel: 'बल / स्थिति',
    statusColLabel: 'लाल किताब स्थिति',
    elementColLabel: 'तत्व',
    modalityColLabel: 'स्वभाव',
    pageOfLabel: 'पृष्ठ',
    footerNote: 'आत्मसाधन (atmasaadhaan@gmail.com) द्वारा निर्मित · व्यक्तिगत उपाय व परामर्श के लिए संपर्क करें।',
    signs: {
      Aries: 'मेष', Taurus: 'वृषभ', Gemini: 'मिथुन', Cancer: 'कर्क',
      Leo: 'सिंह', Virgo: 'कन्या', Libra: 'तुला', Scorpio: 'वृश्चिक',
      Sagittarius: 'धनु', Capricorn: 'मकर', Aquarius: 'कुंभ', Pisces: 'मीन',
    },
    planets: {
      Sun: 'सूर्य', Moon: 'चन्द्र', Mars: 'मंगल', Mercury: 'बुध',
      Jupiter: 'बृहस्पति', Venus: 'शुक्र', Saturn: 'शनि', Rahu: 'राहु', Ketu: 'केतु',
    },
    dignities: { Exalted: 'उच्च', 'Own Sign': 'स्वराशि', Debilitated: 'नीच', Neutral: 'सम' },
    lalKitabStatuses: {
      'Pakka Ghar': 'पक्का घर', 'Exalted House': 'उच्च भाव', 'Debilitated House': 'नीच भाव', 'Active House': 'सक्रिय भाव',
    },
    elements: { Fire: 'अग्नि', Earth: 'पृथ्वी', Air: 'वायु', Water: 'जल' },
    modalities: { Cardinal: 'चर', Fixed: 'स्थिर', Mutable: 'द्विस्वभाव' },
  },
  bn: {
    languageLabel: 'বাংলা (Bengali)',
    reportTitle: 'পবিত্র জন্ম কুণ্ডলী ও কোষ্ঠী',
    reportSubtitle: 'বৈদিক জন্ম কুণ্ডলী · লাল কিতাব ভাব চলিত · পাশ্চাত্য জন্ম ছক',
    brandTagline: 'আত্মসাধন — From Blockages to Bliss · চন্দ্র প্রকাশ কেডিয়া',
    seekerLabel: 'জাতক / সাধক',
    genderLabel: 'লিঙ্গ',
    dobLabel: 'জন্ম তারিখ',
    tobLabel: 'জন্ম সময়',
    pobLabel: 'জন্মস্থান',
    coordsLabel: 'অক্ষাংশ ও দ্রাঘিমাংশ',
    timezoneLabel: 'সময় অঞ্চল',
    ayanamsaLabel: 'লাহিড়ী অয়নাংশ',
    vedicHeading: '১. বৈদিক জন্ম কুণ্ডলী (নিরয়ণ)',
    lalKitabHeading: '২. লাল কিতাব ভাব চলিত ছক (১–১২ ভাব)',
    westernHeading: '৩. পাশ্চাত্য জন্ম ছক (সায়ণ)',
    lagnaLabel: 'লগ্ন রাশি',
    moonRashiLabel: 'চন্দ্র রাশি',
    nakshatraLabel: 'নক্ষত্র',
    padaLabel: 'পদ',
    mahadashaLabel: 'জন্মকালীন মহাদশা',
    yearsLabel: 'বৎসর',
    karmicFocusLabel: 'কর্মফল ভাব',
    balancedLabel: 'সুষম পাক্কা ঘর অবস্থান',
    sunSignLabel: 'সূর্য রাশি',
    moonSignLabel: 'চন্দ্র রাশি',
    risingLabel: 'উদয় লগ্ন',
    mcLabel: 'দশম ভাব (MC)',
    houseWord: 'ভাব',
    degreeLabel: 'অংশ',
    planetColLabel: 'গ্রহ',
    signColLabel: 'রাশি',
    dignityColLabel: 'অবস্থান',
    statusColLabel: 'লাল কিতাব অবস্থান',
    elementColLabel: 'তত্ত্ব',
    modalityColLabel: 'স্বভাব',
    pageOfLabel: 'পৃষ্ঠা',
    footerNote: 'আত্মসাধন (atmasaadhaan@gmail.com) কর্তৃক প্রস্তুত · ব্যক্তিগত প্রতিকার ও পরামর্শের জন্য যোগাযোগ করুন।',
    signs: {
      Aries: 'মেষ', Taurus: 'বৃষ', Gemini: 'মিথুন', Cancer: 'কর্কট',
      Leo: 'সিংহ', Virgo: 'কন্যা', Libra: 'তুলা', Scorpio: 'বৃশ্চিক',
      Sagittarius: 'ধনু', Capricorn: 'মকর', Aquarius: 'কুম্ভ', Pisces: 'মীন',
    },
    planets: {
      Sun: 'রবি (সূর্য)', Moon: 'সোম (চন্দ্র)', Mars: 'মঙ্গল', Mercury: 'বুধ',
      Jupiter: 'বৃহস্পতি', Venus: 'শুক্র', Saturn: 'শনি', Rahu: 'রাহু', Ketu: 'কেতু',
    },
    dignities: { Exalted: 'তুঙ্গী', 'Own Sign': 'স্বক্ষেত্র', Debilitated: 'নীচস্থ', Neutral: 'সম' },
    lalKitabStatuses: {
      'Pakka Ghar': 'পাক্কা ঘর', 'Exalted House': 'তুঙ্গী ভাব', 'Debilitated House': 'নীচ ভাব', 'Active House': 'সক্রিয় ভাব',
    },
    elements: { Fire: 'অগ্নি', Earth: 'পৃথিবী', Air: 'বায়ু', Water: 'জল' },
    modalities: { Cardinal: 'চর', Fixed: 'স্থির', Mutable: 'দ্ব্যাত্মক' },
  },
  sa: {
    languageLabel: 'संस्कृतम् (Sanskrit)',
    reportTitle: 'पवित्र जन्मपत्रिका',
    reportSubtitle: 'वैदिक जन्मकुण्डली · लालकिताब भावचलितम् · पाश्चात्य चक्रम्',
    brandTagline: 'आत्मसाधनम् — बन्धनात् आनन्दं प्रति · चन्द्रप्रकाश केडिया',
    seekerLabel: 'जातकः',
    genderLabel: 'लिङ्गम्',
    dobLabel: 'जन्मदिनाङ्कः',
    tobLabel: 'जन्मसमयः',
    pobLabel: 'जन्मस्थानम्',
    coordsLabel: 'अक्षांश-देशान्तरौ',
    timezoneLabel: 'कालमण्डलम्',
    ayanamsaLabel: 'लाहिरी अयनांशः',
    vedicHeading: '१. वैदिक जन्मकुण्डली (निरयणम्)',
    lalKitabHeading: '२. लालकिताब भावचलित चक्रम् (१–१२)',
    westernHeading: '३. सायन जन्मचक्रम्',
    lagnaLabel: 'लग्नराशिः',
    moonRashiLabel: 'चन्द्रराशिः',
    nakshatraLabel: 'नक्षत्रम्',
    padaLabel: 'पादः',
    mahadashaLabel: 'जन्मशेष महादशा',
    yearsLabel: 'वर्षाणि',
    karmicFocusLabel: 'कर्मभावानि',
    balancedLabel: 'सन्तुलित पक्वगृहस्थितिः',
    sunSignLabel: 'सूर्यराशिः',
    moonSignLabel: 'चन्द्रराशिः',
    risingLabel: 'लग्नम्',
    mcLabel: 'दशमभावः',
    houseWord: 'भावः',
    degreeLabel: 'अंशः',
    planetColLabel: 'ग्रहः',
    signColLabel: 'राशिः',
    dignityColLabel: 'बलाबलम्',
    statusColLabel: 'भावस्थितिः',
    elementColLabel: 'महाभूतम्',
    modalityColLabel: 'स्वभावः',
    pageOfLabel: 'पृष्ठम्',
    footerNote: 'आत्मसाधनम् (atmasaadhaan@gmail.com) द्वारा रचितम्। शुभं भवतु।',
    signs: {
      Aries: 'मेषः', Taurus: 'वृषभः', Gemini: 'मिथुनम्', Cancer: 'कर्कः',
      Leo: 'सिंहः', Virgo: 'कन्या', Libra: 'तुला', Scorpio: 'वृश्चिकः',
      Sagittarius: 'धनुः', Capricorn: 'मकरः', Aquarius: 'कुम्भः', Pisces: 'मीनः',
    },
    planets: {
      Sun: 'सूर्यः', Moon: 'चन्द्रः', Mars: 'भौमः (मङ्गलः)', Mercury: 'बुधः',
      Jupiter: 'गुरुः', Venus: 'शुक्रः', Saturn: 'शनैश्चरः', Rahu: 'राहुः', Ketu: 'केतुः',
    },
    dignities: { Exalted: 'उच्चः', 'Own Sign': 'स्वगृहः', Debilitated: 'नीचः', Neutral: 'समः' },
    lalKitabStatuses: {
      'Pakka Ghar': 'पक्वगृहम्', 'Exalted House': 'उच्चभावः', 'Debilitated House': 'नीचभावः', 'Active House': 'सक्रियभावः',
    },
    elements: { Fire: 'अग्निः', Earth: 'पृथ्वी', Air: 'वायुः', Water: 'जलम्' },
    modalities: { Cardinal: 'चरः', Fixed: 'स्थिरः', Mutable: 'द्विस्वभावः' },
  },
  mr: {
    languageLabel: 'मराठी (Marathi)',
    reportTitle: 'पवित्र जन्मकुंडली पत्रिका',
    reportSubtitle: 'वैदिक जन्मकुंडली · लाल किताब भाव चालित · पाश्चात्य कुंडली',
    seekerLabel: 'जातक / साधक', genderLabel: 'लिंग', dobLabel: 'जन्मतारीख', tobLabel: 'जन्मवेळ',
    pobLabel: 'जन्मस्थान', coordsLabel: 'अक्षांश व रेखांश', timezoneLabel: 'वेळ क्षेत्र', ayanamsaLabel: 'लाहिरी अयनांश',
    vedicHeading: '१. वैदिक जन्मकुंडली', lalKitabHeading: '२. लाल किताब भाव चालित (स्थाने १–१२)', westernHeading: '३. पाश्चात्य जन्म चक्र',
    lagnaLabel: 'लग्न राशी', moonRashiLabel: 'चंद्र राशी', nakshatraLabel: 'नक्षत्र', padaLabel: 'चरण',
    mahadashaLabel: 'जन्म शिल्लक महादशा', yearsLabel: 'वर्षे', karmicFocusLabel: 'कर्म ध्यान स्थाने',
    balancedLabel: 'संतुलित पक्का घर योग', sunSignLabel: 'सूर्य राशी', moonSignLabel: 'चंद्र राशी',
    risingLabel: 'उदय लग्न', mcLabel: 'दशम स्थान', houseWord: 'स्थान', degreeLabel: 'अंश',
    planetColLabel: 'ग्रह', signColLabel: 'राशी', dignityColLabel: 'बल', statusColLabel: 'लाल किताब स्थिती',
    elementColLabel: 'तत्त्व', modalityColLabel: 'स्वभाव', pageOfLabel: 'पृष्ठ',
    signs: { Aries: 'मेष', Taurus: 'वृषभ', Gemini: 'मिथुन', Cancer: 'कर्क', Leo: 'सिंह', Virgo: 'कन्या', Libra: 'तुळ', Scorpio: 'वृश्चिक', Sagittarius: 'धनु', Capricorn: 'मकर', Aquarius: 'कुंभ', Pisces: 'मीन' },
    planets: { Sun: 'रवि (सूर्य)', Moon: 'चंद्र', Mars: 'मंगळ', Mercury: 'बुध', Jupiter: 'गुरु', Venus: 'शुक्र', Saturn: 'शनी', Rahu: 'राहू', Ketu: 'केतू' },
    dignities: { Exalted: 'उच्च', 'Own Sign': 'स्वराशी', Debilitated: 'नीच', Neutral: 'सम' },
    elements: { Fire: 'अग्नी', Earth: 'पृथ्वी', Air: 'वायू', Water: 'जल' },
  },
  gu: {
    languageLabel: 'ગુજરાતી (Gujarati)',
    reportTitle: 'પવિત્ર જન્મકુંડળી પત્રિકા',
    reportSubtitle: 'વૈદિક જન્મકુંડળી · લાલ કિતાબ ભાવ ચલિત · પાશ્ચાત્ય કુંડળી',
    seekerLabel: 'જાતક', genderLabel: 'જાતિ', dobLabel: 'જન્મ તારીખ', tobLabel: 'જન્મ સમય',
    pobLabel: 'જન્મ સ્થળ', coordsLabel: 'અક્ષાંશ / રેખાંશ', timezoneLabel: 'સમય ક્ષેત્ર', ayanamsaLabel: 'લાહિરી અયનાંશ',
    vedicHeading: '૧. વૈદિક જન્મકુંડળી', lalKitabHeading: '૨. લાલ કિતાબ ભાવ ચલિત (૧–૧૨)', westernHeading: '૩. પાશ્ચાત્ય જન્મ ચક્ર',
    lagnaLabel: 'લગ્ન રાશિ', moonRashiLabel: 'ચંદ્ર રાશિ', nakshatraLabel: 'નક્ષત્ર', padaLabel: 'ચરણ',
    mahadashaLabel: 'જન્મ બાકી મહાદશા', yearsLabel: 'વર્ષ', karmicFocusLabel: 'કર્મ ધ્યાન સ્થાન',
    balancedLabel: 'સંતુલિત પાક્કું ઘર', sunSignLabel: 'સૂર્ય રાશિ', moonSignLabel: 'ચંદ્ર રાશિ',
    risingLabel: 'લગ્ન', mcLabel: 'દશમ ભાવ', houseWord: 'ભાવ', degreeLabel: 'અંશ',
    planetColLabel: 'ગ્રહ', signColLabel: 'રાશિ', dignityColLabel: 'સ્થિતિ', statusColLabel: 'લાલ કિતાબ સ્થિતિ',
    elementColLabel: 'તત્વ', modalityColLabel: 'સ્વભાવ', pageOfLabel: 'પૃષ્ઠ',
    signs: { Aries: 'મેષ', Taurus: 'વૃષભ', Gemini: 'મિથુન', Cancer: 'કર્ક', Leo: 'સિંહ', Virgo: 'કન્યા', Libra: 'તુલા', Scorpio: 'વૃશ્ચિક', Sagittarius: 'ધનુ', Capricorn: 'મકર', Aquarius: 'કુંભ', Pisces: 'મીન' },
    planets: { Sun: 'સૂર્ય', Moon: 'ચંદ્ર', Mars: 'મંગળ', Mercury: 'બુધ', Jupiter: 'ગુરુ', Venus: 'શુક્ર', Saturn: 'શનિ', Rahu: 'રાહુ', Ketu: 'કેતુ' },
    dignities: { Exalted: 'ઉચ્ચ', 'Own Sign': 'સ્વગૃહી', Debilitated: 'નીચ', Neutral: 'સમ' },
    elements: { Fire: 'અગ્નિ', Earth: 'પૃથ્વી', Air: 'વાયુ', Water: 'જળ' },
  },
  ta: {
    languageLabel: 'தமிழ் (Tamil)',
    reportTitle: 'புனித ஜாதக அறிக்கை',
    reportSubtitle: 'வேத ஜாதகம் · லால் கிதாப் பாவம் · மேற்கத்திய ஜாதகம்',
    seekerLabel: 'பெயர்', genderLabel: 'பாலினம்', dobLabel: 'பிறந்த தேதி', tobLabel: 'பிறந்த நேரம்',
    pobLabel: 'பிறந்த இடம்', coordsLabel: 'அட்சரேகை / தீர்க்கரேகை', timezoneLabel: 'நேர மண்டலம்', ayanamsaLabel: 'லஹிரி அயனாம்சம்',
    vedicHeading: '1. வேத ஜாதகம் (நிரயண)', lalKitabHeading: '2. லால் கிதாப் பாவ கட்டம் (1–12)', westernHeading: '3. மேற்கத்திய ஜாதகம் (சாயன)',
    lagnaLabel: 'லக்னம்', moonRashiLabel: 'சந்திர ராசி', nakshatraLabel: 'நட்சத்திரம்', padaLabel: 'பாதம்',
    mahadashaLabel: 'பிறப்பு இருப்பு மகாதிசை', yearsLabel: 'ஆண்டுகள்', karmicFocusLabel: 'கர்ம பாவங்கள்',
    balancedLabel: 'சமநிலையான பக்கா வீடு', sunSignLabel: 'சூரிய ராசி', moonSignLabel: 'சந்திர ராசி',
    risingLabel: 'உதய லக்னம்', mcLabel: 'பத்தாம் பாவம்', houseWord: 'வீடு', degreeLabel: 'பாகை',
    planetColLabel: 'கிரகம்', signColLabel: 'ராசி', dignityColLabel: 'நிலை', statusColLabel: 'லால் கிதாப் நிலை',
    elementColLabel: 'பூதம்', modalityColLabel: 'தன்மை', pageOfLabel: 'பக்கம்',
    signs: { Aries: 'மேஷம்', Taurus: 'ரிஷபம்', Gemini: 'மிதுனம்', Cancer: 'கடகம்', Leo: 'சிம்மம்', Virgo: 'கன்னி', Libra: 'துலாம்', Scorpio: 'விருச்சிகம்', Sagittarius: 'தனுசு', Capricorn: 'மகரம்', Aquarius: 'கும்பம்', Pisces: 'மீனம்' },
    planets: { Sun: 'சூரியன்', Moon: 'சந்திரன்', Mars: 'செவ்வாய்', Mercury: 'புதன்', Jupiter: 'வியாழன் (குரு)', Venus: 'சுக்கிரன்', Saturn: 'சனி', Rahu: 'ராகு', Ketu: 'கேது' },
    dignities: { Exalted: 'உச்சம்', 'Own Sign': 'ஆட்சி', Debilitated: 'நீசம்', Neutral: 'சமம்' },
    elements: { Fire: 'நெருப்பு', Earth: 'நிலம்', Air: 'காற்று', Water: 'நீர்' },
  },
  te: {
    languageLabel: 'తెలుగు (Telugu)',
    reportTitle: 'పవిత్ర జన్మ కుండలి పత్రిక',
    reportSubtitle: 'వేద జాతక చక్రం · లాల్ కితాబ్ భావ చక్రం · పాశ్చాత్య చక్రం',
    seekerLabel: 'జాతకుడు', genderLabel: 'లింగం', dobLabel: 'జన్మ తేదీ', tobLabel: 'జన్మ సమయం',
    pobLabel: 'జన్మ స్థలం', coordsLabel: 'అక్షాంశం / రేఖాంశం', timezoneLabel: 'సమయ మండలం', ayanamsaLabel: 'లహిరి అయనాంశం',
    vedicHeading: '1. వేద జన్మ కుండలి', lalKitabHeading: '2. లాల్ కితాబ్ భావ చక్రం (1–12)', westernHeading: '3. పాశ్చాత్య జన్మ చక్రం',
    lagnaLabel: 'లగ్నం', moonRashiLabel: 'చంద్ర రాశి', nakshatraLabel: 'నక్షత్రం', padaLabel: 'పాదం',
    mahadashaLabel: 'జన్మ శేష మహాదశ', yearsLabel: 'సం॥', karmicFocusLabel: 'కర్మ భావాలు',
    balancedLabel: 'సమతుల్య పక్కా ఘర్', sunSignLabel: 'సూర్య రాశి', moonSignLabel: 'చంద్ర రాశి',
    risingLabel: 'లగ్న రాశి', mcLabel: 'దశమ భావం', houseWord: 'భావం', degreeLabel: 'డిగ్రీలు',
    planetColLabel: 'గ్రహం', signColLabel: 'రాశి', dignityColLabel: 'బలం', statusColLabel: 'లాల్ కితాబ్ స్థితి',
    elementColLabel: 'తత్త్వం', modalityColLabel: 'స్వభావం', pageOfLabel: 'పేజీ',
    signs: { Aries: 'మేషం', Taurus: 'వృషభం', Gemini: 'మిథునం', Cancer: 'కర్కాటకం', Leo: 'సింహం', Virgo: 'కన్య', Libra: 'తుల', Scorpio: 'వృశ్చికం', Sagittarius: 'ధనుస్సు', Capricorn: 'మకరం', Aquarius: 'కుంభం', Pisces: 'మీనం' },
    planets: { Sun: 'సూర్యుడు', Moon: 'చంద్రుడు', Mars: 'కుజుడు', Mercury: 'బుధుడు', Jupiter: 'గురుడు', Venus: 'శుక్రుడు', Saturn: 'శని', Rahu: 'రాహువు', Ketu: 'కేతువు' },
    dignities: { Exalted: 'ఉచ్చ', 'Own Sign': 'స్వక్షేత్రం', Debilitated: 'నీచ', Neutral: 'సమ' },
    elements: { Fire: 'అగ్ని', Earth: 'పృథ్వీ', Air: 'వాయు', Water: 'జల' },
  },
  kn: {
    languageLabel: 'ಕನ್ನಡ (Kannada)',
    reportTitle: 'ಪವಿತ್ರ ಜನ್ಮ ಕುಂಡಲಿ ವರದಿ',
    reportSubtitle: 'ವೈದಿಕ ಜನ್ಮ ಕುಂಡಲಿ · ಲಾಲ್ ಕಿತಾಬ್ · ಪಾಶ್ಚಾತ್ಯ ಜಾತಕ',
    seekerLabel: 'ಜಾತಕರು', genderLabel: 'ಲಿಂಗ', dobLabel: 'ಜನ್ಮ ದಿನಾಂಕ', tobLabel: 'ಜನ್ಮ ಸಮಯ',
    pobLabel: 'ಜನ್ಮ ಸ್ಥಳ', coordsLabel: 'ಅಕ್ಷಾಂಶ / ರೇಖಾಂಶ', timezoneLabel: 'ಸಮಯ ವಲಯ', ayanamsaLabel: 'ಲಹಿರಿ ಅಯನಾಂಶ',
    vedicHeading: '೧. ವೈದಿಕ ಜನ್ಮ ಕುಂಡಲಿ', lalKitabHeading: '೨. ಲಾಲ್ ಕಿತಾಬ್ ಭಾವ ಚಕ್ರ (೧–೧೨)', westernHeading: '೩. ಪಾಶ್ಚಾತ್ಯ ಜನ್ಮ ಚಕ್ರ',
    lagnaLabel: 'ಲಗ್ನ', moonRashiLabel: 'ಚಂದ್ರ ರಾಶಿ', nakshatraLabel: 'ನಕ್ಷತ್ರ', padaLabel: 'ಪಾದ',
    mahadashaLabel: 'ಜನ್ಮ ಶೇಷ ಮಹಾದಶಾ', yearsLabel: 'ವರ್ಷಗಳು', karmicFocusLabel: 'ಕರ್ಮ ಭಾವಗಳು',
    balancedLabel: 'ಸಮತೋಲಿತ ಪಕ್ಕಾ ಘರ್', sunSignLabel: 'ಸೂರ್ಯ ರಾಶಿ', moonSignLabel: 'ಚಂದ್ರ ರಾಶಿ',
    risingLabel: 'ಲಗ್ನ ರಾಶಿ', mcLabel: 'ದಶಮ ಭಾವ', houseWord: 'ಭಾವ', degreeLabel: 'ಡಿಗ್ರಿ',
    planetColLabel: 'ಗ್ರಹ', signColLabel: 'ರಾಶಿ', dignityColLabel: 'ಸ್ಥಿತಿ', statusColLabel: 'ಲಾಲ್ ಕಿತಾಬ್ ಸ್ಥಿತಿ',
    elementColLabel: 'ತತ್ವ', modalityColLabel: 'ಸ್ವಭಾವ', pageOfLabel: 'ಪುಟ',
    signs: { Aries: 'ಮೇಷ', Taurus: 'ವೃಷಭ', Gemini: 'ಮಿಥುನ', Cancer: 'ಕರ್ಕಾಟಕ', Leo: 'ಸಿಂಹ', Virgo: 'ಕನ್ಯಾ', Libra: 'ತುಲಾ', Scorpio: 'ವೃಶ್ಚಿಕ', Sagittarius: 'ಧನು', Capricorn: 'ಮಕರ', Aquarius: 'ಕುಂಭ', Pisces: 'ಮೀನ' },
    planets: { Sun: 'ಸೂರ್ಯ', Moon: 'ಚಂದ್ರ', Mars: 'ಮಂಗಳ', Mercury: 'ಬುಧ', Jupiter: 'ಗುರು', Venus: 'ಶುಕ್ರ', Saturn: 'ಶನಿ', Rahu: 'ರಾಹು', Ketu: 'ಕೇತು' },
    dignities: { Exalted: 'ಉಚ್ಚ', 'Own Sign': 'ಸ್ವಕ್ಷೇತ್ರ', Debilitated: 'ನೀಚ', Neutral: 'ಸಮ' },
  },
  ml: {
    languageLabel: 'മലയാളം (Malayalam)',
    reportTitle: 'പവിത്ര ജാതക കുറിപ്പ്',
    reportSubtitle: 'വേദ ജാതകം · ലാൽ കിതാബ് · പാശ്ചാത്യ ജാതകം',
    seekerLabel: 'പേര്', genderLabel: 'ലിംഗം', dobLabel: 'ജനന തീയതി', tobLabel: 'ജനന സമയം',
    pobLabel: 'ജനന സ്ഥലം', coordsLabel: 'അക്ഷാംശം / രേഖാംശം', timezoneLabel: 'സമയ മേഖല', ayanamsaLabel: 'ലഹിരി അയനാംശം',
    vedicHeading: '1. വേദ ജാതകം (നിരയണം)', lalKitabHeading: '2. ലാൽ കിതാബ് ഭാവചക്രം (1–12)', westernHeading: '3. പാശ്ചാത്യ ജാതകചക്രം',
    lagnaLabel: 'ലഗ്നം', moonRashiLabel: 'ചന്ദ്ര രാശി', nakshatraLabel: 'നക്ഷത്രം', padaLabel: 'പാദം',
    mahadashaLabel: 'ജനന ശിഷ്ട മഹാദശ', yearsLabel: 'വർഷം', karmicFocusLabel: 'കർമ്മ ഭാവങ്ങൾ',
    balancedLabel: 'സമതുലിതമായ പക്കാ ഘർ', sunSignLabel: 'സൂര്യ രാശി', moonSignLabel: 'ചന്ദ്ര രാശി',
    risingLabel: 'ലഗ്ന രാശി', mcLabel: 'ദശമ ഭാവം', houseWord: 'ഭാവം', degreeLabel: 'ഡിഗ്രി',
    planetColLabel: 'ഗ്രഹം', signColLabel: 'രാശി', dignityColLabel: 'ബലം', statusColLabel: 'ലാൽ കിതാബ് നില',
    elementColLabel: 'തത്വം', modalityColLabel: 'സ്വഭാവം', pageOfLabel: 'പേജ്',
    signs: { Aries: 'മേടം', Taurus: 'ഇടവം', Gemini: 'മിഥുനം', Cancer: 'കർക്കടകം', Leo: 'ചിങ്ങം', Virgo: 'കന്നി', Libra: 'തുലാം', Scorpio: 'വൃശ്ചികം', Sagittarius: 'ധനു', Capricorn: 'മകരം', Aquarius: 'കുംഭം', Pisces: 'മീനം' },
    planets: { Sun: 'സൂര്യൻ', Moon: 'ചന്ദ്രൻ', Mars: 'ചൊവ്വ', Mercury: 'ബുധൻ', Jupiter: 'വ്യാഴം', Venus: 'ശുക്രൻ', Saturn: 'ശനി', Rahu: 'രാഹു', Ketu: 'കേതു' },
    dignities: { Exalted: 'ഉച്ചം', 'Own Sign': 'സ്വക്ഷേത്രം', Debilitated: 'നീചം', Neutral: 'സമം' },
  },
  pa: {
    languageLabel: 'ਪੰਜਾਬੀ (Punjabi)',
    reportTitle: 'ਪਵਿੱਤਰ ਜਨਮ ਕੁੰਡਲੀ',
    reportSubtitle: 'ਵੈਦਿਕ ਜਨਮ ਕੁੰਡਲੀ · ਲਾਲ ਕਿਤਾਬ ਭਾਵ ਚਲਿਤ · ਪੱਛਮੀ ਜਨਮ ਚੱਕਰ',
    seekerLabel: 'ਸਾਧਕ / ਨਾਮ', genderLabel: 'ਲਿੰਗ', dobLabel: 'ਜਨਮ ਮਿਤੀ', tobLabel: 'ਜਨਮ ਸਮਾਂ',
    pobLabel: 'ਜਨਮ ਸਥਾਨ', coordsLabel: 'ਅਕਸ਼ਾਂਸ਼ / ਦੇਸ਼ਾਂਤਰ', timezoneLabel: 'ਸਮਾਂ ਖੇਤਰ', ayanamsaLabel: 'ਲਾਹਿਰੀ ਅਯਨਾਂਸ਼',
    vedicHeading: '੧. ਵੈਦਿਕ ਜਨਮ ਕੁੰਡਲੀ', lalKitabHeading: '੨. ਲਾਲ ਕਿਤਾਬ ਭਾਵ ਚਲਿਤ (੧–੧੨)', westernHeading: '੩. ਪੱਛਮੀ ਜਨਮ ਚੱਕਰ',
    lagnaLabel: 'ਲਗਨ ਰਾਸ਼ੀ', moonRashiLabel: 'ਚੰਦਰ ਰਾਸ਼ੀ', nakshatraLabel: 'ਨਕਸ਼ੱਤਰ', padaLabel: 'ਪਦ',
    mahadashaLabel: 'ਜਨਮ ਬਾਕੀ ਮਹਾਂਦਸ਼ਾ', yearsLabel: 'ਸਾਲ', karmicFocusLabel: 'ਕਰਮ ਧਿਆਨ ਘਰ',
    balancedLabel: 'ਸੰਤੁਲਿਤ ਪੱਕਾ ਘਰ', sunSignLabel: 'ਸੂਰਜ ਰਾਸ਼ੀ', moonSignLabel: 'ਚੰਦਰ ਰਾਸ਼ੀ',
    risingLabel: 'ਲਗਨ', mcLabel: 'ਦਸਵਾਂ ਘਰ', houseWord: 'ਘਰ', degreeLabel: 'ਅੰਸ਼',
    planetColLabel: 'ਗ੍ਰਹਿ', signColLabel: 'ਰਾਸ਼ੀ', dignityColLabel: 'ਸਥਿਤੀ', statusColLabel: 'ਲਾਲ ਕਿਤਾਬ ਸਥਿਤੀ',
    elementColLabel: 'ਤੱਤ', modalityColLabel: 'ਸੁਭਾਅ', pageOfLabel: 'ਪੰਨਾ',
    signs: { Aries: 'ਮੇਖ', Taurus: 'ਬ੍ਰਿਖ', Gemini: 'ਮਿਥੁਨ', Cancer: 'ਕਰਕ', Leo: 'ਸਿੰਘ', Virgo: 'ਕੰਨਿਆ', Libra: 'ਤੁਲਾ', Scorpio: 'ਬ੍ਰਿਸ਼ਚਕ', Sagittarius: 'ਧਨ', Capricorn: 'ਮਕਰ', Aquarius: 'ਕੁੰਭ', Pisces: 'ਮੀਨ' },
    planets: { Sun: 'ਸੂਰਜ', Moon: 'ਚੰਦਰਮਾ', Mars: 'ਮੰਗਲ', Mercury: 'ਬੁੱਧ', Jupiter: 'ਗੁਰੂ (ਬ੍ਰਹਸਪਤੀ)', Venus: 'ਸ਼ੁੱਕਰ', Saturn: 'ਸ਼ਨੀ', Rahu: 'ਰਾਹੂ', Ketu: 'ਕੇਤੂ' },
    dignities: { Exalted: 'ਉੱਚ', 'Own Sign': 'ਸਵੈ-ਘਰ', Debilitated: 'ਨੀਚ', Neutral: 'ਸਮ' },
  },
  or: {
    languageLabel: 'ଓଡ଼ିଆ (Odia)',
    reportTitle: 'ପବିତ୍ର ଜନ୍ମ କୁଣ୍ଡଳୀ',
    reportSubtitle: 'ବୈଦିକ ଜନ୍ମ କୁଣ୍ଡଳୀ · ଲାଲ କିତାବ · ପାଶ୍ଚାତ୍ୟ ଚକ୍ର',
    seekerLabel: 'ଜାତକ', genderLabel: 'ଲିଙ୍ଗ', dobLabel: 'ଜନ୍ମ ତାରିଖ', tobLabel: 'ଜନ୍ମ ସମୟ',
    pobLabel: 'ଜନ୍ମ ସ୍ଥାନ', coordsLabel: 'ଅକ୍ଷାଂଶ / ଦ୍ରାଘିମା', timezoneLabel: 'ସମୟ ଅଞ୍ଚଳ', ayanamsaLabel: 'ଲାହିରି ଅୟନାଂଶ',
    vedicHeading: '୧. ବୈଦିକ ଜନ୍ମ କୁଣ୍ଡଳୀ', lalKitabHeading: '୨. ଲାଲ କିତାବ ଭାବ ଚଳିତ (୧–୧୨)', westernHeading: '୩. ପାଶ୍ଚାତ୍ୟ ଜନ୍ମ ଚକ୍ର',
    lagnaLabel: 'ଲଗ୍ନ ରାଶି', moonRashiLabel: 'ଚନ୍ଦ୍ର ରାଶି', nakshatraLabel: 'ନକ୍ଷତ୍ର', padaLabel: 'ପାଦ',
    mahadashaLabel: 'ଜନ୍ମ ଶେଷ ମହାଦଶା', yearsLabel: 'ବର୍ଷ', karmicFocusLabel: 'କର୍ମ ଭାବ',
    balancedLabel: 'ସନ୍ତୁଳିତ ପକ୍କା ଘର', sunSignLabel: 'ସୂର୍ଯ୍ୟ ରାଶି', moonSignLabel: 'ଚନ୍ଦ୍ର ରାଶି',
    risingLabel: 'ଲଗ୍ନ', mcLabel: 'ଦଶମ ଭାବ', houseWord: 'ଭାବ', degreeLabel: 'ଅଂଶ',
    planetColLabel: 'ଗ୍ରହ', signColLabel: 'ରାଶି', dignityColLabel: 'ସ୍ଥିତି', statusColLabel: 'ଲାଲ କିତାବ ସ୍ଥିତି',
    elementColLabel: 'ତତ୍ତ୍ୱ', modalityColLabel: 'ସ୍ୱଭାବ', pageOfLabel: 'ପୃଷ୍ଠା',
    signs: { Aries: 'ମେଷ', Taurus: 'ବୃଷ', Gemini: 'ମିଥୁନ', Cancer: 'କର୍କଟ', Leo: 'ସିଂହ', Virgo: 'କନ୍ୟା', Libra: 'ତୁଳା', Scorpio: 'ବିଛା', Sagittarius: 'ଧନୁ', Capricorn: 'ମକର', Aquarius: 'କୁମ୍ଭ', Pisces: 'ମୀନ' },
    planets: { Sun: 'ରବି', Moon: 'ଚନ୍ଦ୍ର', Mars: 'ମଙ୍ଗଳ', Mercury: 'ବୁଧ', Jupiter: 'ବୃହସ୍ପତି', Venus: 'ଶୁକ୍ର', Saturn: 'ଶନି', Rahu: 'ରାହୁ', Ketu: 'କେତୁ' },
    dignities: { Exalted: 'ଉଚ୍ଚ', 'Own Sign': 'ସ୍ୱଗୃହୀ', Debilitated: 'ନୀଚ', Neutral: 'ସମ' },
  },
  ne: {
    languageLabel: 'नेपाली (Nepali)',
    reportTitle: 'पवित्र जन्म कुण्डली विवरण',
    reportSubtitle: 'वैदिक जन्म कुण्डली · लाल किताब भाव चालित · पाश्चात्य कुण्डली',
    seekerLabel: 'जातक', genderLabel: 'लिङ्ग', dobLabel: 'जन्म मिति', tobLabel: 'जन्म समय',
    pobLabel: 'जन्म स्थान', coordsLabel: 'अक्षांश / देशान्तर', timezoneLabel: 'समय क्षेत्र', ayanamsaLabel: 'लाहिरी अयनांश',
    vedicHeading: '१. वैदिक जन्म कुण्डली', lalKitabHeading: '२. लाल किताब भाव चालित (१–१२)', westernHeading: '३. पाश्चात्य जन्म चक्र',
    lagnaLabel: 'लग्न राशि', moonRashiLabel: 'चन्द्र राशि', nakshatraLabel: 'नक्षत्र', padaLabel: 'पाद',
    mahadashaLabel: 'जन्म बाँकी महादशा', yearsLabel: 'वर्ष', karmicFocusLabel: 'कर्म ध्यान भाव',
    balancedLabel: 'सन्तुलित पक्का घर', sunSignLabel: 'सूर्य राशि', moonSignLabel: 'चन्द्र राशि',
    risingLabel: 'लग्न', mcLabel: 'दशम भाव', houseWord: 'भाव', degreeLabel: 'अंश',
    planetColLabel: 'ग्रह', signColLabel: 'राशि', dignityColLabel: 'स्थिति', statusColLabel: 'लाल किताब स्थिति',
    elementColLabel: 'तत्व', modalityColLabel: 'स्वभाव', pageOfLabel: 'पृष्ठ',
    signs: { Aries: 'मेष', Taurus: 'वृष', Gemini: 'मिथुन', Cancer: 'कर्कट', Leo: 'सिंह', Virgo: 'कन्या', Libra: 'तुला', Scorpio: 'वृश्चिक', Sagittarius: 'धनु', Capricorn: 'मकर', Aquarius: 'कुम्भ', Pisces: 'मीन' },
    planets: { Sun: 'सूर्य', Moon: 'चन्द्रमा', Mars: 'मङ्गल', Mercury: 'बुध', Jupiter: 'बृहस्पति', Venus: 'शुक्र', Saturn: 'शनि', Rahu: 'राहु', Ketu: 'केतु' },
    dignities: { Exalted: 'उच्च', 'Own Sign': 'स्वगृही', Debilitated: 'नीच', Neutral: 'सम' },
  },
  es: {
    languageLabel: 'Español (Spanish)',
    reportTitle: 'Dossier Sagrado de Carta Natal',
    reportSubtitle: 'Kundali Védica · Lal-Kitab Bhav Chalit · Carta Natal Occidental',
    seekerLabel: 'Consultante', genderLabel: 'Género', dobLabel: 'Fecha de Nacimiento', tobLabel: 'Hora de Nacimiento',
    pobLabel: 'Lugar de Nacimiento', coordsLabel: 'Coordenadas', timezoneLabel: 'Zona Horaria', ayanamsaLabel: 'Ayanamsa Lahiri',
    vedicHeading: '1. Kundali Védica (Sideral)', lalKitabHeading: '2. Lal-Kitab Bhav Chalit (Casas 1–12)', westernHeading: '3. Carta Natal Occidental (Tropical)',
    lagnaLabel: 'Lagna (Ascendente)', moonRashiLabel: 'Rashi Lunar', nakshatraLabel: 'Nakshatra', padaLabel: 'Pada',
    mahadashaLabel: 'Saldo Mahadasha Natal', yearsLabel: 'años', karmicFocusLabel: 'Casas Kármicas Clave',
    balancedLabel: 'Alineación Pakka Ghar Equilibrada', sunSignLabel: 'Signo Solar', moonSignLabel: 'Signo Lunar',
    risingLabel: 'Ascendente (ASC)', mcLabel: 'Medio Cielo (MC)', houseWord: 'Casa', degreeLabel: 'Grado',
    planetColLabel: 'Planeta / Graha', signColLabel: 'Signo / Rashi', dignityColLabel: 'Dignidad', statusColLabel: 'Estado Lal-Kitab',
    elementColLabel: 'Elemento', modalityColLabel: 'Modalidad', pageOfLabel: 'Página',
    footerNote: 'Preparado por AtmaSaadhaan (atmasaadhaan@gmail.com) · Remedios personalizados disponibles en consulta privada.',
    signs: {
      Aries: 'Aries (Mesha)', Taurus: 'Tauro (Vrishabha)', Gemini: 'Géminis (Mithuna)', Cancer: 'Cáncer (Karka)',
      Leo: 'Leo (Simha)', Virgo: 'Virgo (Kanya)', Libra: 'Libra (Tula)', Scorpio: 'Escorpio (Vrishchika)',
      Sagittarius: 'Sagitario (Dhanu)', Capricorn: 'Capricornio (Makara)', Aquarius: 'Acuario (Kumbha)', Pisces: 'Piscis (Meena)',
    },
    planets: {
      Sun: 'Sol (Surya)', Moon: 'Luna (Chandra)', Mars: 'Marte (Mangal)', Mercury: 'Mercurio (Budh)',
      Jupiter: 'Júpiter (Guru)', Venus: 'Venus (Shukra)', Saturn: 'Saturno (Shani)', Rahu: 'Rahu (Nodo N.)', Ketu: 'Ketu (Nodo S.)',
    },
    dignities: { Exalted: 'Exaltado', 'Own Sign': 'Domicilio', Debilitated: 'Debilitado', Neutral: 'Neutro' },
    lalKitabStatuses: { 'Pakka Ghar': 'Casa Fija', 'Exalted House': 'Casa Exaltada', 'Debilitated House': 'Casa Debilitada', 'Active House': 'Casa Activa' },
    elements: { Fire: 'Fuego', Earth: 'Tierra', Air: 'Aire', Water: 'Agua' },
    modalities: { Cardinal: 'Cardinal', Fixed: 'Fijo', Mutable: 'Mutable' },
  },
  fr: {
    languageLabel: 'Français (French)',
    reportTitle: 'Dossier Sacré du Thème Natal',
    reportSubtitle: 'Kundali Védique · Lal-Kitab Bhav Chalit · Thème Occidental',
    seekerLabel: 'Consultant', genderLabel: 'Genre', dobLabel: 'Date de Naissance', tobLabel: 'Heure de Naissance',
    pobLabel: 'Lieu de Naissance', coordsLabel: 'Coordonnées', timezoneLabel: 'Fuseau Horaire', ayanamsaLabel: 'Ayanamsa Lahiri',
    vedicHeading: '1. Kundali Védique (Sidéral)', lalKitabHeading: '2. Lal-Kitab Bhav Chalit (Maisons 1–12)', westernHeading: '3. Thème Natal Occidental (Tropical)',
    lagnaLabel: 'Lagna (Ascendant)', moonRashiLabel: 'Rashi Lunaire', nakshatraLabel: 'Nakshatra', padaLabel: 'Pada',
    mahadashaLabel: 'Solde Mahadasha Natal', yearsLabel: 'ans', karmicFocusLabel: 'Maisons Karmiques Clés',
    balancedLabel: 'Alignement Pakka Ghar Équilibré', sunSignLabel: 'Signe Solaire', moonSignLabel: 'Signe Lunaire',
    risingLabel: 'Ascendant (ASC)', mcLabel: 'Milieu du Ciel (MC)', houseWord: 'Maison', degreeLabel: 'Degré',
    planetColLabel: 'Planète / Graha', signColLabel: 'Signe / Rashi', dignityColLabel: 'Dignité', statusColLabel: 'Statut Lal-Kitab',
    elementColLabel: 'Élément', modalityColLabel: 'Modalité', pageOfLabel: 'Page',
    footerNote: 'Préparé par AtmaSaadhaan (atmasaadhaan@gmail.com) · Remèdes personnalisés lors de la consultation privée.',
    signs: {
      Aries: 'Bélier', Taurus: 'Taureau', Gemini: 'Gémeaux', Cancer: 'Cancer',
      Leo: 'Lion', Virgo: 'Vierge', Libra: 'Balance', Scorpio: 'Scorpion',
      Sagittarius: 'Sagittaire', Capricorn: 'Capricorne', Aquarius: 'Verseau', Pisces: 'Poissons',
    },
    planets: {
      Sun: 'Soleil', Moon: 'Lune', Mars: 'Mars', Mercury: 'Mercure',
      Jupiter: 'Jupiter', Venus: 'Vénus', Saturn: 'Saturne', Rahu: 'Rahu', Ketu: 'Ketu',
    },
    dignities: { Exalted: 'Exalté', 'Own Sign': 'Domicile', Debilitated: 'Chute / Débilité', Neutral: 'Neutre' },
    elements: { Fire: 'Feu', Earth: 'Terre', Air: 'Air', Water: 'Eau' },
    modalities: { Cardinal: 'Cardinal', Fixed: 'Fixe', Mutable: 'Mutable' },
  },
  de: {
    languageLabel: 'Deutsch (German)',
    reportTitle: 'Heiliges Geburtshoroskop-Dossier',
    reportSubtitle: 'Vedische Janma Kundali · Lal-Kitab Bhav Chalit · Westliches Horoskop',
    seekerLabel: 'Person', genderLabel: 'Geschlecht', dobLabel: 'Geburtsdatum', tobLabel: 'Geburtszeit',
    pobLabel: 'Geburtsort', coordsLabel: 'Koordinaten', timezoneLabel: 'Zeitzone', ayanamsaLabel: 'Lahiri Ayanamsa',
    vedicHeading: '1. Vedische Janma Kundali (Siderisch)', lalKitabHeading: '2. Lal-Kitab Bhav Chalit (Häuser 1–12)', westernHeading: '3. Westliches Geburtshoroskop (Tropisch)',
    lagnaLabel: 'Lagna (Aszendent)', moonRashiLabel: 'Mond-Rashi', nakshatraLabel: 'Nakshatra', padaLabel: 'Pada',
    mahadashaLabel: 'Geburts-Mahadasha', yearsLabel: 'Jahre', karmicFocusLabel: 'Karmische Fokushäuser',
    balancedLabel: 'Ausgeglichene Pakka-Ghar-Stellung', sunSignLabel: 'Sonnenzeichen', moonSignLabel: 'Mondzeichen',
    risingLabel: 'Aszendent (ASC)', mcLabel: 'Medium Coeli (MC)', houseWord: 'Haus', degreeLabel: 'Grad',
    planetColLabel: 'Planet / Graha', signColLabel: 'Zeichen / Rashi', dignityColLabel: 'Würde', statusColLabel: 'Lal-Kitab Status',
    elementColLabel: 'Element', modalityColLabel: 'Qualität', pageOfLabel: 'Seite',
    footerNote: 'Erstellt von AtmaSaadhaan (atmasaadhaan@gmail.com) · Persönliche Heilmittel im Einzelgespräch.',
    signs: {
      Aries: 'Widder', Taurus: 'Stier', Gemini: 'Zwillinge', Cancer: 'Krebs',
      Leo: 'Löwe', Virgo: 'Jungfrau', Libra: 'Waage', Scorpio: 'Skorpion',
      Sagittarius: 'Schütze', Capricorn: 'Steinbock', Aquarius: 'Wassermann', Pisces: 'Fische',
    },
    planets: {
      Sun: 'Sonne', Moon: 'Mond', Mars: 'Mars', Mercury: 'Merkur',
      Jupiter: 'Jupiter', Venus: 'Venus', Saturn: 'Saturn', Rahu: 'Rahu', Ketu: 'Ketu',
    },
    dignities: { Exalted: 'Erhöht', 'Own Sign': 'Domizil', Debilitated: 'Geschwächt', Neutral: 'Neutral' },
    elements: { Fire: 'Feuer', Earth: 'Erde', Air: 'Luft', Water: 'Wasser' },
    modalities: { Cardinal: 'Kardinal', Fixed: 'Fix', Mutable: 'Veränderlich' },
  },
  pt: {
    languageLabel: 'Português (Portuguese)',
    reportTitle: 'Dossiê Sagrado do Mapa Astral',
    reportSubtitle: 'Kundali Védica · Lal-Kitab Bhav Chalit · Mapa Astral Ocidental',
    seekerLabel: 'Consulente', genderLabel: 'Gênero', dobLabel: 'Data de Nascimento', tobLabel: 'Hora de Nascimento',
    pobLabel: 'Local de Nascimento', coordsLabel: 'Coordenadas', timezoneLabel: 'Fuso Horário', ayanamsaLabel: 'Ayanamsa Lahiri',
    vedicHeading: '1. Kundali Védica (Sideral)', lalKitabHeading: '2. Lal-Kitab Bhav Chalit (Casas 1–12)', westernHeading: '3. Mapa Astral Ocidental (Tropical)',
    lagnaLabel: 'Lagna (Ascendente)', moonRashiLabel: 'Rashi Lunar', nakshatraLabel: 'Nakshatra', padaLabel: 'Pada',
    mahadashaLabel: 'Saldo Mahadasha Natal', yearsLabel: 'anos', karmicFocusLabel: 'Casas Cármicas',
    balancedLabel: 'Alinhamento Pakka Ghar', sunSignLabel: 'Signo Solar', moonSignLabel: 'Signo Lunar',
    risingLabel: 'Ascendente (ASC)', mcLabel: 'Meio do Céu (MC)', houseWord: 'Casa', degreeLabel: 'Grau',
    planetColLabel: 'Planeta', signColLabel: 'Signo', dignityColLabel: 'Dignidade', statusColLabel: 'Status Lal-Kitab',
    elementColLabel: 'Elemento', modalityColLabel: 'Modalidade', pageOfLabel: 'Página',
    signs: {
      Aries: 'Áries', Taurus: 'Touro', Gemini: 'Gêmeos', Cancer: 'Câncer',
      Leo: 'Leão', Virgo: 'Virgem', Libra: 'Libra', Scorpio: 'Escorpião',
      Sagittarius: 'Sagitário', Capricorn: 'Capricórnio', Aquarius: 'Aquário', Pisces: 'Peixes',
    },
    planets: {
      Sun: 'Sol', Moon: 'Lua', Mars: 'Marte', Mercury: 'Mercúrio',
      Jupiter: 'Júpiter', Venus: 'Vênus', Saturn: 'Saturno', Rahu: 'Rahu', Ketu: 'Ketu',
    },
    elements: { Fire: 'Fogo', Earth: 'Terra', Air: 'Ar', Water: 'Água' },
  },
  ar: {
    languageLabel: 'العربية (Arabic)',
    dir: 'rtl',
    reportTitle: 'ملف الخريطة الفلكية المقدسة',
    reportSubtitle: 'كوندالي الفيدية · لال كيتاب · الخريطة الفلكية الغربية',
    brandTagline: 'AtmaSaadhaan — من العوائق إلى السكينة · شاندرا براكاش كيديا',
    seekerLabel: 'الاسم', genderLabel: 'الجنس', dobLabel: 'تاريخ الميلاد', tobLabel: 'وقت الميلاد',
    pobLabel: 'مكان الميلاد', coordsLabel: 'الإحداثيات', timezoneLabel: 'المنطقة الزمنية', ayanamsaLabel: 'أيانامسا لاهيري',
    vedicHeading: '١. خريطة الكوندالي الفيدية', lalKitabHeading: '٢. لال كيتاب (البيوت ١–١٢)', westernHeading: '٣. الخريطة الفلكية الغربية',
    lagnaLabel: 'الطالع (لاغنا)', moonRashiLabel: 'برج القمر', nakshatraLabel: 'ناكشاترا', padaLabel: 'بادا',
    mahadashaLabel: 'ماهاداشا الميلاد', yearsLabel: 'سنوات', karmicFocusLabel: 'البيوت الكرمية',
    balancedLabel: 'توازن باكا غار', sunSignLabel: 'برج الشمس', moonSignLabel: 'برج القمر',
    risingLabel: 'الطالع', mcLabel: 'وسط السماء', houseWord: 'البيت', degreeLabel: 'الدرجة',
    planetColLabel: 'الكوكب', signColLabel: 'البرج', dignityColLabel: 'الحالة', statusColLabel: 'حالة لال كيتاب',
    elementColLabel: 'العنصر', modalityColLabel: 'الطبيعة', pageOfLabel: 'صفحة',
    footerNote: 'إعداد AtmaSaadhaan (atmasaadhaan@gmail.com) · العلاجات الروحية متاحة في الجلسة الفردية.',
    signs: {
      Aries: 'الحمل', Taurus: 'الثور', Gemini: 'الجوزاء', Cancer: 'السرطان',
      Leo: 'الأسد', Virgo: 'العذراء', Libra: 'الميزان', Scorpio: 'العقرب',
      Sagittarius: 'القوس', Capricorn: 'الجدي', Aquarius: 'الدلو', Pisces: 'الحوت',
    },
    planets: {
      Sun: 'الشمس', Moon: 'القمر', Mars: 'المريخ', Mercury: 'عطارد',
      Jupiter: 'المشتري', Venus: 'الزهرة', Saturn: 'زحل', Rahu: 'راهو', Ketu: 'كيتو',
    },
    dignities: { Exalted: 'شرف', 'Own Sign': 'بيت الكوكب', Debilitated: 'هبوط', Neutral: 'محايد' },
    elements: { Fire: 'نار', Earth: 'تراب', Air: 'هواء', Water: 'ماء' },
    modalities: { Cardinal: 'منقلب', Fixed: 'ثابت', Mutable: 'مجسد' },
  },
  ru: {
    languageLabel: 'Русский (Russian)',
    reportTitle: 'Священная натальная карта',
    reportSubtitle: 'Ведическая Джанма Кундали · Лал-Китаб · Западный гороскоп',
    seekerLabel: 'Ищущий', genderLabel: 'Пол', dobLabel: 'Дата рождения', tobLabel: 'Время рождения',
    pobLabel: 'Место рождения', coordsLabel: 'Координаты', timezoneLabel: 'Часовой пояс', ayanamsaLabel: 'Аянамша Лахири',
    vedicHeading: '1. Ведическая Кундали (Сидерическая)', lalKitabHeading: '2. Лал-Китаб Бхава Чалит (Дома 1–12)', westernHeading: '3. Западная натальная карта',
    lagnaLabel: 'Лагна (Асцендент)', moonRashiLabel: 'Лунная Раши', nakshatraLabel: 'Накшатра', padaLabel: 'Пада',
    mahadashaLabel: 'Остаток Махадаши', yearsLabel: 'лет', karmicFocusLabel: 'Кармические дома',
    balancedLabel: 'Сбалансированный Пакка Гхар', sunSignLabel: 'Солнце', moonSignLabel: 'Луна',
    risingLabel: 'Асцендент (ASC)', mcLabel: 'Середина неба (MC)', houseWord: 'Дом', degreeLabel: 'Градус',
    planetColLabel: 'Планета', signColLabel: 'Знак', dignityColLabel: 'Достоинство', statusColLabel: 'Статус Лал-Китаб',
    elementColLabel: 'Стихия', modalityColLabel: 'Крест', pageOfLabel: 'Стр.',
    signs: {
      Aries: 'Овен', Taurus: 'Телец', Gemini: 'Близнецы', Cancer: 'Рак',
      Leo: 'Лев', Virgo: 'Дева', Libra: 'Весы', Scorpio: 'Скорпион',
      Sagittarius: 'Стрелец', Capricorn: 'Козерог', Aquarius: 'Водолей', Pisces: 'Рыбы',
    },
    planets: {
      Sun: 'Солнце', Moon: 'Луна', Mars: 'Марс', Mercury: 'Меркурий',
      Jupiter: 'Юпитер', Venus: 'Венера', Saturn: 'Сатурн', Rahu: 'Раху', Ketu: 'Кету',
    },
    dignities: { Exalted: 'Экзальтация', 'Own Sign': 'Обитель', Debilitated: 'Падение', Neutral: 'Нейтрально' },
    elements: { Fire: 'Огонь', Earth: 'Земля', Air: 'Воздух', Water: 'Вода' },
  },
  ja: {
    languageLabel: '日本語 (Japanese)',
    reportTitle: '神聖な出生ホロスコープ報告書',
    reportSubtitle: 'ヴェーダ・ジャンマ・クンダリ · ラルキターブ · 西洋占星術',
    seekerLabel: 'お名前', genderLabel: '性別', dobLabel: '生年月日', tobLabel: '出生時刻',
    pobLabel: '出生地', coordsLabel: '緯度・経度', timezoneLabel: 'タイムゾーン', ayanamsaLabel: 'ラヒリ・アヤナムシャ',
    vedicHeading: '1. ヴェーダ占星術クンダリ（サイデリアル）', lalKitabHeading: '2. ラルキターブ ハウスチャート (1–12)', westernHeading: '3. 西洋出生ホロスコープ（トロピカル）',
    lagnaLabel: 'ラグナ（上昇宮）', moonRashiLabel: '月星座（ラーシ）', nakshatraLabel: 'ナクシャトラ', padaLabel: 'パダ',
    mahadashaLabel: '出生時マハーダシャー残', yearsLabel: '年', karmicFocusLabel: 'カルマ注目ハウス',
    balancedLabel: '調和したパッカ・ガル配置', sunSignLabel: '太陽星座', moonSignLabel: '月星座',
    risingLabel: 'アセンダント', mcLabel: 'MC（天頂）', houseWord: 'ハウス', degreeLabel: '度数',
    planetColLabel: '惑星', signColLabel: '星座', dignityColLabel: '品位', statusColLabel: 'ラルキターブ状態',
    elementColLabel: '元素', modalityColLabel: '区分', pageOfLabel: 'ページ',
    signs: {
      Aries: '牡羊座', Taurus: '牡牛座', Gemini: '双子座', Cancer: '蟹座',
      Leo: '獅子座', Virgo: '乙女座', Libra: '天秤座', Scorpio: '蠍座',
      Sagittarius: '射手座', Capricorn: '山羊座', Aquarius: '水瓶座', Pisces: '魚座',
    },
    planets: {
      Sun: '太陽', Moon: '月', Mars: '火星', Mercury: '水星',
      Jupiter: '木星', Venus: '金星', Saturn: '土星', Rahu: 'ラーフ', Ketu: 'ケートゥ',
    },
    dignities: { Exalted: '高揚', 'Own Sign': '定座', Debilitated: '減衰', Neutral: '中立' },
    elements: { Fire: '火', Earth: '地', Air: '風', Water: '水' },
    modalities: { Cardinal: '活動宮', Fixed: '不動宮', Mutable: '柔軟宮' },
  },
  zh: {
    languageLabel: '中文 (Chinese)',
    reportTitle: '神圣个人出生星盘报告',
    reportSubtitle: '吠陀占星命盘 · 红书宫位 (Lal-Kitab) · 西方本命盘',
    seekerLabel: '求问者', genderLabel: '性别', dobLabel: '出生日期', tobLabel: '出生时间',
    pobLabel: '出生地点', coordsLabel: '经纬度', timezoneLabel: '时区', ayanamsaLabel: '拉希里岁差',
    vedicHeading: '1. 吠陀恒星黄道命盘', lalKitabHeading: '2. 红书 (Lal-Kitab) 1–12宫位盘', westernHeading: '3. 西方回归黄道本命盘',
    lagnaLabel: '上升星座 (Lagna)', moonRashiLabel: '月亮星座', nakshatraLabel: '二十七宿', padaLabel: '宿度段',
    mahadashaLabel: '出生大运剩余', yearsLabel: '年', karmicFocusLabel: '业力重点宫位',
    balancedLabel: '平衡宫位配置', sunSignLabel: '太阳星座', moonSignLabel: '月亮星座',
    risingLabel: '上升点 (ASC)', mcLabel: '天顶 (MC)', houseWord: '宫', degreeLabel: '度数',
    planetColLabel: '行星', signColLabel: '星座', dignityColLabel: '庙旺状态', statusColLabel: '红书状态',
    elementColLabel: '元素', modalityColLabel: '模式', pageOfLabel: '页',
    signs: {
      Aries: '白羊座', Taurus: '金牛座', Gemini: '双子座', Cancer: '巨蟹座',
      Leo: '狮子座', Virgo: '处女座', Libra: '天秤座', Scorpio: '天蝎座',
      Sagittarius: '射手座', Capricorn: '摩羯座', Aquarius: '水瓶座', Pisces: '双鱼座',
    },
    planets: {
      Sun: '太阳', Moon: '月亮', Mars: '火星', Mercury: '水星',
      Jupiter: '木星', Venus: '金星', Saturn: '土星', Rahu: '罗睺', Ketu: '计都',
    },
    dignities: { Exalted: '入旺', 'Own Sign': '入庙', Debilitated: '落陷', Neutral: '平' },
    elements: { Fire: '火象', Earth: '土象', Air: '风象', Water: '水象' },
    modalities: { Cardinal: '开创', Fixed: '固定', Mutable: '变动' },
  },
};

export function getBuiltinChartTranslationBundle(
  langCode: string,
  customLanguageName?: string
): AstrologyChartTranslationBundle {
  const cleanCode = langCode.trim().toLowerCase();
  if (cleanCode === 'custom' && customLanguageName?.trim()) {
    const cleanName = customLanguageName.trim();
    const isRtl = /arabic|urdu|persian|farsi|hebrew|pashto/i.test(cleanName);
    return {
      ...ENGLISH_BASE_BUNDLE,
      langCode: 'custom',
      languageLabel: cleanName,
      dir: isRtl ? 'rtl' : 'ltr',
      reportTitle: `${ENGLISH_BASE_BUNDLE.reportTitle} (${cleanName})`,
    };
  }

  const override = BUILTIN_OVERRIDES[cleanCode];
  if (!override) {
    return ENGLISH_BASE_BUNDLE;
  }

  return {
    ...ENGLISH_BASE_BUNDLE,
    ...override,
    langCode: cleanCode,
    signs: { ...ENGLISH_BASE_BUNDLE.signs, ...(override.signs || {}) },
    planets: { ...ENGLISH_BASE_BUNDLE.planets, ...(override.planets || {}) },
    dignities: { ...ENGLISH_BASE_BUNDLE.dignities, ...(override.dignities || {}) },
    lalKitabStatuses: {
      ...ENGLISH_BASE_BUNDLE.lalKitabStatuses,
      ...(override.lalKitabStatuses || {}),
    },
    elements: { ...ENGLISH_BASE_BUNDLE.elements, ...(override.elements || {}) },
    modalities: { ...ENGLISH_BASE_BUNDLE.modalities, ...(override.modalities || {}) },
  };
}

export function buildBirthChartPdfFilename(
  placeOfBirth: string,
  languageName: string,
  seekerName?: string
): string {
  const slugify = (text: string) =>
    text
      .trim()
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 28);

  const langPart = slugify(languageName) || 'Chart';
  const namePart = seekerName ? slugify(seekerName) : '';
  const placePart = slugify(placeOfBirth.split(',')[0] || '');
  const parts = ['AtmaSaadhaan-Birth-Chart', namePart, placePart, langPart].filter(Boolean);
  return `${parts.join('-')}.pdf`;
}
