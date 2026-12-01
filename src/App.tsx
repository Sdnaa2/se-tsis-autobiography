import { useEffect } from 'react';
import { BIOGRAPHY_DATA } from './data/biography';
import { useLanguage } from './hooks/useLanguage';
import { PageRoute, useRoute } from './hooks/useRoute';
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

function routePageLabel(route: PageRoute, t: (typeof UI_TRANSLATIONS)['en']): string | null {
  if (route === 'journey') return t.navJourney;
  if (route === 'portfolio') return t.navPortfolio;
  if (route === 'qa') return t.navQAPrivacy;
  return null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale } = useLanguage();
  const { route, navigate } = useRoute();
  const t = UI_TRANSLATIONS[locale];

  useEffect(() => {
    const label = routePageLabel(route, t);
    document.title = label ? `${label} — ${t.pageTitle}` : t.pageTitle;
  }, [route, t]);

  return (
    <ErrorBoundary locale={locale}>
      <div className="studio-backdrop min-h-screen flex flex-col">
        <Header
          fullName={BIOGRAPHY_DATA.profile.fullName[locale]}
          theme={theme}
          locale={locale}
          route={route}
          t={t}
          onToggleTheme={toggleTheme}
          onSelectLocale={setLocale}
          onNavigate={navigate}
        />

        <main
          id="main-content"
          key={`${route}-${locale}`}
          className="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6"
        >
          {route === 'home' && (
            <HeroBio
              profile={BIOGRAPHY_DATA.profile}
              coreValues={BIOGRAPHY_DATA.coreValues[locale]}
              locale={locale}
              t={t}
              onNavigate={navigate}
            />
          )}

          {route === 'journey' && (
            <TimelineSection
              milestones={BIOGRAPHY_DATA.milestones}
              locale={locale}
              t={t}
            />
          )}

          {route === 'portfolio' && (
            <>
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
            </>
          )}

          {route === 'qa' && (
            <>
              <AskBekzatWidget locale={locale} t={t} />
              <PrivacyStatementSection t={t} />
            </>
          )}
        </main>

        <Footer t={t} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
