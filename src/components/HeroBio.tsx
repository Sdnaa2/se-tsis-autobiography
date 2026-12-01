import {
  ArrowRight,
  Compass,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PageRoute, routeToHash } from '../hooks/useRoute';
import { Locale, UITranslations } from '../i18n/types';
import { BiographyProfile } from '../types/biography';

interface HeroBioProps {
  profile: BiographyProfile;
  coreValues: readonly string[];
  locale: Locale;
  t: UITranslations;
  onNavigate: (next: PageRoute) => void;
}

export function HeroBio({
  profile,
  coreValues,
  locale,
  t,
  onNavigate,
}: HeroBioProps) {
  const exploreCards: ReadonlyArray<{
    route: PageRoute;
    title: string;
    subtitle: string;
    cta: string;
    accent: string;
  }> = [
    {
      route: 'journey',
      ...t.exploreJourney,
      accent: 'border-t-amber-500',
    },
    {
      route: 'portfolio',
      ...t.explorePortfolio,
      accent: 'border-t-emerald-500',
    },
    {
      route: 'qa',
      ...t.exploreQA,
      accent: 'border-t-sky-500',
    },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="editorial-reveal py-10"
    >
      <div className="rounded-3xl border border-stone-200/90 dark:border-stone-800 bg-white/80 dark:bg-stone-900/65 p-6 sm:p-8 shadow-sm backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          {/* Original student-authored SVG monogram emblem (zero third-party photo/copyright risk) */}
          <div className="shrink-0">
            <svg
              role="img"
              aria-label={t.avatarAriaLabel}
              viewBox="0 0 96 96"
              className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl border border-amber-400/80 dark:border-amber-500/60 shadow-md"
            >
              <defs>
                <linearGradient id="kbBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1c1917" />
                  <stop offset="100%" stopColor="#0c0a09" />
                </linearGradient>
              </defs>
              <rect width="96" height="96" rx="18" fill="url(#kbBg)" />
              <rect
                x="6"
                y="6"
                width="84"
                height="84"
                rx="14"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text
                x="48"
                y="54"
                textAnchor="middle"
                fontFamily="Newsreader, Georgia, serif"
                fontSize="36"
                fontWeight="600"
                fill="#fbbf24"
              >
                KB
              </text>
              <text
                x="48"
                y="76"
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9"
                letterSpacing="2"
                fill="#d6d3d1"
              >
                KBTU · CSS
              </text>
            </svg>
          </div>

          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-300/80 dark:border-amber-700/60 bg-amber-50/90 dark:bg-amber-950/50 px-3 py-1 font-mono text-xs text-amber-900 dark:text-amber-300">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.heroBadge}</span>
            </div>

            <h1
              id="hero-heading"
              className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 dark:text-stone-50"
            >
              {profile.fullName[locale]}
            </h1>

            <p className="mt-2.5 text-base sm:text-xl font-medium text-stone-700 dark:text-stone-300">
              {profile.headline[locale]}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-700 dark:text-stone-300">
          <span className="inline-flex items-center gap-1.5">
            <MapPin
              className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
              aria-hidden="true"
            />
            {profile.hometown[locale]} → {profile.location[locale]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap
              className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
              aria-hidden="true"
            />
            {profile.highSchool[locale]} → {profile.university[locale]}
          </span>
        </div>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-stone-700 dark:text-stone-300">
          {profile.shortSummary[locale]}
        </p>

        <blockquote className="mt-6 rounded-xl border-l-4 border-amber-600 dark:border-amber-500 bg-amber-50/60 dark:bg-amber-950/25 px-5 py-4 italic font-serif text-lg text-stone-800 dark:text-stone-200">
          “{profile.personalQuote.value[locale]}”
        </blockquote>

        {/* 4-tile quick editorial identity strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {t.quickStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-stone-200/80 dark:border-stone-800 bg-[#FAF7F2]/80 dark:bg-stone-950/60 px-3.5 py-3"
            >
              <div className="font-serif text-base sm:text-lg font-semibold text-stone-900 dark:text-amber-300">
                {stat.value}
              </div>
              <div className="font-mono text-[11px] text-stone-600 dark:text-stone-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {profile.contactLinks.map((link) => {
            const isExternal = link.href.startsWith('http');
            return (
              <a
                key={link.href}
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer noopener' : undefined}
                className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-3.5 py-2 text-sm font-medium text-stone-800 dark:text-stone-200 hover:border-amber-600 dark:hover:border-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-colors"
              >
                {isExternal ? (
                  <ExternalLink
                    className="h-4 w-4 text-amber-700 dark:text-amber-400"
                    aria-hidden="true"
                  />
                ) : (
                  <Mail
                    className="h-4 w-4 text-amber-700 dark:text-amber-400"
                    aria-hidden="true"
                  />
                )}
                <span>{link.label[locale]}</span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="editorial-card rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/85 dark:bg-stone-900/65 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400">
            {t.languagesHeading}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.languages[locale].map((lang) => (
              <span
                key={lang}
                className="rounded-md bg-stone-100 dark:bg-stone-800 px-2.5 py-1 text-xs font-medium text-stone-800 dark:text-stone-200"
              >
                {lang}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-stone-700 dark:text-stone-300">
            <strong className="font-medium text-stone-900 dark:text-stone-100">
              {t.focusLabel}
            </strong>{' '}
            {profile.careerFocus[locale]}
          </p>
        </div>

        <div className="editorial-card rounded-2xl border border-stone-200 dark:border-stone-800 bg-white/85 dark:bg-stone-900/65 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400">
            {t.interestsHeading}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.interests[locale].map((interest) => (
              <span
                key={interest}
                className="inline-flex items-center gap-1 rounded-md bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 text-xs font-medium text-amber-900 dark:text-amber-300"
              >
                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                {interest}
              </span>
            ))}
          </div>
          <ul className="mt-3 space-y-1 text-xs text-stone-700 dark:text-stone-300">
            {coreValues.map((value) => (
              <li key={value}>• {value}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Explore other main pages */}
      <div className="mt-8">
        <h2 className="font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-400">
          {t.exploreHeading}
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {exploreCards.map((card) => (
            <a
              key={card.route}
              href={routeToHash(card.route)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(card.route);
              }}
              className={`editorial-card group flex flex-col justify-between rounded-2xl border border-stone-200 dark:border-stone-800 border-t-2 ${card.accent} bg-white/90 dark:bg-stone-900/70 p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600`}
            >
              <div>
                <h3 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                  {card.subtitle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                <span>{card.cta}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
