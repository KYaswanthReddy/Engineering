const { dataStore } = require('../store/dataStore');

async function getOverview(_req, res, next) {
  try {
    const overview = await dataStore.getOverview();
    res.json(overview);
  } catch (err) {
    next(err);
  }
}

module.exports = { getOverview };
