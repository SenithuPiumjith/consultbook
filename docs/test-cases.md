# ConsultBook — Test Cases (`docs/test-cases.md`)

**Owner:** Member 03 — Frontend & QA Engineer  
**Source:** `ConsultBook_Project_Guide (3).pdf`, Chapter 16 (`TC-01` to `TC-34`)  
**Status Legend:** `Planned` · `Passed` · `Failed` · `Blocked`

> All cases below start as `Planned` on Day 01. Update **Actual result**, **Status**, and **Tester** honestly as tests are executed. For every `Failed` case, open a GitHub Issue with the `bug` label and link it here.

---

## Test Case Log (`TC-01` – `TC-34`)

| Test ID | Module | Test Scenario | Preconditions | Steps | Expected Result | Actual Result | Status | Tester |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | Auth | Successful student registration | Email not used | Open `/register`; enter valid data; submit | Account created; student dashboard opens; role is `student` | | Planned | |
| TC-02 | Auth | Duplicate email registration | Email already registered | Register again with same email | `409` "Email already registered"; no new user | | Planned | |
| TC-03 | Auth | Successful login | Active account exists | Enter correct email and password | Token stored; dashboard for the role opens | | Planned | |
| TC-04 | Auth | Invalid login | — | Enter wrong password | `401` generic message; no token | | Planned | |
| TC-05 | Auth | Unauthorized access | Not logged in | Call `GET /api/bookings/my`; open `/student` directly | `401`; redirected to `/login` | | Planned | |
| TC-06 | Authorization | Student accessing lecturer-only functionality | Student token | `POST /api/availability`; open `/lecturer` | `403`; interface redirects | | Planned | |
| TC-07 | Security | Privilege escalation via registration | — | Register with `"role": "admin"` in body | Account created as `student` | | Planned | |
| TC-08 | Auth | Session persistence and logout | Logged in | Refresh page; click Logout; use Back | Session restored after refresh; after logout protected pages redirect | | Planned | |
| TC-09 | Availability | Lecturer creating availability | Lecturer logged in | Add future date and valid times | `201`; slot listed as `Available` | | Planned | |
| TC-10 | Availability | Invalid or overlapping slot | Slot exists `10:00–10:30` | Add past date; end before start; `10:15–10:45` | Each rejected with a clear message | | Planned | |
| TC-11 | Availability | Lecturer updating availability | Available slot, no booking | Edit times; save | `200`; changes persist | | Planned | |
| TC-12 | Availability | Lecturer deleting eligible availability | Slot with no active booking | Delete; confirm | Removed from list and database | | Planned | |
| TC-13 | Availability | Lecturer viewing own availability | Several slots | Open availability management; filter by date | Only own slots, filtered correctly | | Planned | |
| TC-14 | Search | Student searching for lecturer | Seeded lecturers | Type part of a name | Matching lecturers only | | Planned | |
| TC-15 | Search | Filter and sort lecturers | Seeded lecturers in 2 departments | Choose department; change sort | Correct subset and order; pagination works | | Planned | |
| TC-16 | Availability | Student viewing availability | Lecturer has past, booked, and free slots | Open lecturer profile | Only future `Available` slots shown | | Planned | |
| TC-17 | Booking | Successful booking | Student logged in; free slot | Select slot; enter reason; submit | `201` `Pending`; slot no longer listed as free | | Planned | |
| TC-18 | Booking | Booking unavailable slot | Slot already `Booked` | Call `POST /api/bookings` for that slot | `409` "no longer available" | | Planned | |
| TC-19 | Booking | Duplicate booking | Student has pending booking for slot | Submit the same slot again | `409`; still one booking | | Planned | |
| TC-20 | Booking | Conflicting booking (race and overlap) | Two students, one slot; or overlapping slots | Send both requests within one second | Exactly one succeeds; overlap for one student rejected | | Planned | |
| TC-21 | Booking | Lecturer approving booking | Pending booking | Lecturer clicks Approve | Status `Approved`; slot stays `Booked` | | Planned | |
| TC-22 | Booking | Lecturer rejecting booking | Pending booking | Reject with note | Status `Rejected`; slot `Available` again | | Planned | |
| TC-23 | Booking | Student viewing updated status | Decision made | Student opens history | Correct badge and lecturer note | | Planned | |
| TC-24 | Booking | Student cancelling eligible booking | Pending or Approved, before start | Cancel; confirm | `Cancelled`; slot `Available` again | | Planned | |
| TC-25 | Authorization | Unauthorized booking modification | Student B token; Student A's booking | `PUT`, `PATCH cancel`, `DELETE` on A's booking | `403` each time; booking unchanged | | Planned | |
| TC-26 | CRUD | Edit reason and soft delete | Pending booking; Cancelled booking | Edit reason; delete cancelled booking | Reason updated; deleted booking hidden from student but present in Atlas with `isDeleted: true` | | Planned | |
| TC-27 | Admin | Administrator viewing users | Admin logged in | Open `/admin/users`; search and filter | Users listed; student gets `403` on same API | | Planned | |
| TC-28 | Admin | Create lecturer and disable account | Admin logged in | Add lecturer; disable; try login as that lecturer | Created; disabled user gets `403` | | Planned | |
| TC-29 | Database | Database persistence | Data created | Stop and restart backend; reload UI | Data still present | | Planned | |
| TC-30 | Integration | Frontend–backend communication | Both servers running | Perform an action in UI; check Network tab and Atlas | Request `2xx`; document changed | | Planned | |
| TC-31 | UI | Responsive layout | — | Test `320`, `768`, `1200` px on main pages | No horizontal scroll; usable controls | | Planned | |
| TC-32 | Availability | Delete slot with active booking | Slot has Pending booking | Delete slot | `409` with message; slot kept | | Planned | |
| TC-33 | Booking | Booking a past slot | Slot whose start time has passed | Call `POST /api/bookings` | `409`; no booking | | Planned | |
| TC-34 | Deployment | Production deployment verification | Live URLs | Log in as three roles; run full lifecycle; check HTTPS and mobile | Everything works; no CORS errors; no secrets visible | | Planned | |

---

## Bug Report Template (Chapter 16.4)

| Field | Content |
| :--- | :--- |
| Bug ID / Date | `BUG-001 / YYYY-MM-DD` |
| Module | Auth / Availability / Booking / Search / Admin / UI |
| Description | One sentence summary |
| Steps to Reproduce | Numbered steps |
| Expected / Actual Result | What should happen vs. what happened |
| Severity | `Critical` · `High` · `Medium` · `Low` |
| Assigned Member / Status | `M01`–`M03` / `Open`, `Fixed`, `Retest`, `Closed` |
| Retest Result | `Passed` or `Failed` with date |
