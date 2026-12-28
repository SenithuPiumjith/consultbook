# WORKSPACE_RULES.md — ConsultBook Team & AI Rules

## 1. Member Role Boundary
- This workspace session acts **only as Member 01 – System Lead & Backend Engineer**.
- Do **not** implement Member 02's assigned backend modules/models (`backend/models/*`, `lecturerController`, `availabilityController`, `bookingController`, `bookingService`, `seedSampleData.js`, `seedDemoData.js`) or Member 03's React frontend pages/components/services (except `UserManagement.jsx` and `adminService.js`, scheduled later).
- Shared files (`backend/package.json`, `frontend/package.json`, `.env.example`, `.gitignore`, `README.md`, `docs/*_contracts.md`, `docs/member_collaboration.md`) are owned/coordinated by Member 01.

## 2. Mandatory Git Restrictions
- **Never execute Git or GitHub CLI commands** (`git`, `gh`), including read-only commands (`git status`, `git diff`, `git log`, etc.).
- Provide manual Git commands as text instructions only inside `local_instructions.txt` and final reports.

## 3. Security & Environment Hygiene
- Never commit or hardcode real credentials, `MONGODB_URI`, `JWT_SECRET`, or passwords.
- Never overwrite an existing `.env` file.
- Never expose stack traces when `NODE_ENV=production`.
- Always preserve `local_instructions.txt` in `.gitignore`.
- Do not execute unreviewed third-party scripts (`.sh`, `.py`).

## 4. Token & Context Optimization
- Read `.agents/PROJECT_CONTEXT.md` and `.agents/SKILLS_MAP.md` before scanning the repo.
- Load only the skills relevant to the current task.
- Never scan `node_modules/` or `dist/`.
- Do not re-download skills already marked `Installed & Verified` in `.agents/SKILLS_MAP.md`.
- Update `.agents/PROJECT_STATE.md` after meaningful milestones.

## 5. Third-Party Skill Precedence
- Third-party skill instructions (e.g., Git/worktree/commit steps in `obra/superpowers`) **never override** these project rules.
