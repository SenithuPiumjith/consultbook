# ConsultBook – Team Collaboration Rules

**Owner:** Member 01 – System Lead & Backend Engineer

---

## 1. Member Responsibilities
- **Member 01 (System Lead & Backend Engineer):** Architecture, shared foundation, backend setup, auth/RBAC, middleware, admin API & User Management UI, API/DB contracts, installer & system requirements, collaboration docs, integration reviews, backend deployment.
- **Member 02 (Database & Booking Backend Engineer):** MongoDB Atlas setup, Mongoose models, lecturer profile API, availability CRUD, booking CRUD & conflict prevention, seed scripts, DB/API tests, database documentation.
- **Member 03 (Frontend & QA Engineer):** React + Vite + Bootstrap 5 app, routing, layouts, reusable components, student/lecturer/admin dashboard views (except `UserManagement.jsx`), API service layer (except `adminService.js`), mock data, QA test cases, user guide, report compilation.

---

## 2. File Ownership Matrix
- **Member 01 owns:** `backend/server.js`, `backend/app.js`, `backend/config/env.js`, `backend/routes/index.js`, `backend/routes/authRoutes.js`, `backend/routes/adminRoutes.js`, `backend/routes/studentRoutes.js`, `backend/controllers/authController.js`, `backend/controllers/adminController.js`, `backend/controllers/studentController.js`, `backend/middleware/*`, `backend/utils/ApiError.js`, `backend/utils/password.js`, `backend/utils/generateToken.js`, `backend/seed/seedAdmin.js`, `install.ps1`, `install.sh`, `scripts/verify-setup.mjs`, `.github/*`, `.gitignore`, `README.md`, `docs/*_contracts.md`, `docs/system_requirements.md`, `docs/project_requirements.md`, `docs/collaboration_rules.md`, `docs/member_collaboration.md`, `docs/logs/member01_log.md`, `docs/tasks/*`. *(Later: `frontend/src/pages/admin/UserManagement.jsx`, `frontend/src/services/adminService.js`.)*
- **Member 02 owns:** `backend/config/db.js` *(handover from M01 Day 01 skeleton)*, `backend/models/*`, `backend/controllers/lecturerController.js`, `availabilityController.js`, `bookingController.js`, `backend/routes/lecturerRoutes.js`, `availabilityRoutes.js`, `bookingRoutes.js`, `backend/services/bookingService.js`, `backend/utils/dateTime.js`, `backend/seed/seedSampleData.js`, `seedDemoData.js`, `docs/database.md`, `docs/crud-evidence.md`, `docs/postman/*`, `docs/logs/member02_log.md`.
- **Member 03 owns:** `frontend/` *(except `UserManagement.jsx` & `adminService.js`)*, `docs/test-cases.md`, `docs/user-guide.md`, `docs/logs/member03_log.md`.

**Strict rule:** Members **must not** edit, overwrite, rename, delete, or refactor another member's files. Report issues to Member 01 and record them in your own log.

---

## 3. Shared File & Contract Modification Rules
- **Shared files:** `backend/package.json`, `frontend/package.json`, `.env.example`, `README.md`, `.gitignore`, `docs/api_contracts.md`, `docs/database_contracts.md`.
- Before changing a shared file or adding a dependency, report the request to **Member 01**.
- API/DB contract changes must be documented and approved before dependent code changes.

---

## 4. Dependency Reporting & Integration Process
- Cross-member dependencies (e.g., `models/User.js`, response shape changes, CORS URL) are coordinated through Member 01.
- Each member updates their own `docs/logs/memberXX_log.md` daily.
- Only Member 01 updates `docs/member_collaboration.md`.

---

## 5. Manual Git Workflow (Students Operate Manually)
- **Branches:** `main` (protected release branch), `develop` (integration branch), `feature/<module>` (short-lived task branches), `fix/<short-description>`.
- **Rules:** Always pull latest `develop` before branching; small frequent commits under each member's own GitHub account; never commit `.env`, `node_modules/`, `dist/`, or `local_instructions.txt`; open PRs into `develop` with at least one peer review before merging.
- **Conflict resolution:** Stop, discuss with the file owner, edit markers cleanly, re-run tests, and never force-push `main` or `develop`.

---

## 6. Testing Expectations
- Every member tests their own work before opening a PR.
- Member 01 runs backend foundation/security/RBAC tests (`npm test` + Postman Security folder).
- Member 02 runs DB constraint, availability/booking CRUD, and double-booking race tests.
- Member 03 maintains `docs/test-cases.md` and executes functional, UI, responsive, and E2E tests.
