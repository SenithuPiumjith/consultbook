const mongoose = require('mongoose');

/**
 * Day 01 MongoDB connection utility provided by Member 01 as part of the shared foundation.
 * Ownership handover: Member 02 owns MongoDB Atlas configuration, schemas, and future DB updates.
 */
async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in backend/.env');
  }
  const connection = await mongoose.connect(uri);
  return connection;
}

async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

module.exports = connectDB;
module.exports.connectDB = connectDB;
module.exports.disconnectDB = disconnectDB;
