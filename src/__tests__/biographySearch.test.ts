import { describe, expect, it } from 'vitest';
import { BIOGRAPHY_DATA } from '../data/biography';
import { retrieveRelevantFacts } from '../utils/biographySearch';

describe('retrieveRelevantFacts multilingual Unicode/CJK & word-boundary search', () => {
  it('avoids false-positive substring matches like "car" -> "career"', () => {
    expect(retrieveRelevantFacts('Does Bekzat own a car?', BIOGRAPHY_DATA, 3, 'en')).toEqual([]);
    expect(retrieveRelevantFacts('What is Bekzat’s favorite art?', BIOGRAPHY_DATA, 3, 'en')).toEqual([]);
  });

  it('matches stemmed/inflected English queries accurately', () => {
    const compMatches = retrieveRelevantFacts(
      'Where did Bekzat grow up and start with computers?',
      BIOGRAPHY_DATA,
      3,
      'en',
    );
    expect(compMatches.some((m) => m.factId === 'ms-01-kyzylorda-spark')).toBe(true);

    const hobbyMatches = retrieveRelevantFacts(
      'What are his hobbies and motto?',
      BIOGRAPHY_DATA,
      3,
      'en',
    );
    expect(hobbyMatches[0]?.factId).toBe('profile-interests-quote');
  });

  it('matches Kazakh Cyrillic queries (ҚБТУ, Қызылорда НЗМ)', () => {
    const kkMatches = retrieveRelevantFacts(
      'Қызылорда НЗМ туралы Бекзаттың естелігі қандай?',
      BIOGRAPHY_DATA,
      3,
      'kk',
    );
    expect(kkMatches.length).toBeGreaterThan(0);
    expect(kkMatches.some((m) => m.factId === 'ms-02-nis-kyzylorda')).toBe(true);
  });

  it('matches Russian Cyrillic queries (КБТУ, НИШ Кызылорда)', () => {
    const ruMatches = retrieveRelevantFacts(
      'Что Бекзат изучает в КБТУ?',
      BIOGRAPHY_DATA,
      3,
      'ru',
    );
    expect(ruMatches.length).toBeGreaterThan(0);
    expect(ruMatches.some((m) => m.snippet.includes('КБТУ'))).toBe(true);
  });

  it('matches Japanese CJK queries (アニメ, 音楽, クズロルダ)', () => {
    const jaMatches = retrieveRelevantFacts(
      'ベクザットの趣味のアニメと音楽について教えて',
      BIOGRAPHY_DATA,
      3,
      'ja',
    );
    expect(jaMatches.length).toBeGreaterThan(0);
    expect(jaMatches.some((m) => m.snippet.includes('アニメ'))).toBe(true);
  });

  it('retrieves KBTU coursework facts like openEuler / CSCI 1209', () => {
    const matches = retrieveRelevantFacts('Tell me about openEuler Linux course', BIOGRAPHY_DATA, 3, 'en');
    expect(matches.some((m) => m.factId === 'course-os' || m.factId === 'ms-04-se-systems-practice')).toBe(true);
  });

  it('returns empty array for stop-word input and respects limit', () => {
    expect(retrieveRelevantFacts('what is he in the to ???', BIOGRAPHY_DATA, 3, 'en')).toEqual([]);
    const limited = retrieveRelevantFacts('KBTU NIS Kyzylorda anime', BIOGRAPHY_DATA, 2, 'en');
    expect(limited.length).toBeLessThanOrEqual(2);
    if (limited.length === 2) {
      expect(limited[0]!.score).toBeGreaterThanOrEqual(limited[1]!.score);
    }
  });
});
