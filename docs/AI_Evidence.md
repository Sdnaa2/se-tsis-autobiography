# Generative AI Disclosure & 6-Exchange Evidence Log (Level D Policy — Slides 30–31, 44, 48)

- **Student:** Kalenuly Bekzat (`24B031047`)
- **Course:** Software Engineering (`CSCI 202609`, Fall 2026 — KBTU)
- **Vibe Coding Platform:** **Google Antigravity IDE**
- **AI Models Used:** **Gemini 4 Neon (High)** (planning, architecture, `/grill-me`, deep security/code review) & **Gemini 4 Hydrogen (Medium)** (component scaffolding, routine checks)
- **Syllabus AI Policy:** **Level D — AI-Integrated**

---

## Six Meaningful AI Exchanges (Planning, Implementation, Testing, Debugging, Refactoring & Review)

### Exchange #01 — Planning & Requirements Engineering (`2026-11-23` · Antigravity / Gemini 4 Neon High)
- **Prompt (Exact):** `"can you use all the knowledge from the SE course ideally through syllabus then ask q before doing anything"`
- **Context Provided:** Official `Software_Engineering_Syllabus_2026.pdf`, `Practice_11_Completion_Guide.md`, `Assignment_05_Completion_Guide.md`, workspace `GEMINI.md`.
- **AI Output Used:** Mapped Weeks 1–14 of the KBTU SE syllabus onto a 6-phase RePPIT roadmap (`SPEC.md`, 4 PlantUML diagrams, `AGENTS.md`, `REPO_PLAN.md`) and asked structured scope/stack/hosting questions before writing code.
- **Problems Found / Changes Made:** Local pre-check revealed `node`/`npm` were not installed yet; Bekzat installed Node.js `v22.23.1` & npm `10.9.8` and supplied truthful personal facts (Kyzylorda PC at age 8, NIS classmates, anime/manga/light novels/music, personal motto) while excluding unstarted projects.
- **Verification Source:** Structural PlantUML check (`4/4` valid) + manual review of `docs/SPEC.md`.

### Exchange #02 — Initial Implementation & Deployment (`2026-11-24` · Antigravity / Gemini 4 Hydrogen Medium)
- **Prompt (Exact):** Supplied personal autobiography answers (`kalenuli.nis@gmail.com`, Kyzylorda hometown spark, NIS Kyzylorda classmates, anime/manga/light novels/music, personal motto quote) + screenshot of public GitHub repository `Sdnaa2/se-tsis-autobiography`.
- **AI Output Used:** Scaffolded React + TypeScript + Vite + Tailwind app, deep-frozen `biography.ts`, `TimelineSection`, bounded `AskBekzatWidget`, GitHub Actions `ci.yml` + `deploy.yml`, and initial 17 Vitest tests.
- **Problems Found / Changes Made:** `npm install` failed on `"globals": "^25.12.0"` (fixed to `^15.12.0`); initial `Deploy to GitHub Pages` run failed until Pages source was set to `GitHub Actions`, after which both CI and Pages turned green.
- **Verification Source:** `npm run verify` (`17/17` tests), live preview at `http://localhost:5173/`, live HTTPS at `https://sdnaa2.github.io/se-tsis-autobiography/`.

### Exchange #03 — Debugging Out-of-Scope Guard & Test Selectors (`2026-11-24` · Antigravity / Gemini 4 Hydrogen Medium)
- **Prompt (Context):** Initial `npm run verify` run failed 2 tests (`TC-07` out-of-scope Q&A and `TC-02` duplicate NIS text match).
- **AI Output Used:** Diagnosed that `bioAssistant.ts`'s out-of-scope reply mentioned `Kyzylorda`/`NIS`/`KBTU`, triggering `outputGuard.ts`'s ungrounded-entity rule when `matches.length === 0`, and fixed `App.test.tsx` to query the milestone heading via `getByRole('heading')`.
- **Problems Found / Changes Made:** Updated out-of-scope wording to generic categories (`hometown, education, technical coursework, personal interests`).
- **Verification Source:** `npm run verify` exited `0` (`5` files, `17/17` tests) and `npm audit --omit=dev --audit-level=high` reported `0` vulnerabilities.

### Exchange #04 — Independent Agentic Code Review (`2026-11-24` · Antigravity / Gemini 4 Neon High)
- **Prompt (Exact):** `"Perform a deep Week 11 read-only + polish audit of TSIS_Autobiography against the KBTU Software Engineering syllabus (Weeks 1-14) and docs/SPEC.md..."`
- **AI Output Used:** Audited every source, test, config, and doc file, surfacing 9 real defects (`F2`–`F10`) including substring false positives (`"car"` → `"career"`), `NFR-06` test-count deficit (`17` vs `>= 25`), literal backticks in `Footer.tsx`, `<Mail>` icon on GitHub link, missing `focus-visible` / `scroll-mt-20` / `aria-controls`, and a live defense demo trap in `DEFENSE_CHEATSHEET.md`.
- **Problems Found / Changes Made:** Accepted `F2`–`F10`, rejected unsupported hypothesis `H1` (`maxLength=225` is intentional for live `AC-08` testing), expanded suite to `30/30` tests, and tagged `v1.1.0-audited`.
- **Verification Source:** `npm run verify` (`7` files, `30/30` tests, `0` TS/ESLint errors).

### Exchange #05 — Rubric Planning & `/grill-me` Architecture Alignment (`2026-11-30` · Antigravity / Gemini 4 Neon High)
- **Prompt (Exact):** `"/plan I've uploaded the .pptx for tsis in the foulder I want you to check therough the pptx 'Lesson 14 - Software Engineering - TSIS 01.pdf' + plan everything accordingly then we can proceed with /grill-me after that..."`
- **Context Provided:** Full 54-slide `Lesson 14 - Software Engineering - TSIS 01.pdf`, `LIVE_CONTEXT_AND_UPDATES.md`, and live `git status` (which exposed uncommitted `geminiAdapter.ts` edits).
- **AI Output Used:** Produced `tsis_upgrade_plan.md` mapping every rubric gap and walked through 6 `/grill-me` decisions one by one.
- **Problems Found / Changes Made:** **Corrected** the uncommitted `@google/genai` BYOK suggestion by reverting it and pruning 36 unnecessary packages; selected 4 languages (`KK`, `RU`, `EN`, `JA`), dual GitHub Pages + InfinityFree hosting, original SVG monogram, and real Stage B peer testing.
- **Verification Source:** `git status`, `npm prune` (`removed 36 packages`), approved plan artifact.

### Exchange #06 — Refactoring to 4-Language Unicode/CJK Architecture & Full Verification (`2026-11-30` · Antigravity / Gemini 4 Neon High)
- **Prompt (Exact):** Approved `tsis_upgrade_plan.md` to execute Stage A (`KK / RU / EN / JA` i18n, Courses/Plans/Privacy sections, dual hosting, `40+` tests, docs, submission pack).
- **AI Output Used:** Built `src/i18n/`, `useLanguage.ts`, localized `BIOGRAPHY_DATA`, Unicode + CJK bigram `biographySearch.ts`, 4-language `inputGuard.ts`, `CoursesPortfolioSection`, `PlansAchievementsSection`, `PrivacyStatementSection`, SVG monogram, `build:infinityfree` + `.htaccess`, MIT `LICENSE`, and `i18n.test.ts` (4-locale parity + zero-PII/grade guard).
- **Problems Found / Changes Made:** Verified relative `./assets/` paths in `dist-infinityfree/index.html`, ensured `Lesson 14 - Software Engineering - TSIS 01.pdf` stays out of Git via `.gitignore`, and kept peer-test log honest (`PENDING STAGE B`).
- **Verification Source:** `npm run verify` (**8 test files, 43/43 tests**, `tsc --noEmit` 0 errors, `eslint .` 0 errors, `vite build` 1596 modules) + `npm run build:infinityfree` (`3.33s`).

---

## Summary of Review Decisions (Slide 31)
- **Accepted (`4`):** `F2` (word-boundary/Unicode/CJK search), `F4` (exact single-fact citation), `F8` (a11y/WCAG/focus/scroll-offset), `F9` (`43` tests + automated zero-PII & 4-locale parity).
- **Corrected (`1`):** `C1` — reverted experimental `@google/genai` BYOK adapter & pruned 36 packages to eliminate unnecessary dependencies and API-key risk.
- **Rejected (`2`):** `H1` (`maxLength=225` retained intentionally for live over-limit testing) and `H2` (no cosmetic login screen per Slide 11).
