const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { env } = require('./config/env');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.frontendUrl,
    })
  );
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (req, res) => {
    const dbStateMap = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };
    return res.status(200).json({
      success: true,
      message: 'API OK',
      environment: env.nodeEnv,
      database: dbStateMap[mongoose.connection.readyState] || 'unknown',
    });
  });

  app.use('/api', routes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
