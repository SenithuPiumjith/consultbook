# ConsultBook – REST API Contracts (`v1.0`)

**Owner:** Member 01 – System Lead & Backend Engineer  
**Status:** Approved Day 01 Contract (34 endpoints + `/api/health`)  
**Base URL (Dev):** `http://localhost:5000/api`  
**Auth Header:** `Authorization: Bearer <jwt-token>`  
**Source:** Aligned with `ConsultBook_Project_Guide (3).pdf` Chapter 11 & `CSC 1051-Assignment.pdf`.

> **Parallel Development Note:** Member 03 can build the React service layer and mock data directly against this contract without waiting for Member 02's implementation.

---

## 1. Conventions & Standard Envelopes

- **Content type:** `application/json`
- **Success envelope (general):** `{ "success": true, "data": ... }` (paginated lists add `"pagination": { "page", "limit", "total", "pages" }`)
- **Success envelope (auth):**
  - `POST /api/auth/register` / `POST /api/auth/login`: `{ "success": true, "token": "<jwt>", "user": { ... } }`
  - `GET /api/auth/me`: `{ "success": true, "user": { ... } }`
- **Error envelope:** `{ "success": false, "message": "...", "errors": [{ "field": "...", "message": "..." }]? }` *(no `stack` when `NODE_ENV=production`)*
- **Never return `passwordHash`** in any response.
- **ID format:** MongoDB 24-character hex `ObjectId` (invalid IDs return `400`).

---

## 2. System Health Endpoint

| Method | Path | Role | Response | Owner |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | `200 { success: true, message: "API OK", environment, database }` | M01 *(Implemented Day 01)* |

---

## 3. Authentication & Student Profile (M01)

| Method | Path | Purpose | Role | Request Body / Params | Success Response | Validation & Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Student registration | Public | `{ fullName, email, password, studentIndexNumber? }` | `201 { success, token, user }` | `fullName` 2–80; valid `email`; `password` ≥8 with letter & digit; `role` in body **ignored** (forced `student`). Errors: `400`, `409` duplicate email, `503` if `User` model missing. |
| `POST` | `/api/auth/login` | Log in (all roles) | Public | `{ email, password }` | `200 { success, token, user }` | Valid `email`, non-empty `password`. Errors: `400`, `401` `"Invalid email or password"` (generic), `403` `"Account disabled"` (checked after password). |
| `GET` | `/api/auth/me` | Restore current session | Any logged in | Bearer token | `200 { success, user }` | `401` missing/invalid/expired/inactive |
| `POST` | `/api/auth/logout` | Acknowledge logout (client drops token) | Any logged in | Bearer token | `200 { success: true, message: "Logged out" }` | `401` |
| `GET` | `/api/students/me` | View own student profile | `student` | Bearer token | `200 { success: true, data: user }` | `401`, `403` |
| `PUT` | `/api/students/me` | Update own student profile | `student` | `{ fullName?, studentIndexNumber? }` | `200 { success: true, data: user }` | Whitelisted fields only (ignore `role`, `isActive`). Errors: `400`, `401`, `403` |

---

## 4. Lecturer Profiles & Search (M02)

| Method | Path | Purpose | Role | Params / Body | Success Response | Validation & Errors |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/lecturers` | Search, filter, sort, paginate lecturers | Any logged in | Query: `search`, `department`, `faculty`, `sort` (`name`/`department`/`newest`), `page`, `limit` (max 50) | `200 { success, data: [...], pagination }` | Escape regex input; active users only. `401` |
| `GET` | `/api/lecturers/filters` | Distinct departments & faculties | Any logged in | — | `200 { success, data: { departments, faculties } }` | `401` |
| `GET` | `/api/lecturers/me` | Own lecturer profile | `lecturer` | — | `200 { success, data: profile }` | `401`, `403`, `404` |
| `PUT` | `/api/lecturers/me` | Update own lecturer profile | `lecturer` | `{ department?, faculty?, specialization?, officeLocation?, bio? }` | `200 { success, data: profile }` | Field lengths per DB contract. `400`, `401`, `403` |
| `GET` | `/api/lecturers/:id` | Lecturer details (`:id` = `userId`) | Any logged in | Path `:id` | `200 { success, data: profile }` (populated `fullName`) | `400` bad id, `401`, `404` |

---

## 5. Availability Slots — Full CRUD (M02)

| Method | Path | Purpose | Role | Params / Body | Success Response | Validation & Errors |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/availability` | Create slot | `lecturer` | `{ date, startTime, endTime }` (`YYYY-MM-DD`, `HH:mm`) | `201 { success, data: slot }` | End after start; duration 15–120 min; `startAt` in future (`+05:30`); no overlap. `400`, `401`, `403`, `409` overlap |
| `GET` | `/api/availability/mine` | Own slots (all statuses) | `lecturer` | Query: `date?`, `status?` | `200 { success, data: [...] }` | `401`, `403` |
| `GET` | `/api/availability/lecturer/:lecturerId` | Future `Available` slots for a lecturer | Any logged in | Path `:lecturerId` | `200 { success, data: [...] }` | `400` bad id, `401`, `404` |
| `GET` | `/api/availability/:id` | Single slot details | Any logged in | Path `:id` | `200 { success, data: slot }` | `400` bad id, `401`, `404` |
| `PUT` | `/api/availability/:id` | Update own slot | `lecturer` (owner) | `{ date, startTime, endTime }` | `200 { success, data: slot }` | Owner only; only if `Available` (no active booking); re-validate overlap excluding self. `400`, `403`, `404`, `409` |
| `DELETE` | `/api/availability/:id` | Hard delete own slot | `lecturer` (owner) | Path `:id` | `200 { success: true, message: "Slot deleted" }` | Owner only; refuse if `Booked` or active booking exists (`409`). `400`, `403`, `404`, `409` |

---

## 6. Consultation Bookings — Full CRUD + Soft Delete (M02; Route Guards w/ M01)

| Method | Path | Purpose | Role | Params / Body | Success Response | Validation & Errors |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/bookings` | Create booking request | `student` | `{ availabilitySlotId, consultationReason }` | `201 { success, data: booking }` | Reason 10–300 chars; atomic claim on future `Available` slot; no overlapping active booking for student; release slot on failure. `400`, `401`, `403`, `409` |
| `GET` | `/api/bookings/my` | Student's bookings (`isDeleted: false`) | `student` | Query: `status?` | `200 { success, data: [...] }` | `401`, `403` |
| `GET` | `/api/bookings/requests` | Lecturer's incoming requests (`isDeleted: false`) | `lecturer` | Query: `status?` | `200 { success, data: [...] }` | `401`, `403` |
| `GET` | `/api/bookings/:id` | Single booking details | Owner student, owner lecturer, `admin` | Path `:id` | `200 { success, data: booking }` | `400` bad id, `401`, `403` non-owner, `404` |
| `PUT` | `/api/bookings/:id` | Edit `consultationReason` | `student` (owner) | `{ consultationReason }` | `200 { success, data: booking }` | Reason 10–300 chars; `Pending` only (`409`). `400`, `403`, `404`, `409` |
| `PATCH` | `/api/bookings/:id/status` | Approve or reject booking | `lecturer` (owner) | `{ bookingStatus: "Approved" \| "Rejected", lecturerNote? }` | `200 { success, data: booking }` | `Pending` only; `Rejected` sets `isActive: false` and releases slot to `Available`. `400`, `403`, `404`, `409` |
| `PATCH` | `/api/bookings/:id/cancel` | Cancel eligible booking | Owner `student`, owner `lecturer` (`Approved` only), `admin` | — | `200 { success, data: booking }` | Before `startAt`; sets `isActive: false`, releases slot. `400`, `403`, `404`, `409` |
| `DELETE` | `/api/bookings/:id` | Soft delete from history (`isDeleted: true`) | Owner `student`, `admin` | Path `:id` | `200 { success: true, message: "Booking removed from your history" }` | Only `Cancelled` or `Rejected` (`409`). `400`, `403`, `404`, `409` |

---

## 7. Administrator Endpoints (M01; `PUT /admin/lecturers/:id` handler by M02)

| Method | Path | Purpose | Role | Params / Body | Success Response | Validation & Errors |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/admin/lecturers` | Create lecturer account + profile | `admin` | `{ fullName, email, temporaryPassword, department, faculty }` | `201 { success, data: user }` | `400`, `401`, `403`, `409` duplicate email |
| `PUT` | `/api/admin/lecturers/:id` | Edit lecturer profile | `admin` | `{ department?, faculty?, specialization?, officeLocation?, bio? }` | `200 { success, data: profile }` | `400`, `401`, `403`, `404` |
| `GET` | `/api/admin/users` | List/search/filter users | `admin` | Query: `role?`, `search?`, `page?`, `limit?` (max 50) | `200 { success, data: [...], pagination }` | `401`, `403` |
| `GET` | `/api/admin/users/:id` | Single user details | `admin` | Path `:id` | `200 { success, data: user }` | `400`, `401`, `403`, `404` |
| `PUT` | `/api/admin/users/:id` | Edit user `fullName` / `studentIndexNumber` | `admin` | `{ fullName?, studentIndexNumber? }` | `200 { success, data: user }` | `400`, `401`, `403`, `404` |
| `PATCH` | `/api/admin/users/:id/status` | Enable/disable account | `admin` | `{ isActive: boolean }` | `200 { success, data: user }` | Cannot disable self (`400`). `400`, `401`, `403`, `404` |
| `DELETE` | `/api/admin/users/:id` | Delete eligible account | `admin` | Path `:id` | `200 { success: true, message: "User deleted" }` | Cannot delete self (`400`); refuse if user has slots/bookings (`409` `"User has records. Disable the account instead"`). |
| `GET` | `/api/admin/bookings` | All bookings overview | `admin` | Query: `status?`, `lecturerId?`, `from?`, `to?`, `page?`, `limit?` | `200 { success, data: [...], pagination }` | `401`, `403` |
| `GET` | `/api/admin/stats` | Dashboard counts | `admin` | — | `200 { success, data: { students, lecturers, totalBookings, byStatus } }` | `401`, `403` |

---

## 8. HTTP Status Codes Summary
- `200 OK` · `201 Created` · `400 Bad Request` · `401 Unauthorized` · `403 Forbidden` · `404 Not Found` · `409 Conflict` · `500 Internal Server Error` · `503 Service Unavailable` (only when a dependent model such as `User.js` is not yet integrated).
