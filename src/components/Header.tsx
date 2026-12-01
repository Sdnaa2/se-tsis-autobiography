import { BookOpen, Globe, Moon, Sun } from 'lucide-react';
import { PageRoute, routeToHash } from '../hooks/useRoute';
import { ThemeMode } from '../hooks/useTheme';
import { LOCALE_OPTIONS } from '../i18n/translations';
import { Locale, UITranslations } from '../i18n/types';

interface HeaderProps {
  fullName: string;
  theme: ThemeMode;
  locale: Locale;
  route: PageRoute;
  t: UITranslations;
  onToggleTheme: () => void;
  onSelectLocale: (next: Locale) => void;
  onNavigate: (next: PageRoute) => void;
}

export function Header({
  fullName,
  theme,
  locale,
  route,
  t,
  onToggleTheme,
  onSelectLocale,
  onNavigate,
}: HeaderProps) {
  const navItems: ReadonlyArray<{ id: PageRoute; label: string }> = [
    { id: 'home', label: t.navHome },
    { id: 'journey', label: t.navJourney },
    { id: 'portfolio', label: t.navPortfolio },
    { id: 'qa', label: t.navQAPrivacy },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 dark:border-stone-800/80 bg-[#FAF7F2]/90 dark:bg-[#0B0D12]/90 backdrop-blur-lg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-amber-600 focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.skipToContent}
      </a>

      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 sm:px-6 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href={routeToHash('home')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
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
              className="inline-flex items-center rounded-full border border-stone-300/90 dark:border-stone-700 bg-white/90 dark:bg-stone-900/90 p-0.5 shadow-sm"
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
                    className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-colors ${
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
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300/90 dark:border-stone-700 bg-white/90 dark:bg-stone-900/90 px-3 py-1.5 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-amber-600 dark:hover:border-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 shadow-sm transition-colors"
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
          className="flex flex-wrap items-center gap-1.5 border-t border-stone-200/70 dark:border-stone-800/70 pt-2.5"
        >
          {navItems.map((item) => {
            const active = route === item.id;
            return (
              <a
                key={item.id}
                href={routeToHash(item.id)}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`rounded-full px-3.5 py-1 text-xs sm:text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-colors ${
                  active
                    ? 'bg-amber-600/15 text-amber-900 ring-1 ring-amber-600/35 dark:bg-amber-500/20 dark:text-amber-300 dark:ring-amber-400/40'
                    : 'text-stone-700 hover:bg-stone-200/60 hover:text-stone-950 dark:text-stone-300 dark:hover:bg-stone-800/70 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
