import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type SanctuaryThemeMode = 'light' | 'night';
export type SanctuaryTextScale = 'normal' | 'large' | 'xl';
export type SanctuaryLanguage = 'en' | 'hi';

const THEME_STORAGE_KEY = 'atmasaadhaan_theme_v1';
const TEXT_SCALE_STORAGE_KEY = 'atmasaadhaan_text_scale_v1';
const LANGUAGE_STORAGE_KEY = 'atmasaadhaan_lang_v1';

interface PreferencesContextValue {
  theme: SanctuaryThemeMode;
  setTheme: (next: SanctuaryThemeMode) => void;
  toggleTheme: () => void;
  textScale: SanctuaryTextScale;
  setTextScale: (next: SanctuaryTextScale) => void;
  stepTextScale: (direction: 'down' | 'up') => void;
  language: SanctuaryLanguage;
  setLanguage: (next: SanctuaryLanguage) => void;
  toggleLanguage: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  theme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
  textScale: 'normal',
  setTextScale: () => {},
  stepTextScale: () => {},
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
});

const TEXT_SCALE_ORDER: SanctuaryTextScale[] = ['normal', 'large', 'xl'];

export const UI_LABELS = {
  en: {
    home: 'Home',
    aboutUs: 'About Us',
    ttcCourses: 'TTC Courses',
    sessions: '1-on-1 Sessions',
    programs: 'Programs',
    blog: 'Blog',
    books: 'Books',
    donation: 'Donation',
    faq: 'FAQ',
    contact: 'Contact',
    register: 'Register',
    discoveryCall: 'Book a Free Discovery Call',
    exploreCourses: 'Explore Courses',
    nightSadhana: 'Night Sadhana',
    daySadhana: 'Day Light',
    languageBanner:
      'English is our primary teaching & course language worldwide. Selected interface helpers can preview हिन्दी while core certification materials remain in English.',
  },
  hi: {
    home: 'मुख्य पृष्ठ',
    aboutUs: 'हमारे बारे में',
    ttcCourses: 'योगा टीटीसी',
    sessions: 'व्यक्तिगत सत्र',
    programs: 'कार्यक्रम',
    blog: 'ब्लॉग',
    books: 'पुस्तकें',
    donation: 'दान / सेवा',
    faq: 'प्रश्न-उत्तर',
    contact: 'संपर्क',
    register: 'पंजीकरण',
    discoveryCall: 'निःशुल्क परामर्श कॉल बुक करें',
    exploreCourses: 'पाठ्यक्रम देखें',
    nightSadhana: 'रात्रि साधना',
    daySadhana: 'सूर्य प्रकाश',
    languageBanner:
      'हिन्दी इंटरफ़ेस प्रीव्यू सक्रिय है — सभी ऑनलाइन योग प्रशिक्षण व पाठ्यक्रम अंग्रेज़ी और द्विभाषी मार्गदर्शन के साथ विश्व स्तर पर उपलब्ध हैं।',
  },
} as const;

function applyPreferencesToDom(
  theme: SanctuaryThemeMode,
  textScale: SanctuaryTextScale,
  language: SanctuaryLanguage
) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'night') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  if (textScale === 'normal') {
    root.removeAttribute('data-text-scale');
  } else {
    root.setAttribute('data-text-scale', textScale);
  }
  root.setAttribute('lang', language === 'hi' ? 'hi' : 'en');
}

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setThemeState] = useState<SanctuaryThemeMode>('light');
  const [textScale, setTextScaleState] = useState<SanctuaryTextScale>('normal');
  const [language, setLanguageState] = useState<SanctuaryLanguage>('en');

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const nextTheme: SanctuaryThemeMode =
        savedTheme === 'night' ? 'night' : 'light';

      const savedScale = window.localStorage.getItem(TEXT_SCALE_STORAGE_KEY);
      const nextScale: SanctuaryTextScale =
        savedScale === 'large' || savedScale === 'xl' ? savedScale : 'normal';

      const savedLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      const nextLang: SanctuaryLanguage = savedLang === 'hi' ? 'hi' : 'en';

      setThemeState(nextTheme);
      setTextScaleState(nextScale);
      setLanguageState(nextLang);
      applyPreferencesToDom(nextTheme, nextScale, nextLang);
    } catch {
      applyPreferencesToDom('light', 'normal', 'en');
    }
  }, []);

  const setTheme = useCallback(
    (next: SanctuaryThemeMode) => {
      setThemeState(next);
      applyPreferencesToDom(next, textScale, language);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
    },
    [language, textScale]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'night' : 'light');
  }, [setTheme, theme]);

  const setTextScale = useCallback(
    (next: SanctuaryTextScale) => {
      setTextScaleState(next);
      applyPreferencesToDom(theme, next, language);
      try {
        window.localStorage.setItem(TEXT_SCALE_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
    },
    [language, theme]
  );

  const stepTextScale = useCallback(
    (direction: 'down' | 'up') => {
      const idx = TEXT_SCALE_ORDER.indexOf(textScale);
      const nextIdx =
        direction === 'up'
          ? Math.min(TEXT_SCALE_ORDER.length - 1, idx + 1)
          : Math.max(0, idx - 1);
      setTextScale(TEXT_SCALE_ORDER[nextIdx]);
    },
    [setTextScale, textScale]
  );

  const setLanguage = useCallback(
    (next: SanctuaryLanguage) => {
      setLanguageState(next);
      applyPreferencesToDom(theme, textScale, next);
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
    },
    [textScale, theme]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  }, [language, setLanguage]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      textScale,
      setTextScale,
      stepTextScale,
      language,
      setLanguage,
      toggleLanguage,
    }),
    [
      language,
      setLanguage,
      setTextScale,
      setTheme,
      stepTextScale,
      textScale,
      theme,
      toggleLanguage,
      toggleTheme,
    ]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};

export function usePreferences(): PreferencesContextValue {
  return useContext(PreferencesContext);
}
