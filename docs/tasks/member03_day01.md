# Member 03 — Day 01 Task Assignment

**Role:** Frontend & QA Engineer  
**Reference PDFs:** `CSC 1051-Assignment.pdf` and `ConsultBook_Project_Guide (3).pdf` (Chapters 7.3, 12.3, 13.4, 15, 16)  
**Shared Foundation:** Provided by Member 01 (`frontend/.env.example`, `GET /api/health` running on `http://localhost:5000/api`)  
**Approved API Contract:** [`docs/api_contracts.md`](../api_contracts.md) (`v1.0`) — *use mock data to build independently without waiting for Member 02!*

---

## 1. Exact Scope to Implement (Day 01)
1. **React + Vite Foundation (`frontend/`):**
   - Initialize Vite React (JavaScript, not TypeScript) app inside `frontend/` (preserving `frontend/.env.example`).
   - Install project-local packages: `react-router-dom`, `axios`, `bootstrap`, `react-bootstrap`.
   - Import `'bootstrap/dist/css/bootstrap.min.css'` in `src/main.jsx` before custom CSS.
2. **Folder Structure, Theme & Shared Layout:**
   - Folders: `src/{assets,components,context,layouts,pages,routes,services,styles,utils}` and `pages/{auth,student,lecturer,admin}`.
   - `src/styles/theme.css` (ConsultBook palette: Navy `#0B1F3A`, Royal `#1F4FD8`, Cyan `#00B8D9`).
   - `src/layouts/MainLayout.jsx` with responsive Navbar and Footer.
3. **Routing Skeleton (`src/routes/AppRoutes.jsx`):**
   - Placeholder pages for `/`, `/login`, `/register`, `/student`, `/lecturers`, `/lecturers/:id`, `/book/:slotId`, `/student/bookings`, `/lecturer`, `/lecturer/availability`, `/lecturer/requests`, `/admin`, `/admin/users`, `/admin/bookings`, `/unauthorized`, and `*` (404).
4. **Student & Lecturer UI Foundations + Login/Register Forms:**
   - Build `LoginPage.jsx` and `RegisterPage.jsx` with client-side validation (email format, password ≥8 with letter & number, confirm password match) and inline Bootstrap feedback.
5. **Reusable Components & Mock Data:**
   - Prepare reusable UI foundations and mock data matching [`docs/api_contracts.md`](../api_contracts.md) so you never wait on Member 02.
6. **API Service Layer (`src/services/api.js`):**
   - Create shared Axios instance reading `import.meta.env.VITE_API_URL`.
   - Add a temporary health-check call on `Home.jsx` calling `GET /health` to prove frontend ↔ backend connectivity (`"API OK"`).
7. **QA Documentation & Task Board:**
   - Create `docs/test-cases.md` with the template from Project Guide Chapter 16 (`TC-01` to `TC-34`).
   - Set up the GitHub Projects Kanban board (`Backlog`, `Ready`, `In Progress`, `In Review`, `Testing`, `Done`) with P0/P1 issues.

---

## 2. Files You Must NOT Modify
- Everything inside `backend/`, `install.ps1`, `install.sh`, `scripts/*`, `.env.example` (root), `docs/api_contracts.md`, `docs/database_contracts.md`, `docs/member_collaboration.md`, `docs/logs/member01_log.md`, `docs/logs/member02_log.md`.
- Note: `frontend/src/pages/admin/UserManagement.jsx` and `frontend/src/services/adminService.js` are scheduled for Member 01 later.

---

## 3. Dependencies to Report to Member 01
- Share your generated `frontend/package.json` and any new `VITE_*` variables so Member 01 can keep `docs/system_requirements.md` and the one-command installer up to date.
- Report any API contract mismatches or questions in `docs/logs/member03_log.md`.

---

## 4. Day 01 Completion Criteria
- [ ] `npm run dev` inside `frontend/` serves `http://localhost:5173` without console errors
- [ ] All routes render placeholders cleanly + 404 fallback works
- [ ] Login & Register forms validate client-side with clear inline errors
- [ ] Temporary home health check displays `"API OK"` from `http://localhost:5000/api/health`
- [ ] `docs/test-cases.md` created & GitHub Projects board initialized
- [ ] `docs/logs/member03_log.md` updated honestly
