export type Locale = 'en' | 'ru' | 'kk' | 'ja';

export const SUPPORTED_LOCALES: readonly Locale[] = ['kk', 'ru', 'en', 'ja'];

export type LocalizedText = Readonly<Record<Locale, string>>;

export type LocalizedList = Readonly<Record<Locale, readonly string[]>>;

export interface LocaleOption {
  readonly code: Locale;
  readonly shortLabel: string;
  readonly nativeLabel: string;
}

export interface StatTile {
  readonly value: string;
  readonly label: string;
}

export interface ExploreCardCopy {
  readonly title: string;
  readonly subtitle: string;
  readonly cta: string;
}

export interface UITranslations {
  readonly pageTitle: string;
  readonly skipToContent: string;
  readonly primaryNavLabel: string;
  readonly languageGroupLabel: string;
  readonly navHome: string;
  readonly navJourney: string;
  readonly navPortfolio: string;
  readonly navQAPrivacy: string;
  readonly themeDarkLabel: string;
  readonly themeLightLabel: string;
  readonly switchToDarkAria: string;
  readonly switchToLightAria: string;
  readonly heroBadge: string;
  readonly avatarAriaLabel: string;
  readonly quickStats: readonly StatTile[];
  readonly exploreHeading: string;
  readonly exploreJourney: ExploreCardCopy;
  readonly explorePortfolio: ExploreCardCopy;
  readonly exploreQA: ExploreCardCopy;
  readonly languagesHeading: string;
  readonly focusLabel: string;
  readonly interestsHeading: string;
  readonly timelineEyebrow: string;
  readonly timelineHeading: string;
  readonly sortAsc: string;
  readonly sortDesc: string;
  readonly filterGroupLabel: string;
  readonly filterAll: string;
  readonly filterEducation: string;
  readonly filterTechnical: string;
  readonly filterPersonal: string;
  readonly showNotes: string;
  readonly hideNotes: string;
  readonly coursesEyebrow: string;
  readonly coursesHeading: string;
  readonly coursesSubtitle: string;
  readonly plansEyebrow: string;
  readonly plansHeading: string;
  readonly projectsSubheading: string;
  readonly achievementsSubheading: string;
  readonly futurePlansSubheading: string;
  readonly qaEyebrow: string;
  readonly qaHeading: string;
  readonly qaSubtitle: string;
  readonly simulationModeLabel: string;
  readonly modeNormal: string;
  readonly modeTimeout: string;
  readonly modeError: string;
  readonly modeHallucinate: string;
  readonly starterQuestions: readonly string[];
  readonly qaInputLabel: string;
  readonly qaInputPlaceholder: string;
  readonly qaAskButton: string;
  readonly qaActiveSimulationPrefix: string;
  readonly qaCharsSuffix: string;
  readonly qaBadgeRejected: string;
  readonly qaBadgeFallback: string;
  readonly qaBadgeAdvisory: string;
  readonly qaCitedPrefix: string;
  readonly qaBoundaryLogPrefix: string;
  readonly privacyEyebrow: string;
  readonly privacyHeading: string;
  readonly privacyPublishedTitle: string;
  readonly privacyOmittedTitle: string;
  readonly privacyPublishedPoints: readonly string[];
  readonly privacyOmittedPoints: readonly string[];
  readonly privacyStorageNote: string;
  readonly footerLeft: string;
  readonly footerRight: string;
  readonly errorBoundaryTitle: string;
  readonly errorBoundaryBody: string;
  readonly errorBoundaryReload: string;
  readonly errEmptyInput: string;
  readonly errTooLong: string;
  readonly errPromptInjection: string;
  readonly outOfScopeAdvisory: string;
  readonly outOfScopeFallback: string;
  readonly outputVerifiedNote: string;
}
