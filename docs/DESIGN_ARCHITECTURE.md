# Software Design, Wireframes, Trade-offs & Licenses (Task #03)

---

## 1. Sitemap & 4-Page Navigation Structure (`useRoute.ts`)

The site is organized into **4 dedicated hash-routed pages** (`#/`, `#/journey`, `#/portfolio`, `#/qa`) with instant 4-language switching (`KK / RU / EN / JA`) that preserves the active route and updates both `<html lang>` and page-specific `<title>` without server-side 404s on GitHub Pages or InfinityFree:

```text
/ (index.html — 4-Page Hash-Routed SPA)
├── Sticky Header (Active-Page Pill Navigation with aria-current="page")
│   ├── Brand Link (#/)
│   ├── Language Switcher [ҚАЗ | РУС | ENG | 日本語]  ──► updates <html lang>, <title>, localStorage
│   ├── Theme Toggle [Dark | Light]                   ──► updates <html class="dark">, localStorage
│   └── 4-Page Nav: [Home #/] | [Journey #/journey] | [Portfolio #/portfolio] | [Q&A & Privacy #/qa]
├── Page 1: #/           Home (HeroBio: Gradient SVG Monogram, Quote, 4 Quick-Stats, Languages/Interests, 3 Explore Cards)
├── Page 2: #/journey    Journey (TimelineSection: Color-Coded Category Accents, Filter + Sort + Expandable Notes)
├── Page 3: #/portfolio  Portfolio (CoursesPortfolioSection: 6 KBTU Subjects, Zero Grades + PlansAchievementsSection)
├── Page 4: #/qa         Q&A & Privacy (AskBekzatWidget: 4-Lang Bounded Q&A + PrivacyStatementSection)
└── Footer               Academic Attribution & Level D Transparency Note
```

*Visual Sitemap & Wireframe SVG:* `docs/diagrams/rendered/00_sitemap_wireframes.svg` (embedded directly into `submission/01_Report.pdf`).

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

## 3. Architecture, 4-Page Routing, Language-Switching & Storage Mechanism
- **Layered Separation:** Presentation (`src/components/`) is strictly decoupled from state hooks (`src/hooks/useRoute.ts`, `useLanguage.ts`, `useTheme.ts`), immutable data (`src/data/biography.ts`), pure deterministic utilities (`timelineFilter.ts`, `biographySearch.ts`), and the bounded advisory pipeline (`inputGuard.ts` → `bioAssistant.ts` → `outputGuard.ts`).
- **4-Page Hash Routing (`useRoute.ts`):** Maps `#/`, `#/journey`, `#/portfolio`, and `#/qa` cleanly across static hosts (GitHub Pages & InfinityFree) with browser Back/Forward support, active-page `aria-current="page"` indicator, smooth scroll-to-top, and automatic `<title>` updates per page + locale.
- **4-Language Switching Mechanism:** `useLanguage()` holds `Locale` (`kk` | `ru` | `en` | `ja`), persists selection to `localStorage['bekzat-bio-lang']`, updates `document.documentElement.lang` and page-specific `document.title` via `useEffect`, and passes the active `locale` + typed dictionary `UI_TRANSLATIONS[locale]` down to all components and Q&A utilities. All content stays in memory for instant `< 5 ms` switching without reloading or losing active route.
- **Storage Approach:** Static client-side SPA with zero backend database. Only two non-PII UI preferences are stored in `localStorage` (`bekzat-bio-theme` and `bekzat-bio-lang`), wrapped in `try/catch` for restricted privacy browsers.
- **UML Source & Rendered Diagrams:** Editable PlantUML sources in `docs/diagrams/01..04_*.puml` and print-crisp rendered SVGs in `docs/diagrams/rendered/00..04_*.svg`.

---

## 4. Documented Design Decisions & Trade-Offs (`>= 2` Required)

| # | Decision | Alternatives Considered | Trade-Off & Rationale |
| :---: | :--- | :--- | :--- |
| **DD-1** | **In-Memory Typed 4-Locale Dictionaries (`src/i18n/` + `src/data/biography.ts`)** | Separate HTML pages (`/kk/`, `/ru/`, `/en/`) or heavy `i18next` JSON fetches | **Trade-off:** Slightly larger initial JS bundle (~62 KB gzipped total) vs. separate HTML pages. **Win:** TypeScript compile-time enforcement guarantees zero missing keys across all 4 languages, instant `< 5 ms` language switching without losing active route, and effortless automated parity testing. |
| **DD-2** | **4-Page Hash Routing (`useRoute.ts`: `#/`, `#/journey`, `#/portfolio`, `#/qa`)** | Single long scroll page or HTML5 History API (`pushState`) | **Trade-off:** URLs include a `#/` fragment. **Win:** Eliminates long-page clutter (closing Dec 1 Peer Defect `PD-01`), supports browser Back/Forward and direct page links, and guarantees **zero HTTP 404 errors on refresh** across both GitHub Pages and InfinityFree without server rewrite rules. |
| **DD-3** | **Deterministic + Bounded Mock Advisory Adapter (Zero Client API Keys)** | Calling a live cloud LLM API directly from browser JS (`@google/genai`) or hosting a paid Node backend | **Trade-off:** Responses are concise grounded summaries rather than open-ended generative prose. **Win:** Eliminates API-key leakage, CORS/quota failures during live defense, paid hosting costs, and third-party data transfer while still proving real input/output trust boundaries & prompt-injection defense. |
| **DD-4** | **Dual Static Build Config (`GitHub Pages` + `InfinityFree htdocs/`)** | Single hardcoded root path `/` | **Trade-off:** Adds `VITE_BASE_PATH` resolution in `vite.config.ts` and a second build script. **Win:** Supports automated GitHub Actions Pages CI (`/se-tsis-autobiography/`) AND zero-config relative-path `./` upload to InfinityFree `htdocs/` with Apache UTF-8 + HTTPS `.htaccess`. |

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
