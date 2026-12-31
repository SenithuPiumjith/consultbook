const User = require('../models/User');
const AvailabilitySlot = require('../models/AvailabilitySlot');
const Booking = require('../models/Booking');
const {
  computeStartAt,
  isFutureStartAt,
  validateTimeRange,
} = require('../utils/dateTime');
const { findLecturerOverlappingSlot } = require('../services/bookingService');

/**
 * POST /api/availability
 * Lecturer creates a new future consultation availability slot.
 */
async function createSlot(req, res, next) {
  try {
    const { date, startTime, endTime } = req.body;
    const rangeCheck = validateTimeRange(startTime, endTime);
    if (!rangeCheck.valid) {
      return res.status(400).json({
        success: false,
        message: rangeCheck.message,
      });
    }

    const startAt = computeStartAt(date, startTime);
    if (!startAt) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date or startTime value',
      });
    }
    if (!isFutureStartAt(startAt)) {
      return res.status(400).json({
        success: false,
        message: 'Availability slot must be scheduled in the future (+05:30)',
      });
    }

    const overlap = await findLecturerOverlappingSlot({
      lecturerId: req.user._id,
      date,
      startTime,
      endTime,
    });
    if (overlap) {
      return res.status(409).json({
        success: false,
        message: `This slot overlaps with an existing slot (${overlap.startTime}–${overlap.endTime})`,
      });
    }

    const slot = await AvailabilitySlot.create({
      lecturerId: req.user._id,
      date,
      startTime,
      endTime,
      startAt,
      availabilityStatus: 'Available',
    });

    return res.status(201).json({
      success: true,
      data: slot,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/availability/mine
 * Lecturer views all own slots (filterable by date and status).
 */
async function getMySlots(req, res, next) {
  try {
    const filter = { lecturerId: req.user._id };
    if (req.query.date) {
      filter.date = String(req.query.date).trim();
    }
    if (req.query.status && ['Available', 'Booked'].includes(req.query.status)) {
      filter.availabilityStatus = req.query.status;
    }

    const slots = await AvailabilitySlot.find(filter).sort({ startAt: 1 });
    return res.status(200).json({
      success: true,
      data: slots,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/availability/lecturer/:lecturerId
 * Any logged-in user retrieves future Available slots for a lecturer.
 */
async function getAvailableSlotsByLecturer(req, res, next) {
  try {
    const lecturer = await User.findOne({
      _id: req.params.lecturerId,
      role: 'lecturer',
      isActive: true,
    }).lean();

    if (!lecturer) {
      return res.status(404).json({
        success: false,
        message: 'Lecturer not found',
      });
    }

    const slots = await AvailabilitySlot.find({
      lecturerId: req.params.lecturerId,
      availabilityStatus: 'Available',
      startAt: { $gt: new Date() },
    }).sort({ startAt: 1 });

    return res.status(200).json({
      success: true,
      data: slots,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/availability/:id
 */
async function getSlotById(req, res, next) {
  try {
    const slot = await AvailabilitySlot.findById(req.params.id).populate(
      'lecturerId',
      'fullName email role'
    );
    if (!slot) {
      return res.status(404).json({
        success: false,
        message: 'Availability slot not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: slot,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/availability/:id
 * Lecturer updates own Available slot (no active booking).
 */
async function updateSlot(req, res, next) {
  try {
    const slot = await AvailabilitySlot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({
        success: false,
        message: 'Availability slot not found',
      });
    }

    if (String(slot.lecturerId) !== String(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own availability slots',
      });
    }

    const activeBooking = await Booking.exists({
      availabilitySlotId: slot._id,
      isActive: true,
    });
    if (slot.availabilityStatus === 'Booked' || activeBooking) {
      return res.status(409).json({
        success: false,
        message: 'Cannot edit a slot that is currently booked',
      });
    }

    const { date, startTime, endTime } = req.body;
    const rangeCheck = validateTimeRange(startTime, endTime);
    if (!rangeCheck.valid) {
      return res.status(400).json({
        success: false,
        message: rangeCheck.message,
      });
    }

    const startAt = computeStartAt(date, startTime);
    if (!startAt) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date or startTime value',
      });
    }
    if (!isFutureStartAt(startAt)) {
      return res.status(400).json({
        success: false,
        message: 'Updated slot must be scheduled in the future (+05:30)',
      });
    }

    const overlap = await findLecturerOverlappingSlot({
      lecturerId: req.user._id,
      date,
      startTime,
      endTime,
      excludeSlotId: slot._id,
    });
    if (overlap) {
      return res.status(409).json({
        success: false,
        message: `This slot overlaps with an existing slot (${overlap.startTime}–${overlap.endTime})`,
      });
    }

    slot.date = date;
    slot.startTime = startTime;
    slot.endTime = endTime;
    slot.startAt = startAt;
    await slot.save();

    return res.status(200).json({
      success: true,
      data: slot,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * DELETE /api/availability/:id
 * Lecturer hard-deletes own Available slot with no active booking.
 */
async function deleteSlot(req, res, next) {
  try {
    const slot = await AvailabilitySlot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({
        success: false,
        message: 'Availability slot not found',
      });
    }

    if (String(slot.lecturerId) !== String(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'You can only delete your own availability slots',
      });
    }

    const activeBooking = await Booking.exists({
      availabilitySlotId: slot._id,
      isActive: true,
    });
    if (slot.availabilityStatus === 'Booked' || activeBooking) {
      return res.status(409).json({
        success: false,
        message: 'Cannot delete a slot that is currently booked',
      });
    }

    await AvailabilitySlot.findByIdAndDelete(slot._id);

    return res.status(200).json({
      success: true,
      message: 'Slot deleted',
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createSlot,
  getMySlots,
  getAvailableSlotsByLecturer,
  getSlotById,
  updateSlot,
  deleteSlot,
};
