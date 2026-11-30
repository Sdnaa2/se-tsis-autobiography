import { BookOpen, Globe, Moon, Sun } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';
import { LOCALE_OPTIONS } from '../i18n/translations';
import { Locale, UITranslations } from '../i18n/types';

interface HeaderProps {
  fullName: string;
  theme: ThemeMode;
  locale: Locale;
  t: UITranslations;
  onToggleTheme: () => void;
  onSelectLocale: (next: Locale) => void;
}

export function Header({
  fullName,
  theme,
  locale,
  t,
  onToggleTheme,
  onSelectLocale,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF8F5]/95 dark:bg-[#0F1115]/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-amber-600 focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.skipToContent}
      </a>

      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 sm:px-6 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-stone-900 dark:text-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-md"
          >
            <BookOpen
              className="h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400"
              aria-hidden="true"
            />
            <span className="font-serif text-base sm:text-lg font-semibold tracking-tight">
              {fullName}
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label={t.languageGroupLabel}
              className="inline-flex items-center rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-0.5"
            >
              <Globe
                className="ml-2 mr-1 h-3.5 w-3.5 text-stone-500 dark:text-stone-400"
                aria-hidden="true"
              />
              {LOCALE_OPTIONS.map((option) => {
                const active = locale === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    aria-pressed={active}
                    aria-label={option.nativeLabel}
                    onClick={() => onSelectLocale(option.code)}
                    className={`rounded-full px-2 py-1 font-mono text-[11px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-colors ${
                      active
                        ? 'bg-stone-900 text-white dark:bg-amber-500 dark:text-stone-950'
                        : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                    }`}
                  >
                    {option.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light' ? t.switchToDarkAria : t.switchToLightAria
              }
              aria-pressed={theme === 'dark'}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-1.5 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-colors"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.themeDarkLabel}</span>
                </>
              ) : (
                <>
                  <Sun
                    className="h-3.5 w-3.5 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{t.themeLightLabel}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <nav
          aria-label={t.primaryNavLabel}
          className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-stone-200/70 dark:border-stone-800/70 pt-2 text-xs sm:text-sm font-medium"
        >
          <a
            href="#timeline"
            className="text-stone-700 hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded px-1 py-0.5 transition-colors"
          >
            {t.navTimeline}
          </a>
          <a
            href="#courses"
            className="text-stone-700 hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded px-1 py-0.5 transition-colors"
          >
            {t.navCourses}
          </a>
          <a
            href="#plans"
            className="text-stone-700 hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded px-1 py-0.5 transition-colors"
          >
            {t.navPlans}
          </a>
          <a
            href="#ask-bekzat"
            className="text-stone-700 hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded px-1 py-0.5 transition-colors"
          >
            {t.navQA}
          </a>
          <a
            href="#privacy"
            className="text-stone-700 hover:text-amber-800 dark:text-stone-300 dark:hover:text-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded px-1 py-0.5 transition-colors"
          >
            {t.navPrivacy}
          </a>
        </nav>
      </div>
    </header>
  );
}
