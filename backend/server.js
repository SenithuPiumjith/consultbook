const { env, isConfiguredMongoUri } = require('./config/env');
const { connectDB } = require('./config/db');
const createApp = require('./app');

async function startServer() {
  const app = createApp();

  if (isConfiguredMongoUri(env.mongodbUri)) {
    try {
      await connectDB(env.mongodbUri);
      console.log('MongoDB connected');
    } catch (err) {
      console.error('MongoDB connection failed:', err.message);
      process.exit(1);
    }
  } else {
    console.warn(
      'MongoDB URI is not configured yet (using placeholder or empty value). Starting API foundation without database connection.'
    );
  }

  return app.listen(env.port, () => {
    console.log(`Server running on port ${env.port} (${env.nodeEnv})`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
