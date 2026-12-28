# ConsultBook – University Lecturer Consultation Booking System

University of Sri Jayewardenepura · **CSC 1051 – Full-Stack Fundamental Laboratory** (Final Group Project).

ConsultBook replaces scattered emails and messages with a single web application where students find lecturers and request consultation slots, lecturers publish availability and approve/reject requests, and administrators manage accounts and monitor activity.

> **Status:** Day 01 Foundation in progress (Member 01). Backend core foundation, auth/RBAC helpers, contracts, documentation, and one-command setup scripts are ready. Database models (Member 02) and React frontend (Member 03) are pending.

## Team Members & Roles
- **Member 01** – `[Name]` · `[Index No.]` · `[GitHub username]` — System Lead & Backend Engineer
- **Member 02** – `[Name]` · `[Index No.]` · `[GitHub username]` — Database & Booking Backend Engineer
- **Member 03** – `[Name]` · `[Index No.]` · `[GitHub username]` — Frontend & QA Engineer

## Technology Stack
- **Frontend:** React.js (Vite), React Router, Axios, Bootstrap 5 (`react-bootstrap`), custom CSS
- **Backend:** Node.js, Express.js, `dotenv`, `cors`, `bcryptjs`, `jsonwebtoken`, `express-validator`
- **Database:** MongoDB (MongoDB Atlas M0) + Mongoose
- **Testing:** Node built-in test runner (`node --test`), Postman

## Quick Setup (One Command)
- **Windows (PowerShell):**
  ```powershell
  .\install.ps1
  ```
- **macOS / Linux:**
  ```bash
  chmod +x install.sh
  ./install.sh
  ```

See [`docs/system_requirements.md`](docs/system_requirements.md) for prerequisites, environment setup, verification, and troubleshooting.

## Project Documentation
- [`docs/project_requirements.md`](docs/project_requirements.md) — Requirements extracted from the lecturer brief & project guide
- [`docs/system_requirements.md`](docs/system_requirements.md) — Software requirements & one-command installer guide
- [`docs/api_contracts.md`](docs/api_contracts.md) — REST API contract (34 endpoints + `/api/health`)
- [`docs/database_contracts.md`](docs/database_contracts.md) — MongoDB/Mongoose schema & index contracts
- [`docs/collaboration_rules.md`](docs/collaboration_rules.md) — File ownership, shared files & manual Git rules
- [`docs/member_collaboration.md`](docs/member_collaboration.md) — Shared Day 01 status & handover tracker
- [`docs/tasks/member02_day01.md`](docs/tasks/member02_day01.md) — Member 02 Day 01 assignment
- [`docs/tasks/member03_day01.md`](docs/tasks/member03_day01.md) — Member 03 Day 01 assignment
- [`docs/logs/`](docs/logs/) — Individual daily development logs

## Live URLs (Pending Day 06 Deployment)
- Frontend: `<to be recorded after deployment>`
- Backend: `<to be recorded after deployment>`
