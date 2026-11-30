import { describe, expect, it } from 'vitest';
import { FactMatch } from '../types/biography';
import {
  buildDeterministicFallback,
  countSentences,
  MAX_ANSWER_LENGTH,
  validateAssistantOutput,
} from '../utils/outputGuard';

const SAMPLE_MATCHES: FactMatch[] = [
  {
    factId: 'ms-02-nis-kyzylorda',
    title: 'NIS Kyzylorda',
    snippet: 'Bekzat attended NIS Kyzylorda.',
    score: 4,
  },
  {
    factId: 'profile-education',
    title: 'Education',
    snippet: 'Bekzat studies at KBTU.',
    score: 2,
  },
];

describe('outputGuard contract & multilingual fallback (F3, F4, AC-07)', () => {
  it('rejects empty advisory drafts', () => {
    expect(validateAssistantOutput('   ', SAMPLE_MATCHES).ok).toBe(false);
  });

  it('rejects drafts exceeding MAX_ANSWER_LENGTH (320 chars)', () => {
    const longDraft = 'Bekzat studied hard. '.repeat(20);
    expect(longDraft.length).toBeGreaterThan(MAX_ANSWER_LENGTH);
    const res = validateAssistantOutput(longDraft, SAMPLE_MATCHES);
    expect(res.ok).toBe(false);
    expect(res.notes.some((n) => n.includes('320'))).toBe(true);
  });

  it('rejects drafts exceeding 3 sentences in English or Japanese', () => {
    const fourEn = 'One fact. Two facts. Three facts. Four facts.';
    expect(validateAssistantOutput(fourEn, SAMPLE_MATCHES).ok).toBe(false);

    const fourJa = '一つ目です。二つ目です。三つ目です。四つ目です。';
    expect(countSentences(fourJa)).toBe(4);
    expect(validateAssistantOutput(fourJa, SAMPLE_MATCHES).ok).toBe(false);
  });

  it('rejects HTML markup and ungrounded entity claims when matches are empty', () => {
    expect(validateAssistantOutput('Hello <b>world</b>.', SAMPLE_MATCHES).ok).toBe(false);
    expect(validateAssistantOutput('Bekzat studies at KBTU.', []).ok).toBe(false);
    expect(validateAssistantOutput('Бекзат ҚБТУ-да оқиды.', []).ok).toBe(false);
  });

  it('buildDeterministicFallback cites only top match and safely truncates long snippets', () => {
    const longMatch: FactMatch[] = [
      {
        factId: 'ms-long',
        title: 'Long',
        snippet: 'x'.repeat(400),
        score: 3,
      },
      ...SAMPLE_MATCHES,
    ];
    const fallback = buildDeterministicFallback(longMatch, 'Simulated error', 'en');
    expect(fallback.isFallback).toBe(true);
    expect(fallback.answer.length).toBeLessThanOrEqual(MAX_ANSWER_LENGTH);
    expect(fallback.citedFactIds).toEqual(['ms-long']);
  });

  it('returns localized out-of-scope fallback messages for kk, ru, and ja', () => {
    expect(buildDeterministicFallback([], 'Timeout', 'kk').answer).toContain('өмірбаянында');
    expect(buildDeterministicFallback([], 'Timeout', 'ru').answer).toContain('биографии');
    expect(buildDeterministicFallback([], 'Timeout', 'ja').answer).toContain('経歴データ');
  });
});
