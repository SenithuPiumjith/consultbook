# SKILLS_MAP.md — Frontend, UI/UX & QA Skills Mapping (`ConsultBook`)

This file documents the **Member 03 (Frontend & QA)** skills installed in Antigravity's supported workspace skill directory (`consultbook/.agents/skills/`). It complements Member 01's existing registry at [`.agents/SKILLS_MAP.md`](.agents/SKILLS_MAP.md) without modifying it.

> **Workspace Rules & Constraints**
> - Keep the frontend in **JavaScript** (React + Vite + Bootstrap 5). Do **not** convert to TypeScript.
> - Do **not** introduce Next.js or replace Bootstrap without approval.
> - Follow approved API contracts (`docs/api_contracts.md`). Use **mock data** while Member 02's backend is under development.
> - Never modify another member's backend files (`backend/`).
> - Do **not** execute Git or GitHub CLI commands (`git`, `gh`).
> - Do **not** execute unreviewed third-party scripts.
> - Reuse installed skills listed below and avoid repeated repository analysis.

---

## 1. Source Repositories & Pinned Revisions

| Repo ID | Repository URL | Branch | Pinned Revision (SHA) | Commit Date (UTC) | License | Preserved License Location |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Repo 01 — Anthropic Skills** | `https://github.com/anthropics/skills` | `main` | `719bc4d770751e89b8937629f83a2f87bcdef070` | `2026-12-22T19:49:57Z` | Per-skill (`LICENSE.txt`) | `.agents/skills/frontend-design/LICENSE.txt`, `.agents/skills/webapp-testing/LICENSE.txt` |
| **Repo 02 — Vercel Agent Skills** | `https://github.com/vercel-labs/agent-skills` | `main` | `18e8440f8e9eebe072fe1617bf19af957e942a97` | `2026-12-11T12:33:57Z` | MIT (per-skill frontmatter; no root `LICENSE` file) | `.agents/skills/vercel-react-best-practices/SKILL.md` |
| **Repo 03 — Fullstack Skills** | `https://github.com/sudeeppatgar/fullstack-skills` | `main` | `210febc5b084c327985a80a488c282c1efe26fd4` | `2026-11-05T11:30:59Z` | MIT | `.agents/licenses/fullstack-skills/LICENSE` *(already preserved)* |
| **Repo 04 — Superpowers** | `https://github.com/obra/superpowers` | `main` | `522986dabe61efd8bee711a6ffe30df679cf6195` | `2026-12-12T00:00:15Z` | MIT | `.agents/licenses/superpowers/LICENSE` *(already preserved)* |
| **Local Folder — `full-stack-dev-skills`** | Local workspace folder: `../full-stack-dev-skills` | N/A | Local copy | N/A | Per-skill / unspecified | Source folder retained at `../full-stack-dev-skills` |
| **Repo 05 — React Bits** | `https://github.com/DavidHDev/react-bits` | `main` | `9dccc7e0f435e05c78c1464bce375cd37281b7d1` | `2026-12-29T13:15:44Z` | Custom (`LICENSE.md`) | `.agents/licenses/react-bits/LICENSE.md` |

*Installation method:* Direct HTTPS download from `raw.githubusercontent.com` pinned to the exact commit SHAs above. No Git or GitHub CLI commands were executed.

---

## 2. Installed & Reused Skills Inventory

| Skill | Source URL | Local Path | Assigned Task | Activation Condition | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `frontend-design` | `https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design` | `.agents/skills/frontend-design/SKILL.md` | Professional university UI, Student dashboard, Lecturer dashboard, Booking interface, Typography/spacing/layout, Visual consistency | Building new UI or reshaping existing UI; setting aesthetic direction, typography, palette, and layout | Installed & Verified |
| `vercel-react-best-practices` | `https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices` | `.agents/skills/vercel-react-best-practices/SKILL.md` | React component architecture, performance, reusable components, Vite bundle/code-splitting patterns *(Next.js/RSC rules excluded)* | Writing, reviewing, or refactoring React components, data fetching, rendering, or bundle optimization | Installed & Verified *(Adapted to React + Vite + Bootstrap)* |
| `web-design-guidelines` | `https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines` | `.agents/skills/web-design-guidelines/SKILL.md` | Interface quality, accessibility audits, keyboard/focus/ARIA checks, interaction & responsive design guidelines | Reviewing UI code against bundled web interface guidelines (`references/command.md`) | Installed & Verified |
| `react-typescript` | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/react-typescript` | `.agents/skills/react-typescript/SKILL.md` | React state placement, controlled forms, client-side validation, async loading/error/retry states, `aria-describedby` accessibility *(TypeScript guidance ignored — project stays JS)* | Building, debugging, refactoring, or testing React UIs, forms, state, data loading, and accessibility | Installed & Verified *(JS-adapted; do NOT convert to TS)* |
| `webapp-testing` | `https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing` | `.agents/skills/webapp-testing/SKILL.md` | Playwright browser testing, UI verification, screenshots, console log checks *(Additional Discovery)* | Interacting with and testing local web applications using Playwright (`scripts/with_server.py` audited, not executed) | Installed & Verified |
| `testing-quality` | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/testing-quality` | `.agents/skills/testing-quality/SKILL.md` | Test strategy, component/regression testing, QA documentation & quality gates | Selecting, writing, debugging, or reviewing tests and quality gates | Reused (Already Installed by Member 01) |
| `systematic-debugging` | `https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging` | `.agents/skills/systematic-debugging/SKILL.md` | Frontend debugging & root-cause investigation for UI/routing/API bugs | Encountering any bug, test failure, or unexpected behavior, before proposing fixes | Reused (Already Installed by Member 01) |
| `verification-before-completion` | `https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion` | `.agents/skills/verification-before-completion/SKILL.md` | Production build verification (`npm run build`), fresh evidence before claiming done *(Git/PR steps disabled)* | Before claiming work is complete, fixed, or passing | Reused (Already Installed by Member 01) |
| `test-driven-development` | `https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development` | `.agents/skills/test-driven-development/SKILL.md` | Component & form-validation tests using red-green-refactor workflow | Implementing any feature or bugfix, before writing implementation code | Reused (Already Installed by Member 01) |
| `frontend-expert` | Local: `../full-stack-dev-skills/frontend-expert` | `.agents/skills/frontend-expert/SKILL.md` | Supplemental React patterns, lazy loading, Suspense, performance optimization *(MUI/TS/TanStack examples ignored — project uses JS + Bootstrap + React Router)* | Creating React components, pages, or features | Installed & Verified *(Adapted to JS + Bootstrap)* |
| `uiux-designer` | Local: `../full-stack-dev-skills/uiux-designer` | `.agents/skills/uiux-designer/SKILL.md` | UI/UX design intelligence: color palettes, typography pairings, 99 UX guidelines, responsive layout & chart guidance *(Python scripts audited, not executed)* | Designing UI components, choosing palettes, responsive layouts, or reviewing UX | Installed & Verified |
| `browser-automation` | Local: `../full-stack-dev-skills/browser-automation` | `.agents/skills/browser-automation/SKILL.md` | Selector resilience, waiting strategies, web testing patterns *(complements `webapp-testing` Playwright skill)* | Writing reliable browser automation or E2E UI tests | Installed & Verified |
| `docs-generator` | Local: `../full-stack-dev-skills/docs-generator` | `.agents/skills/docs-generator/SKILL.md` | Structured 3-stage workflow for QA docs, specs, proposals, and decision docs | Drafting documentation, proposals, technical specs, or decision docs | Installed & Verified |
| `grill-me` | Local: `../full-stack-dev-skills/skills/productivity/grill-me` | `.agents/skills/grill-me/SKILL.md` | User-invoked entry point to pressure-test plans/designs *(delegates to `grilling`)* | Explicit user invocation (`disable-model-invocation: true`) | Installed & Verified |
| `grilling` | Local: `../full-stack-dev-skills/skills/productivity/grilling` | `.agents/skills/grilling/SKILL.md` | Design-tree interview workflow in rounds with recommended answers | Stress-testing a plan, decision, or idea with the user | Installed & Verified |
| `react-bits` | `https://github.com/DavidHDev/react-bits/tree/9dccc7e0f435e05c78c1464bce375cd37281b7d1/skills/react-bits` | `.agents/skills/react-bits/SKILL.md` | Choosing, composing, debugging, and optimizing React Bits components (`JS + CSS` variant only for ConsultBook; keep Bootstrap 5) | React landing pages, animated backgrounds, text reveals, interactive cards, loaders, and motion feedback | Installed & Verified |

---

## 3. Task-to-Skill Mapping

| Project Area / Task | Primary Skill(s) | Supporting Skill(s) | Adaptation / Notes |
| :--- | :--- | :--- | :--- |
| **React application structure** | `vercel-react-best-practices`, `react-typescript` | `fullstack-core` *(Member 01)* | Cohesive components, narrow state ownership, feature folders (`src/{assets,components,context,layouts,pages,routes,services,styles,utils}`). Stay in `.jsx`/`.js`. |
| **Vite** | `vercel-react-best-practices` | `verification-before-completion` | Apply `bundle-*` and `rendering-*` rules relevant to Vite SPA builds (`import.meta.env.VITE_*`, lazy routes via `React.lazy`). Skip Next.js/SSR/RSC rules. |
| **Bootstrap** | `frontend-design`, `web-design-guidelines` | — | **Gap:** No dedicated Bootstrap skill was installed. Use Bootstrap 5 (`react-bootstrap`) with custom `src/styles/theme.css` (`#0B1F3A`, `#1F4FD8`, `#00B8D9`). Do not replace Bootstrap. |
| **Student dashboard** | `frontend-design`, `vercel-react-best-practices` | `web-design-guidelines`, `react-typescript` | Clear visual hierarchy, slot browsing, upcoming bookings status, loading/empty/error states. |
| **Lecturer dashboard** | `frontend-design`, `vercel-react-best-practices` | `web-design-guidelines`, `react-typescript` | Availability management, pending request approve/reject actions, consistent university UI. |
| **Booking interface** | `frontend-design`, `react-typescript` | `web-design-guidelines`, `vercel-react-best-practices` | Prevent duplicate submissions while pending; clear slot state transitions and error recovery without losing input. |
| **Forms and validation** | `react-typescript`, `web-design-guidelines` | `test-driven-development` | Controlled inputs, client-side validation (email, password ≥8 with letter & number, confirm match), inline Bootstrap feedback, `aria-describedby` error linkage. Treat server validation as authoritative. |
| **Responsive design** | `web-design-guidelines`, `frontend-design` | `webapp-testing` | Mobile/tablet/desktop checks using Bootstrap 5 grid & responsive Navbar; verify viewports in browser tests. |
| **Accessibility** | `web-design-guidelines`, `react-typescript` | `webapp-testing` | Semantic controls, labels, visible focus, keyboard navigation, color contrast, `aria-invalid`/`aria-describedby`. |
| **API service layer** | `react-typescript`, `rest-api-design` *(Member 01)* | `systematic-debugging` | Shared Axios instance (`src/services/api.js`) reading `import.meta.env.VITE_API_URL`, following `docs/api_contracts.md` (`v1.0`). |
| **Mock data** | `react-typescript`, `rest-api-design` *(Member 01)* | `testing-quality` | Mirror `docs/api_contracts.md` response shapes exactly so switching from mocks to Member 02's live endpoints requires minimal changes. |
| **Browser testing** | `webapp-testing` | `systematic-debugging`, `testing-quality` | Native Python Playwright scripts for E2E flows, console error checks, and screenshots. |
| **QA documentation** | `testing-quality` | `webapp-testing` | Use to structure `docs/test-cases.md` (`TC-01` to `TC-34`), regression notes, and test evidence. |
| **Production build verification** | `verification-before-completion` | `testing-quality`, `systematic-debugging` | Run fresh `npm run build` and check output/warnings before claiming completion. |

---

## 4. Compatibility, Audit & Gap Notes

- **`react-typescript` compatibility:** Inspected `SKILL.md` — its guidance on component design, state placement, controlled forms, inline validation, accessibility (`aria-describedby`), and async states applies directly to **JavaScript React**. Only TypeScript-specific typing instructions are excluded. The project **must remain JavaScript**.
- **`vercel-react-best-practices` compatibility:** Contains 70 rules across 8 categories (76 files including `REFERENCE.md`, `metadata.json`, and `rules/*`). Apply `async-`, `bundle-`, `client-`, `rerender-`, `rendering-`, `js-`, and `advanced-` rules that fit a client-side React + Vite SPA; skip `server-*` Next.js/RSC-specific rules.
- **`webapp-testing` script audit:** Statically reviewed `.agents/skills/webapp-testing/scripts/with_server.py`. It is a stdlib Python server-lifecycle wrapper (`subprocess`, `socket`, `time`, `sys`, `argparse`) that starts dev server(s), polls `localhost:<port>`, runs the test command, and terminates the server(s). **Not executed during installation.**
- **Additional discovery gaps:** No separate verified skills were installed for Bootstrap, React Router, Vite, or mock data to avoid bloat and unverified third-party repositories. Official project conventions in `docs/tasks/member03_day01.md` and `docs/api_contracts.md` cover those gaps cleanly.
- **Unmodified files:** Member 01's `.agents/SKILLS_MAP.md`, `.agents/skills/*`, `backend/`, and all `docs/*_contracts.md` were left untouched.
- **`full-stack-dev-skills` inspection & audit:**
  - **Added (6 skills):** `frontend-expert` (12 files), `uiux-designer` (29 files), `browser-automation` (1 file), `docs-generator` (5 files), `grill-me` (2 files), and `grilling` (2 files). Total skills in `.agents/skills/`: **24**.
  - **Static Python script audit (not executed):** `uiux-designer/scripts/{core.py,design_system.py,search.py}` and `code reviewer/scripts/{code_quality_checker.py,pr_analyzer.py,review_report_generator.py}` were scanned for `import`/`subprocess`/`os.system`/`eval`/`exec`/network calls. All use stdlib only with no network or subprocess calls.
  - **Intentionally skipped (3 skills):**
    - `code reviewer` — overlaps with Member 01's `.agents/skills/code-review/` (and folder name has spaces).
    - `007 security audit` — overlaps with Member 01's `.agents/skills/security-review/` (flagged `risk: critical` community skill, folder name has spaces).
    - `sql-optimization` — ConsultBook uses MongoDB + Mongoose, not SQL.
