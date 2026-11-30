# Software Design, Wireframes, Trade-offs & Licenses (Task #03)

---

## 1. Sitemap & Navigation Structure

Because the autobiography is a single-page editorial narrative with instant 4-language switching (`KK / RU / EN / JA`), every section is reachable via sticky top-level anchor links (`scroll-mt-28`) without page reloads or lost context:

```text
/ (index.html — SPA Root)
├── Sticky Header
│   ├── Brand Anchor (#top)
│   ├── Language Switcher [ҚАЗ | РУС | ENG | 日本語]  ──► updates <html lang>, <title>, localStorage
│   ├── Theme Toggle [Dark | Light]                   ──► updates <html class="dark">, localStorage
│   └── Section Nav: Timeline | Courses | Plans | Ask Q&A | Privacy
├── #top         HeroBio (SVG Monogram, Summary, Quote, Languages, Interests, Contact)
├── #timeline    TimelineSection (Category Filter + Asc/Desc Sort + Expandable Chapters)
├── #courses     CoursesPortfolioSection (6 KBTU CSS Subjects, Zero Grades)
├── #plans       PlansAchievementsSection (Projects, Achievements, Future Plans)
├── #ask-bekzat  AskBekzatWidget (4-Lang Bounded Q&A + Defense Simulation Modes)
├── #privacy     PrivacyStatementSection (Published vs. Omitted + Zero-Tracker Notice)
└── Footer       Academic Attribution & Level D Transparency Note
```

---

## 2. Low-Fidelity Wireframes (Desktop & Mobile)

### Desktop Layout (`>= 1024px`, `max-w-4xl` centered editorial column)
```text
+------------------------------------------------------------------------------+
| [Logo] Kalenuly Bekzat          [ҚАЗ|РУС|ENG|日本語]   [☀/🌙 Theme]          |
| Timeline   Courses   Plans   Ask Q&A   Privacy                               |
+------------------------------------------------------------------------------+
| +------+  [Personal Autobiography · KBTU SE TSIS]                            |
| |  KB  |  KALENULY BEKZAT                                                    |
| | SVG  |  Year 3 CSS Student at KBTU · Aspiring Backend Engineer             |
| +------+  📍 Kyzylorda -> Almaty   🎓 NIS Kyzylorda -> KBTU                  |
| Editorial Bio Paragraph + "Personal Motto Quote"                             |
| +----------------------------------+  +------------------------------------+ |
| | Languages & Focus                |  | Interests & Core Values            | |
| +----------------------------------+  +------------------------------------+ |
| [✉ kalenuli.nis@gmail.com]   [↗ GitHub Repository (@Sdnaa2)]                 |
+------------------------------------------------------------------------------+
| CHAPTERS & MILESTONES                                    [↕ Oldest -> Newest]|
| (All) (Education) (Technical) (Personal)                                     |
|  ● [Card 1: Kyzylorda Age 8 — Expanded Notes + Tags]                         |
|  ● [Card 2..5: NIS -> KBTU -> SE/openEuler -> Stories & Music]               |
+------------------------------------------------------------------------------+
| KBTU COURSEWORK (2-column grid of 6 subject cards, zero grades)              |
| PROJECTS, ACHIEVEMENTS & FUTURE PLANS (2-column cards)                       |
+------------------------------------------------------------------------------+
| +- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - + |
| | ASK ABOUT BEKZAT (Dashed Advisory Boundary)    [Defense Simulation v]    | |
| | (Starter Chip 1) (Starter Chip 2) (Starter Chip 3) (Starter Chip 4)      | |
| | [ Input box (<=200 chars)                                       ] [Ask]  | |
| | [ Badge: Advisory / Fallback / Rejected | Cited: factId ]                | |
| +- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - + |
| PUBLIC PRIVACY STATEMENT (2-column Published vs Omitted)                     |
+------------------------------------------------------------------------------+
```

### Mobile Layout (`360px – 430px`, single-column stacked)
```text
+----------------------------------+
| [Logo] Kalenuly Bekzat           |
| [ҚАЗ|РУС|ENG|日本語]  [🌙 Dark]  |
| Timeline Courses Plans Q&A Priv. |
+----------------------------------+
| [KB SVG]                         |
| KALENULY BEKZAT                  |
| Headline & Bio Summary           |
| [Languages Card]                 |
| [Interests Card]                 |
| [Email Link] [GitHub Link]       |
+----------------------------------+
| CHAPTERS & MILESTONES            |
| [Filter Chips Wrapped]           |
| [Vertical Timeline Cards 1..5]   |
+----------------------------------+
| KBTU COURSEWORK (1-col stack)    |
| PROJECTS / ACHIEVEMENTS / PLANS  |
| [ASK ABOUT BEKZAT (Stacked Form)]|
| [PRIVACY STATEMENT (1-col)]      |
+----------------------------------+
```

---

## 3. Architecture, Language-Switching & Storage Mechanism
- **Layered Separation:** Presentation (`src/components/`) is strictly decoupled from state hooks (`src/hooks/useLanguage.ts`, `useTheme.ts`), immutable data (`src/data/biography.ts`), pure deterministic utilities (`timelineFilter.ts`, `biographySearch.ts`), and the bounded advisory pipeline (`inputGuard.ts` → `bioAssistant.ts` → `outputGuard.ts`).
- **4-Language Switching Mechanism:** `useLanguage()` holds `Locale` (`kk` | `ru` | `en` | `ja`), persists selection to `localStorage['bekzat-bio-lang']`, updates `document.documentElement.lang` and `document.title` via `useEffect`, and passes the active `locale` + typed dictionary `UI_TRANSLATIONS[locale]` down to all components and Q&A utilities. All content stays in memory for instant `< 5 ms` switching without reloading or losing scroll state.
- **Storage Approach:** Static client-side SPA with zero backend database. Only two non-PII UI preferences are stored in `localStorage` (`bekzat-bio-theme` and `bekzat-bio-lang`), wrapped in `try/catch` for restricted privacy browsers.
- **UML Source Diagrams (Editable PlantUML):** See `docs/diagrams/01_context_diagram.puml`, `02_component_architecture.puml`, `03_domain_class_diagram.puml`, and `04_qa_sequence_diagram.puml`.

---

## 4. Documented Design Decisions & Trade-Offs (`>= 2` Required)

| # | Decision | Alternatives Considered | Trade-Off & Rationale |
| :---: | :--- | :--- | :--- |
| **DD-1** | **In-Memory Typed 4-Locale Dictionaries (`src/i18n/` + `src/data/biography.ts`)** | Separate HTML pages (`/kk/`, `/ru/`, `/en/`) or heavy `i18next` JSON fetches | **Trade-off:** Slightly larger initial JS bundle (~59 KB gzipped total) vs. separate HTML pages. **Win:** TypeScript compile-time enforcement guarantees zero missing keys across all 4 languages, instant `< 5 ms` language switching without losing scroll/filter state, and effortless automated parity testing. |
| **DD-2** | **Deterministic + Bounded Mock Advisory Adapter (Zero Client API Keys)** | Calling a live cloud LLM API directly from browser JS (`@google/genai`) or hosting a paid Node backend | **Trade-off:** Responses are concise grounded summaries rather than open-ended generative prose. **Win:** Eliminates API-key leakage, CORS/quota failures during live defense, paid hosting costs, and third-party data transfer while still proving real input/output trust boundaries & prompt-injection defense. |
| **DD-3** | **Dual Static Build Config (`GitHub Pages` + `InfinityFree htdocs/`)** | Single hardcoded root path `/` | **Trade-off:** Adds `VITE_BASE_PATH` resolution in `vite.config.ts` and a second build script. **Win:** Supports automated GitHub Actions Pages CI (`/se-tsis-autobiography/`) AND zero-config relative-path `./` upload to InfinityFree `htdocs/` with Apache UTF-8 + HTTPS `.htaccess`. |

---

## 5. Reused Components & Third-Party License Inventory (Slide 23 & 43)

| Package / Asset | Version | Scope | License (SPDX) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `react` / `react-dom` | `^18.3.1` | Runtime | **MIT** | Declarative UI component rendering |
| `lucide-react` | `^0.460.0` | Runtime | **ISC** | Accessible vector icons (`aria-hidden="true"`) |
| `tailwindcss` | `^3.4.15` | Build-time | **MIT** | Responsive utility-first styling & Dark mode |
| `vite` / `@vitejs/plugin-react` | `^5.4.11` | Build-time | **MIT** | Fast ESM bundling & dual base-path builds |
| `typescript` | `^5.6.3` | Dev / CI | **Apache-2.0** | Strict static type checking (`tsc --noEmit`) |
| `vitest` / `@testing-library/*` | `^2.1.8` | Dev / CI | **MIT** | Automated unit & DOM regression testing |
| `eslint` / `typescript-eslint` | `^9.15.0` | Dev / CI | **MIT** | Static analysis / lint verification gate |
| Google Fonts (`Inter`, `Newsreader`, `JetBrains Mono`, `Noto Sans JP`) | CDN | Runtime CSS | **OFL-1.1** | Editorial typography & Kazakh/Russian/Japanese glyph support |
| Repository Original Code & SVG Monogram | `2.0.0` | Own Work | **MIT** (`LICENSE`) | Kalenuly Bekzat's original autobiography source |
