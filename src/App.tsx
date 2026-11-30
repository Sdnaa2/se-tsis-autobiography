import { BIOGRAPHY_DATA } from './data/biography';
import { useLanguage } from './hooks/useLanguage';
import { useTheme } from './hooks/useTheme';
import { UI_TRANSLATIONS } from './i18n/translations';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HeroBio } from './components/HeroBio';
import { TimelineSection } from './components/TimelineSection';
import { CoursesPortfolioSection } from './components/CoursesPortfolioSection';
import { PlansAchievementsSection } from './components/PlansAchievementsSection';
import { AskBekzatWidget } from './components/AskBekzatWidget';
import { PrivacyStatementSection } from './components/PrivacyStatementSection';
import { Footer } from './components/Footer';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale } = useLanguage();
  const t = UI_TRANSLATIONS[locale];

  return (
    <ErrorBoundary locale={locale}>
      <div className="min-h-screen flex flex-col">
        <Header
          fullName={BIOGRAPHY_DATA.profile.fullName[locale]}
          theme={theme}
          locale={locale}
          t={t}
          onToggleTheme={toggleTheme}
          onSelectLocale={setLocale}
        />

        <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6">
          <HeroBio
            profile={BIOGRAPHY_DATA.profile}
            coreValues={BIOGRAPHY_DATA.coreValues[locale]}
            locale={locale}
            t={t}
          />
          <TimelineSection
            milestones={BIOGRAPHY_DATA.milestones}
            locale={locale}
            t={t}
          />
          <CoursesPortfolioSection
            courses={BIOGRAPHY_DATA.courses}
            locale={locale}
            t={t}
          />
          <PlansAchievementsSection
            projects={BIOGRAPHY_DATA.projects}
            achievements={BIOGRAPHY_DATA.achievements[locale]}
            futurePlans={BIOGRAPHY_DATA.futurePlans[locale]}
            locale={locale}
            t={t}
          />
          <AskBekzatWidget locale={locale} t={t} />
          <PrivacyStatementSection t={t} />
        </main>

        <Footer t={t} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
