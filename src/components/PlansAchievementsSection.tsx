import { Award, Code2, ExternalLink, Rocket } from 'lucide-react';
import { Locale, UITranslations } from '../i18n/types';
import { ProjectItem } from '../types/biography';

interface PlansAchievementsSectionProps {
  projects: readonly ProjectItem[];
  achievements: readonly string[];
  futurePlans: readonly string[];
  locale: Locale;
  t: UITranslations;
}

export function PlansAchievementsSection({
  projects,
  achievements,
  futurePlans,
  locale,
  t,
}: PlansAchievementsSectionProps) {
  return (
    <section
      id="plans"
      aria-labelledby="plans-heading"
      className="editorial-reveal scroll-mt-28 border-b border-stone-200 dark:border-stone-800 py-12"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-400">
        {t.plansEyebrow}
      </p>
      <h2
        id="plans-heading"
        className="mt-1 font-serif text-3xl font-semibold text-stone-900 dark:text-stone-50"
      >
        {t.plansHeading}
      </h2>

      <div className="mt-6 space-y-6">
        <div>
          <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400">
            <Code2 className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            <span>{t.projectsSubheading}</span>
          </h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.id}
                className="editorial-card rounded-xl border border-stone-200 dark:border-stone-800 bg-white/90 dark:bg-stone-900/70 p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                    {project.title[locale]}
                  </h4>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={project.title[locale]}
                      className="shrink-0 rounded p-1 text-amber-800 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {project.description[locale]}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-stone-100 dark:bg-stone-800 px-2 py-0.5 font-mono text-[11px] text-stone-700 dark:text-stone-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="editorial-card rounded-xl border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/60 p-5">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400">
              <Award className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>{t.achievementsSubheading}</span>
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700 dark:text-stone-300">
              {achievements.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="editorial-card rounded-xl border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/60 p-5">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-stone-400">
              <Rocket className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>{t.futurePlansSubheading}</span>
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-700 dark:text-stone-300">
              {futurePlans.map((plan) => (
                <li key={plan}>• {plan}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
