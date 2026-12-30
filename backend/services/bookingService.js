const ApiError = require('../utils/ApiError');
const { isFutureStartAt, rangesOverlap } = require('../utils/dateTime');
const AvailabilitySlot = require('../models/AvailabilitySlot');
const Booking = require('../models/Booking');

const ALLOWED_STATUS_TRANSITIONS = Object.freeze({
  Pending: ['Approved', 'Rejected', 'Cancelled'],
  Approved: ['Cancelled'],
  Rejected: [],
  Cancelled: [],
});

function canTransitionStatus(currentStatus, nextStatus) {
  const allowed = ALLOWED_STATUS_TRANSITIONS[currentStatus] || [];
  return allowed.includes(nextStatus);
}

/**
 * Checks whether the student already has an active booking overlapping [startTime, endTime)
 * on the same slotDate.
 */
async function findStudentOverlappingBooking({
  studentId,
  slotDate,
  startTime,
  endTime,
  BookingModel = Booking,
}) {
  const existingBookings = await BookingModel.find({
    studentId,
    slotDate,
    isActive: true,
  });

  return (
    existingBookings.find((booking) =>
      rangesOverlap(startTime, endTime, booking.startTime, booking.endTime)
    ) || null
  );
}

/**
 * Checks whether a lecturer has another slot overlapping [startTime, endTime) on the same date.
 */
async function findLecturerOverlappingSlot({
  lecturerId,
  date,
  startTime,
  endTime,
  excludeSlotId = null,
  AvailabilitySlotModel = AvailabilitySlot,
}) {
  const query = { lecturerId, date };
  if (excludeSlotId) {
    query._id = { $ne: excludeSlotId };
  }
  const existingSlots = await AvailabilitySlotModel.find(query);
  return (
    existingSlots.find((slot) =>
      rangesOverlap(startTime, endTime, slot.startTime, slot.endTime)
    ) || null
  );
}

/**
 * Releases a claimed availability slot back to 'Available'.
 */
async function releaseSlot(slotId, AvailabilitySlotModel = AvailabilitySlot) {
  return AvailabilitySlotModel.findByIdAndUpdate(
    slotId,
    { availabilityStatus: 'Available' },
    { new: true }
  );
}

/**
 * Atomically claims a future Available slot and creates a Pending Booking.
 * Follows docs/database_contracts.md Section 4 concurrency rules:
 * 1. Atomic findOneAndUpdate claim
 * 2. Student overlap check
 * 3. Partial unique index safeguard (11000 -> 409)
 * 4. Rollback slot to Available on failure (except 11000)
 */
async function createBookingWithClaim({
  studentId,
  availabilitySlotId,
  consultationReason,
  now = new Date(),
  AvailabilitySlotModel = AvailabilitySlot,
  BookingModel = Booking,
}) {
  const slotExists = await AvailabilitySlotModel.findById(availabilitySlotId);
  if (!slotExists) {
    throw new ApiError(404, 'Availability slot not found');
  }
  if (!isFutureStartAt(slotExists.startAt, now)) {
    throw new ApiError(409, 'Cannot book a slot that has already started');
  }

  const claimedSlot = await AvailabilitySlotModel.findOneAndUpdate(
    {
      _id: availabilitySlotId,
      availabilityStatus: 'Available',
      startAt: { $gt: now },
    },
    { availabilityStatus: 'Booked' },
    { new: true }
  );

  if (!claimedSlot) {
    throw new ApiError(409, 'This consultation slot is no longer available');
  }

  try {
    const overlapping = await findStudentOverlappingBooking({
      studentId,
      slotDate: claimedSlot.date,
      startTime: claimedSlot.startTime,
      endTime: claimedSlot.endTime,
      BookingModel,
    });

    if (overlapping) {
      throw new ApiError(
        409,
        'You already have an active booking overlapping this time slot'
      );
    }

    const booking = await BookingModel.create({
      studentId,
      lecturerId: claimedSlot.lecturerId,
      availabilitySlotId: claimedSlot._id,
      slotDate: claimedSlot.date,
      startTime: claimedSlot.startTime,
      endTime: claimedSlot.endTime,
      startAt: claimedSlot.startAt,
      consultationReason: String(consultationReason).trim(),
      bookingStatus: 'Pending',
      isActive: true,
      isDeleted: false,
    });

    return booking;
  } catch (err) {
    if (err && err.code === 11000) {
      throw new ApiError(409, 'This consultation slot already has an active booking');
    }
    await releaseSlot(claimedSlot._id, AvailabilitySlotModel);
    throw err;
  }
}

module.exports = {
  ALLOWED_STATUS_TRANSITIONS,
  canTransitionStatus,
  findStudentOverlappingBooking,
  findLecturerOverlappingSlot,
  releaseSlot,
  createBookingWithClaim,
};
