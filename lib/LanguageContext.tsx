import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

import { translations, type TranslationKey } from './translations';

export { translations, type TranslationKey };

export type AppLanguage = 'ar' | 'en';

const LANG_STORAGE_KEY = '@qaren_app_language';

interface LanguageContextValue {
  lang: AppLanguage;
  isEnglish: boolean;
  isReady: boolean;
  setLanguage: (nextLang: AppLanguage) => Promise<void>;
  toggleLanguage: () => Promise<void>;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<AppLanguage>('ar');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(LANG_STORAGE_KEY);
        if (mounted && (saved === 'ar' || saved === 'en')) {
          setLang(saved);
        }
      } finally {
        if (mounted) setIsReady(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const setLanguage = useCallback(async (nextLang: AppLanguage) => {
    setLang(nextLang);
    try {
      await AsyncStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // تجاهل خطأ التخزين المؤقت إذا تعذر
    }
  }, []);

  const toggleLanguage = useCallback(async () => {
    await setLanguage(lang === 'ar' ? 'en' : 'ar');
  }, [lang, setLanguage]);

  const t = useCallback(
    (key: TranslationKey): string => {
      const arMap: Record<TranslationKey, string> = translations.ar;
      const enMap: Record<TranslationKey, string> = translations.en;
      if (lang === 'en') {
        return enMap[key] ?? arMap[key];
      }
      return arMap[key];
    },
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isEnglish: lang === 'en',
        isReady,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}