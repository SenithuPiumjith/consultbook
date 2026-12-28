# SKILLS_MAP.md — Workspace AI Skills Registry & Mapping

This workspace uses **Antigravity's supported project configuration directory** (`.agents/`).
Installed skills live under `.agents/skills/<skill-name>/SKILL.md` for automatic progressive discovery.
Upstream repository licenses are preserved under `.agents/licenses/<repo>/LICENSE` (and per-skill license files remain inside their skill directory).

> **Workspace Safety Policy (Mandatory)**
> - Do **not** execute autonomous Git operations (`git add`, `git commit`, `git rev-parse`, `git merge-base`, branch creation, pushes, or PRs), even if mentioned in upstream skill prose.
> - Do **not** create Git worktrees (`using-git-worktrees` was intentionally not installed).
> - Do **not** modify other team members' files without explicit user approval.
> - Do **not** execute unreviewed third-party scripts (see script audit notes below).
> - Do **not** re-search or re-download skills marked `Installed & Verified` below.

---

## 1. Source Repositories & Revisions

| Repo ID | Repository URL | Branch | Pinned Revision (SHA) | Commit Date (UTC) | License | Preserved License Path |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Repo 01** | `https://github.com/sudeeppatgar/fullstack-skills` | `main` | `210febc5b084c327985a80a488c282c1efe26fd4` | `2026-11-05T11:30:59Z` | MIT | `.agents/licenses/fullstack-skills/LICENSE` |
| **Repo 02** | `https://github.com/full-stack-skills/nodejs-skills` | `main` | `742b3fb288c45939e1b4332febc5128578cf4816` | `2026-12-15T06:12:37Z` | Apache-2.0 | `.agents/licenses/nodejs-skills/LICENSE` (plus `.agents/skills/nodejs-express/LICENSE.txt`) |
| **Repo 03** | `https://github.com/obra/superpowers` | `main` | `522986dabe61efd8bee711a6ffe30df679cf6195` | `2026-12-12T00:00:15Z` | MIT | `.agents/licenses/superpowers/LICENSE` |

*Installation method:* Direct HTTPS downloads from `raw.githubusercontent.com` pinned to the exact commit SHAs above. No Git or GitHub CLI commands were executed.

---

## 2. Installed Skills Inventory

| Exact Skill Name | Source Repo | Source URL (Pinned) | Local Path | Revision (SHA) | Activation Condition (from `SKILL.md` frontmatter) | Supporting Files | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `fullstack-core` | Repo 01 | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/fullstack-core` | `.agents/skills/fullstack-core/SKILL.md` | `210febc5b084c327985a80a488c282c1efe26fd4` | Use to orient in a repository, plan and coordinate cross-layer changes, integrate specialized work, and verify completed features. | None | Installed & Verified |
| `system-design` | Repo 01 | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/system-design` | `.agents/skills/system-design/SKILL.md` | `210febc5b084c327985a80a488c282c1efe26fd4` | Use to make or review architecture decisions involving requirements, component boundaries, data flows, quality attributes, capacity assumptions, and trade-offs. | None | Installed & Verified |
| `node-api` | Repo 01 | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/node-api` | `.agents/skills/node-api/SKILL.md` | `210febc5b084c327985a80a488c282c1efe26fd4` | Use when implementing or reviewing framework-neutral Node.js services and request handling, including validation, authorization integration, errors, resource limits, and observability. | None | Installed & Verified |
| `rest-api-design` | Repo 01 | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/rest-api-design` | `.agents/skills/rest-api-design/SKILL.md` | `210febc5b084c327985a80a488c282c1efe26fd4` | Use when defining or reviewing HTTP API contracts, resource operations, representations, status and error semantics, pagination, compatibility, or versioning. | None | Installed & Verified |
| `security-review` | Repo 01 | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/security-review` | `.agents/skills/security-review/SKILL.md` | `210febc5b084c327985a80a488c282c1efe26fd4` | Use when assessing application code or configuration for security risks involving sensitive data, trust boundaries, authentication, authorization, input handling, secrets, or dependencies. | None | Installed & Verified |
| `code-review` | Repo 01 | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/code-review` | `.agents/skills/code-review/SKILL.md` | `210febc5b084c327985a80a488c282c1efe26fd4` | Use when reviewing a proposed change for correctness, regressions, security implications, data integrity, compatibility, or missing verification. | None | Installed & Verified |
| `testing-quality` | Repo 01 | `https://github.com/sudeeppatgar/fullstack-skills/tree/210febc5b084c327985a80a488c282c1efe26fd4/skills/testing-quality` | `.agents/skills/testing-quality/SKILL.md` | `210febc5b084c327985a80a488c282c1efe26fd4` | Use when selecting, writing, debugging, or reviewing tests and quality gates for application changes or regressions. | None | Installed & Verified |
| `nodejs-express` *(requested as `express`)* | Repo 02 | `https://github.com/full-stack-skills/nodejs-skills/tree/742b3fb288c45939e1b4332febc5128578cf4816/skills/nodejs-express` | `.agents/skills/nodejs-express/SKILL.md` | `742b3fb288c45939e1b4332febc5128578cf4816` | Provides comprehensive guidance for Express.js framework including routing, middleware, request handling, templating, and API development. Use when the user asks about Express, needs to create Express applications, set up routes, implement middleware, or build REST APIs. | `LICENSE.txt`, `agents/openai.yaml` | Installed & Verified (Concise overview — see Gaps) |
| `systematic-debugging` | Repo 03 | `https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging` | `.agents/skills/systematic-debugging/SKILL.md` | `522986dabe61efd8bee711a6ffe30df679cf6195` | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes. | `condition-based-waiting.md`, `condition-based-waiting-example.ts`, `defense-in-depth.md`, `root-cause-tracing.md`, `find-polluter.sh` (reviewed, not executed) | Installed & Verified |
| `verification-before-completion` | Repo 03 | `https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion` | `.agents/skills/verification-before-completion/SKILL.md` | `522986dabe61efd8bee711a6ffe30df679cf6195` | Use when about to claim work is complete, fixed, or passing, before committing or creating PRs — requires running verification commands and confirming output before making any success claims; evidence before assertions always. | None | Installed & Verified (Git/PR steps disabled) |
| `writing-plans` | Repo 03 | `https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans` | `.agents/skills/writing-plans/SKILL.md` | `522986dabe61efd8bee711a6ffe30df679cf6195` | Use when you have a spec or requirements for a multi-step task, before touching code. | None | Installed & Verified (Git/worktree steps disabled) |
| `requesting-code-review` | Repo 03 | `https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review` | `.agents/skills/requesting-code-review/SKILL.md` | `522986dabe61efd8bee711a6ffe30df679cf6195` | Use when completing tasks, implementing major features, or before merging to verify work meets requirements. | `code-reviewer.md` | Installed & Verified (Git SHA/merge steps disabled) |
| `test-driven-development` | Repo 03 | `https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development` | `.agents/skills/test-driven-development/SKILL.md` | `522986dabe61efd8bee711a6ffe30df679cf6195` | Use when implementing any feature or bugfix, before writing implementation code. | `writing-good-tests.md` | Installed & Verified |

---

## 3. Mapping to Member 01 Responsibilities & Workstreams

| Workstream / Responsibility | Primary Skill(s) | Supporting Skill(s) | Coverage | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Member 01 Responsibilities (Project Orientation & Orchestration)** | `fullstack-core` | `writing-plans`, `verification-before-completion` | Full | Orient in repo, coordinate cross-layer tasks, plan multi-step work, verify before claiming done. |
| **Architecture** | `system-design` | `fullstack-core`, `writing-plans` | Full | Requirements, component boundaries, data flows, quality attributes, capacity assumptions, trade-offs. |
| **Backend Foundation** | `node-api`, `nodejs-express` | `systematic-debugging`, `test-driven-development` | Good (note Express depth gap) | `node-api` covers request lifecycle, validation, errors, timeouts, limits, logging. `nodejs-express` provides high-level Express orientation; pair both. |
| **Authentication (& Authorization)** | `security-review`, `node-api` | `rest-api-design`, `code-review` | Partial (no dedicated JWT/session/RBAC implementation skill) | `node-api` handles authn/authz request integration; `security-review` audits identity vs. permission, ownership/tenant checks, CORS/CSRF/cookies, secrets, and logs. |
| **API Contracts** | `rest-api-design` | `node-api`, `code-review`, `testing-quality` | Full | Resource modeling, HTTP semantics, status/error shapes (incl. RFC 9457), pagination, idempotency, versioning, compatibility. |
| **Integration Review** | `code-review`, `requesting-code-review` | `fullstack-core`, `security-review` | Full | `code-review` inspects correctness, regressions, data integrity, API compatibility. `requesting-code-review` + `code-reviewer.md` structure review handoffs without running Git SHA commands. |
| **System Requirements** | `system-design` | `writing-plans`, `fullstack-core` | Partial (no dedicated requirements-elicitation/PRD skill) | `system-design` captures goals, non-goals, constraints, quality attributes, and open questions; `writing-plans` translates specs into task plans. |
| **One-Command Installation System** | *(No dedicated skill available)* | `writing-plans`, `system-design`, `verification-before-completion` | **GAP** | None of the 3 source repos provides a skill for authoring cross-platform bootstrap/installer scripts (e.g., dependency checks, `.env` scaffolding, DB init, smoke check). Use `writing-plans` + `system-design` to design and `verification-before-completion` to verify manually. |
| **Testing and Verification** | `testing-quality`, `test-driven-development`, `verification-before-completion` | `systematic-debugging` | Full | Test strategy & quality gates (`testing-quality`), red-green-refactor (`test-driven-development`), root-cause investigation (`systematic-debugging`), evidence-before-claims (`verification-before-completion`). |

---

## 4. Documented Gaps, Discrepancies & Exclusions

### Gaps & Partial Coverage
1. **One-command installation system — GAP:** No skill exists in Repo 01, Repo 02, or Repo 03 specifically for designing/maintaining cross-platform one-command project setup scripts. No skill name was invented.
2. **Express.js skill identifier & depth (`nodejs-express`):**
   - Requested identifier `express` does **not** exist in `full-stack-skills/nodejs-skills`; the verified actual directory/identifier is `nodejs-express` (renamed per upstream `standardize-skill-identifiers`).
   - `skills/nodejs-express/SKILL.md` is a concise 26-line bilingual file (English YAML frontmatter + brief Chinese body) covering high-level Express concepts (`express()`, routing, `cors`, `helmet`, `morgan`, error middleware, 404). Pair it with `node-api`, `rest-api-design`, and `security-review` for concrete backend work.
3. **Authentication & authorization implementation specifics — Partial:** No standalone JWT/OAuth/session/RBAC implementation skill is available in the 3 source repos. Framework-neutral integration (`node-api`) and defensive security review (`security-review`) are installed.
4. **System requirements elicitation — Partial:** No standalone PRD/requirements-elicitation skill was installed from the 3 repos (`obra/superpowers`'s `brainstorming` was intentionally excluded as outside the selected list). Note: an unmanaged pre-existing directory `full-stack-dev-skills-main/docs-generator/` exists locally outside `.agents/skills/`.
5. **Uninstalled sibling cross-links in Repo 01 skills:** `fullstack-core`, `node-api`, `testing-quality`, `rest-api-design`, `security-review`, `system-design`, and `code-review` contain relative Markdown links to unselected Repo 01 skills (`nestjs-development`, `database-prisma`, `react-typescript`, `ci-cd`, `docker-devops`). These were intentionally not installed to keep the workspace focused. Upstream `SKILL.md` files were preserved verbatim.

### Intentionally Excluded Skills
- **Repo 01 (`sudeeppatgar/fullstack-skills`):** `ci-cd`, `cloud-production-ops`, `database-prisma`, `debugging-root-cause` (covered by `systematic-debugging`), `docker-devops`, `documentation-handoffs`, `git-workflows`, `integrations-async-jobs`, `nestjs-development`, `performance-observability`, `react-typescript`.
- **Repo 02 (`full-stack-skills/nodejs-skills`):** `nodejs-fastify`, `nodejs-koa`, `nodejs-nestjs`, OpenSpec files (`.agents/skills/openspec-*`, `.zcode/`, `.kimi-code/`).
- **Repo 03 (`obra/superpowers`):** `using-git-worktrees`, `finishing-a-development-branch`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `using-superpowers`, `writing-skills`, `brainstorming`, `diagnosing-superpowers`, `receiving-code-review`.

### Third-Party Script & Git-Reference Audit
- **`.agents/skills/systematic-debugging/find-polluter.sh`:** Static read-only review performed; it is a bash test-bisection helper that loops over matching test files running `npm test "$TEST_FILE"` to detect unwanted file/state creation. **Not executed** during installation.
- **Git/worktree/commit prose in Repo 03 & Repo 01 skills:**
  - `writing-plans`: references `superpowers:using-git-worktrees`, `git add`, and `git commit` steps.
  - `requesting-code-review`: references `git rev-parse` and `git merge-base`.
  - `verification-before-completion`: mentions committing/PRs in activation text.
  - `systematic-debugging` & `code-review`: mention inspecting `git diff` / recent commits.
  - Under workspace policy, **do not run any Git mutation, commit, PR, or worktree commands**; adapt those steps to local file inspection and direct verification output instead.
- **Pre-existing folder preserved:** `full-stack-dev-skills-main/` at the workspace root was left untouched and is **not** part of `.agents/skills/`.
