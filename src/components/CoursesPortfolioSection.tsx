import { BookMarked } from 'lucide-react';
import { Locale, UITranslations } from '../i18n/types';
import { CourseItem } from '../types/biography';

interface CoursesPortfolioSectionProps {
  courses: readonly CourseItem[];
  locale: Locale;
  t: UITranslations;
}

export function CoursesPortfolioSection({
  courses,
  locale,
  t,
}: CoursesPortfolioSectionProps) {
  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="editorial-reveal border-b border-stone-200 dark:border-stone-800 pb-12 pt-10"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-400">
        {t.coursesEyebrow}
      </p>
      <h1
        id="courses-heading"
        className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-50"
      >
        {t.coursesHeading}
      </h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-700 dark:text-stone-300">
        {t.coursesSubtitle}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {courses.map((course) => (
          <article
            key={course.id}
            className="editorial-card rounded-2xl border border-stone-200 dark:border-stone-800 border-t-2 border-t-amber-500/70 bg-white/90 dark:bg-stone-900/75 p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/50 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-900 dark:text-amber-300">
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                {course.code}
              </span>
            </div>
            <h2 className="mt-2.5 font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
              {course.name[locale]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              {course.focus[locale]}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {course.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-stone-100 dark:bg-stone-800 px-2 py-0.5 font-mono text-[11px] text-stone-700 dark:text-stone-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
