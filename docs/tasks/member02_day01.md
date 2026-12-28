# Member 02 — Day 01 Task Assignment

**Role:** Database & Booking Backend Engineer  
**Reference PDFs:** `CSC 1051-Assignment.pdf` and `ConsultBook_Project_Guide (3).pdf` (Chapters 7.3, 10, 12, 13.5)  
**Shared Foundation:** Provided by Member 01 (`backend/app.js`, `server.js`, `config/env.js`, `config/db.js`, `middleware/*`, `utils/*`, `routes/index.js`, empty routers)  
**Approved Contracts:** [`docs/api_contracts.md`](../api_contracts.md) (`v1.0`) · [`docs/database_contracts.md`](../database_contracts.md) (`v1.0`)

---

## 1. Exact Files & Modules to Implement (Day 01)
1. **MongoDB Atlas setup (manual):** Create M0 free cluster, database user `consultbook_app`, add current IP to Network Access, copy `MONGODB_URI` into your local `backend/.env` and share **privately** with Member 01 and Member 03.
2. **Database connection review (`backend/config/db.js`):** Take ownership of the Day 01 skeleton `backend/config/db.js` and confirm connection against Atlas (`"MongoDB connected"`).
3. **Mongoose models (`backend/models/`):**
   - `backend/models/User.js` *(**Priority 1** — unblocks Member 01's `/api/auth/*` and `protect` middleware; include `User.hashPassword(plain)`, `user.comparePassword(plain)`, `select: false` on `passwordHash`, `toJSON` transform, unique `email`, `role` enum, `isActive`)*
   - `backend/models/LecturerProfile.js` *(unique `userId` ref to `User`, department, faculty, specialization, officeLocation, bio)*
   - `backend/models/AvailabilitySlot.js` *(`lecturerId`, `date`, `startTime`, `endTime`, `startAt` pre-validate hook in `+05:30`, `availabilityStatus` enum, compound index `{ lecturerId: 1, startAt: 1 }`)*
   - `backend/models/Booking.js` *(refs, snapshot fields, `consultationReason`, `bookingStatus` enum, `lecturerNote`, `isActive`, `isDeleted`, partial unique index `{ availabilitySlotId: 1 }` with `partialFilterExpression: { isActive: true }`)*
4. **Foundations for Lecturer Profile, Availability & Booking Backend:** Keep module routes ready (`lecturerRoutes.js`, `availabilityRoutes.js`, `bookingRoutes.js`) and begin `docs/database.md` + `backend/seed/seedSampleData.js` skeleton (fictional data only, password from `SEED_PASSWORD`).

---

## 2. Validation & Testing Requirements
- Verify Mongoose schema validation rejects missing required fields (`ValidationError`) and duplicate emails (`code: 11000`).
- Verify `User.js` loads cleanly with `node -e "require('./models/User')"` from `backend/`.
- Confirm indexes appear in Atlas (especially `users.email`, `lecturerprofiles.userId`, `bookings.availabilitySlotId`).
- Verify `seedSampleData.js` can be run twice without errors.

---

## 3. Files You Must NOT Modify
- Member 01 files: `backend/server.js`, `backend/app.js`, `backend/routes/index.js`, `authRoutes.js`, `adminRoutes.js`, `studentRoutes.js`, `authController.js`, `middleware/*`, `utils/ApiError.js`, `utils/password.js`, `utils/generateToken.js`, `install.*`, `scripts/*`, `docs/api_contracts.md`, `docs/database_contracts.md`, `docs/member_collaboration.md`.
- Member 03 files: everything inside `frontend/`.

---

## 4. Dependencies to Report to Member 01
- Notify Member 01 immediately once `backend/models/User.js` is pushed so live auth integration tests can run.
- Share `MONGODB_URI` privately (never in Git, PRs, or screenshots).
- Report any proposed schema or `backend/package.json` changes in `docs/logs/member02_log.md`.

---

## 5. Day 01 Completion Criteria
- [ ] Atlas M0 cluster active & `backend/config/db.js` connects cleanly
- [ ] All 4 Mongoose models match `docs/database_contracts.md`
- [ ] Required indexes created & verified
- [ ] `docs/database.md` draft & repeatable `seedSampleData.js` skeleton created
- [ ] `docs/logs/member02_log.md` updated honestly
