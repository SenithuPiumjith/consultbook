const router = require('express').Router();
const { body, query } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const validateObjectId = require('../middleware/validateObjectId');
const {
  listLecturers,
  getLecturerFilters,
  getMyLecturerProfile,
  updateMyLecturerProfile,
  getLecturerById,
} = require('../controllers/lecturerController');

const updateProfileRules = [
  body('department')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 80 })
    .withMessage('Department must be at most 80 characters'),
  body('faculty')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 80 })
    .withMessage('Faculty must be at most 80 characters'),
  body('specialization')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 120 })
    .withMessage('Specialization must be at most 120 characters'),
  body('officeLocation')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 80 })
    .withMessage('Office location must be at most 80 characters'),
  body('bio')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Bio must be at most 500 characters'),
];

const listQueryRules = [
  query('sort')
    .optional()
    .isIn(['name', 'department', 'newest'])
    .withMessage('sort must be name, department, or newest'),
  query('page').optional().isInt({ min: 1 }).withMessage('page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('limit must be between 1 and 50'),
];

// All lecturer routes require authentication.
router.use(protect);

// Static routes MUST be registered before /:id.
router.get('/', listQueryRules, validate, listLecturers);
router.get('/filters', getLecturerFilters);
router.get('/me', authorize('lecturer'), getMyLecturerProfile);
router.put('/me', authorize('lecturer'), updateProfileRules, validate, updateMyLecturerProfile);
router.get('/:id', validateObjectId('id'), getLecturerById);

module.exports = router;
