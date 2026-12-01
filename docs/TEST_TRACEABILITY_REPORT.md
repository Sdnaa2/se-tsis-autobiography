# Requirements Traceability Matrix & Test Report (Task #06)

- **Automated Verification Gate (`npm run verify`):** **8 test files passed, 45 automated Vitest tests passed**, `tsc --noEmit` (0 errors), `eslint .` (0 errors, 0 warnings), `vite build` (1597 modules), `build:infinityfree` (relative `./assets/` + `.htaccess`), `npm audit --omit=dev --audit-level=high` (0 vulnerabilities).

---

## 1. Requirements Traceability Matrix (`>= 12` Executed Tests Required — `17` Mapped Scenarios)

| Test ID | Linked FR / NFR / AC | Category | Verification Method | Expected Outcome | Observed Result |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **T-01** | `FR-03`, `AC-01` | Immutability | Automated (`biography.test.ts`) | Deep-frozen dataset throws `TypeError` on mutation | **PASS** |
| **T-02** | `FR-01`, `AC-01` | Home & SVG Monogram | Automated (`App.test.tsx`) | Renders Bekzat's name, SVG monogram, 4 quick-stats, Explore cards, clean footer | **PASS** |
| **T-03** | `FR-02`, `AC-02` | 4-Page Navigation | Automated (`App.test.tsx`) | `Home` / `Journey` / `Portfolio` / `Q&A & Privacy` hash routes update `aria-current="page"` & `<title>` | **PASS** |
| **T-04** | `FR-02`, `AC-02` | 4-Language Switch on Subpages | Automated (`App.test.tsx`) | Switching `ҚАЗ`/`РУС`/`ENG`/`日本語` on subpages preserves active route, updates `<html lang>` & `localStorage` | **PASS** |
| **T-05** | `FR-02`, `NFR-07` | 4-Locale Parity | Automated (`i18n.test.ts`) | Zero missing/empty UI or bio keys across `kk`, `ru`, `en`, `ja`; Kazakh/Japanese glyphs verified | **PASS** |
| **T-06** | `FR-04`, `AC-03` | Timeline Filter & Sort | Automated (`timelineFilter.test.ts`, `App.test.tsx`) | Category filters, asc/desc sort, color accents, and `aria-expanded` notes work accurately | **PASS** |
| **T-07** | `FR-05`, `FR-06`, `AC-04` | Courses, Plans & Links | Automated (`App.test.tsx`, `biography.test.ts`) | 6 KBTU subjects, 2 projects, achievements, future plans render with safe links | **PASS** |
| **T-08** | `FR-07`, `NFR-04`, `AC-05` | Privacy & Zero-PII | Automated (`i18n.test.ts`, `App.test.tsx`) | Privacy Statement renders; regex confirms 0 phone numbers, IINs, or grades | **PASS** |
| **T-09** | `FR-08`, `AC-06` | Theme Persistence | Automated (`App.test.tsx`) | Light ↔ Dark toggle updates `<html class="dark">` and `localStorage` | **PASS** |
| **T-10** | `FR-09`, `AC-07` | Multilingual Q&A Search | Automated (`biographySearch.test.ts`, `bioAssistant.test.ts`) | Grounded answers in EN, KK, RU, and JA citing exact single `factId`; no `"car"`→`"career"` false positives | **PASS** |
| **T-11** | `FR-09`, `AC-07` | Out-of-Scope Honesty | Automated (`bioAssistant.test.ts`) | Unknown topics return honest "not in biography" reply with `citedFactIds: []` | **PASS** |
| **T-12** | `FR-10`, `AC-08` | Q&A Form Validation | Automated (`inputGuard.test.ts`, `App.test.tsx`) | Empty and `> 200`-char inputs rejected cleanly (`aria-invalid="true"`) | **PASS** |
| **T-13** | `FR-10`, `NFR-05`, `AC-08` | Prompt Injection & XSS | Automated (`inputGuard.test.ts`, `App.test.tsx`) | EN/RU/KK/JA injection strings & `<script>`/`<iframe>`/`onerror=` blocked | **PASS** |
| **T-14** | `FR-11`, `NFR-05`, `AC-08` | Output Guard & Fallback | Automated (`outputGuard.test.ts`, `bioAssistant.test.ts`) | `timeout`, `error`, `hallucinate` (`>320` chars, `>3` sentences EN/JA, `<script>`) trigger Safe Deterministic Fallback | **PASS** |
| **T-15** | `NFR-03`, `NFR-05` | Accessibility & ErrorBoundary | Automated (`App.test.tsx`) | Semantic landmarks, single `<h1>` per page, ARIA states, localized `ErrorBoundary` fallback | **PASS** |
| **T-16** | `FR-12`, `NFR-05`, `NFR-06` | Dual Hosting & SCA | Automated (`npm run verify`, `build:infinityfree`, `npm audit`) | Zero TS/ESLint errors, relative `./assets/` + `.htaccess`, 0 high/critical prod vulns | **PASS** |
| **T-17** | `NFR-01`, `NFR-02`, Slide 29 & 32 | Live HTTPS Browser QA + Manual Peer Test | Chromium Live QA + External Peer Tester A. (Dec 1, 2026) | Peer Tester A. verified functionality working and flagged visual polish defect → fixed via 4-page Elevated Editorial Studio upgrade & re-verified live | **PASS** |

---

## 2. Real Manual Peer User-Testing Log (Slide 29 — Defect → Fix → Re-Verify)
- **Tester (Anonymized per Slide 20):** **Peer Tester A.** (external peer / KBTU acquaintance; contact name & avatar removed from cropped evidence in `docs/screenshots/00_peer_test_cropped.png`).
- **Date & Channel:** December 1, 2026 (`01:58–02:01 AM UTC+5`), tested on mobile via live HTTPS URL (`https://sdnaa2.github.io/se-tsis-autobiography/`).
- **Verbatim Feedback Recorded:**
  - *"Бәрі дұрыс"* (*"Everything works / is correct"*)
  - *"Дизайн шамалы дұрыстау крек"* (*"The design needs a bit of visual polish"*)
- **Defect Logged (`PD-01 — Visual Hierarchy & Long-Scroll Density`):** Single long scrolling page lacked distinct page separation, visual breathing room, and quick-scan visual anchors.
- **Correction Implemented (`v2.1.0-polished`):**
  1. Split content into **4 navigable pages** (`Home`, `Journey`, `Portfolio`, `Q&A & Privacy`) via hash routing (`src/hooks/useRoute.ts`) with active-page pill highlighting (`aria-current="page"`).
  2. Applied **Elevated Editorial Studio** visual upgrade: warm ambient radial hero backdrop, double-framed gradient monogram, 4-tile quick-stats strip (`NIS → KBTU`, `4 Languages`, `6 Subjects`, `Zero PII`), 3 color-coded Explore cards on Home, and category color accent bars (`amber` Education, `emerald` Technical, `sky` Personal) in Timeline.
- **Re-Verification:** Passed all **45/45** automated tests + live Chromium HTTPS desktop & 390px mobile QA.
