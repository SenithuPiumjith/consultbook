# ConsultBook — Database Design & Documentation (Draft v1.0)

**Owner:** Member 02 – Database & Booking Backend Engineer  
**Database:** MongoDB Atlas (M0 Free Tier) via Mongoose ODM  
**Contract Reference:** [`docs/database_contracts.md`](database_contracts.md) (`v1.0`)  
**Timezone Convention:** Sri Lanka Standard Time (`+05:30`) for `startAt` computation

---

## 1. Collections & Mongoose Models

| Collection | Model Name | File Path | Key Purpose |
| :--- | :--- | :--- | :--- |
| `users` | `User` | `backend/models/User.js` | Authentication accounts for `student`, `lecturer`, and `admin` |
| `lecturerprofiles` | `LecturerProfile` | `backend/models/LecturerProfile.js` | Extended academic profile metadata (1:1 with lecturer `User`) |
| `availabilityslots` | `AvailabilitySlot` | `backend/models/AvailabilitySlot.js` | Lecturer consultation time slots (15–120 minutes, `+05:30`) |
| `bookings` | `Booking` | `backend/models/Booking.js` | Consultation requests with slot snapshots & soft-delete history |

---

## 2. Entity Relationships

```text
User (1) ──── (0..1) LecturerProfile        via LecturerProfile.userId (unique)
User (1 lecturer) ──── (0..N) AvailabilitySlot  via AvailabilitySlot.lecturerId
User (1 student)  ──── (0..N) Booking           via Booking.studentId
User (1 lecturer) ──── (0..N) Booking           via Booking.lecturerId
AvailabilitySlot (1) ── (0..1 active, 0..N historical) Booking via Booking.availabilitySlotId
```

---

## 3. Key Indexes

| Collection | Index Definition | Type / Purpose |
| :--- | :--- | :--- |
| `users` | `{ email: 1 }` | Unique index (prevents duplicate registrations, error `11000` → HTTP `409`) |
| `lecturerprofiles` | `{ userId: 1 }` | Unique index (enforces 1:1 profile per lecturer) |
| `availabilityslots` | `{ lecturerId: 1, startAt: 1 }` | Compound index (fast lecturer schedule sorting & future slot queries) |
| `bookings` | `{ availabilitySlotId: 1 }` with `partialFilterExpression: { isActive: true }` | Partial unique index (prevents duplicate active bookings while preserving cancelled/rejected history) |
| `bookings` | `{ studentId: 1, startAt: -1 }` | Query index for student booking history |
| `bookings` | `{ lecturerId: 1, startAt: 1 }` | Query index for lecturer incoming requests |

---

## 4. Schema Helpers & Validation Notes

- **`User`:**
  - `passwordHash` has `select: false` and is stripped in `toJSON` (along with `__v`).
  - Static helper `User.hashPassword(plain)` delegates to `backend/utils/password.js` (`bcryptjs`, cost 10).
  - Instance helper `user.comparePassword(plain)` delegates to `backend/utils/password.js`.
- **`AvailabilitySlot`:**
  - `pre('validate')` hook computes `startAt` from `date` (`YYYY-MM-DD`) and `startTime` (`HH:mm`) using `+05:30`.
  - Validates calendar dates, 24-hour zero-padded times, `endTime > startTime`, and duration between 15 and 120 minutes.
- **`Booking`:**
  - Stores snapshot fields (`slotDate`, `startTime`, `endTime`, `startAt`) copied from the claimed `AvailabilitySlot` so history remains intact.
  - `isActive` is `true` only for `Pending` and `Approved` bookings; `Rejected` and `Cancelled` set `isActive: false`.
  - `isDeleted` implements soft deletion for `Cancelled` / `Rejected` bookings from student history.

---

## 5. Concurrency & Double-Booking Prevention

Implemented in `backend/services/bookingService.js`:
1. **Atomic Slot Claim:** `AvailabilitySlot.findOneAndUpdate({ _id, availabilityStatus: 'Available', startAt: { $gt: now } }, { availabilityStatus: 'Booked' }, { new: true })`.
2. **Student Overlap Check:** Verifies the student has no other active booking overlapping `[startTime, endTime)` on the same `slotDate` (adjacent slots are allowed).
3. **Database Safeguard:** Partial unique index on `bookings.availabilitySlotId` (`isActive: true`) returns error `11000`, mapped to HTTP `409`.
4. **Failure Rollback:** If creating the `Booking` fails for any non-`11000` error (including overlap or validation), the claimed slot is released back to `'Available'`.

---

## 6. Repeatable Sample Seeding

- Script: `backend/seed/seedSampleData.js`
- Run from `backend/`:
  ```bash
  SEED_PASSWORD="<your-temp-password>" npm run seed
  ```
- Fictional data only (2 lecturers with profiles, 2 students, 3 future slots, 1 sample Pending booking).
- Never deletes or overwrites existing records; safe to run multiple times.

---

## 7. Verification Status (Day 01)

- [x] Mongoose models implemented against `docs/database_contracts.md` (`v1.0`)
- [x] Schema validation, `startAt` `+05:30` hook, `toJSON`, and index definitions verified locally
- [ ] Live MongoDB Atlas M0 cluster connection verified *(pending manual student Atlas setup & `MONGODB_URI` in `backend/.env`)*
- [ ] Indexes confirmed in Atlas UI *(pending live cluster)*
- [ ] `seedSampleData.js` executed twice against live Atlas *(pending live cluster)*
