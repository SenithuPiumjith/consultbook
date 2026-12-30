/**
 * Repeatable (idempotent) sample data seed script — owned by Member 02.
 *
 * Rules:
 * - Uses fictional sample data only.
 * - Reads password from SEED_PASSWORD (never hardcoded real credentials).
 * - Never deletes or overwrites existing database records.
 * - Can be run multiple times safely.
 *
 * Usage (from backend/):
 *   SEED_PASSWORD="YourTempPassword1" npm run seed
 */
const dotenv = require('dotenv');
const { connectDB, disconnectDB } = require('../config/db');
const { isConfiguredMongoUri } = require('../config/env');
const User = require('../models/User');
const LecturerProfile = require('../models/LecturerProfile');
const AvailabilitySlot = require('../models/AvailabilitySlot');
const Booking = require('../models/Booking');
const { computeStartAt } = require('../utils/dateTime');

dotenv.config();

const SAMPLE_LECTURERS = [
  {
    fullName: 'Dr. Nimal Perera',
    email: 'nimal.perera@sample.consultbook.edu',
    department: 'Computer Science',
    faculty: 'Computing',
    specialization: 'Database Systems & Cloud Architecture',
    officeLocation: 'Block A, Room 204',
    bio: 'Senior lecturer focusing on relational and NoSQL database design.',
  },
  {
    fullName: 'Dr. Kavindi Silva',
    email: 'kavindi.silva@sample.consultbook.edu',
    department: 'Software Engineering',
    faculty: 'Computing',
    specialization: 'Agile Methods & Web Engineering',
    officeLocation: 'Block B, Room 112',
    bio: 'Lecturer advising final-year teams on full-stack software delivery.',
  },
];

const SAMPLE_STUDENTS = [
  {
    fullName: 'Kasun Fernando',
    email: 'kasun.fernando@sample.consultbook.edu',
    studentIndexNumber: 'CS/2024/001',
  },
  {
    fullName: 'Amaya Jayawardena',
    email: 'amaya.jayawardena@sample.consultbook.edu',
    studentIndexNumber: 'SE/2024/014',
  },
];

function getFutureDateString(daysAhead) {
  const target = new Date(Date.now() + daysAhead * 24 * 60 * 60 * 1000);
  const year = target.getUTCFullYear();
  const month = String(target.getUTCMonth() + 1).padStart(2, '0');
  const day = String(target.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function ensureUser({ fullName, email, role, studentIndexNumber }, passwordHash) {
  let user = await User.findOne({ email });
  if (user) {
    return { user, created: false };
  }
  const payload = { fullName, email, passwordHash, role, isActive: true };
  if (studentIndexNumber) {
    payload.studentIndexNumber = studentIndexNumber;
  }
  user = await User.create(payload);
  return { user, created: true };
}

async function ensureLecturerProfile(userId, data) {
  const existing = await LecturerProfile.findOne({ userId });
  if (existing) {
    return { profile: existing, created: false };
  }
  const profile = await LecturerProfile.create({
    userId,
    department: data.department,
    faculty: data.faculty,
    specialization: data.specialization,
    officeLocation: data.officeLocation,
    bio: data.bio,
  });
  return { profile, created: true };
}

async function ensureSlot(lecturerId, date, startTime, endTime) {
  const existing = await AvailabilitySlot.findOne({ lecturerId, date, startTime, endTime });
  if (existing) {
    return { slot: existing, created: false };
  }
  const slot = await AvailabilitySlot.create({
    lecturerId,
    date,
    startTime,
    endTime,
    startAt: computeStartAt(date, startTime),
    availabilityStatus: 'Available',
  });
  return { slot, created: true };
}

async function seedSampleData() {
  const mongoUri = process.env.MONGODB_URI;
  const seedPassword = process.env.SEED_PASSWORD;

  if (!isConfiguredMongoUri(mongoUri)) {
    console.error('Error: MONGODB_URI is not configured with a valid MongoDB URI in backend/.env');
    process.exitCode = 1;
    return;
  }

  if (!seedPassword || seedPassword.length < 8) {
    console.error(
      'Error: SEED_PASSWORD environment variable must be set (minimum 8 characters).'
    );
    process.exitCode = 1;
    return;
  }

  await connectDB(mongoUri);
  try {
    const passwordHash = await User.hashPassword(seedPassword);
    const createdCounts = { users: 0, profiles: 0, slots: 0, bookings: 0 };

    const lecturerUsers = [];
    for (const item of SAMPLE_LECTURERS) {
      const { user, created } = await ensureUser(
        { fullName: item.fullName, email: item.email, role: 'lecturer' },
        passwordHash
      );
      if (created) createdCounts.users += 1;

      const { created: profileCreated } = await ensureLecturerProfile(user._id, item);
      if (profileCreated) createdCounts.profiles += 1;

      lecturerUsers.push(user);
    }

    const studentUsers = [];
    for (const item of SAMPLE_STUDENTS) {
      const { user, created } = await ensureUser(
        {
          fullName: item.fullName,
          email: item.email,
          role: 'student',
          studentIndexNumber: item.studentIndexNumber,
        },
        passwordHash
      );
      if (created) createdCounts.users += 1;
      studentUsers.push(user);
    }

    const date1 = getFutureDateString(7);
    const date2 = getFutureDateString(8);

    const slotDefs = [
      { lecturer: lecturerUsers[0], date: date1, startTime: '09:00', endTime: '09:30' },
      { lecturer: lecturerUsers[0], date: date1, startTime: '09:30', endTime: '10:00' },
      { lecturer: lecturerUsers[1], date: date2, startTime: '14:00', endTime: '14:30' },
    ];

    const slots = [];
    for (const def of slotDefs) {
      const { slot, created } = await ensureSlot(
        def.lecturer._id,
        def.date,
        def.startTime,
        def.endTime
      );
      if (created) createdCounts.slots += 1;
      slots.push(slot);
    }

    // Create one sample Pending booking on the first slot only if no active booking exists on it
    const existingBooking = await Booking.findOne({
      availabilitySlotId: slots[0]._id,
      isActive: true,
    });
    if (!existingBooking && slots[0].availabilityStatus === 'Available') {
      const updatedSlot = await AvailabilitySlot.findOneAndUpdate(
        { _id: slots[0]._id, availabilityStatus: 'Available' },
        { availabilityStatus: 'Booked' },
        { new: true }
      );
      if (updatedSlot) {
        await Booking.create({
          studentId: studentUsers[0]._id,
          lecturerId: lecturerUsers[0]._id,
          availabilitySlotId: updatedSlot._id,
          slotDate: updatedSlot.date,
          startTime: updatedSlot.startTime,
          endTime: updatedSlot.endTime,
          startAt: updatedSlot.startAt,
          consultationReason: 'Discuss MongoDB schema design and indexing strategies for our group project.',
          bookingStatus: 'Pending',
          isActive: true,
          isDeleted: false,
        });
        createdCounts.bookings += 1;
      }
    }

    console.log('Sample seed completed (idempotent). Records created:', createdCounts);
  } finally {
    await disconnectDB();
  }
}

if (require.main === module) {
  seedSampleData().catch((err) => {
    console.error('Seed script failed:', err.message);
    process.exitCode = 1;
  });
}

module.exports = { seedSampleData, getFutureDateString };
