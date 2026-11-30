import { Lock, Shield } from 'lucide-react';
import { UITranslations } from '../i18n/types';

interface PrivacyStatementSectionProps {
  t: UITranslations;
}

export function PrivacyStatementSection({ t }: PrivacyStatementSectionProps) {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="editorial-reveal scroll-mt-28 py-12"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-400">
        {t.privacyEyebrow}
      </p>
      <h2
        id="privacy-heading"
        className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-50"
      >
        {t.privacyHeading}
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/60 p-5">
          <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
            <Shield className="h-4 w-4" aria-hidden="true" />
            <span>{t.privacyPublishedTitle}</span>
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-stone-700 dark:text-stone-300">
            {t.privacyPublishedPoints.map((point) => (
              <li key={point}>• {point}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/60 p-5">
          <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-400">
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>{t.privacyOmittedTitle}</span>
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-stone-700 dark:text-stone-300">
            {t.privacyOmittedPoints.map((point) => (
              <li key={point}>• {point}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
        {t.privacyStorageNote}
      </p>
    </section>
  );
}
