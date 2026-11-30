# Kalenuly Bekzat — 4-Language Personal Autobiography Website (KBTU SE TSIS #01)

An editorial, spec-driven **4-language (`KK / RU / EN / JA`) Personal Autobiography Website** built for **KBTU Software Engineering (`CSCI 202609`, Fall 2026 — TSIS #01 Project, 8 pts)** through a documented AI-assisted (vibe-coding + RePPIT) workflow.

- **Live Deployment (GitHub Pages HTTPS):** https://sdnaa2.github.io/se-tsis-autobiography/
- **Repository:** https://github.com/Sdnaa2/se-tsis-autobiography
- **Vibe Coding Platform & AI Tooling:** Google Antigravity IDE + Gemini (Level D AI Disclosure)
- **License:** MIT ([`LICENSE`](LICENSE))

---

## Key Features & Syllabus Alignment

- **Complete 4-Language Experience (`ҚАЗ | РУС | ENG | 日本語`):** Instant header switcher updating all content, navigation, Q&A UI, validation messages, `<html lang>`, and `<title>` without losing view state (`useLanguage.ts`).
- **Required Autobiography Sections:** Editorial Hero with original student-authored SVG monogram emblem, Interactive Chronological Timeline (filter + sort + expandable notes), KBTU Completed Subjects Portfolio (zero grades), Projects/Achievements/Future Plans, and explicit Public Privacy Statement.
- **Immutable Data Core (`src/data/biography.ts`):** Recursively deep-frozen (`Object.freeze`) dataset guarded by automated zero-PII and 4-locale parity tests (`src/__tests__/i18n.test.ts`).
- **Bounded Multilingual Q&A (`AskBekzatWidget.tsx`):** Unicode + CJK-safe fact retrieval (`biographySearch.ts`), 4-language prompt-injection & XSS guard (`inputGuard.ts`), and output contract validator with deterministic fallback across `normal`, `timeout`, `error`, and `hallucinate` modes.
- **Dual Static Hosting:** Automated GitHub Actions CI/CD to GitHub Pages + one-command InfinityFree `htdocs/` bundle (`npm run build:infinityfree`).

---

## Quick Start & Verification

```bash
npm install
npm run dev                  # Local development server
npm run verify               # Vitest (43 tests) + tsc --noEmit + eslint . + vite build
npm run build:infinityfree   # Builds relative-path ./assets/ + .htaccess into dist-infinityfree/
npm audit --omit=dev --audit-level=high
```

---

## Engineering Documentation (`docs/`) & Submission Package (`submission/`)

| Artifact | Task / Coverage | Link |
| :--- | :--- | :--- |
| **SRS & Agile Plan (Given/When/Then, 5 Checkpoints)** | Task #01 | [`docs/SPEC.md`](docs/SPEC.md) |
| **Content Inventory, Privacy & Ethics Assessment** | Task #02 | [`docs/CONTENT_PRIVACY_ETHICS.md`](docs/CONTENT_PRIVACY_ETHICS.md) |
| **Sitemap, Desktop/Mobile Wireframes, Trade-offs & Licenses** | Task #03 | [`docs/DESIGN_ARCHITECTURE.md`](docs/DESIGN_ARCHITECTURE.md) |
| **Editable PlantUML Models (4)** | Task #03 | [`docs/diagrams/`](docs/diagrams/) |
| **Requirements Traceability Matrix & Peer Test Protocol** | Task #06 | [`docs/TEST_TRACEABILITY_REPORT.md`](docs/TEST_TRACEABILITY_REPORT.md), [`docs/PEER_TEST_PROTOCOL.md`](docs/PEER_TEST_PROTOCOL.md) |
| **Agentic Code Review & Security Audit** | Task #06–#07 | [`docs/SECURITY_REVIEW.md`](docs/SECURITY_REVIEW.md) |
| **Level D AI Disclosure & Oral Defense Cheat Sheet** | Task #07–#08 | [`docs/AI_Evidence.md`](docs/AI_Evidence.md), [`docs/DEFENSE_CHEATSHEET.md`](docs/DEFENSE_CHEATSHEET.md) |
| **Submission Package (01..05)** | Slides 43–45 | [`submission/`](submission/) |
