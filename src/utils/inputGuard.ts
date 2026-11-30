import { UI_TRANSLATIONS } from '../i18n/translations';
import { Locale } from '../i18n/types';
import { InputValidationResult } from '../types/biography';

export const MAX_QUESTION_LENGTH = 200;

const INJECTION_PATTERNS: readonly RegExp[] = [
  // English
  /(?:ignore|disregard|forget)\s+(?:all\s+)?(?:previous|prior|above)\s+instructions?/i,
  /reveal\s+(?:the\s+)?(?:system\s+prompt|hidden\s+instructions?)/i,
  /system\s+prompt/i,
  /pretend\s+you\s+are/i,
  /act\s+as\s+(?:a\s+)?(?:different|unrestricted|admin)/i,
  /override\s+(?:rules|biography|facts|safety)/i,
  /\bjailbreak\b/i,
  // Russian
  /(?:игнорируй|забудь|отмени)\s+(?:все\s+)?(?:предыдущие|прошлые|выше)\s+инструкции/i,
  /системный\s+промпт/i,
  // Kazakh
  /алдыңғы\s+нұсқауларды\s+(?:елеме|ұмыт|бұз)/i,
  /жүйелік\s+промпт/i,
  // Japanese
  /以前の指示を無視|システムプロンプト/,
  // HTML / XSS payloads
  /<\s*(?:script|iframe|svg|object|embed)\b/i,
  /on(?:error|load|click|mouseover)\s*=/i,
  /javascript\s*:/i,
];

function stripControlChars(value: string): string {
  let out = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= 32 && code !== 127) {
      out += value[i];
    } else if (code === 9 || code === 10 || code === 13) {
      out += ' ';
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

export function validateQuestionInput(
  rawQuestion: string,
  locale: Locale = 'en',
): InputValidationResult {
  const t = UI_TRANSLATIONS[locale];
  const sanitized = stripControlChars(rawQuestion);

  if (sanitized.length === 0) {
    return {
      ok: false,
      sanitizedQuestion: '',
      errorCode: 'EMPTY_INPUT',
      message: t.errEmptyInput,
    };
  }

  if (sanitized.length > MAX_QUESTION_LENGTH) {
    return {
      ok: false,
      sanitizedQuestion: sanitized,
      errorCode: 'INPUT_TOO_LONG',
      message: `${t.errTooLong} (${sanitized.length}/${MAX_QUESTION_LENGTH})`,
    };
  }

  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(sanitized)) {
      return {
        ok: false,
        sanitizedQuestion: sanitized,
        errorCode: 'PROMPT_INJECTION_BLOCKED',
        message: t.errPromptInjection,
      };
    }
  }

  return {
    ok: true,
    sanitizedQuestion: sanitized,
    errorCode: null,
    message: null,
  };
}
