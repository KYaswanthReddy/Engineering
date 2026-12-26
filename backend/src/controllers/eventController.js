const { dataStore } = require('../store/dataStore');

async function listEvents(req, res, next) {
  try {
    const events = await dataStore.listEvents({
      limit: req.query.limit,
      platformSlug: req.query.platform
    });
    res.json({ count: events.length, events });
  } catch (err) {
    next(err);
  }
}

module.exports = { listEvents };
