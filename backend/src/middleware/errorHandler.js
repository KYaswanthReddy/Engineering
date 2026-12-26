function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Not Found',
    message: `No route matches ${req.method} ${req.originalUrl}`
  });
}

function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || (err.name === 'ValidationError' ? 400 : 500);
  if (status >= 500) {
    console.error('[backend] Unhandled error:', err);
  }
  res.status(status).json({
    error: err.name || 'ServerError',
    message: err.message || 'An unexpected error occurred'
  });
}

module.exports = { notFoundHandler, errorHandler };
