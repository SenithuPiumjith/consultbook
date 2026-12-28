# ConsultBook – Project Requirements Analysis

**Document version:** 1.0 (Day 01)  
**Owner:** Member 01 – System Lead & Backend Engineer  
**Sources analyzed (priority order):**
1. **Official Lecturer Brief:** `CSC 1051-Assignment.pdf` (*Final authority*)
2. **Project Guide:** `ConsultBook_Project_Guide (3).pdf` (Guide v1.0, prepared Dec 24, 2026) *(Note: prompt text references `(2)`; actual file on disk is `(3)`)*
3. **Day 01 Prompt:** Team role split, technology stack, and Day 01 foundation instructions

> **Legend:** `MANDATORY` = required by `CSC 1051-Assignment.pdf` · `RECOMMENDED/PROPOSED` = added by Guide v1.0 or team architecture decisions where the brief is silent · `OPTIONAL` = future enhancement (not scheduled).

---

## 1. Project Objectives
- **Problem:** Students arrange lecturer consultations via scattered emails, messages, or office visits, causing missed requests, scheduling clashes, and no unified history.
- **Solution:** A full-stack web application (**ConsultBook**) with three roles (`student`, `lecturer`, `admin`) where lecturers publish availability slots, students browse and request slots, lecturers approve/reject requests, and administrators manage accounts and monitor bookings.
- **Assessment Weight:** **60%** of CSC 1051 final course assessment (`MANDATORY`, PDF §1).

---

## 2. Functional Requirements

### 2.1 Mandatory Requirements (`CSC 1051-Assignment.pdf`)
- **Frontend (PDF §4.1):** Responsive UI using HTML, CSS, JavaScript, and Bootstrap; navigation and page layouts; forms for inserting/updating data; tables/cards; search, filtering, or sorting; client-side form validation; clear success/error messages.
- **Backend (PDF §4.2):** Server-side application with RESTful API (`GET`, `POST`, `PUT/PATCH`, `DELETE`), server-side input validation, proper error/invalid-request handling, and frontend–backend integration.
- **Database (PDF §4.3):** Properly designed database with collections, primary keys and relationships, persistence, backend integration, and constraints/validation (no static/client-only storage).
- **CRUD (PDF §4.4):** Complete Create, Read, Update, Delete for **at least two main entities**:
  1. `AvailabilitySlots` — Create, Read, Update, **hard Delete** (only when no active booking exists).
  2. `Bookings` — Create, Read, Update (reason / status / cancel), **soft Delete** (`isDeleted: true` for Cancelled/Rejected to preserve history).
- **Authentication & Roles (PDF §4.5):** Suitable authentication mechanism (JWT + password hashing) and at least two roles with distinct permissions (ConsultBook implements three: `student`, `lecturer`, `admin`).
- **Git & GitHub (PDF §5):** Shared repo, meaningful README, feature branches, regular commits from each member's own account, pull requests, assigned issues, organized structure.
- **Deployment (PDF §6):** Working deployed URL tested after deployment *(see Conflicts §6 below)*.
- **Deliverables (PDF §7):** (1) GitHub repository URL, (2) Deployed URL, (3) README with setup/usage, (4) Final project report, (5) Final presentation & live demo.
- **Individual Understanding (PDF §8–9):** Group-developed main logic; every member explains their own contributed code.

### 2.2 Scope Tiers (`ConsultBook_Project_Guide (3).pdf` §2.5)
- **P0 (Mandatory Core):** Registration/login, JWT, 3 roles, profiles, availability CRUD, lecturer search/filter/sort/pagination, booking create/read/update/cancel/soft-delete, approve/reject, duplicate/conflict prevention, 3 dashboards, admin user & booking management, validation, error handling.
- **P1 (Required Quality & Integration):** Responsive layout (320/768/1200 px), loading/empty/error/success states, Postman collection, test cases, seed data, README, deployment, report, demo script.
- **P2 (`OPTIONAL` — Parked):** Email/SMS notifications, calendar sync, video consultation links, AI recommendations, advanced analytics, real-time chat, password reset by email, recurring availability.

---

## 3. Non-Functional Requirements (`RECOMMENDED/PROPOSED`)
- **Security:** `bcryptjs` cost 10 password hashing; JWT signed with `JWT_SECRET` (`1d` expiry); server-side `protect`, `authorize(...roles)`, and ownership checks on every protected route; hardcoded `role: 'student'` on public registration; `express-validator` validation; CORS restricted to `FRONTEND_URL`; no stack traces in production.
- **Concurrency & Data Integrity:** Atomic slot claim (`findOneAndUpdate` checking `availabilityStatus: 'Available'` and `startAt > now`) plus partial unique index on `Booking.availabilitySlotId` where `isActive: true`; slot snapshot fields inside `Booking` preserve history; slot released on failure/rejection/cancellation.
- **Usability:** 4 UI states per screen (loading, empty, error, success), inline validation feedback, confirmation modals for destructive actions, disabled submit buttons during requests.
- **Maintainability:** Clear 3-layer separation (`frontend/` → `backend/` → MongoDB Atlas), modular MVC/service folders, pre-mounted routers to avoid merge conflicts.
- **Timezone Consistency:** All slot/booking `startAt` calculations use Sri Lanka time (`+05:30`).

---

## 4. User Roles & Main Workflows

| Role | Core Capabilities |
| :--- | :--- |
| **Student** | Public registration, login, view/update own profile, search/filter/sort lecturers, view future available slots, submit booking request, view own bookings, edit reason while `Pending`, cancel `Pending`/`Approved` before start, soft-delete `Cancelled`/`Rejected` from own history. |
| **Lecturer** | Admin-provisioned login, view/update own profile, CRUD own availability slots (edit/delete only when `Available` / no active booking), view requests for own slots, approve/reject `Pending` requests (optional note), cancel `Approved` bookings before start. |
| **Administrator** | Seeded login (`seedAdmin.js`), list/search/filter/view/edit users, create lecturer accounts + empty profile, enable/disable accounts (not self), delete eligible accounts with no slots/bookings (not self), view all bookings & dashboard stats. |

**Core Booking Status Transitions:**
- `(new)` → `Pending` (Student; slot `Available` → `Booked`)
- `Pending` → `Approved` (Owner Lecturer; slot stays `Booked`)
- `Pending` → `Rejected` (Owner Lecturer; `isActive: false`; slot → `Available`)
- `Pending` → `Cancelled` (Owner Student or Admin; before start; `isActive: false`; slot → `Available`)
- `Approved` → `Cancelled` (Owner Student, Owner Lecturer, or Admin; before start; `isActive: false`; slot → `Available`)
- `Rejected` / `Cancelled` → terminal states (Owner Student may soft-delete: `isDeleted: true`)

---

## 5. Required Modules & Database Entities
- **Backend Modules:** `auth`, `students`, `lecturers`, `availability`, `bookings`, `admin`, `health`.
- **Database Collections (4):** `users`, `lecturerprofiles`, `availabilityslots`, `bookings` (details in [`docs/database_contracts.md`](database_contracts.md)).
- **Frontend Screens (13 core + profile/overview/404/unauthorized):** Details owned by Member 03 per `ConsultBook_Project_Guide (3).pdf` §15.2.

---

## 6. Documented Conflicts & Open Clarifications

### Conflicts Resolved
| Topic | Conflict | Resolution Used |
| :--- | :--- | :--- |
| Reference PDF filename | Day 01 prompt cites `ConsultBook_Project_Guide (2).pdf` | Workspace contains `ConsultBook_Project_Guide (3).pdf` (Guide v1.0, Dec 24, 2026); used as primary guide. |
| Password hashing package | Day 01 prompt mentions `bcrypt` | Guide v1.0 specifies `bcryptjs` (pure JS, avoids Windows native C++ build issues). Implemented `bcryptjs` in `backend/package.json`. |
| Deployment "(Optional)" | PDF §6 heading says `(Optional)`, but body text, §7 Deliverables, §8 Demo, and §10 Assessment require a deployed URL | Treat deployment as **expected** (scheduled Day 06) and confirm with lecturer. |
| Earlier DB/frontend | Guide §1.4 notes an older guide used PostgreSQL + plain HTML | Resolved to MongoDB Atlas + Mongoose + React (Vite) + Bootstrap 5. |

### Open Questions for Lecturer (PDF is Silent — Guide §1.3)
1. Official submission deadline and upload platform (Dec 31, 2026 is the team's internal target).
2. Exact assessment rubric and mark distribution.
3. Required report length/format and presentation duration.
4. Topic-approval Google Form submission/approval confirmation status.
5. Whether the GitHub repository must be public or private (and whether the lecturer must be added as a collaborator).
