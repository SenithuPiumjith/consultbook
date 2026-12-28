# ConsultBook – Database Contracts (`v1.0`)

**Owner:** Member 01 (contract) · **Model Implementation Owner:** Member 02  
**Database:** MongoDB Atlas (Mongoose ODM)  
**Source:** Aligned with `ConsultBook_Project_Guide (3).pdf` Chapter 10 & [`docs/api_contracts.md`](api_contracts.md).

> **Ownership Rule:** Member 01 must **not** create competing model files. Member 02 implements all four files inside `backend/models/`.

---

## 1. Model File Assignments (Member 02)

| Collection | Mongoose Model Name | File Path | Implementation Priority |
| :--- | :--- | :--- | :--- |
| `users` | `User` | `backend/models/User.js` | **First** (unblocks Member 01 auth & RBAC integration) |
| `lecturerprofiles` | `LecturerProfile` | `backend/models/LecturerProfile.js` | Day 01 |
| `availabilityslots` | `AvailabilitySlot` | `backend/models/AvailabilitySlot.js` | Day 01 |
| `bookings` | `Booking` | `backend/models/Booking.js` | Day 01 |

---

## 2. Collection Schemas

### 2.1 `User` (`users`)
| Field | Type | Required | Default | Validation / Constraints | Notes |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto | — | Primary key | — |
| `fullName` | `String` | Yes | — | `trim`, `minlength: 2`, `maxlength: 80` | Display name |
| `email` | `String` | Yes | — | `unique: true`, `lowercase: true`, `trim: true` | Login identifier |
| `passwordHash` | `String` | Yes | — | `select: false` | bcryptjs hash (cost 10); stripped in `toJSON` |
| `role` | `String` | Yes | `'student'` | `enum: ['student', 'lecturer', 'admin']` | Access level |
| `studentIndexNumber` | `String` | No | — | `trim`, `maxlength: 20` | Students only |
| `isActive` | `Boolean` | Yes | `true` | — | Disabled users get `403` on login / `401` on `protect` |
| `createdAt`, `updatedAt` | `Date` | Auto | `now` | `timestamps: true` | — |

**Required helpers (consumed by Member 01's `authController.js`):**
- Static: `User.hashPassword(plain)` → bcrypt hash (cost 10)
- Instance: `user.comparePassword(plain)` → `Promise<boolean>`
- `toJSON` transform deletes `passwordHash` and `__v`.

**Indexes:** Unique index on `{ email: 1 }`.

---

### 2.2 `LecturerProfile` (`lecturerprofiles`)
| Field | Type | Required | Default | Validation / Constraints | Notes |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto | — | Primary key | — |
| `userId` | `ObjectId` → `User` | Yes | — | `unique: true` | One-to-one with `User` (`role: 'lecturer'`) |
| `department` | `String` | Yes (at API) / optional on bootstrap | `''` | `trim`, `maxlength: 80` | Filterable field |
| `faculty` | `String` | Yes (at API) / optional on bootstrap | `''` | `trim`, `maxlength: 80` | Filterable field |
| `specialization` | `String` | No | `''` | `trim`, `maxlength: 120` | Searchable field |
| `officeLocation` | `String` | No | `''` | `trim`, `maxlength: 80` | Shown on profile |
| `bio` | `String` | No | `''` | `trim`, `maxlength: 500` | Short bio |
| `createdAt`, `updatedAt` | `Date` | Auto | `now` | `timestamps: true` | — |

**Indexes:** Unique index on `{ userId: 1 }`.

---

### 2.3 `AvailabilitySlot` (`availabilityslots`)
| Field | Type | Required | Default | Validation / Constraints | Notes |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto | — | Primary key | — |
| `lecturerId` | `ObjectId` → `User` | Yes | — | — | Slot owner |
| `date` | `String` | Yes | — | `YYYY-MM-DD` | Consultation date |
| `startTime` | `String` | Yes | — | `HH:mm` (24-hour zero-padded) | Start time |
| `endTime` | `String` | Yes | — | `HH:mm`; after `startTime`; 15–120 min | End time |
| `startAt` | `Date` | Yes | Computed | Pre-validate hook using `+05:30` (Sri Lanka time) | Used for sorting & future checks |
| `availabilityStatus` | `String` | Yes | `'Available'` | `enum: ['Available', 'Booked']` | Updated atomically on booking claim |
| `createdAt`, `updatedAt` | `Date` | Auto | `now` | `timestamps: true` | — |

**Indexes:** Compound index on `{ lecturerId: 1, startAt: 1 }`.

---

### 2.4 `Booking` (`bookings`)
| Field | Type | Required | Default | Validation / Constraints | Notes |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `_id` | `ObjectId` | Auto | — | Primary key | — |
| `studentId` | `ObjectId` → `User` | Yes | — | — | Requesting student |
| `lecturerId` | `ObjectId` → `User` | Yes | — | — | Slot owner lecturer |
| `availabilitySlotId` | `ObjectId` → `AvailabilitySlot` | Yes | — | Partial unique index when `isActive: true` | Target slot |
| `slotDate` | `String` | Yes | Copied | Snapshot of slot `date` | Preserves history |
| `startTime` | `String` | Yes | Copied | Snapshot of slot `startTime` | Preserves history |
| `endTime` | `String` | Yes | Copied | Snapshot of slot `endTime` | Preserves history |
| `startAt` | `Date` | Yes | Copied | Snapshot of slot `startAt` | Sorting & cancellation check |
| `consultationReason` | `String` | Yes | — | `trim`, `minlength: 10`, `maxlength: 300` | Student's topic |
| `bookingStatus` | `String` | Yes | `'Pending'` | `enum: ['Pending', 'Approved', 'Rejected', 'Cancelled']` | Workflow state |
| `lecturerNote` | `String` | No | `''` | `trim`, `maxlength: 300` | Optional note on decision |
| `isActive` | `Boolean` | Yes | `true` | `true` only for `Pending` or `Approved` | Used by partial unique index |
| `isDeleted` | `Boolean` | Yes | `false` | — | Soft delete from student history |
| `createdAt`, `updatedAt` | `Date` | Auto | `now` | `timestamps: true` | — |

**Indexes:**
```js
bookingSchema.index(
  { availabilitySlotId: 1 },
  { unique: true, partialFilterExpression: { isActive: true } }
);
```
Additional helpful query indexes: `{ studentId: 1, startAt: -1 }`, `{ lecturerId: 1, startAt: 1 }`.

---

## 3. Relationships
- `User` (1) ↔ (0..1) `LecturerProfile` via `LecturerProfile.userId` (unique)
- `User` (1 lecturer) ↔ (0..N) `AvailabilitySlot` via `AvailabilitySlot.lecturerId`
- `User` (1 student) ↔ (0..N) `Booking` via `Booking.studentId`
- `User` (1 lecturer) ↔ (0..N) `Booking` via `Booking.lecturerId`
- `AvailabilitySlot` (1) ↔ (0..1 active, 0..N historical) `Booking` via `Booking.availabilitySlotId`

---

## 4. Concurrency & Consistency Rules
1. **Atomic slot claim:** `AvailabilitySlot.findOneAndUpdate({ _id, availabilityStatus: 'Available', startAt: { $gt: new Date() } }, { availabilityStatus: 'Booked' }, { new: true })`.
2. **Database safeguard:** Partial unique index rejects duplicate active bookings (`11000` → HTTP `409`).
3. **Failure rollback:** If creating the `Booking` fails (except `11000`), release the slot back to `'Available'`.
4. **Student overlap check:** Ensure the student has no other active booking overlapping `[startTime, endTime]` on the same `slotDate`.
5. **History protection:** Reject/Cancel sets `isActive: false` and releases the slot; soft delete sets `isDeleted: true` without deleting the document.
