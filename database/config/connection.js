const DEFAULT_MONGO_URI = 'mongodb://127.0.0.1:27017/pulsehub';

async function connectDatabase(mongooseInstance, options = {}) {
  const uri = options.uri || process.env.MONGO_URI || DEFAULT_MONGO_URI;
  const serverSelectionTimeoutMS = options.serverSelectionTimeoutMS || 2500;

  mongooseInstance.set('strictQuery', true);

  await mongooseInstance.connect(uri, {
    serverSelectionTimeoutMS,
    autoIndex: true
  });

  return mongooseInstance.connection;
}

async function disconnectDatabase(mongooseInstance) {
  if (mongooseInstance.connection.readyState !== 0) {
    await mongooseInstance.connection.close();
  }
}

module.exports = {
  DEFAULT_MONGO_URI,
  connectDatabase,
  disconnectDatabase
};
