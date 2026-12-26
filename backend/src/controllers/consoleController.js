const { dataStore } = require('../store/dataStore');

async function executeRequest(req, res, next) {
  try {
    const { slug, endpointName } = req.body || {};
    if (!slug) {
      return res.status(400).json({
        error: 'ValidationError',
        message: 'Field "slug" is required.'
      });
    }

    const result = await dataStore.executeConsoleRequest({ slug, endpointName });
    // Gateway returns 200 with upstream result.statusCode so the console can inspect paused/error payloads
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { executeRequest };
