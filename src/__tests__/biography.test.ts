import { describe, expect, it } from 'vitest';
import { BIOGRAPHY_DATA } from '../data/biography';

describe('BIOGRAPHY_DATA immutability & schema (TC-01)', () => {
  it('deep-freezes profile, milestones, courses, projects, and nested arrays', () => {
    expect(Object.isFrozen(BIOGRAPHY_DATA)).toBe(true);
    expect(Object.isFrozen(BIOGRAPHY_DATA.profile)).toBe(true);
    expect(Object.isFrozen(BIOGRAPHY_DATA.milestones)).toBe(true);
    expect(Object.isFrozen(BIOGRAPHY_DATA.milestones[0])).toBe(true);
    expect(Object.isFrozen(BIOGRAPHY_DATA.milestones[0]?.details.en)).toBe(true);
    expect(Object.isFrozen(BIOGRAPHY_DATA.courses)).toBe(true);
    expect(Object.isFrozen(BIOGRAPHY_DATA.projects)).toBe(true);
  });

  it('throws TypeError in strict mode when attempting mutation', () => {
    expect(() => {
      (BIOGRAPHY_DATA.profile.fullName as { en: string }).en = 'Tampered';
    }).toThrow(TypeError);

    expect(() => {
      (BIOGRAPHY_DATA.milestones as unknown[]).push({ id: 'fake' });
    }).toThrow(TypeError);

    expect(() => {
      (BIOGRAPHY_DATA.courses as unknown[]).push({ id: 'fake-course' });
    }).toThrow(TypeError);
  });

  it('contains Bekzat’s verified profile facts and unique milestone & course IDs', () => {
    expect(BIOGRAPHY_DATA.profile.fullName.en).toBe('Kalenuly Bekzat');
    expect(BIOGRAPHY_DATA.profile.highSchool.en).toContain('NIS');
    expect(BIOGRAPHY_DATA.profile.university.en).toContain('KBTU');

    const msIds = BIOGRAPHY_DATA.milestones.map((m) => m.id);
    expect(new Set(msIds).size).toBe(msIds.length);

    const courseIds = BIOGRAPHY_DATA.courses.map((c) => c.id);
    expect(new Set(courseIds).size).toBe(courseIds.length);
    expect(BIOGRAPHY_DATA.courses.length).toBe(6);
  });
});
