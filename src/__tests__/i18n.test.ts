import { describe, expect, it } from 'vitest';
import { BIOGRAPHY_DATA } from '../data/biography';
import { LOCALE_OPTIONS, UI_TRANSLATIONS } from '../i18n/translations';
import { SUPPORTED_LOCALES } from '../i18n/types';

describe('4-language i18n parity & privacy invariants (Task #02 & #05)', () => {
  it('provides every UI translation key non-empty across kk, ru, en, and ja', () => {
    const enKeys = Object.keys(UI_TRANSLATIONS.en).sort();
    for (const locale of SUPPORTED_LOCALES) {
      const dict = UI_TRANSLATIONS[locale];
      expect(Object.keys(dict).sort()).toEqual(enKeys);

      for (const [key, value] of Object.entries(dict)) {
        if (Array.isArray(value)) {
          expect(value.length, `${locale}.${key} empty array`).toBeGreaterThan(0);
          for (const entry of value) {
            if (typeof entry === 'string') {
              expect(entry.trim().length, `${locale}.${key} blank item`).toBeGreaterThan(0);
            } else {
              expect(entry.value.trim().length).toBeGreaterThan(0);
              expect(entry.label.trim().length).toBeGreaterThan(0);
            }
          }
        } else if (typeof value === 'object' && value !== null) {
          for (const sub of Object.values(value as Record<string, string>)) {
            expect(sub.trim().length, `${locale}.${key} blank sub-field`).toBeGreaterThan(0);
          }
        } else {
          expect(
            (value as string).trim().length,
            `${locale}.${key} blank string`,
          ).toBeGreaterThan(0);
        }
      }
    }
  });

  it('populates every biography section cleanly across all 4 locales', () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(BIOGRAPHY_DATA.profile.fullName[locale].length).toBeGreaterThan(0);
      expect(BIOGRAPHY_DATA.profile.shortSummary[locale].length).toBeGreaterThan(20);
      expect(BIOGRAPHY_DATA.achievements[locale].length).toBeGreaterThanOrEqual(3);
      expect(BIOGRAPHY_DATA.futurePlans[locale].length).toBeGreaterThanOrEqual(3);
      expect(BIOGRAPHY_DATA.coreValues[locale].length).toBeGreaterThanOrEqual(3);

      for (const ms of BIOGRAPHY_DATA.milestones) {
        expect(ms.title[locale].length).toBeGreaterThan(0);
        expect(ms.summary[locale].length).toBeGreaterThan(10);
        expect(ms.details[locale].length).toBeGreaterThan(0);
      }

      for (const course of BIOGRAPHY_DATA.courses) {
        expect(course.name[locale].length).toBeGreaterThan(0);
        expect(course.focus[locale].length).toBeGreaterThan(10);
      }
    }
  });

  it('uses authentic Kazakh Cyrillic glyphs in kk and Japanese script in ja', () => {
    const kkBlob = JSON.stringify({
      ui: UI_TRANSLATIONS.kk,
      bio: BIOGRAPHY_DATA.profile.shortSummary.kk,
    });
    expect(/[әіңғүұқө]/i.test(kkBlob)).toBe(true);

    const jaBlob = JSON.stringify({
      ui: UI_TRANSLATIONS.ja,
      bio: BIOGRAPHY_DATA.profile.shortSummary.ja,
    });
    expect(/[\u3040-\u30ff\u4e00-\u9fff]/.test(jaBlob)).toBe(true);
  });

  it('contains zero private identifiers (IIN, phone numbers) or published academic grades (Slide 10)', () => {
    const serialized = JSON.stringify(BIOGRAPHY_DATA);
    expect(/\+7\s*\d{3}/.test(serialized)).toBe(false);
    expect(/\b\d{12}\b/.test(serialized)).toBe(false);
    expect(/\bGPA\b/i.test(serialized)).toBe(false);
    expect(/\b\d+\s*\/\s*(?:10|30|60|100)\b/.test(serialized)).toBe(false);
  });

  it('exposes all 4 supported locales in LOCALE_OPTIONS', () => {
    expect(LOCALE_OPTIONS.map((o) => o.code)).toEqual([...SUPPORTED_LOCALES]);
  });
});
