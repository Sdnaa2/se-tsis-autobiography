# Software Requirements Specification (SRS) & Agile Plan
## Personal Autobiography Website — KBTU Software Engineering TSIS #01

- **Student:** Kalenuly Bekzat (`24B031047`)
- **Course:** Software Engineering (`CSCI 202609`, Fall 2026 — School of IT and Engineering, KBTU)
- **Instructor:** Jomart Aldamuratov (`z.aldamuratov@kbtu.kz`)
- **Methodology:** **RePPIT** (*Research → Propose → Plan → Implement → Test*) + Incremental Agile (3 Iterations)
- **Generative AI Policy:** **Level D — AI-Integrated** (full disclosure in `submission/03_AI_Evidence.pdf` & `docs/AI_Evidence.md`)
- **Spec Version:** `v2.1.0-polished` (4-Page `KK / RU / EN / JA` Elevated Editorial Studio + Dual Hosting Release)

---

## 1. Target Audience, Goals, Scope, Constraints, Risks & Exclusions (Task #01)

### 1.1 Target Audience & User Goals
| Audience | Primary Goals |
| :--- | :--- |
| **SE Instructor / Evaluator** | Verify requirements traceability, 4-language completeness (`KK`, `RU`, `EN`, `JA`), architectural clarity, automated + manual testing evidence, privacy/ethics compliance, and live HTTPS deployment. |
| **Peers / Technical Recruiters** | Read Bekzat's background (`NIS Kyzylorda → KBTU CSS`), explore coursework and projects, switch languages seamlessly, and test the bounded Q&A assistant. |
| **Site Author (Kalenuly Bekzat)** | Maintain truthful personal content in a single deep-frozen TypeScript module (`src/data/biography.ts`) and deploy cleanly with zero paid hosting or secret leakage. |

### 1.2 Constraints, Risks & Explicit Exclusions
- **Constraints:** Zero paid hosting or paid AI subscriptions (GitHub Pages + optional InfinityFree `htdocs/` free hosting); static client-side architecture; UTF-8 Cyrillic (`ә, і, ң, ғ, ү, ұ, қ, ө, һ`) & Japanese support.
- **Identified Risks:** (1) Machine-translation awkwardness in `KK`/`RU`/`JA` → mitigated via personal human review; (2) Prompt-injection or XSS via Q&A input → mitigated via 4-language `inputGuard.ts` + React JSX escaping; (3) Accidental PII leakage → mitigated via automated zero-PII/zero-grade Vitest guard (`i18n.test.ts`).
- **Explicit Exclusions (Out of Scope):** No login/authentication (avoiding cosmetic login screens per rubric Slide 11), no backend database, no analytics/tracking cookies, no published grades, IIN, phone numbers, home addresses, or unconsented third-party photos.

---

## 2. Functional Requirements (`FR-01` – `FR-12`, `>= 8` Required)

| ID | Requirement | Detailed Specification |
| :--- | :--- | :--- |
| **FR-01** | **Editorial Hero, 4-Page Navigation & SVG Monogram** | Display Kalenuly Bekzat's name, headline, origin (`Kyzylorda → Almaty`), education summary (`NIS Kyzylorda → KBTU`), personal quote, 4 quick-stats tiles, 3 Explore cards, and original student-authored SVG monogram across 4 navigable pages (`#/`, `#/journey`, `#/portfolio`, `#/qa`) via `useRoute.ts`. |
| **FR-02** | **4-Language Switcher (`KK / RU / EN / JA`)** | Always-accessible header switcher updating all essential content, 4-page nav labels, buttons, validation messages, `<html lang>`, and page-specific `<title>` without losing active route; persists in `localStorage`. |
| **FR-03** | **Immutable Single-Source Registry** | Store all localized biography data in `src/data/biography.ts`, recursively locked via `deepFreeze()` (`Object.freeze`). |
| **FR-04** | **Interactive Chronological Timeline** | Render 5 life/education chapters with category filtering (`All`, `Education`, `Technical`, `Personal`), ascending/descending sort toggle, and expandable chapter notes (`aria-expanded`/`aria-controls`). |
| **FR-05** | **Completed Subjects Portfolio** | Render KBTU 5th-semester CSS subjects (`CSCI 202609`, `CSCI 1209`, `CSCI 3115`, `MAT 2249`, `CEEN 2101`, `PE`) with truthful topic descriptions and zero grades. |
| **FR-06** | **Projects, Achievements & Future Plans** | Render verified projects (safe links only), truthful achievements, and backend software engineering career/study plans. |
| **FR-07** | **Public Privacy Statement** | Display an explicit localized Privacy & Ethics section summarizing published vs. intentionally omitted data and zero-tracker `localStorage` usage. |
| **FR-08** | **Light / Dark Theme Toggle** | Accessible theme toggle (`aria-pressed`) persisted in `localStorage` (`bekzat-bio-theme`) with `prefers-color-scheme` fallback. |
| **FR-09** | **Multilingual Bounded Q&A Engine** | Provide "Ask About Bekzat" widget backed by Unicode + CJK-safe retrieval (`biographySearch.ts`) and bounded Mock Advisory Adapter with Defense Simulation Modes (`normal`, `timeout`, `error`, `hallucinate`). |
| **FR-10** | **Multilingual Input & Prompt-Injection Guard** | Reject empty input (`EMPTY_INPUT`), `> 200` chars (`INPUT_TOO_LONG`), and EN/RU/KK/JA prompt-injection or XSS payloads (`PROMPT_INJECTION_BLOCKED`). |
| **FR-11** | **Output Contract & Deterministic Fallback** | Enforce `<= 320` chars, `<= 3` sentences (including `。！？`), zero raw HTML, and grounded claims; degrade safely to `buildDeterministicFallback()` on failure. |
| **FR-12** | **Dual Static Hosting Compatibility** | Build both GitHub Pages (`/se-tsis-autobiography/`) and relative-path InfinityFree (`./` into `dist-infinityfree/` with Apache `.htaccess` UTF-8 & HTTPS rules). |

---

## 3. Non-Functional Requirements (`NFR-01` – `NFR-07`, `>= 6` Required)

| ID | Category | Measurable Target |
| :--- | :--- | :--- |
| **NFR-01** | **Responsiveness** | Zero horizontal overflow across mobile (`360px`), tablet (`768px`), and desktop (`1280px+`). |
| **NFR-02** | **Usability & Polish** | Clear editorial hierarchy, instant language switching, and subtle animations respecting `prefers-reduced-motion: reduce`. |
| **NFR-03** | **Accessibility (a11y)** | Semantic HTML5 landmarks, skip-to-content link, keyboard focus rings (`focus-visible`), `aria-live="polite"`, `aria-pressed`, `aria-expanded`, `aria-invalid`, and WCAG 2.1 AA contrast in Light & Dark modes. |
| **NFR-04** | **Privacy** | Zero PII (IIN, address, phone, grades) verified by automated regex guard (`i18n.test.ts`); zero third-party trackers. |
| **NFR-05** | **Security & Dependability** | HTTPS hosting, zero `dangerouslySetInnerHTML`/`eval`/secrets, React `ErrorBoundary`, `npm audit --omit=dev --audit-level=high` = 0 vulnerabilities. |
| **NFR-06** | **Performance** | Static Vite SPA bundle; client-side filtering & Q&A search execute in `< 50 ms`; clean production build with zero warnings. |
| **NFR-07** | **Maintainability & Agent-Readiness** | TypeScript `strict: true`, ESLint 0 errors, `>= 40` automated Vitest tests (including 4-locale key parity), `README.md`, `AGENTS.md`, `LICENSE`, and GitHub Actions CI/CD. |

---

## 4. User Stories with Given / When / Then Acceptance Criteria (`US-01` – `US-08`)

| Story ID | User Story | Acceptance Criteria (`AC` — Given / When / Then) |
| :--- | :--- | :--- |
| **US-01** | As a visitor, I want to read Bekzat's background and personal motto immediately on landing. | **AC-01:** **Given** the site loads, **When** the Hero section renders, **Then** Kalenuly Bekzat's name, SVG monogram, NIS Kyzylorda → KBTU CSS path, quote, and public contact links appear with zero mutation possible on `BIOGRAPHY_DATA`. |
| **US-02** | As a multilingual visitor, I want to switch between Kazakh, Russian, English, and Japanese from any view. | **AC-02:** **Given** the visitor clicks `ҚАЗ`, `РУС`, `ENG`, or `日本語` in the header, **When** state updates, **Then** all visible content, navigation, Q&A UI, `<html lang>`, and `<title>` switch immediately and persist in `localStorage`. |
| **US-03** | As a visitor, I want to filter and sort timeline chapters and inspect detailed notes. | **AC-03:** **Given** all 5 chapters are loaded, **When** the user clicks `Technical` or toggles sort/expand, **Then** only matching chapters appear in requested order and chapter notes expand with `aria-expanded="true"`. |
| **US-04** | As an evaluator, I want to inspect completed KBTU courses, projects, achievements, and future plans. | **AC-04:** **Given** the Courses and Plans sections render, **When** inspected in any of the 4 languages, **Then** all 6 KBTU subjects, 2 projects, 4 achievements, and 3 future plans display truthfully with zero published grades. |
| **US-05** | As a privacy-conscious evaluator, I want a clear privacy statement and zero leaked PII. | **AC-05:** **Given** the Privacy section and data bundle, **When** audited manually and by `i18n.test.ts`, **Then** published vs. omitted categories are explicit and zero phone numbers, IINs, addresses, or grades exist. |
| **US-06** | As a visitor, I want to switch between Light and Dark themes comfortably. | **AC-06:** **Given** the site is in Light mode, **When** the user clicks the theme toggle, **Then** `dark` class applies to `<html>` and persists across reloads via `localStorage`. |
| **US-07** | As a visitor, I want to ask questions in `KK`, `RU`, `EN`, or `JA` and get grounded answers with source citations. | **AC-07:** **Given** a valid question (`<= 200` chars) in any supported language, **When** submitted in `normal` mode, **Then** the widget returns a grounded answer (`<= 320` chars, `<= 3` sentences) citing the exact `factId`. |
| **US-08** | As an SE instructor auditing Weeks 11–12 security, I want prompt injections and adapter failures handled safely. | **AC-08:** **Given** an empty, `> 200`-char, or EN/RU/KK/JA prompt-injection/XSS input, **When** submitted, **Then** `inputGuard` rejects it cleanly (`INPUT_REJECTED`). **Given** simulated `timeout`, `error`, or `hallucinate` modes, **When** submitted with a clean query, **Then** `outputGuard` returns `Safe Deterministic Fallback` (`isFallback: true`). |

---

## 5. Prioritized Agile Backlog (3 Iterations) & Teacher Supervision Checkpoints

### 5.1 Incremental Iterations
| Iteration | Tag | Prioritized Scope Delivered |
| :---: | :--- | :--- |
| **Iteration 1** | `v1.0.0-release` | Baseline English editorial SPA, deep-frozen `biography.ts`, interactive Timeline, bounded Q&A widget, 4 PlantUML diagrams, `AGENTS.md`, 17 Vitest tests, GitHub Actions CI + GitHub Pages deployment. |
| **Iteration 2** | `v1.1.0-audited` | Week 11 independent read-only audit (`F1`–`F10`): word-boundary/stemming search, exact single-fact citation, WCAG contrast/focus/ARIA fixes, favicon, synced docs, expanded to 30 tests. |
| **Iteration 3** | `v2.0.0-stage-a` → `v2.1.0-polished` | Full 4-language (`KK`/`RU`/`EN`/`JA`) i18n + Unicode/CJK search, 4-page hash routing (`#/`, `#/journey`, `#/portfolio`, `#/qa`) + Elevated Editorial Studio visual polish closing real Dec 1 Peer Defect `PD-01`, Courses/Plans/Achievements/Privacy sections, SVG monogram, `prefers-reduced-motion` animations, InfinityFree `htdocs/` build, MIT `LICENSE`, **45 automated tests**, and exact 4-item Prof. Aldamuratov submission package. |

### 5.2 Teacher Supervision Checkpoints Log (Slide 49)
| Checkpoint | Milestone | Recorded Evidence & Adjustments |
| :---: | :--- | :--- |
| **#01** | **Requirements Approval** | Locked scope, target audience, zero-PII boundary, 12 FRs / 7 NFRs, and Given/When/Then acceptance criteria in `docs/SPEC.md`. |
| **#02** | **Design Approval** | Completed 4-page sitemap, desktop/mobile wireframes (`docs/DESIGN_ARCHITECTURE.md`), 4 editable PlantUML models + rendered SVGs, and 4-language i18n architecture. |
| **#03** | **Prototype Review** | Deployed live HTTPS prototype (`v1.0.0-release`), inspected dependencies, and reverted experimental `@google/genai` BYOK adapter to eliminate unnecessary runtime packages and API-key risk. |
| **#04** | **Quality Review** | Executed Week 11 agentic review (`F1`–`F10`), conducted real Dec 1 peer test (`Peer Tester A.`), closed `PD-01` via Elevated Editorial Studio 4-page redesign, and verified **45 automated tests** + `tsc`/`eslint`/`npm audit` (0 high/critical). |
| **#05** | **Launch Review** | Verified live HTTPS 4-page site in Chromium (0 console errors, 0 failed requests, 0 mobile overflow), tagged `v2.1.0-polished`, compiled standalone `01_Report.pdf` (with 400–600 word reflection), verbatim `03_AI_Evidence.pdf`, and `04_Demo.txt`. |
