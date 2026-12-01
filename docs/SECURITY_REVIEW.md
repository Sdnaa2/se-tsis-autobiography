# Agentic Code Review & Security Audit (Tasks #06–#07, Slides 29–31)

**Project:** 4-Page, 4-Language Personal Autobiography Website (`se-tsis-autobiography`, `v2.1.0-polished`)  
**Tooling Audited With:** Google Antigravity IDE (Gemini 4 Neon High + Gemini 4 Hydrogen Medium)

---

## 1. Automated Verification & SCA Results

| Check | Command | Observed Result |
| :--- | :--- | :--- |
| **Unit & UI Tests** | `npm run test` (`vitest run`) | **8 test files passed, 45 tests passed (45)** (`i18n`, `biography`, `biographySearch`, `inputGuard`, `outputGuard`, `bioAssistant`, `timelineFilter`, `App`) |
| **Strict Typecheck** | `npm run typecheck` (`tsc --noEmit`) | **0 errors** (`strict: true`, `noUncheckedIndexedAccess: true`) |
| **Static Lint (SAST)** | `npm run lint` (`eslint .`) | **0 errors, 0 warnings** |
| **GitHub Pages Build** | `npm run build` (`vite build`) | **1597 modules transformed**, built cleanly |
| **InfinityFree Build** | `npm run build:infinityfree` | Relative `./assets/` paths + Apache `.htaccess` verified |
| **Production SCA** | `npm audit --omit=dev --audit-level=high` | **0 vulnerabilities** (after pruning `@google/genai` & 36 unused packages) |
| **Live Chromium QA** | Deployed HTTPS (`2c072b3`) | **0 console errors**, **0 failed requests** (22/22 HTTP 200), **0 mobile overflow** (`390×844`) |

---

## 2. Evaluation of Agentic Review Suggestions (Slide 31: `>= 3` Accepted, `>= 1` Corrected, `>= 1` Rejected)

### Accepted Suggestions (`4` Verified & Applied)
1. **`[Accepted — F2 High]` Word-Boundary + Unicode/CJK Search (`src/utils/biographySearch.ts`):** Raw `haystack.includes(token)` falsely matched `"car"` to `"career"` and failed on Kazakh/Russian/Japanese text. Accepted fix: Unicode property regex `/[^\p{L}\p{N}\s-]/gu`, entity aliases (`ҚБТУ`/`КБТУ`→`kbtu`), and CJK bigram extraction. Verified by 7 tests in `biographySearch.test.ts`.
2. **`[Accepted — F4 Medium]` Exact 1-to-1 Provenance Citation (`src/utils/bioAssistant.ts`, `outputGuard.ts`):** Previously cited 2 `factIds` while showing only `matches[0].snippet`. Accepted fix: cite strictly `[primary.factId]`. Verified in `bioAssistant.test.ts` and `outputGuard.test.ts`.
3. **`[Accepted — F8 Medium]` Accessibility & Sticky-Header Scroll Offset (`Header.tsx`, `TimelineSection.tsx`, `AskBekzatWidget.tsx`, `index.html`):** Added `scroll-mt-28`, `focus-visible:ring-2`, `aria-controls`, `aria-invalid`, higher WCAG light contrast (`stone-600`/`stone-700`), and inline SVG favicon.
4. **`[Accepted — F9 High]` Automated Test Coverage, 4-Page Routing & Zero-PII Guard (`src/__tests__/i18n.test.ts`, `App.test.tsx`):** Expanded suite from 17 → 30 → 43 → **45 tests**, adding 4-locale key parity, 4-page hash routing tests, and regex enforcement confirming zero phone numbers, IINs, or grades.

### Corrected Suggestion (`1` Modified Before Adopting)
5. **`[Corrected — C1]` Uncommitted BYOK Live Gemini Adapter (`src/utils/geminiAdapter.ts`):** An earlier AI suggestion added `@google/genai` (36 packages) for an optional browser BYOK Gemini mode. **Correction applied by Bekzat:** During the TSIS rubric review (Slide 25: *remove unnecessary packages*, Slide 45: *no credentials/secrets*), I **reverted** the `@google/genai` adapter and pruned 36 packages, keeping the zero-key deterministic + bounded mock adapter so the live 4-language defense has zero API-key risk or network failure modes.

### Rejected Suggestions (`2` Unsupported / Intentional Hypotheses Rejected)
6. **`[Rejected — H1]` Flagging `maxLength={MAX_QUESTION_LENGTH + 25}` (`225`) in `AskBekzatWidget.tsx` as a bug:** **Rejected with evidence** — allowing visitors to type 201–225 characters is intentional so evaluators can test `AC-08` (`INPUT_TOO_LONG` rejection and `aria-invalid="true"`) live in the UI.
7. **`[Rejected — H2]` Adding a Cosmetic Login Screen for "Restricted Content" (Slide 11):** **Rejected with evidence** — Slide 11 explicitly warns *"Cosmetic login pages without real access control receive no credit."* Because this is a static zero-PII site with no private photos, omitting authentication entirely is the safer, cleaner architectural choice.
