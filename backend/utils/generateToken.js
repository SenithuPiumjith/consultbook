const jwt = require('jsonwebtoken');

function getJwtSecret(secretOverride) {
  const secret = secretOverride || process.env.JWT_SECRET;
  if (!secret || secret.length < 16 || secret.includes('<generate-')) {
    throw new Error('JWT_SECRET is missing or too short (minimum 16 characters required)');
  }
  return secret;
}

/**
 * Generates a signed JWT containing user id and role.
 * Compatible with callable default export `generateToken(user)` per Project Guide.
 */
function generateToken(user, options = {}) {
  if (!user || (!user._id && !user.id) || !user.role) {
    throw new Error('Valid user object with id/_id and role is required to generate a token');
  }
  const secret = getJwtSecret(options.secret);
  const expiresIn = options.expiresIn || process.env.JWT_EXPIRES_IN || '1d';
  return jwt.sign(
    { id: String(user._id || user.id), role: user.role },
    secret,
    { expiresIn }
  );
}

function verifyToken(token, options = {}) {
  const secret = getJwtSecret(options.secret);
  return jwt.verify(token, secret);
}

module.exports = generateToken;
module.exports.generateToken = generateToken;
module.exports.verifyToken = verifyToken;
