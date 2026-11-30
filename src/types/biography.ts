import { LocalizedList, LocalizedText } from '../i18n/types';

export type MilestoneCategory = 'education' | 'technical' | 'personal';

export type SortDirection = 'asc' | 'desc';

export type SimulationMode = 'normal' | 'timeout' | 'error' | 'hallucinate';

export type AnswerSource =
  | 'MOCK_ADVISORY'
  | 'DETERMINISTIC_FALLBACK'
  | 'INPUT_REJECTED';

export type InputErrorCode =
  | 'EMPTY_INPUT'
  | 'INPUT_TOO_LONG'
  | 'PROMPT_INJECTION_BLOCKED';

export interface EditableSlot {
  readonly value: LocalizedText;
  readonly isEditablePlaceholder: boolean;
  readonly editHint: string;
}

export interface ContactLink {
  readonly label: LocalizedText;
  readonly href: string;
  readonly isEditablePlaceholder: boolean;
}

export interface BiographyProfile {
  readonly fullName: LocalizedText;
  readonly headline: LocalizedText;
  readonly location: LocalizedText;
  readonly hometown: LocalizedText;
  readonly university: LocalizedText;
  readonly program: LocalizedText;
  readonly highSchool: LocalizedText;
  readonly languages: LocalizedList;
  readonly careerFocus: LocalizedText;
  readonly shortSummary: LocalizedText;
  readonly interests: LocalizedList;
  readonly personalQuote: EditableSlot;
  readonly contactLinks: readonly ContactLink[];
}

export interface TimelineMilestone {
  readonly id: string;
  readonly period: LocalizedText;
  readonly sortOrder: number;
  readonly title: LocalizedText;
  readonly institutionOrPlace: LocalizedText;
  readonly category: MilestoneCategory;
  readonly summary: LocalizedText;
  readonly details: LocalizedList;
  readonly tags: LocalizedList;
  readonly isEditablePlaceholder: boolean;
}

export interface CourseItem {
  readonly id: string;
  readonly code: string;
  readonly name: LocalizedText;
  readonly focus: LocalizedText;
  readonly tags: readonly string[];
}

export interface ProjectItem {
  readonly id: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly stack: readonly string[];
  readonly link?: string;
}

export interface BiographyDataset {
  readonly profile: BiographyProfile;
  readonly milestones: readonly TimelineMilestone[];
  readonly courses: readonly CourseItem[];
  readonly projects: readonly ProjectItem[];
  readonly achievements: LocalizedList;
  readonly futurePlans: LocalizedList;
  readonly coreValues: LocalizedList;
}

export interface InputValidationResult {
  readonly ok: boolean;
  readonly sanitizedQuestion: string;
  readonly errorCode: InputErrorCode | null;
  readonly message: string | null;
}

export interface FactMatch {
  readonly factId: string;
  readonly title: string;
  readonly snippet: string;
  readonly score: number;
}

export interface QAResponse {
  readonly answer: string;
  readonly source: AnswerSource;
  readonly isFallback: boolean;
  readonly citedFactIds: readonly string[];
  readonly rejectionCode: InputErrorCode | null;
  readonly validationNotes: readonly string[];
}
