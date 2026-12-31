# Member 02 Development Log — Database & Booking Backend Engineer

- **Development day:** Day 01
- **Date:** 2026-12-28
- **Role:** Database & Booking Backend Engineer
- **Assigned tasks:** [`docs/tasks/member02_day01.md`](../tasks/member02_day01.md)

---

## 1. Objectives Analyzed
- Reviewed `docs/tasks/member02_day01.md`, `docs/database_contracts.md` (`v1.0`), `docs/api_contracts.md` (`v1.0`), `docs/project_requirements.md`, `docs/collaboration_rules.md`, and `docs/member_collaboration.md`.
- Reviewed Member 01's backend foundation (`app.js`, `server.js`, `config/db.js`, `config/env.js`, `middleware/*`, `utils/*`, `controllers/authController.js`, `routes/index.js`).
- Confirmed MongoDB Atlas M0 free tier is the project database strategy (local `mongod` is not required).
- Confirmed `bcryptjs` (pure JS, cost 10) is used instead of native `bcrypt` for Windows compatibility.

---

## 2. Tasks Completed
- [x] **Priority 1 — `backend/models/User.js`** implemented with `fullName`, unique lowercase `email`, `passwordHash` (`select: false`), `role` enum (`student`, `lecturer`, `admin`), `studentIndexNumber`, `isActive`, `timestamps`, `toJSON` transform (strips `passwordHash`, `__v`), static `User.hashPassword(plain)`, and instance `user.comparePassword(plain)`.
- [x] **`backend/models/LecturerProfile.js`** implemented with unique `userId` ref to `User`, `department`, `faculty`, `specialization`, `officeLocation`, `bio`, `timestamps`, and `toJSON` transform.
- [x] **`backend/models/AvailabilitySlot.js`** implemented with `lecturerId`, `date`, `startTime`, `endTime`, `startAt` pre-validate hook (`+05:30`), 15–120 min duration validation, `availabilityStatus` enum, and compound index `{ lecturerId: 1, startAt: 1 }`.
- [x] **`backend/models/Booking.js`** implemented with refs, snapshot fields, `consultationReason`, `bookingStatus` enum, `lecturerNote`, `isActive`, `isDeleted`, partial unique index `{ availabilitySlotId: 1 }` (`partialFilterExpression: { isActive: true }`), and query indexes `{ studentId: 1, startAt: -1 }`, `{ lecturerId: 1, startAt: 1 }`.
- [x] **`backend/utils/dateTime.js`** implemented for `+05:30` `startAt` computation, calendar date/time validation, duration check, and half-open interval overlap check.
- [x] **`backend/services/bookingService.js`** implemented with atomic slot claim, student overlap detection, `11000` → `409` mapping, slot release rollback, lecturer overlap detection, and status transition rules.
- [x] **Controllers & Routes implemented:**
  - `backend/controllers/lecturerController.js` + `backend/routes/lecturerRoutes.js` (5 endpoints + exported `updateLecturerProfileByAdmin` for Member 01)
  - `backend/controllers/availabilityController.js` + `backend/routes/availabilityRoutes.js` (6 endpoints)
  - `backend/controllers/bookingController.js` + `backend/routes/bookingRoutes.js` (8 endpoints)
- [x] **`backend/seed/seedSampleData.js`** repeatable/idempotent fictional seed script (reads `SEED_PASSWORD` from env, never deletes or overwrites existing data).
- [x] **`docs/database.md`** draft database documentation created.
- [x] **`docs/member02_backend_requirements.md`** verified backend system & dependency inventory created for Member 01's one-command installer.
- [x] **`backend/tests/member02.test.js`** unit, schema, service, and Express route guard tests created and executed.
- [x] **`local_instructions.txt`** created in repository root (gitignored).

---

## 3. Files Created
- `backend/models/User.js`
- `backend/models/LecturerProfile.js`
- `backend/models/AvailabilitySlot.js`
- `backend/models/Booking.js`
- `backend/utils/dateTime.js`
- `backend/services/bookingService.js`
- `backend/controllers/lecturerController.js`
- `backend/controllers/availabilityController.js`
- `backend/controllers/bookingController.js`
- `backend/seed/seedSampleData.js`
- `backend/tests/member02.test.js`
- `docs/database.md`
- `docs/member02_backend_requirements.md`
- `local_instructions.txt` *(local only, ignored by `.gitignore`)*

## 4. Files Modified
- `backend/routes/lecturerRoutes.js` *(Member 02 owned)*
- `backend/routes/availabilityRoutes.js` *(Member 02 owned)*
- `backend/routes/bookingRoutes.js` *(Member 02 owned)*
- `docs/logs/member02_log.md` *(Member 02 owned)*

*(No Member 01 shared files, auth foundation files, contracts, or Member 03 frontend files were modified.)*

---

## 5. API Endpoints Implemented (19 Endpoints + 1 Admin Handler Export)
- **Lecturers (`/api/lecturers`):** `GET /`, `GET /filters`, `GET /me`, `PUT /me`, `GET /:id` *(plus exported `updateLecturerProfileByAdmin` for Member 01's `PUT /api/admin/lecturers/:id`)*
- **Availability (`/api/availability`):** `POST /`, `GET /mine`, `GET /lecturer/:lecturerId`, `GET /:id`, `PUT /:id`, `DELETE /:id`
- **Bookings (`/api/bookings`):** `POST /`, `GET /my`, `GET /requests`, `GET /:id`, `PUT /:id`, `PATCH /:id/status`, `PATCH /:id/cancel`, `DELETE /:id`

---

## 6. Tests Performed & Results
- **`npm.cmd ci`** (in `backend/`): Passed — installed 136 packages cleanly.
- **Model load check** (`node -e "require('./models/User'); ..."`): Passed — all 4 models loaded cleanly.
- **Automated tests** (`npm.cmd test`): **18 / 18 passed, 0 failed** (duration ~2.17s)
  - 8 tests from Member 01's `backend/tests/day01.test.js`
  - 10 tests from Member 02's `backend/tests/member02.test.js` (dateTime helpers, all 4 Mongoose schemas & indexes, `User` password helpers & `toJSON`, booking status transitions, atomic claim overlap rollback & `11000` handling, `escapeRegex`, route `401`/`403`/`400` guards)
- **Blocked / Not Yet Executed (Require Live Atlas URI):**
  - Live MongoDB Atlas connection via `backend/config/db.js`
  - Confirming index creation directly in MongoDB Atlas UI
  - Running `seedSampleData.js` twice against live MongoDB Atlas
  - End-to-end live CRUD & concurrent double-booking race test against Atlas

---

## 7. Dependencies, Blockers & Shared-File Requests
- **Dependency Ready for Member 01:** `backend/models/User.js` is now implemented and matches `authController.js` and `middleware/auth.js` expectations. No changes to `backend/routes/index.js` are required (routers are already pre-mounted).
- **Optional Integration for Member 01:** Wire `PUT /api/admin/lecturers/:id` in `backend/routes/adminRoutes.js` to `updateLecturerProfileByAdmin` exported from `backend/controllers/lecturerController.js`.
- **Optional `.env.example` addition (Member 01):** Consider adding `# SEED_PASSWORD=` as a commented optional variable for `npm run seed`.
- **Blocker (Manual):** Live Atlas M0 cluster creation, `consultbook_app` DB user, Network Access IP allowlist, and `backend/.env` creation with real `MONGODB_URI` and `JWT_SECRET` must be completed manually by the student.
- **Skill Note:** `mongodb/agent-skills` is not yet installed in `.agents/skills/` (Member 01's existing 13 skills are in `.agents/SKILLS_MAP.md`). Report to Member 01 if you want MongoDB skills added to the shared `.agents/` directory.
- **Contract Conflicts:** None identified.

---

## 8. Integration Handover for Member 01
- **Model imports:** `backend/models/User.js`, `LecturerProfile.js`, `AvailabilitySlot.js`, `Booking.js`
- **Route mounts:** Already mounted in `backend/routes/index.js` (`/api/lecturers`, `/api/availability`, `/api/bookings`)
- **Admin handler export:** `const { updateLecturerProfileByAdmin } = require('../controllers/lecturerController');`
- **Environment variables:** `PORT`, `NODE_ENV`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`, optional `SEED_PASSWORD`
- **No `package.json` changes made.**

---

## 9. Next Tasks
1. Student sets up MongoDB Atlas M0 cluster and populates local `backend/.env` (see `local_instructions.txt`).
2. Verify live connection (`MongoDB connected`), Atlas indexes, and run `seedSampleData.js` twice.
3. Share `MONGODB_URI` privately with Member 01 and Member 03.
4. Notify Member 01 that `backend/models/User.js` is ready for live auth integration testing.
5. Prepare Day 02 live CRUD & double-booking race test evidence (`docs/crud-evidence.md` and Postman collection).
