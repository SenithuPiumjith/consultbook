const router = require('express').Router();
const { body, query } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const validateObjectId = require('../middleware/validateObjectId');
const {
  createBooking,
  getMyBookings,
  getLecturerBookingRequests,
  getBookingById,
  updateBookingReason,
  updateBookingStatus,
  cancelBooking,
  softDeleteBooking,
} = require('../controllers/bookingController');

const createBookingRules = [
  body('availabilitySlotId')
    .isMongoId()
    .withMessage('availabilitySlotId must be a valid MongoDB ObjectId'),
  body('consultationReason')
    .isString()
    .trim()
    .isLength({ min: 10, max: 300 })
    .withMessage('consultationReason must be between 10 and 300 characters'),
];

const updateReasonRules = [
  body('consultationReason')
    .isString()
    .trim()
    .isLength({ min: 10, max: 300 })
    .withMessage('consultationReason must be between 10 and 300 characters'),
];

const statusUpdateRules = [
  body('bookingStatus')
    .isIn(['Approved', 'Rejected'])
    .withMessage('bookingStatus must be Approved or Rejected'),
  body('lecturerNote')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 300 })
    .withMessage('lecturerNote must be at most 300 characters'),
];

const statusFilterRule = [
  query('status')
    .optional()
    .isIn(['Pending', 'Approved', 'Rejected', 'Cancelled'])
    .withMessage('status must be Pending, Approved, Rejected, or Cancelled'),
];

router.use(protect);

// Static routes MUST be registered before /:id.
router.post('/', authorize('student'), createBookingRules, validate, createBooking);
router.get('/my', authorize('student'), statusFilterRule, validate, getMyBookings);
router.get('/requests', authorize('lecturer'), statusFilterRule, validate, getLecturerBookingRequests);
router.get('/:id', validateObjectId('id'), getBookingById);
router.put('/:id', authorize('student'), validateObjectId('id'), updateReasonRules, validate, updateBookingReason);
router.patch('/:id/status', authorize('lecturer'), validateObjectId('id'), statusUpdateRules, validate, updateBookingStatus);
router.patch('/:id/cancel', authorize('student', 'lecturer', 'admin'), validateObjectId('id'), cancelBooking);
router.delete('/:id', authorize('student', 'admin'), validateObjectId('id'), softDeleteBooking);

module.exports = router;
