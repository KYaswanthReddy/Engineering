const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { config } = require('./config/env');
const { createRequestLogger } = require('./middleware/requestLogger');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const apiRoutes = require('./routes');

function createApp() {
  const app = express();

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(
    cors({
      origin: config.clientOrigin,
      credentials: false
    })
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(createRequestLogger(config.nodeEnv));

  app.get('/', (_req, res) => {
    res.json({
      name: 'PulseHub API',
      version: '1.0.0',
      docs: '/api/health'
    });
  });

  app.use('/api', apiRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
