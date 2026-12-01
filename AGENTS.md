# AGENTS.md — Repository Rules, Trust Boundaries & Verification Gates

> **Project:** Personal Autobiography Website (KBTU Software Engineering TSIS #01, `CSCI 202609`, Fall 2026)  
> **Owner:** Kalenuly Bekzat (`24B031047`)  
> **Workflow:** RePPIT (*Research → Propose → Plan → Implement → Test*) + Spec-Driven Development

---

## 1. Repository Map (Source of Truth)
- `docs/SPEC.md` — Authoritative SRS (FR-01..FR-12, NFR-01..NFR-07, US-01..US-08 Given/When/Then, 3 iterations, 5 checkpoints).
- `docs/CONTENT_PRIVACY_ETHICS.md` — 4-language asset inventory, Public/Private/Omitted classification, 5-point ethics risk assessment.
- `docs/DESIGN_ARCHITECTURE.md` — Sitemap, desktop/mobile wireframes, language-switching/storage design, trade-offs, third-party licenses.
- `docs/TEST_TRACEABILITY_REPORT.md` & `docs/PEER_TEST_PROTOCOL.md` — AC-to-test matrix & manual peer testing checklist.
- `docs/diagrams/*.puml` — Editable PlantUML Context, Component, Class, and Q&A Sequence models.
- `src/i18n/` (`types.ts`, `translations.ts`) & `src/hooks/` (`useRoute.ts`, `useLanguage.ts`, `useTheme.ts`) — 4-page hash routing (`#/`, `#/journey`, `#/portfolio`, `#/qa`) + 4-language (`kk`, `ru`, `en`, `ja`) i18n core syncing `<html lang>` and page-specific `<title>`.
- `src/data/biography.ts` — **Single authoritative 4-language biography dataset** (deep-frozen `readonly`).
- `src/utils/` — `timelineFilter.ts`, `biographySearch.ts` (Unicode + CJK-safe), `inputGuard.ts` (4-lang prompt-injection/XSS), `outputGuard.ts` (`<=320` chars, `<=3` sentences EN/JA, fallback), `bioAssistant.ts`.
- `src/components/` — `ErrorBoundary`, `Header`, `HeroBio` (original SVG monogram), `TimelineSection`, `CoursesPortfolioSection`, `PlansAchievementsSection`, `AskBekzatWidget`, `PrivacyStatementSection`, `Footer`.

---

## 2. Hard Invariants & Trust Boundaries (DO NOT VIOLATE)
1. **Immutable Biography Data (`AC-01`):** `BIOGRAPHY_DATA` MUST remain deep-frozen (`Object.freeze`) and strictly `readonly`.
2. **4-Language Parity (`AC-02`):** Every UI key and biography field must be non-empty across `kk`, `ru`, `en`, and `ja` (verified automatically by `src/__tests__/i18n.test.ts`).
3. **Zero Fabricated Facts & Zero PII (`AC-05`):** Never publish IIN, home address, phone numbers, grades, GPA, unconsented third-party photos, or unstarted projects.
4. **Strict Advisory Separation (`AC-08`):** The Q&A widget is strictly advisory, displays a clear provenance badge, and cites at most the single exact `factId` backing the answer.
5. **No Unsafe HTML / Secrets / Unnecessary Packages (`NFR-05`):** Never use `dangerouslySetInnerHTML`, `eval`, or client-side API keys.

---

## 3. Mandatory Verification Gate (Run Before Every Commit / PR)
```bash
npm run verify                             # vitest (45 tests) + tsc --noEmit + eslint . + vite build
npm run build:infinityfree                 # verify relative-path InfinityFree htdocs/ bundle + .htaccess
npm audit --omit=dev --audit-level=high    # 0 high/critical production vulnerabilities
```
