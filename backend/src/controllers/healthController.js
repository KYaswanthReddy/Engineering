const { dataStore } = require('../store/dataStore');

function getHealth(_req, res) {
  res.json({
    ok: true,
    service: 'pulsehub-api',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    storage: dataStore.getStatus()
  });
}

module.exports = { getHealth };
