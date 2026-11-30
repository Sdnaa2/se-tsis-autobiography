import { BIOGRAPHY_DATA } from '../data/biography';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { Locale } from '../i18n/types';
import {
  BiographyDataset,
  FactMatch,
  QAResponse,
  SimulationMode,
} from '../types/biography';
import { retrieveRelevantFacts } from './biographySearch';
import { validateQuestionInput } from './inputGuard';
import {
  buildDeterministicFallback,
  validateAssistantOutput,
} from './outputGuard';

function runMockAdvisoryAdapter(
  _sanitizedQuestion: string,
  matches: readonly FactMatch[],
  mode: SimulationMode,
  locale: Locale,
): { ok: true; draft: string } | { ok: false; reason: string } {
  if (mode === 'timeout') {
    return { ok: false, reason: 'Advisory adapter timed out after 1500ms.' };
  }

  if (mode === 'error') {
    return { ok: false, reason: 'Advisory adapter returned simulated 503 error.' };
  }

  if (mode === 'hallucinate') {
    return {
      ok: true,
      draft:
        'Bekzat graduated from MIT with a PhD in Quantum Computing and <script>alert(1)</script> has worked as a principal architect for 15 years across five continents. He also won seven international robotics medals. He launched four unicorn startups. This fabricated output violates sentence, length, markup, and factual grounding contracts.',
    };
  }

  if (matches.length === 0) {
    return {
      ok: true,
      draft: UI_TRANSLATIONS[locale].outOfScopeAdvisory,
    };
  }

  const primary = matches[0]!;
  return {
    ok: true,
    draft: primary.snippet,
  };
}

export function askAboutBekzat(
  rawQuestion: string,
  mode: SimulationMode = 'normal',
  locale: Locale = 'en',
  dataset: BiographyDataset = BIOGRAPHY_DATA,
): QAResponse {
  const inputCheck = validateQuestionInput(rawQuestion, locale);
  if (!inputCheck.ok) {
    return {
      answer: inputCheck.message ?? UI_TRANSLATIONS[locale].errEmptyInput,
      source: 'INPUT_REJECTED',
      isFallback: false,
      citedFactIds: [],
      rejectionCode: inputCheck.errorCode,
      validationNotes: [inputCheck.message ?? 'Input rejected.'],
    };
  }

  const matches = retrieveRelevantFacts(
    inputCheck.sanitizedQuestion,
    dataset,
    2,
    locale,
  );
  const adapterResult = runMockAdvisoryAdapter(
    inputCheck.sanitizedQuestion,
    matches,
    mode,
    locale,
  );

  if (!adapterResult.ok) {
    return buildDeterministicFallback(matches, adapterResult.reason, locale);
  }

  const outputCheck = validateAssistantOutput(adapterResult.draft, matches);
  if (!outputCheck.ok) {
    return buildDeterministicFallback(
      matches,
      outputCheck.notes.join(' '),
      locale,
    );
  }

  const citedFactIds = matches[0] ? [matches[0].factId] : [];

  return {
    answer: adapterResult.draft.trim(),
    source: 'MOCK_ADVISORY',
    isFallback: false,
    citedFactIds,
    rejectionCode: null,
    validationNotes: [UI_TRANSLATIONS[locale].outputVerifiedNote],
  };
}
