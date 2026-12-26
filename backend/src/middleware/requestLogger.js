const morgan = require('morgan');

function createRequestLogger(nodeEnv) {
  if (nodeEnv === 'test') {
    return (_req, _res, next) => next();
  }
  return morgan(nodeEnv === 'production' ? 'combined' : 'dev');
}

module.exports = { createRequestLogger };
