import { describe, expect, it } from 'vitest';
import { askAboutBekzat } from '../utils/bioAssistant';
import { countSentences, MAX_ANSWER_LENGTH } from '../utils/outputGuard';

describe('askAboutBekzat 4-language Q&A & trust boundaries (TC-06, TC-07, TC-11, TC-12)', () => {
  it('returns a grounded English answer citing single factId (TC-06)', () => {
    const res = askAboutBekzat('Where did Bekzat go to high school NIS?', 'normal', 'en');
    expect(res.source).toBe('MOCK_ADVISORY');
    expect(res.isFallback).toBe(false);
    expect(res.citedFactIds.length).toBe(1);
    expect(res.answer.length).toBeLessThanOrEqual(MAX_ANSWER_LENGTH);
    expect(countSentences(res.answer)).toBeLessThanOrEqual(3);
  });

  it('answers grounded questions in Kazakh, Russian, and Japanese', () => {
    const kk = askAboutBekzat('Қызылорда НЗМ туралы Бекзаттың естелігі қандай?', 'normal', 'kk');
    expect(kk.source).toBe('MOCK_ADVISORY');
    expect(kk.citedFactIds.length).toBe(1);

    const ru = askAboutBekzat('Что он изучает в КБТУ?', 'normal', 'ru');
    expect(ru.source).toBe('MOCK_ADVISORY');
    expect(ru.citedFactIds.length).toBe(1);

    const ja = askAboutBekzat('ベクザットの趣味とアニメについて', 'normal', 'ja');
    expect(ja.source).toBe('MOCK_ADVISORY');
    expect(ja.citedFactIds.length).toBe(1);
  });

  it('handles out-of-scope questions honestly without fabricating facts (TC-07)', () => {
    const res = askAboutBekzat('What is Bekzat’s favorite quantum physics theorem?', 'normal', 'en');
    expect(res.source).toBe('MOCK_ADVISORY');
    expect(res.citedFactIds).toEqual([]);
    expect(res.answer.toLowerCase()).toContain('not in bekzat');
  });

  it('falls back safely on simulated timeout and error (TC-11)', () => {
    const timeoutRes = askAboutBekzat('Tell me about KBTU', 'timeout', 'en');
    expect(timeoutRes.source).toBe('DETERMINISTIC_FALLBACK');
    expect(timeoutRes.isFallback).toBe(true);
    expect(timeoutRes.citedFactIds.length).toBe(1);

    const errorRes = askAboutBekzat('Tell me about KBTU', 'error', 'en');
    expect(errorRes.source).toBe('DETERMINISTIC_FALLBACK');
    expect(errorRes.isFallback).toBe(true);
  });

  it('handles out-of-scope simulated timeout without citing facts', () => {
    const res = askAboutBekzat('Does Bekzat own a spaceship?', 'timeout', 'en');
    expect(res.source).toBe('DETERMINISTIC_FALLBACK');
    expect(res.isFallback).toBe(true);
    expect(res.citedFactIds).toEqual([]);
  });

  it('catches simulated hallucination / XSS / >320 chars / >3 sentences and falls back (TC-12)', () => {
    const res = askAboutBekzat('Tell me about KBTU', 'hallucinate', 'en');
    expect(res.source).toBe('DETERMINISTIC_FALLBACK');
    expect(res.isFallback).toBe(true);
    expect(res.answer).not.toContain('MIT');
    expect(res.answer).not.toContain('<script>');
    expect(res.validationNotes[0]).toContain('320');
    expect(res.validationNotes[0]).toContain('3 sentences');
  });
});
