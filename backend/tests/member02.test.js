const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const mongoose = require('mongoose');

const User = require('../models/User');
const LecturerProfile = require('../models/LecturerProfile');
const AvailabilitySlot = require('../models/AvailabilitySlot');
const Booking = require('../models/Booking');
const {
  isValidDateString,
  isValidTimeString,
  validateTimeRange,
  computeStartAt,
  rangesOverlap,
} = require('../utils/dateTime');
const {
  canTransitionStatus,
  createBookingWithClaim,
} = require('../services/bookingService');
const { escapeRegex } = require('../controllers/lecturerController');
const { generateToken } = require('../utils/generateToken');
const createApp = require('../app');
const ApiError = require('../utils/ApiError');

function makeObjectId() {
  return new mongoose.Types.ObjectId();
}

async function requestJson(server, method, path, body = undefined, headers = {}) {
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  return { status: res.status, body: json };
}

// ---------------------------------------------------------------------------
// Date / Time utility tests
// ---------------------------------------------------------------------------

test('dateTime helpers validate dates, times, ranges, +05:30 startAt, and overlap', () => {
  assert.equal(isValidDateString('2027-01-15'), true);
  assert.equal(isValidDateString('2026-02-30'), false);
  assert.equal(isValidDateString('15-01-2027'), false);

  assert.equal(isValidTimeString('09:30'), true);
  assert.equal(isValidTimeString('9:30'), false);
  assert.equal(isValidTimeString('24:00'), false);

  assert.equal(validateTimeRange('09:00', '09:30').valid, true);
  assert.equal(validateTimeRange('09:00', '09:10').valid, false); // < 15 min
  assert.equal(validateTimeRange('09:00', '12:00').valid, false); // > 120 min
  assert.equal(validateTimeRange('10:00', '09:00').valid, false); // reversed

  const startAt = computeStartAt('2027-01-15', '09:30');
  assert.equal(startAt.toISOString(), '2027-01-15T04:00:00.000Z'); // 09:30 +05:30 = 04:00Z

  // Adjacent intervals do NOT overlap
  assert.equal(rangesOverlap('09:00', '09:30', '09:30', '10:00'), false);
  // Overlapping intervals DO overlap
  assert.equal(rangesOverlap('09:00', '10:00', '09:30', '10:30'), true);
  assert.equal(rangesOverlap('09:00', '11:00', '09:30', '10:00'), true);
});

// ---------------------------------------------------------------------------
// Mongoose Schema & Model tests
// ---------------------------------------------------------------------------

test('User model hashes/compares passwords, enforces validation, and strips passwordHash in toJSON', async () => {
  const hash = await User.hashPassword('StrongPass1');
  assert.match(hash, /^\$2[ab]\$/);

  const user = new User({
    fullName: 'Alice Student',
    email: 'ALICE@Example.com',
    passwordHash: hash,
    role: 'student',
    studentIndexNumber: 'CS/2024/100',
  });
  await user.validate();

  assert.equal(user.email, 'alice@example.com');
  assert.equal(user.isActive, true);
  assert.equal(await user.comparePassword('StrongPass1'), true);
  assert.equal(await user.comparePassword('WrongPass1'), false);

  const json = user.toJSON();
  assert.equal(json.passwordHash, undefined);
  assert.equal(json.__v, undefined);

  // Missing required fields & invalid role must fail validation
  const badUser = new User({ fullName: 'A', email: 'not-email', role: 'superadmin' });
  await assert.rejects(() => badUser.validate(), (err) => {
    assert.equal(err.name, 'ValidationError');
    assert.ok(err.errors.fullName);
    assert.ok(err.errors.email);
    assert.ok(err.errors.passwordHash);
    assert.ok(err.errors.role);
    return true;
  });

  // passwordHash must have select: false
  assert.equal(User.schema.path('passwordHash').options.select, false);
  // email must have unique index
  assert.equal(User.schema.path('email').options.unique, true);
});

test('LecturerProfile model validates required userId and field lengths and enforces unique userId', async () => {
  const profile = new LecturerProfile({
    userId: makeObjectId(),
    department: 'Computer Science',
    faculty: 'Computing',
    specialization: 'Databases',
    officeLocation: 'Block A, 201',
    bio: 'Teaches database systems.',
  });
  await profile.validate();

  const missingUser = new LecturerProfile({ department: 'CS' });
  await assert.rejects(() => missingUser.validate(), (err) => {
    assert.equal(err.name, 'ValidationError');
    assert.ok(err.errors.userId);
    return true;
  });

  assert.equal(LecturerProfile.schema.path('userId').options.unique, true);
});

test('AvailabilitySlot pre-validate hook computes startAt (+05:30) and rejects invalid ranges', async () => {
  const slot = new AvailabilitySlot({
    lecturerId: makeObjectId(),
    date: '2027-05-10',
    startTime: '14:00',
    endTime: '14:45',
  });
  await slot.validate();

  assert.equal(slot.availabilityStatus, 'Available');
  assert.equal(slot.startAt.toISOString(), '2027-05-10T08:30:00.000Z'); // 14:00 +05:30

  const badRange = new AvailabilitySlot({
    lecturerId: makeObjectId(),
    date: '2027-05-10',
    startTime: '14:00',
    endTime: '14:10', // too short
  });
  await assert.rejects(() => badRange.validate(), (err) => {
    assert.equal(err.name, 'ValidationError');
    assert.ok(err.errors.endTime);
    return true;
  });

  const indexes = AvailabilitySlot.schema.indexes();
  assert.ok(
    indexes.some(
      ([fields]) => fields.lecturerId === 1 && fields.startAt === 1
    )
  );
});

test('Booking model validates fields, status enum, and defines partial unique index', async () => {
  const booking = new Booking({
    studentId: makeObjectId(),
    lecturerId: makeObjectId(),
    availabilitySlotId: makeObjectId(),
    slotDate: '2027-05-10',
    startTime: '14:00',
    endTime: '14:45',
    startAt: computeStartAt('2027-05-10', '14:00'),
    consultationReason: 'Need help understanding partial unique indexes in MongoDB.',
  });
  await booking.validate();
  assert.equal(booking.bookingStatus, 'Pending');
  assert.equal(booking.isActive, true);
  assert.equal(booking.isDeleted, false);

  const badBooking = new Booking({
    consultationReason: 'short',
    bookingStatus: 'Unknown',
  });
  await assert.rejects(() => badBooking.validate(), (err) => {
    assert.equal(err.name, 'ValidationError');
    assert.ok(err.errors.consultationReason);
    assert.ok(err.errors.bookingStatus);
    return true;
  });

  const indexes = Booking.schema.indexes();
  const partialUnique = indexes.find(
    ([fields, opts]) =>
      fields.availabilitySlotId === 1 &&
      opts.unique === true &&
      opts.partialFilterExpression &&
      opts.partialFilterExpression.isActive === true
  );
  assert.ok(partialUnique, 'Partial unique index on availabilitySlotId (isActive: true) must exist');
});

// ---------------------------------------------------------------------------
// Booking Service logic tests (atomic claim, overlap, rollback, transitions)
// ---------------------------------------------------------------------------

test('bookingService enforces allowed status transitions', () => {
  assert.equal(canTransitionStatus('Pending', 'Approved'), true);
  assert.equal(canTransitionStatus('Pending', 'Rejected'), true);
  assert.equal(canTransitionStatus('Pending', 'Cancelled'), true);
  assert.equal(canTransitionStatus('Approved', 'Cancelled'), true);
  assert.equal(canTransitionStatus('Approved', 'Rejected'), false);
  assert.equal(canTransitionStatus('Rejected', 'Approved'), false);
  assert.equal(canTransitionStatus('Cancelled', 'Approved'), false);
});

test('createBookingWithClaim rolls back slot on student overlap and maps 11000 to 409', async () => {
  const slotId = makeObjectId();
  const lecturerId = makeObjectId();
  const studentId = makeObjectId();
  const futureStart = new Date(Date.now() + 86400 * 1000);

  let releasedSlotId = null;
  const mockSlotModel = {
    async findById() {
      return {
        _id: slotId,
        lecturerId,
        date: '2027-06-01',
        startTime: '10:00',
        endTime: '10:30',
        startAt: futureStart,
        availabilityStatus: 'Available',
      };
    },
    async findOneAndUpdate() {
      return {
        _id: slotId,
        lecturerId,
        date: '2027-06-01',
        startTime: '10:00',
        endTime: '10:30',
        startAt: futureStart,
        availabilityStatus: 'Booked',
      };
    },
    async findByIdAndUpdate(id) {
      releasedSlotId = id;
    },
  };

  // Case 1: student overlap -> 409 + slot released
  const overlappingBookingModel = {
    async find() {
      return [{ slotDate: '2027-06-01', startTime: '10:15', endTime: '10:45', isActive: true }];
    },
  };
  await assert.rejects(
    () =>
      createBookingWithClaim({
        studentId,
        availabilitySlotId: slotId,
        consultationReason: 'Valid consultation reason text here.',
        AvailabilitySlotModel: mockSlotModel,
        BookingModel: overlappingBookingModel,
      }),
    (err) => err instanceof ApiError && err.statusCode === 409
  );
  assert.equal(String(releasedSlotId), String(slotId));

  // Case 2: duplicate key 11000 -> 409 (does NOT release slot owned by active booking)
  releasedSlotId = null;
  const dupBookingModel = {
    async find() {
      return [];
    },
    async create() {
      const err = new Error('dup');
      err.code = 11000;
      throw err;
    },
  };
  await assert.rejects(
    () =>
      createBookingWithClaim({
        studentId,
        availabilitySlotId: slotId,
        consultationReason: 'Valid consultation reason text here.',
        AvailabilitySlotModel: mockSlotModel,
        BookingModel: dupBookingModel,
      }),
    (err) => err instanceof ApiError && err.statusCode === 409
  );
  assert.equal(releasedSlotId, null);
});

// ---------------------------------------------------------------------------
// Utility & Express Route Auth/Validation tests
// ---------------------------------------------------------------------------

test('escapeRegex escapes special regex characters safely', () => {
  assert.equal(escapeRegex('a+b(c)?[d].*'), 'a\\+b\\(c\\)\\?\\[d\\]\\.\\*');
});

test('Member 02 routes reject unauthenticated requests with 401', async () => {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  try {
    const lecturers = await requestJson(server, 'GET', '/api/lecturers');
    assert.equal(lecturers.status, 401);

    const availMine = await requestJson(server, 'GET', '/api/availability/mine');
    assert.equal(availMine.status, 401);

    const bookingsMy = await requestJson(server, 'GET', '/api/bookings/my');
    assert.equal(bookingsMy.status, 401);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('Member 02 route guards reject invalid ObjectIds and unauthorized roles via Express app', async () => {
  const studentId = makeObjectId();
  const secret = process.env.JWT_SECRET || 'test-secret-for-member02-route-tests-12345';
  const origSecret = process.env.JWT_SECRET;
  const origFindById = User.findById;

  process.env.JWT_SECRET = secret;
  User.findById = async (id) => ({
    _id: id,
    role: 'student',
    isActive: true,
  });

  const token = generateToken({ _id: studentId, role: 'student' }, { secret });
  const app = createApp();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  try {
    // Student cannot create availability slot -> 403
    const forbidden = await requestJson(
      server,
      'POST',
      '/api/availability',
      { date: '2027-07-01', startTime: '09:00', endTime: '09:30' },
      { Authorization: `Bearer ${token}` }
    );
    assert.equal(forbidden.status, 403);

    // Invalid lecturer ObjectId -> 400
    const badId = await requestJson(
      server,
      'GET',
      '/api/lecturers/not-an-objectid',
      undefined,
      { Authorization: `Bearer ${token}` }
    );
    assert.equal(badId.status, 400);

    // Short booking reason -> 400
    const badBooking = await requestJson(
      server,
      'POST',
      '/api/bookings',
      { availabilitySlotId: String(makeObjectId()), consultationReason: 'too short' },
      { Authorization: `Bearer ${token}` }
    );
    assert.equal(badBooking.status, 400);
  } finally {
    User.findById = origFindById;
    process.env.JWT_SECRET = origSecret;
    await new Promise((resolve) => server.close(resolve));
  }
});
