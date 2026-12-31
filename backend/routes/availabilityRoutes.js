const router = require('express').Router();
const { body, query } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const validateObjectId = require('../middleware/validateObjectId');
const { DATE_REGEX, TIME_REGEX } = require('../utils/dateTime');
const {
  createSlot,
  getMySlots,
  getAvailableSlotsByLecturer,
  getSlotById,
  updateSlot,
  deleteSlot,
} = require('../controllers/availabilityController');

const slotBodyRules = [
  body('date')
    .isString()
    .trim()
    .matches(DATE_REGEX)
    .withMessage('date must be in YYYY-MM-DD format'),
  body('startTime')
    .isString()
    .trim()
    .matches(TIME_REGEX)
    .withMessage('startTime must be in 24-hour HH:mm format'),
  body('endTime')
    .isString()
    .trim()
    .matches(TIME_REGEX)
    .withMessage('endTime must be in 24-hour HH:mm format'),
];

const mineQueryRules = [
  query('date')
    .optional()
    .isString()
    .trim()
    .matches(DATE_REGEX)
    .withMessage('date must be in YYYY-MM-DD format'),
  query('status')
    .optional()
    .isIn(['Available', 'Booked'])
    .withMessage('status must be Available or Booked'),
];

router.use(protect);

// Static and prefixed routes MUST be registered before /:id.
router.post('/', authorize('lecturer'), slotBodyRules, validate, createSlot);
router.get('/mine', authorize('lecturer'), mineQueryRules, validate, getMySlots);
router.get('/lecturer/:lecturerId', validateObjectId('lecturerId'), getAvailableSlotsByLecturer);
router.get('/:id', validateObjectId('id'), getSlotById);
router.put('/:id', authorize('lecturer'), validateObjectId('id'), slotBodyRules, validate, updateSlot);
router.delete('/:id', authorize('lecturer'), validateObjectId('id'), deleteSlot);

module.exports = router;
