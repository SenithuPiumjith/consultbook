const dotenv = require('dotenv');

dotenv.config();

const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
};

function isConfiguredMongoUri(uri) {
  if (!uri) return false;
  if (uri.includes('<username>') || uri.includes('<password>') || uri.includes('<cluster-host>')) {
    return false;
  }
  return uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://');
}

function isConfiguredJwtSecret(secret) {
  if (!secret) return false;
  if (secret.includes('<generate-') || secret.includes('<long-random')) return false;
  return secret.length >= 16;
}

module.exports = {
  env,
  isConfiguredMongoUri,
  isConfiguredJwtSecret,
};
