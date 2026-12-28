const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { register, login, me, logout } = require('../controllers/authController');

const registerRules = [
  body('fullName')
    .isString()
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Full name must be 2-80 characters'),
  body('email')
    .isString()
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('Enter a valid email'),
  body('password')
    .isString()
    .isLength({ min: 8 })
    .matches(/[A-Za-z]/)
    .matches(/\d/)
    .withMessage('Password needs 8+ characters, a letter and a number'),
  body('studentIndexNumber')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 20 })
    .withMessage('Student index number must be 20 characters or fewer'),
];

const loginRules = [
  body('email').isString().trim().toLowerCase().isEmail().withMessage('Enter a valid email'),
  body('password').isString().notEmpty().withMessage('Password is required'),
];

router.post('/register', registerRules, validate, register);
router.post('/login', loginRules, validate, login);
router.get('/me', protect, me);
router.post('/logout', protect, logout);

module.exports = router;
