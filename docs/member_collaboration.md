# ConsultBook – Shared Member Collaboration Document

**Owner & Maintainer:** Member 01 – System Lead & Backend Engineer *(Members 02 & 03 report updates via their individual logs in `docs/logs/`.)*  
**Current Development Day:** Day 01  
**Approved Architecture Version:** `v1.0` (3-layer: React/Vite ↔ Express REST API ↔ MongoDB Atlas/Mongoose)  
**Approved API Contract Version:** `v1.0` ([`docs/api_contracts.md`](api_contracts.md))  
**Approved Database Contract Version:** `v1.0` ([`docs/database_contracts.md`](database_contracts.md))

---

## 1. Team Responsibilities
| Member | Role | Status |
| :--- | :--- | :--- |
| **Member 01** | System Lead & Backend Engineer | Day 01 foundation built & tested (pending Atlas URI & M02 `User.js` integration) |
| **Member 02** | Database & Booking Backend Engineer | Task assigned — [`docs/tasks/member02_day01.md`](tasks/member02_day01.md) (not started) |
| **Member 03** | Frontend & QA Engineer | Task assigned — [`docs/tasks/member03_day01.md`](tasks/member03_day01.md) (not started) |

---

## 2. Shared Project Foundation Status (Day 01)
- [x] Reference PDFs analyzed (`CSC 1051-Assignment.pdf` & `ConsultBook_Project_Guide (3).pdf`)
- [x] Project folder structure established (`backend/`, `frontend/` placeholder, `docs/`, `scripts/`, `resources/`, `.github/`)
- [x] Backend foundation implemented (`app.js`, `server.js`, `config/env.js`, `config/db.js`, `routes/index.js` + 6 routers, `errorHandler.js`, `validate.js`, `validateObjectId.js`, `ApiError.js`, `/api/health`)
- [x] Auth/RBAC foundation implemented (`utils/password.js`, `utils/generateToken.js`, `middleware/auth.js`, `controllers/authController.js`, `routes/authRoutes.js` — awaiting Member 02 `User.js`)
- [x] One-command installer system created (`install.ps1`, `install.sh`, `scripts/verify-setup.mjs`, `docs/system_requirements.md`, `.env.example`)
- [x] Contracts, collaboration rules, logs, and Member 02 / 03 task assignments created
- [ ] Real MongoDB Atlas connection tested (pending Member 02 Atlas cluster & private `MONGODB_URI`)
- [ ] Member 02 models & DB layer implemented
- [ ] Member 03 React + Vite frontend scaffolded

---

## 3. Approved Architecture Decisions
1. JavaScript consistently across backend and frontend.
2. `bcryptjs` (pure JS) used instead of native `bcrypt` for Windows compatibility.
3. Pre-mounted empty module routers in `backend/routes/index.js` to avoid merge conflicts.
4. No competing `User.js` model created by Member 01; `auth.js` and `authController.js` resolve Member 02's `backend/models/User.js` cleanly and return `503` until integrated.
5. `AvailabilitySlots` use hard delete (when no active booking); `Bookings` use cancel (active) and soft delete (`isDeleted: true` for Cancelled/Rejected).
6. Sri Lanka timezone (`+05:30`) for `startAt` calculation.

---

## 4. Dependencies & Integration Instructions
- **Member 02 → Member 01:** Push `backend/models/User.js` first (with `User.hashPassword`, `user.comparePassword`, `isActive`, `role`, and `toJSON` stripping `passwordHash`). Once present, Member 01's `/api/auth/*` and `protect` activate automatically.
- **Member 02 → All:** Share `MONGODB_URI` privately (never in Git/screenshots/public chat).
- **Member 01 → Member 03:** Use [`docs/api_contracts.md`](api_contracts.md) with mock data so frontend work runs in parallel. `GET /api/health` is already ready on port `5000`.
- **Member 03 → Member 01:** Report `frontend/package.json` and any new `.env` keys so `docs/system_requirements.md` and installers stay synchronized.

---

## 5. Open Issues & Decisions Requiring Approval
1. Confirm topic-approval Google Form status with lecturer.
2. Confirm official deadline, submission platform, report format/length, and assessment rubric with lecturer.
3. Confirm whether repo must be public or private, and whether deployment is strictly mandatory.
4. Confirm whether `install.sh` works on macOS/Linux (authored on Windows, untested on POSIX).

---

## 6. Completed Integration Records
*(None yet — first integration checkpoint scheduled after Member 02 and Member 03 complete Day 01 tasks.)*

---

## 7. Next-Day Handover (Day 02 Preview)
- Member 01: Integrate with Member 02's `User.js`, verify live `/api/auth/register` & `/api/auth/login` against Atlas, add `/api/students/me`, `seedAdmin.js`, and initial `/api/admin/*` endpoints.
- Member 02: Lecturer profile endpoints, `updateLecturerProfileByAdmin`, `utils/dateTime.js`, sample seed data, DB constraint tests.
- Member 03: `AuthContext`, Axios interceptors, `ProtectedRoute`, connect Login/Register to API, profile pages, dashboard shells.
