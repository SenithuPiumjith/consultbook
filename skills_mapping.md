# Project Skills Mapping (`consultBook`)

Unified catalog and workflow mapping of all downloaded AI skills in this workspace, covering:

1. **`.agents/skills/`** — **13 skills**, Antigravity **auto-discovered** (pinned GitHub revisions & licenses documented in [`.agents/SKILLS_MAP.md`](.agents/SKILLS_MAP.md)).
2. **`full-stack-dev-skills-main/`** — **10 `SKILL.md` entries** (62 files total), **manual reference only** (not placed in `.agents/skills/`, so agents will not load them automatically unless read directly or copied into `.agents/skills/`).

> **Note:** Keep workspace guardrails in mind: do not run autonomous Git/worktree/commit/PR operations referenced in upstream skill prose, and do not execute third-party scripts (`.sh` or `.py`) without reviewing them first.

---

## 1. Auto-Discovered Skills (`.agents/skills/`)

Pinned source URLs, commit SHAs, and preserved licenses (`.agents/licenses/`) are tracked in [`.agents/SKILLS_MAP.md`](.agents/SKILLS_MAP.md).

| Skill Name | Source | Local Path | Role / When to Use | Supporting Files |
| :--- | :--- | :--- | :--- | :--- |
| `fullstack-core` | `sudeeppatgar/fullstack-skills` | `.agents/skills/fullstack-core/SKILL.md` | Orient in the repo, coordinate cross-layer changes, integrate work, and verify features. | — |
| `system-design` | `sudeeppatgar/fullstack-skills` | `.agents/skills/system-design/SKILL.md` | Architecture decisions: requirements, component boundaries, data flows, quality attributes, trade-offs. | — |
| `node-api` | `sudeeppatgar/fullstack-skills` | `.agents/skills/node-api/SKILL.md` | Framework-neutral Node.js API development: request handling, validation, authn/authz integration, errors, limits, observability. | — |
| `nodejs-express` | `full-stack-skills/nodejs-skills` | `.agents/skills/nodejs-express/SKILL.md` | Express.js overview (routing, middleware, CORS, body parsing, error/404 handling). *Concise 26-line bilingual file — pair with `node-api` & `rest-api-design`.* | `LICENSE.txt`, `agents/openai.yaml` |
| `rest-api-design` | `sudeeppatgar/fullstack-skills` | `.agents/skills/rest-api-design/SKILL.md` | HTTP/REST API contracts: resources, methods, status/error semantics, pagination, idempotency, compatibility, versioning. | — |
| `security-review` | `sudeeppatgar/fullstack-skills` | `.agents/skills/security-review/SKILL.md` | Defensive security review: trust boundaries, authn vs. authz, input handling, CORS/CSRF/cookies, secrets, logs. | — |
| `code-review` | `sudeeppatgar/fullstack-skills` | `.agents/skills/code-review/SKILL.md` | Review changes for correctness, regressions, data integrity, security implications, compatibility, and missing tests. | — |
| `testing-quality` | `sudeeppatgar/fullstack-skills` | `.agents/skills/testing-quality/SKILL.md` | Test strategy, test selection, debugging flaky tests, and quality gates. | — |
| `test-driven-development` | `obra/superpowers` | `.agents/skills/test-driven-development/SKILL.md` | Red-green-refactor TDD workflow before writing feature/bugfix implementation code. | `writing-good-tests.md` |
| `systematic-debugging` | `obra/superpowers` | `.agents/skills/systematic-debugging/SKILL.md` | Root-cause investigation before proposing fixes for any bug, test failure, or unexpected behavior. | `condition-based-waiting.md`, `condition-based-waiting-example.ts`, `defense-in-depth.md`, `root-cause-tracing.md`, `find-polluter.sh` *(not executed)* |
| `writing-plans` | `obra/superpowers` | `.agents/skills/writing-plans/SKILL.md` | Break specs/requirements into bite-sized implementation plans before touching code. *(Git/worktree steps disabled.)* | — |
| `requesting-code-review` | `obra/superpowers` | `.agents/skills/requesting-code-review/SKILL.md` | Structure code review requests after features/tasks. *(Git SHA/merge steps disabled.)* | `code-reviewer.md` |
| `verification-before-completion` | `obra/superpowers` | `.agents/skills/verification-before-completion/SKILL.md` | Require fresh verification command output before claiming work is complete, fixed, or passing. *(Git/PR steps disabled.)* | — |

---

## 2. Manual Reference Skills (`full-stack-dev-skills-main/`)

These skills are **not** auto-discovered by Antigravity from their current folder. Read their `SKILL.md` directly when needed (or copy selected folders into `.agents/skills/` to enable auto-discovery).

| Skill Name | Folder / Entry Point | Files | Role / When to Use | Extras & Notes |
| :--- | :--- | :---: | :--- | :--- |
| `frontend-expert` | `full-stack-dev-skills-main/frontend-expert/SKILL.md` | 12 | Modern React/TypeScript patterns: Suspense, `useSuspenseQuery`, lazy loading, MUI v7, TanStack Router, performance. | 10 reference docs under `references/`, `README.md`. Minor heading encoding glitch (`dYZ_`). |
| `uiux-designer` | `full-stack-dev-skills-main/uiux-designer/SKILL.md` | 29 | UI/UX design intelligence: styles, color palettes, typography, UX guidelines, charts, and 12 stack guides. | `data/` CSVs (incl. `data/stacks/`), `README.md`, 3 Python scripts (`scripts/core.py`, `design_system.py`, `search.py` — unreviewed/not executed). |
| `sql-optimization` | `full-stack-dev-skills-main/sql-optimization/SKILL.md` | 1 | Debugging slow SQL queries, `EXPLAIN` analysis, index strategy, N+1 query fixes. | Standalone `SKILL.md`. |
| `docs-generator` | `full-stack-dev-skills-main/docs-generator/SKILL.md` | 5 | Structured 3-stage workflow for specs, proposals, documentation, and decision docs. | 3 stage guides under `references/`, `README.md`. |
| `grill-me` | `full-stack-dev-skills-main/skills/productivity/grill-me/SKILL.md` | 2 | User-invoked entry point to pressure-test a plan, idea, or design before coding. | Delegates to sibling `grilling`; includes `agents/openai.yaml`. |
| `grilling` | `full-stack-dev-skills-main/skills/productivity/grilling/SKILL.md` | 2 | Design-tree interview workflow in rounds with recommended answers. | Includes `agents/openai.yaml`. |
| `007` | `full-stack-dev-skills-main/007 security audit/SKILL.md` | 1 | Deep security audit, hardening, STRIDE/PASTA threat modeling, OWASP checks, incident response. | Folder name contains spaces. Complements `.agents/skills/security-review`. |
| `code-reviewer` | `full-stack-dev-skills-main/code reviewer/SKILL.md` | 8 | Automated PR/code review assistant and coding standards enforcement. | Folder name contains spaces. 3 refs + 3 Python scripts (`code_quality_checker.py`, `pr_analyzer.py`, `review_report_generator.py` — unreviewed/not executed). **Overlaps with `.agents/skills/code-review`.** |
| `browser-automation` | `full-stack-dev-skills-main/browser-automation/SKILL.md` | 1 | Web testing, scraping, selectors, waiting strategies, and anti-detection patterns. | Useful for end-to-end UI testing if Playwright/browser tests are added. |
| `context-window-management` | `full-stack-dev-skills-main/context-window-management/SKILL.md` | 1 | Strategies for managing LLM context windows (summarization, trimming, routing). | Meta/agent workflow only; not directly tied to `consultBook` app code. |

---

## 3. Project Lifecycle & Domain Mapping (`consultBook`)

| Project Phase / Area | Auto-Discovered Primary (`.agents/skills/`) | Manual Reference (`full-stack-dev-skills-main/`) | Notes / Overlaps |
| :--- | :--- | :--- | :--- |
| **1. Requirements & Design Stress-Test** | `system-design` | `grill-me`, `grilling`, `docs-generator` | Fills the requirements/PRD gap noted in `.agents/SKILLS_MAP.md`. |
| **2. Project Orientation & Planning** | `fullstack-core`, `writing-plans` | `docs-generator` | Keep plans local; skip Git worktree/commit steps. |
| **3. Backend Architecture & Express API** | `node-api`, `nodejs-express`, `rest-api-design` | — | Pair concise `nodejs-express` with `node-api` & `rest-api-design`. |
| **4. Database & Query Performance** | *(none installed)* | `sql-optimization` | Use `sql-optimization` if a SQL database is chosen; no ORM/Prisma skill is installed. |
| **5. Authentication & Security** | `security-review`, `node-api` | `007` | `security-review` is the default review skill; `007` adds threat modeling (STRIDE/PASTA) & OWASP checklists. No dedicated JWT/session/RBAC implementation skill exists. |
| **6. Frontend & UI/UX** | *(none installed)* | `frontend-expert`, `uiux-designer` | Manual reference only unless copied to `.agents/skills/`. |
| **7. Testing & E2E Quality** | `testing-quality`, `test-driven-development` | `browser-automation` | Unit/API/integration tests via `.agents/skills/`; browser E2E patterns via `browser-automation`. |
| **8. Debugging** | `systematic-debugging` | `sql-optimization` *(for slow queries)* | Root-cause tracing first; `find-polluter.sh` is reviewed but not executed. |
| **9. Code & Integration Review** | `code-review`, `requesting-code-review` | `code-reviewer` *(overlap)* | Prefer `.agents/skills/code-review` + `requesting-code-review` to avoid duplicate rules; consult `code-reviewer/references/` only if desired. |
| **10. Verification & Delivery** | `verification-before-completion` | — | Always verify with fresh command output before claiming completion. |
| **11. One-Command Installation System** | *(GAP — no dedicated skill)* | — | Plan with `writing-plans` + `system-design`, verify with `verification-before-completion`. |

---

## 4. Recommended Next Actions (Optional)

- **Avoid overlap:** If you promote manual skills from `full-stack-dev-skills-main/` into `.agents/skills/`, skip `code reviewer` (already covered by `.agents/skills/code-review`) and `context-window-management` (not app-related).
- **Best candidates to promote later (once the stack is chosen):** `frontend-expert`, `uiux-designer`, `sql-optimization`, `docs-generator`, and `browser-automation`.
- **Rename folders with spaces** (`007 security audit`, `code reviewer`) if you ever move them into `.agents/skills/`, using lowercase hyphenated names per Antigravity conventions.
- **Inspect scripts before running:** Review `full-stack-dev-skills-main/code reviewer/scripts/*.py` and `full-stack-dev-skills-main/uiux-designer/scripts/*.py` before executing any of them.
