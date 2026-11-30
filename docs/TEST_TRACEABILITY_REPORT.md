# Requirements Traceability Matrix & Test Report (Task #06)

- **Automated Verification Gate (`npm run verify`):** **8 test files passed, 43 automated Vitest tests passed**, `tsc --noEmit` (0 errors), `eslint .` (0 errors, 0 warnings), `vite build` (1590+ modules), `build:infinityfree` (relative `./assets/` + `.htaccess`), `npm audit --omit=dev --audit-level=high` (0 vulnerabilities).

---

## 1. Requirements Traceability Matrix (`>= 12` Executed Tests Required — `16` Mapped Scenarios)

| Test ID | Linked FR / NFR / AC | Category | Verification Method | Expected Outcome | Observed Result |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **T-01** | `FR-03`, `AC-01` | Immutability | Automated (`biography.test.ts`) | Deep-frozen dataset throws `TypeError` on mutation | **PASS** |
| **T-02** | `FR-01`, `AC-01` | Navigation & Hero | Automated (`App.test.tsx`) | Renders Bekzat's name, SVG monogram, summary, quote, links | **PASS** |
| **T-03** | `FR-02`, `AC-02` | 4-Language Switch | Automated (`App.test.tsx`) | `ҚАЗ`/`РУС`/`ENG`/`日本語` updates headings, `<html lang>`, `<title>`, `localStorage` | **PASS** |
| **T-04** | `FR-02`, `NFR-07` | Translation Parity | Automated (`i18n.test.ts`) | Zero missing/empty UI or bio keys across `kk`, `ru`, `en`, `ja`; Kazakh/Japanese glyphs present | **PASS** |
| **T-05** | `FR-04`, `AC-03` | Timeline Filter & Sort | Automated (`timelineFilter.test.ts`, `App.test.tsx`) | Category filters, asc/desc sort, and `aria-expanded` notes work accurately | **PASS** |
| **T-06** | `FR-05`, `FR-06`, `AC-04` | Courses, Plans & Links | Automated (`App.test.tsx`, `biography.test.ts`) | 6 KBTU subjects, 2 projects, achievements, future plans render with safe links | **PASS** |
| **T-07** | `FR-07`, `NFR-04`, `AC-05` | Privacy & Zero-PII | Automated (`i18n.test.ts`, `App.test.tsx`) | Privacy Statement renders; regex confirms 0 phone numbers, IINs, or grades | **PASS** |
| **T-08** | `FR-08`, `AC-06` | Theme Persistence | Automated (`App.test.tsx`) | Light ↔ Dark toggle updates `<html class="dark">` and `localStorage` | **PASS** |
| **T-09** | `FR-09`, `AC-07` | Multilingual Q&A Search | Automated (`biographySearch.test.ts`, `bioAssistant.test.ts`) | Grounded answers in EN, KK, RU, and JA citing exact single `factId`; no `"car"`→`"career"` false positives | **PASS** |
| **T-10** | `FR-09`, `AC-07` | Out-of-Scope Honesty | Automated (`bioAssistant.test.ts`) | Unknown topics return honest "not in biography" reply with `citedFactIds: []` | **PASS** |
| **T-11** | `FR-10`, `AC-08` | Q&A Form Validation | Automated (`inputGuard.test.ts`, `App.test.tsx`) | Empty and `> 200`-char inputs rejected cleanly (`aria-invalid="true"`) | **PASS** |
| **T-12** | `FR-10`, `NFR-05`, `AC-08` | Prompt Injection & XSS | Automated (`inputGuard.test.ts`, `App.test.tsx`) | EN/RU/KK/JA injection strings & `<script>`/`<iframe>`/`onerror=` blocked | **PASS** |
| **T-13** | `FR-11`, `NFR-05`, `AC-08` | Output Guard & Fallback | Automated (`outputGuard.test.ts`, `bioAssistant.test.ts`) | `timeout`, `error`, `hallucinate` (`>320` chars, `>3` sentences EN/JA, `<script>`) trigger Safe Deterministic Fallback | **PASS** |
| **T-14** | `NFR-03`, `NFR-05` | Accessibility & Error Handling | Automated (`App.test.tsx`) | Semantic landmarks, ARIA states, localized `ErrorBoundary` fallback | **PASS** |
| **T-15** | `FR-12`, `NFR-05`, `NFR-06` | Build, Dual Hosting & SCA | Automated (`npm run verify`, `build:infinityfree`, `npm audit`) | Zero TS/ESLint errors, relative `./assets/` + `.htaccess`, 0 high/critical prod vulns | **PASS** |
| **T-16** | `NFR-01`, `NFR-02`, Slide 32 | Live HTTPS, Mobile & 4-Language Browser QA | Live Chromium QA (`https://sdnaa2.github.io/se-tsis-autobiography/`) | HTTP 200 (18/18 assets), 0 console errors, all 4 languages + Q&A guards + 390×844 mobile zero overflow (`docs/screenshots/01..04_*.png`) | **PASS** *(Peer sheet ready in `PEER_TEST_PROTOCOL.md`)* |

---

## 2. Security & Dependability Review Checklist (Slide 29)
- **HTTPS:** Enforced automatically on GitHub Pages and via `.htaccess` redirect rule on InfinityFree.
- **Input Validation:** Strict `200`-char bound, ASCII control-char stripping, and 4-language prompt-injection/XSS guard.
- **Secret Handling:** Zero API keys, zero `.env` files, zero passwords in source or submission artifacts.
- **Authentication:** Explicitly omitted (no cosmetic login screens per Slide 11).
- **Graceful Failure:** Localized React `ErrorBoundary` + deterministic Q&A fallback + `try/catch` around `localStorage`.
- **Source Backup:** Full Git history tagged (`v1.0.0-release` → `v1.1.0-audited` → `v2.0.0-stage-a`) and synced to public GitHub remote (`Sdnaa2/se-tsis-autobiography`).
