import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Send,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { Locale, UITranslations } from '../i18n/types';
import { QAResponse, SimulationMode } from '../types/biography';
import { askAboutBekzat } from '../utils/bioAssistant';
import { MAX_QUESTION_LENGTH } from '../utils/inputGuard';

interface AskBekzatWidgetProps {
  locale: Locale;
  t: UITranslations;
}

export function AskBekzatWidget({ locale, t }: AskBekzatWidgetProps) {
  const [question, setQuestion] = useState('');
  const [mode, setMode] = useState<SimulationMode>('normal');
  const [response, setResponse] = useState<QAResponse | null>(null);

  const isOverLimit = question.length > MAX_QUESTION_LENGTH;

  const runQuery = (text: string, activeMode: SimulationMode) => {
    const result = askAboutBekzat(text, activeMode, locale);
    setResponse(result);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runQuery(question, mode);
  };

  return (
    <section
      id="ask-bekzat"
      aria-labelledby="qa-heading"
      className="editorial-reveal scroll-mt-28 border-b border-stone-200 dark:border-stone-800 py-12"
    >
      <div className="rounded-2xl border-2 border-dashed border-amber-400/80 dark:border-amber-700/70 bg-amber-50/50 dark:bg-stone-900/90 p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-900 dark:text-amber-400">
              <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.qaEyebrow}</span>
            </div>
            <h2
              id="qa-heading"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-50"
            >
              {t.qaHeading}
            </h2>
            <p className="mt-1 text-sm text-stone-700 dark:text-stone-300">
              {t.qaSubtitle}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="simulation-mode"
              className="font-mono text-[11px] uppercase tracking-wider text-stone-600 dark:text-stone-400"
            >
              {t.simulationModeLabel}
            </label>
            <select
              id="simulation-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as SimulationMode)}
              className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-3 py-1.5 text-xs font-medium text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              <option value="normal">{t.modeNormal}</option>
              <option value="timeout">{t.modeTimeout}</option>
              <option value="error">{t.modeError}</option>
              <option value="hallucinate">{t.modeHallucinate}</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {t.starterQuestions.map((starter) => (
            <button
              key={starter}
              type="button"
              onClick={() => {
                setQuestion(starter);
                runQuery(starter, mode);
              }}
              className="rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-3 py-1 text-left text-xs text-stone-700 dark:text-stone-300 hover:border-amber-600 dark:hover:border-amber-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-colors"
            >
              {starter}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="qa-question-input" className="sr-only">
              {t.qaInputLabel}
            </label>
            <input
              id="qa-question-input"
              type="text"
              value={question}
              maxLength={MAX_QUESTION_LENGTH + 25}
              aria-describedby="qa-char-count"
              aria-invalid={isOverLimit}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={t.qaInputPlaceholder}
              className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-4 py-2.5 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-500 dark:placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
            <div
              id="qa-char-count"
              className={`mt-1 flex justify-between font-mono text-[11px] ${
                isOverLimit
                  ? 'font-semibold text-red-700 dark:text-red-400'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              <span>
                {mode !== 'normal' ? `${t.qaActiveSimulationPrefix} ${mode}` : ''}
              </span>
              <span>
                {question.length}/{MAX_QUESTION_LENGTH} {t.qaCharsSuffix}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex h-[42px] items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 text-sm font-medium text-white hover:bg-stone-700 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 transition-colors"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{t.qaAskButton}</span>
          </button>
        </form>

        <div aria-live="polite" className="mt-5">
          {response && (
            <div
              data-testid="qa-response-card"
              className={`rounded-xl border p-4 ${
                response.source === 'INPUT_REJECTED'
                  ? 'border-red-300 dark:border-red-800 bg-red-50/90 dark:bg-red-950/40'
                  : response.isFallback
                    ? 'border-amber-400 dark:border-amber-700 bg-white dark:bg-stone-950'
                    : 'border-emerald-300 dark:border-emerald-800 bg-white dark:bg-stone-950'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  data-testid="qa-provenance-badge"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold"
                >
                  {response.source === 'INPUT_REJECTED' ? (
                    <>
                      <ShieldAlert className="h-4 w-4 text-red-600 dark:text-red-400" aria-hidden="true" />
                      <span className="text-red-700 dark:text-red-300">
                        {t.qaBadgeRejected} ({response.rejectionCode})
                      </span>
                    </>
                  ) : response.isFallback ? (
                    <>
                      <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span className="text-amber-900 dark:text-amber-300">
                        {t.qaBadgeFallback}
                      </span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-800 dark:text-emerald-300">
                        {t.qaBadgeAdvisory}
                      </span>
                    </>
                  )}
                </span>

                {response.citedFactIds.length > 0 && (
                  <span className="font-mono text-[11px] text-stone-600 dark:text-stone-400">
                    {t.qaCitedPrefix} {response.citedFactIds.join(', ')}
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                {response.answer}
              </p>

              {response.validationNotes.length > 0 && (
                <p className="mt-2 font-mono text-[11px] text-stone-600 dark:text-stone-400">
                  {t.qaBoundaryLogPrefix} {response.validationNotes.join(' ')}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
