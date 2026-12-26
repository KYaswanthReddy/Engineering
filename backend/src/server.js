const { config } = require('./config/env');
const { createApp } = require('./app');
const { dataStore } = require('./store/dataStore');

async function startServer() {
  await dataStore.init(config.mongoUri);
  const app = createApp();

  const server = app.listen(config.port, () => {
    console.log(`[backend] PulseHub API listening on http://localhost:${config.port}`);
  });

  const shutdown = async (signal) => {
    console.log(`[backend] Received ${signal}. Closing server...`);
    server.close(async () => {
      await dataStore.close();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

startServer().catch((err) => {
  console.error('[backend] Failed to start server:', err);
  process.exit(1);
});
