import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en, type MessageDict } from '@/locales/en';
import { tr } from '@/locales/tr';
import { isLocale, LOCALE_STORAGE_KEY, type Locale } from '@/locales/types';

type LanguageContextValue = {
  locale: Locale;
  // Parameter name is for documentation; ESLint counts it as unused in type position.
  // eslint-disable-next-line no-unused-vars
  setLocale: (next: Locale) => void;
  messages: MessageDict;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const readStoredLocale = (): Locale => {
  if (typeof window === 'undefined') {
    return 'tr';
  }
  const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return raw && isLocale(raw) ? raw : 'tr';
};

const dictionaries: Record<Locale, MessageDict> = {
  tr,
  en,
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(() => readStoredLocale());

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
  }, []);

  const messages = useMemo(() => dictionaries[locale], [locale]);

  useEffect(() => {
    document.documentElement.lang = locale === 'tr' ? 'tr' : 'en';
    // index.html hides the Turkish prerender from returning English visitors; the stored
    // language has been committed by now, so show the page.
    document.documentElement.classList.remove('locale-pending');
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      messages,
    }),
    [locale, setLocale, messages],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

// Hook is colocated with provider; Fast Refresh allows this pattern for context modules.
// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
};
