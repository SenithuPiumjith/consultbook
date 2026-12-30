const Booking = require('../models/Booking');
const { isFutureStartAt } = require('../utils/dateTime');
const {
  createBookingWithClaim,
  canTransitionStatus,
  releaseSlot,
} = require('../services/bookingService');

const VALID_STATUSES = ['Pending', 'Approved', 'Rejected', 'Cancelled'];

/**
 * POST /api/bookings
 * Student creates a consultation booking request with atomic slot claiming.
 */
async function createBooking(req, res, next) {
  try {
    const { availabilitySlotId, consultationReason } = req.body;
    const booking = await createBookingWithClaim({
      studentId: req.user._id,
      availabilitySlotId,
      consultationReason,
    });

    return res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/bookings/my
 * Student lists own non-deleted bookings.
 */
async function getMyBookings(req, res, next) {
  try {
    const filter = {
      studentId: req.user._id,
      isDeleted: false,
    };
    if (req.query.status && VALID_STATUSES.includes(req.query.status)) {
      filter.bookingStatus = req.query.status;
    }

    const bookings = await Booking.find(filter)
      .populate('lecturerId', 'fullName email')
      .sort({ startAt: -1 });

    return res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/bookings/requests
 * Lecturer lists incoming non-deleted booking requests.
 */
async function getLecturerBookingRequests(req, res, next) {
  try {
    const filter = {
      lecturerId: req.user._id,
      isDeleted: false,
    };
    if (req.query.status && VALID_STATUSES.includes(req.query.status)) {
      filter.bookingStatus = req.query.status;
    }

    const bookings = await Booking.find(filter)
      .populate('studentId', 'fullName email studentIndexNumber')
      .sort({ startAt: 1 });

    return res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/bookings/:id
 * Owner student, owner lecturer, or admin views a single booking.
 */
async function getBookingById(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('studentId', 'fullName email studentIndexNumber')
      .populate('lecturerId', 'fullName email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    const userId = String(req.user._id);
    const isOwnerStudent = String(booking.studentId?._id || booking.studentId) === userId;
    const isOwnerLecturer = String(booking.lecturerId?._id || booking.lecturerId) === userId;
    const isAdmin = req.user.role === 'admin';

    if (!isOwnerStudent && !isOwnerLecturer && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    return res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/bookings/:id
 * Student edits consultationReason while booking is Pending.
 */
async function updateBookingReason(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking || booking.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    if (String(booking.studentId) !== String(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'You can only edit your own bookings',
      });
    }

    if (booking.bookingStatus !== 'Pending') {
      return res.status(409).json({
        success: false,
        message: 'Only Pending bookings can be edited',
      });
    }

    booking.consultationReason = String(req.body.consultationReason).trim();
    await booking.save();

    return res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * PATCH /api/bookings/:id/status
 * Owner lecturer approves or rejects a Pending booking.
 */
async function updateBookingStatus(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    if (String(booking.lecturerId) !== String(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'You can only review bookings assigned to you',
      });
    }

    const { bookingStatus, lecturerNote } = req.body;
    if (booking.bookingStatus !== 'Pending' || !canTransitionStatus(booking.bookingStatus, bookingStatus)) {
      return res.status(409).json({
        success: false,
        message: `Cannot change booking status from ${booking.bookingStatus} to ${bookingStatus}`,
      });
    }

    booking.bookingStatus = bookingStatus;
    if (lecturerNote !== undefined) {
      booking.lecturerNote = String(lecturerNote).trim();
    }

    if (bookingStatus === 'Rejected') {
      booking.isActive = false;
      await booking.save();
      await releaseSlot(booking.availabilitySlotId);
    } else {
      await booking.save();
    }

    return res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * PATCH /api/bookings/:id/cancel
 * Owner student, owner lecturer (Approved only), or admin cancels an eligible booking before startAt.
 */
async function cancelBooking(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    const userId = String(req.user._id);
    const isOwnerStudent = String(booking.studentId) === userId;
    const isOwnerLecturer = String(booking.lecturerId) === userId;
    const isAdmin = req.user.role === 'admin';

    if (!isOwnerStudent && !isOwnerLecturer && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    if (!canTransitionStatus(booking.bookingStatus, 'Cancelled')) {
      return res.status(409).json({
        success: false,
        message: `Cannot cancel a booking with status ${booking.bookingStatus}`,
      });
    }

    if (isOwnerLecturer && !isAdmin && booking.bookingStatus !== 'Approved') {
      return res.status(403).json({
        success: false,
        message: 'Lecturers can only cancel Approved bookings; reject Pending requests instead',
      });
    }

    if (!isFutureStartAt(booking.startAt)) {
      return res.status(409).json({
        success: false,
        message: 'Cannot cancel a booking that has already started',
      });
    }

    booking.bookingStatus = 'Cancelled';
    booking.isActive = false;
    await booking.save();
    await releaseSlot(booking.availabilitySlotId);

    return res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * DELETE /api/bookings/:id
 * Soft deletes a Cancelled or Rejected booking from student history (isDeleted: true).
 */
async function softDeleteBooking(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    const isOwnerStudent = String(booking.studentId) === String(req.user._id);
    const isAdmin = req.user.role === 'admin';

    if (!isOwnerStudent && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    if (!['Cancelled', 'Rejected'].includes(booking.bookingStatus)) {
      return res.status(409).json({
        success: false,
        message: 'Only Cancelled or Rejected bookings can be removed from history',
      });
    }

    booking.isDeleted = true;
    await booking.save();

    return res.status(200).json({
      success: true,
      message: 'Booking removed from your history',
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createBooking,
  getMyBookings,
  getLecturerBookingRequests,
  getBookingById,
  updateBookingReason,
  updateBookingStatus,
  cancelBooking,
  softDeleteBooking,
};
