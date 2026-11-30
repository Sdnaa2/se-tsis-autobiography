# Content Inventory, Privacy Classification & Ethical Risk Assessment (Task #02)

- **Student:** Kalenuly Bekzat (`24B031047`)
- **Languages Audited:** Kazakh (`kk`), Russian (`ru`), English (`en`), Japanese (`ja`)

---

## 1. Four-Language Content & Asset Inventory (Slide 20)

| Asset / Content Block | Languages Covered | Source / Author | Owner & License | Verification Status |
| :--- | :--- | :--- | :--- | :--- |
| **Profile & Biography Narrative** (`src/data/biography.ts`) | `kk`, `ru`, `en`, `ja` | Written from Bekzat's real facts (`Kyzylorda`, `NIS`, `KBTU CSS`); AI-assisted translation drafting | Kalenuly Bekzat (Original) | Automated 4-locale parity pass; awaiting final human `kk`/`ru` sign-off in Stage B |
| **Original Monogram Emblem SVG** (`HeroBio.tsx`) & Favicon (`index.html`) | Localized `aria-label` (`kk`, `ru`, `en`, `ja`) | Custom inline geometric SVG (`KB · KBTU · CSS`) | Kalenuly Bekzat (MIT, 100% original) | Verified zero third-party copyright risk |
| **UI Icons** (`BookOpen`, `Globe`, `Sun`, `Moon`, `Mail`, etc.) | Decorative (`aria-hidden="true"`) | `lucide-react` v0.460.0 | Lucide Contributors (ISC License) | Licensed, minimal tree-shaken imports |
| **Typography Fonts** (`Inter`, `Newsreader`, `JetBrains Mono`, `Noto Sans JP`) | Latin, Kazakh/Russian Cyrillic, Japanese Kana/Kanji | Google Fonts CDN with system fallbacks | SIL Open Font License 1.1 | UTF-8 verified |
| **KBTU Coursework & Projects** (`CoursesPortfolioSection`, `PlansAchievementsSection`) | `kk`, `ru`, `en`, `ja` | Official KBTU 5th-semester syllabuses & student repo | Kalenuly Bekzat | Verified truthful; zero grades or unstarted projects claimed |
| **External Links** (`mailto:kalenuli.nis@gmail.com`, `github.com/Sdnaa2/se-tsis-autobiography`) | Localized labels | Student's own public email & public GitHub repo | Kalenuly Bekzat | Verified safe & active (`rel="noreferrer noopener"`) |

---

## 2. Personal Data Classification Table (Public / Private / Omitted)

| Data Item | Classification | Rationale |
| :--- | :---: | :--- |
| Full name (`Kalenuly Bekzat`), city (`Almaty`), hometown (`Kyzylorda`) | **Public** | Standard biographical identity with no street-level precision. |
| High school (`NIS Kyzylorda`), University (`KBTU`), major (`CSS Year 3`) | **Public** | Explicitly required by TSIS brief (Slide 10 & 34). |
| Completed/current subject names & general topic summaries | **Public** | Demonstrates learning portfolio truthfully without leaking scores. |
| Hobbies (anime, manga, light novels, music) & personal motto | **Public** | Approved by Bekzat for authentic autobiography voice. |
| Academic contact email (`kalenuli.nis@gmail.com`) & public GitHub repo | **Public** | Clear contact method exposing zero private accounts/passwords. |
| National ID (IIN), student ID card scan, passport/certificates | **Omitted (Private)** | Strictly prohibited by Slide 10 (identity-theft risk). |
| Home street address & personal phone number | **Omitted (Private)** | Strictly prohibited by Slide 10 (personal safety). |
| Course grades, GPA, attestation points, exam scores | **Omitted (Private)** | Strictly prohibited by Slide 10; enforced via automated regex test in `i18n.test.ts`. |
| Photos or names of NIS/KBTU classmates | **Omitted (Private)** | No third-party personal info or photos published without consent (Slide 20). |
| Account passwords, GitHub tokens, API keys | **Omitted (Private)** | Never stored in code, `.env`, or submission files (Slide 45). |

---

## 3. Privacy & Ethical Risk Assessment (Slide 21 — All 5 Required Vectors)

| Risk Category | Concrete Risk | Control / Mitigation Implemented |
| :--- | :--- | :--- |
| **1. Oversharing** | Publishing private identifiers, phone numbers, home address, or academic grades on a public HTTPS site. | Strict Public/Omitted policy above + automated Vitest privacy test (`i18n.test.ts`) rejecting 12-digit IINs, `+7` phone patterns, `GPA`, and `X/10` or `X/30` score patterns. |
| **2. Copyright & Attribution** | Copying copyrighted portraits, stock photos, or unattributed templates. | Zero third-party photographs; 100% original inline SVG monogram; every OSS dependency (React, Tailwind, Vite, Lucide) attributed with exact SPDX license in `docs/DESIGN_ARCHITECTURE.md`. |
| **3. False Claims / Exaggeration** | AI assistants inventing fake internships, awards, degrees, or unstarted projects. | Audited every sentence in `biography.ts` against Bekzat's real record (explicitly excluded unstarted side projects); `outputGuard.ts` blocks fabricated universities (`MIT`, `Stanford`, `PhD`). |
| **4. Bias & Mistranslation in Generated Text** | Automated Kazakh, Russian, or Japanese copy introducing unnatural phrasing, gender/cultural bias, or untranslated English strings. | 4-locale parity test (`i18n.test.ts`) guarantees 0 missing keys; Kazakh Cyrillic glyph test verifies real Kazakh script; Stage B includes Bekzat's manual native-speaker review before launch. |
| **5. Account & Application Security** | Exposing API keys in frontend JS, XSS via Q&A input, or weak cosmetic login screens. | Zero authentication/cosmetic login; reverted experimental `@google/genai` client SDK so zero API keys exist; React JSX escaping + 4-language prompt-injection & HTML-tag blocking in `inputGuard.ts`; HTTPS enforced on GitHub Pages and InfinityFree `.htaccess`. |
