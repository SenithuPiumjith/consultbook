# Member 02 — Backend System & Dependency Requirements

**Owner:** Member 02 – Database & Booking Backend Engineer  
**Purpose:** Verified backend and database inventory for Member 01's one-command installation system (`docs/system_requirements.md`, `install.ps1`, `install.sh`).  
**Source Files Inspected:** `backend/package.json`, `backend/package-lock.json`, `backend/config/env.js`, `backend/config/db.js`, `backend/models/*`, `backend/seed/seedSampleData.js`.

> **Ownership Note:** Member 02 did **not** edit `backend/package.json`, `backend/package-lock.json`, `docs/system_requirements.md`, `.env.example`, or `install.*`. All versions below are verified directly from the existing manifests and lockfile.

---

## A. Backend Technology Inventory

| Technology | Actual Version | Purpose | Required/Optional |
| :--- | :--- | :--- | :--- |
| Node.js | `>=18.0.0` (observed `v24.22.0` on Member 02 machine) | Backend JavaScript runtime & built-in `node:test` runner | Required |
| npm | `11.19.1` (observed on Member 02 machine; bundled with Node.js) | Package manager (`npm ci` / `npm run ...`) | Required |
| Express.js | `^4.21.2` (lockfile: `4.22.3`) | REST API framework & middleware routing | Required |
| Mongoose | `^8.9.5` (lockfile: `8.24.15`) | MongoDB ODM, schemas, validation, indexes | Required |
| MongoDB Atlas | M0 Free Tier (cloud; `mongodb+srv://`) | Primary persistent NoSQL database | Required (external account) |
| jsonwebtoken | `^9.0.2` (lockfile: `9.0.3`) | JWT signing and verification | Required |
| bcryptjs | `^2.4.3` (lockfile: `2.4.3`) | Pure-JS password hashing (cost 10; Windows-friendly) | Required |
| express-validator | `^7.2.1` (lockfile: `7.3.2`) | Request body/query validation | Required |
| cors | `^2.8.5` (lockfile: `2.8.6`) | Cross-Origin Resource Sharing restricted to `FRONTEND_URL` | Required |
| dotenv | `^16.4.7` (lockfile: `16.6.1`) | Loads `backend/.env` configuration | Required |
| nodemon | `^3.1.9` (lockfile: `3.1.14`) | Development auto-restart (`npm run dev`) | Optional (Dev only) |
| Postman / REST Client | Latest | Manual API testing & collection verification | Optional (QA/Dev) |

---

## B. Backend Dependencies (`backend/package.json` & `backend/package-lock.json`)

| Package | Manifest Range | Lockfile Version | Purpose | Production/Development |
| :--- | :--- | :--- | :--- | :--- |
| `bcryptjs` | `^2.4.3` | `2.4.3` | Password hashing & comparison (`User.hashPassword`, `comparePassword`) | Production |
| `cors` | `^2.8.5` | `2.8.6` | Enables CORS for `FRONTEND_URL` | Production |
| `dotenv` | `^16.4.7` | `16.6.1` | Environment variable loading from `backend/.env` | Production |
| `express` | `^4.21.2` | `4.22.3` | HTTP server and REST API routing | Production |
| `express-validator` | `^7.2.1` | `7.3.2` | Input validation on auth, lecturer, availability, and booking routes | Production |
| `jsonwebtoken` | `^9.0.2` | `9.0.3` | Stateless JWT authentication tokens | Production |
| `mongoose` | `^8.9.5` | `8.24.15` | MongoDB connection, schemas, hooks, and indexes | Production |
| `nodemon` | `^3.1.9` | `3.1.14` | Watches files and restarts server during development | Development |

*No additional packages were installed or required by Member 02 on Day 01.*  
*Testing uses Node.js's built-in `node --test tests/*.test.js` runner (zero extra test dependencies).*

---

## C. Runtime Requirements

- **Node.js:** `>=18.0.0` (declared in `backend/package.json` `"engines"`). Member 02 machine has `v24.22.0`.
- **npm:** Bundled with Node.js (observed `11.19.1`).
- **Windows PowerShell Note:** If PowerShell script execution policy blocks `npm.ps1`, run commands using `npm.cmd` (for example `npm.cmd ci`, `npm.cmd test`, `npm.cmd run dev`).

---

## D. Database Requirements

- **Deployment Strategy:** **MongoDB Atlas M0 Free Tier** (cloud-hosted). Local `mongod` is **not** required for development or grading.
- **Database Setup (Manual — Student):**
  1. Create an M0 cluster in MongoDB Atlas.
  2. Create a database user named `consultbook_app` with `Read and write to any database` (or scoped to the `consultbook` database).
  3. Add your current public IP address under **Network Access**.
  4. Copy the Node.js driver connection string.
- **Connection-String Format (placeholder only):**
  ```text
  mongodb+srv://<username>:<password>@<cluster-host>/consultbook?retryWrites=true&w=majority
  ```
- **Required Database Permissions:** Read/Write + index creation on `consultbook` (`users`, `lecturerprofiles`, `availabilityslots`, `bookings`).
- **Connection Verification:**
  - Configured URI triggers `connectDB()` in `backend/config/db.js`.
  - Server logs `MongoDB connected` on startup.
  - `GET /api/health` returns `"database": "connected"`.

---

## E. Environment Variables (Placeholders Only)

| Variable | Example Placeholder | Required For | Owner / Source |
| :--- | :--- | :--- | :--- |
| `PORT` | `5000` | Backend HTTP port (default `5000`) | Member 01 (`config/env.js`) |
| `NODE_ENV` | `development` | Runtime mode (`development` / `production`) | Member 01 (`config/env.js`) |
| `MONGODB_URI` | `mongodb+srv://<username>:<password>@<cluster-host>/consultbook?retryWrites=true&w=majority` | MongoDB Atlas connection | Member 02 (`config/db.js`) |
| `JWT_SECRET` | `<generate-a-long-random-secret-at-least-32-chars>` | Signing/verifying JWT tokens | Member 01 (`utils/generateToken.js`) |
| `JWT_EXPIRES_IN` | `1d` | JWT expiration window (default `1d`) | Member 01 (`utils/generateToken.js`) |
| `FRONTEND_URL` | `http://localhost:5173` | Allowed CORS origin | Member 01 (`app.js`) |
| `SEED_PASSWORD` | `<temporary-seed-password-min-8-chars>` | Optional; used only when running `npm run seed` (`seedSampleData.js`) | Member 02 (`seed/seedSampleData.js`) |

> **Never commit `backend/.env` or share real credentials in Git, PRs, logs, or screenshots.**

---

## F. Installation Requirements

From the repository root (`consultbook/`):

```powershell
cd backend
npm ci
```

*(On Windows PowerShell where `npm.ps1` is blocked by execution policy, use `npm.cmd ci`.)*

Optional sample data seeding (after setting `MONGODB_URI` in `backend/.env`):

```powershell
$env:SEED_PASSWORD="<temporary-seed-password-min-8-chars>"
npm run seed
```

---

## G. Backend Verification

1. **Dependencies installed:** Verify `backend/node_modules` exists after `npm ci`.
2. **Models load cleanly:**
   ```powershell
   node -e "require('./models/User'); require('./models/LecturerProfile'); require('./models/AvailabilitySlot'); require('./models/Booking'); console.log('All models loaded');"
   ```
3. **Automated unit/schema/API tests (no live Atlas required):**
   ```powershell
   npm test
   ```
4. **Server starts:**
   ```powershell
   npm run dev
   ```
   Expected log with valid `MONGODB_URI`:
   - `MongoDB connected`
   - `Server running on port 5000 (development)`
5. **Health check:**
   - `GET http://localhost:5000/api/health`
   - Expected response: `{ "success": true, "message": "API OK", "environment": "development", "database": "connected" }`
6. **Indexes in Atlas:** Confirm `users.email_1`, `lecturerprofiles.userId_1`, `availabilityslots.lecturerId_1_startAt_1`, and `bookings.availabilitySlotId_1` (partial unique) appear in MongoDB Atlas.

---

## H. Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| `npm.ps1 cannot be loaded because running scripts is disabled` | Windows PowerShell execution policy | Use `npm.cmd` instead of `npm` (or run in Command Prompt) |
| `MONGODB_URI is not configured yet` warning | `backend/.env` missing or still has placeholders | Copy `.env.example` to `backend/.env` and replace `<username>`, `<password>`, `<cluster-host>` |
| `MongoServerSelectionError` / connection timeout | Atlas IP allowlist missing current IP or firewall blocks port 27017 | Add your current IP in MongoDB Atlas → Network Access |
| `bad auth : authentication failed` | Wrong Atlas DB username/password or unencoded special chars | Reset user password or URL-encode special characters (e.g., `@` → `%40`) |
| `E11000 duplicate key error` | Duplicate `email`, `userId`, or active booking on same slot | Expected database protection (mapped to HTTP `409` in API) |
| `SEED_PASSWORD environment variable must be set` | Running `npm run seed` without `SEED_PASSWORD` | Set `$env:SEED_PASSWORD` (min 8 chars) before running `npm run seed` |
| `EADDRINUSE` on port `5000` | Another process is already listening on port `5000` | Stop the other server or change `PORT` in `backend/.env` |

---

## I. Compatibility With Member 01's One-Command Installer

- **Installed via `npm ci`:** All 8 packages in section B (`bcryptjs`, `cors`, `dotenv`, `express`, `express-validator`, `jsonwebtoken`, `mongoose`, `nodemon`).
- **System-wide installation required:** Node.js (`>=18.0.0`) with npm.
- **Automatically installable database components:** None needed — the project uses MongoDB Atlas cloud (no local `mongod` service required).
- **External account configuration required:** MongoDB Atlas M0 cluster, database user `consultbook_app`, Network Access IP allowlist, and manual entry of `MONGODB_URI` into `backend/.env`.
- **Platform-specific limitations:** Windows PowerShell execution policy may block `npm.ps1` (use `npm.cmd` or `cmd /c npm`). Pure-JS `bcryptjs` already eliminates native C++ build tool requirements on Windows.

---

## J. Dependency Change Report for Member 01

- **Packages added/removed/upgraded on Day 01:** **None.**
- **Installer update needed:** **No.** Existing `backend/package.json` and `backend/package-lock.json` cover all Day 01 Member 02 models, services, controllers, routes, seed script, and `node:test` tests.
- **Note for `.env.example` (optional):** Member 01 may optionally document `SEED_PASSWORD=` as a commented optional variable in `.env.example` for `npm run seed` convenience.
