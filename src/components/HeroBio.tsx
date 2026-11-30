import {
  Compass,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Locale, UITranslations } from '../i18n/types';
import { BiographyProfile } from '../types/biography';

interface HeroBioProps {
  profile: BiographyProfile;
  coreValues: readonly string[];
  locale: Locale;
  t: UITranslations;
}

export function HeroBio({ profile, coreValues, locale, t }: HeroBioProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="editorial-reveal scroll-mt-28 border-b border-stone-200 dark:border-stone-800 pb-12 pt-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        {/* Original student-authored SVG monogram emblem (zero third-party photo/copyright risk) */}
        <div className="shrink-0">
          <svg
            role="img"
            aria-label={t.avatarAriaLabel}
            viewBox="0 0 96 96"
            className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl border border-amber-400/70 dark:border-amber-600/60 shadow-sm"
          >
            <rect
              width="96"
              height="96"
              rx="18"
              className="fill-stone-900 dark:fill-stone-950"
            />
            <rect
              x="6"
              y="6"
              width="84"
              height="84"
              rx="14"
              fill="none"
              stroke="#d97706"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="48"
              y="55"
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
              fill="#a8a29e"
            >
              KBTU · CSS
            </text>
          </svg>
        </div>

        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-300/80 dark:border-amber-700/60 bg-amber-50/80 dark:bg-amber-950/40 px-3 py-1 font-mono text-xs text-amber-900 dark:text-amber-300">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.heroBadge}</span>
          </div>

          <h1
            id="hero-heading"
            className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 dark:text-stone-50"
          >
            {profile.fullName[locale]}
          </h1>

          <p className="mt-2.5 text-lg sm:text-xl font-medium text-stone-700 dark:text-stone-300">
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

      <p className="mt-6 max-w-3xl text-base leading-relaxed text-stone-700 dark:text-stone-300">
        {profile.shortSummary[locale]}
      </p>

      <blockquote className="mt-6 border-l-2 border-amber-600 dark:border-amber-500 pl-4 italic font-serif text-lg text-stone-800 dark:text-stone-200">
        “{profile.personalQuote.value[locale]}”
      </blockquote>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="editorial-card rounded-xl border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/60 p-5">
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

        <div className="editorial-card rounded-xl border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/60 p-5">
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

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {profile.contactLinks.map((link) => {
          const isExternal = link.href.startsWith('http');
          return (
            <a
              key={link.href}
              href={link.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noreferrer noopener' : undefined}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-3.5 py-2 text-sm font-medium text-stone-800 dark:text-stone-200 hover:border-amber-600 dark:hover:border-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-colors"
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
    </section>
  );
}
