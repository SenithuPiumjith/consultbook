const { verifyToken } = require('../utils/generateToken');

/**
 * Resolves Member 02's User model without creating a competing model file.
 * Returns null if backend/models/User.js has not been implemented yet.
 */
function resolveUserModel() {
  try {
    // eslint-disable-next-line global-require
    return require('../models/User');
  } catch (err) {
    if (err.code === 'MODULE_NOT_FOUND' && String(err.message).includes('models/User')) {
      return null;
    }
    throw err;
  }
}

function createProtect(getUserModel = resolveUserModel, tokenVerifier = verifyToken) {
  return async function protect(req, res, next) {
    try {
      const header = req.headers.authorization || '';
      if (!header.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          message: 'Please log in',
        });
      }

      const token = header.slice(7).trim();
      if (!token) {
        return res.status(401).json({
          success: false,
          message: 'Please log in',
        });
      }

      const decoded = tokenVerifier(token);
      const User = getUserModel();
      if (!User) {
        return res.status(503).json({
          success: false,
          message: 'User model is pending integration from Member 02 (backend/models/User.js)',
        });
      }

      const user = await User.findById(decoded.id);
      if (!user || user.isActive === false) {
        return res.status(401).json({
          success: false,
          message: 'Account not available',
        });
      }

      req.user = user;
      return next();
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
      });
    }
  };
}

function authorize(...roles) {
  return function roleGuard(req, res, next) {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Please log in',
      });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }
    return next();
  };
}

const protect = createProtect();

module.exports = {
  protect,
  authorize,
  createProtect,
  resolveUserModel,
};
