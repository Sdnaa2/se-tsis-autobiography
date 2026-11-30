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
      className="editorial-reveal scroll-mt-28 border-b border-stone-200 dark:border-stone-800 py-12"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-400">
        {t.coursesEyebrow}
      </p>
      <h2
        id="courses-heading"
        className="mt-1 font-serif text-3xl font-semibold text-stone-900 dark:text-stone-50"
      >
        {t.coursesHeading}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-700 dark:text-stone-300">
        {t.coursesSubtitle}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {courses.map((course) => (
          <article
            key={course.id}
            className="editorial-card rounded-xl border border-stone-200 dark:border-stone-800 bg-white/90 dark:bg-stone-900/70 p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                {course.code}
              </span>
            </div>
            <h3 className="mt-2 font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
              {course.name[locale]}
            </h3>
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
