import { useEffect, useState } from 'react';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { Locale, SUPPORTED_LOCALES } from '../i18n/types';

const LANG_STORAGE_KEY = 'bekzat-bio-lang';

function isSupportedLocale(value: string | null): value is Locale {
  return value !== null && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isSupportedLocale(saved)) {
      return saved;
    }
    const browserLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (isSupportedLocale(browserLang)) {
      return browserLang;
    }
  } catch {
    // Fallback cleanly in restricted contexts
  }
  return 'en';
}

export function useLanguage(): {
  locale: Locale;
  setLocale: (next: Locale) => void;
} {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = UI_TRANSLATIONS[locale].pageTitle;

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors in restricted browser contexts
    }
  }, [locale]);

  return { locale, setLocale };
}
