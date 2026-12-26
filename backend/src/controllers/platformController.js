const { dataStore } = require('../store/dataStore');

async function listPlatforms(req, res, next) {
  try {
    const { status, category, search } = req.query;
    const platforms = await dataStore.listPlatforms({ status, category, search });
    res.json({ count: platforms.length, platforms });
  } catch (err) {
    next(err);
  }
}

async function getPlatform(req, res, next) {
  try {
    const platform = await dataStore.getPlatformById(req.params.id);
    res.json({ platform });
  } catch (err) {
    next(err);
  }
}

async function createPlatform(req, res, next) {
  try {
    const platform = await dataStore.createPlatform(req.body);
    res.status(201).json({ platform });
  } catch (err) {
    next(err);
  }
}

async function togglePlatform(req, res, next) {
  try {
    const platform = await dataStore.togglePlatform(req.params.id);
    res.json({ platform });
  } catch (err) {
    next(err);
  }
}

async function updatePlatform(req, res, next) {
  try {
    const platform = await dataStore.updatePlatform(req.params.id, req.body);
    res.json({ platform });
  } catch (err) {
    next(err);
  }
}

async function rotateKey(req, res, next) {
  try {
    const platform = await dataStore.rotatePlatformKey(req.params.id);
    res.json({ platform });
  } catch (err) {
    next(err);
  }
}

async function pingPlatform(req, res, next) {
  try {
    const result = await dataStore.pingPlatform(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function deletePlatform(req, res, next) {
  try {
    const removed = await dataStore.deletePlatform(req.params.id);
    res.json({ deleted: true, platform: removed });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listPlatforms,
  getPlatform,
  createPlatform,
  togglePlatform,
  updatePlatform,
  rotateKey,
  pingPlatform,
  deletePlatform
};
