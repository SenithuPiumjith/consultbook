const generateToken = require('../utils/generateToken');
const { hashPassword, comparePassword } = require('../utils/password');
const { resolveUserModel } = require('../middleware/auth');

function sanitizeUser(user) {
  if (!user) return null;
  const plain = typeof user.toJSON === 'function' ? user.toJSON() : { ...user };
  delete plain.passwordHash;
  delete plain.__v;
  return plain;
}

function createAuthController(getUserModel = resolveUserModel, tokenGenerator = generateToken) {
  async function register(req, res, next) {
    try {
      const User = getUserModel();
      if (!User) {
        return res.status(503).json({
          success: false,
          message: 'Authentication registration awaits Member 02 User model (backend/models/User.js)',
        });
      }

      const { fullName, email, password, studentIndexNumber } = req.body;
      const normalizedEmail = String(email).trim().toLowerCase();
      const passwordHash =
        typeof User.hashPassword === 'function'
          ? await User.hashPassword(password)
          : await hashPassword(password);

      // Security rule: public registration ALWAYS assigns role 'student'.
      // Never read role from req.body.
      const userData = {
        fullName: String(fullName).trim(),
        email: normalizedEmail,
        passwordHash,
        role: 'student',
      };
      if (studentIndexNumber !== undefined && String(studentIndexNumber).trim() !== '') {
        userData.studentIndexNumber = String(studentIndexNumber).trim();
      }

      const user = await User.create(userData);
      const token = tokenGenerator(user);

      return res.status(201).json({
        success: true,
        token,
        user: sanitizeUser(user),
      });
    } catch (err) {
      if (err && err.code === 11000) {
        return res.status(409).json({
          success: false,
          message: 'Email already registered',
        });
      }
      return next(err);
    }
  }

  async function login(req, res, next) {
    try {
      const User = getUserModel();
      if (!User) {
        return res.status(503).json({
          success: false,
          message: 'Authentication login awaits Member 02 User model (backend/models/User.js)',
        });
      }

      const { email, password } = req.body;
      const normalizedEmail = String(email).trim().toLowerCase();
      const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');

      const passwordValid = user
        ? typeof user.comparePassword === 'function'
          ? await user.comparePassword(password)
          : await comparePassword(password, user.passwordHash)
        : false;

      // Password check runs BEFORE isActive check to avoid disclosing disabled emails.
      if (!user || !passwordValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password',
        });
      }

      if (user.isActive === false) {
        return res.status(403).json({
          success: false,
          message: 'Account disabled',
        });
      }

      const token = tokenGenerator(user);
      return res.status(200).json({
        success: true,
        token,
        user: sanitizeUser(user),
      });
    } catch (err) {
      return next(err);
    }
  }

  function me(req, res) {
    return res.status(200).json({
      success: true,
      user: sanitizeUser(req.user),
    });
  }

  function logout(req, res) {
    return res.status(200).json({
      success: true,
      message: 'Logged out',
    });
  }

  return { register, login, me, logout };
}

const defaultController = createAuthController();

module.exports = {
  ...defaultController,
  createAuthController,
  sanitizeUser,
};
