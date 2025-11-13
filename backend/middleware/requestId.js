const { generateRequestId } = require('../utils/helpers');

/**
 * Middleware to attach a unique request ID to each request
 */
const requestIdMiddleware = (req, res, next) => {
  req.id = req.headers['x-request-id'] || generateRequestId();
  res.setHeader('X-Request-Id', req.id);
  next();
};

module.exports = requestIdMiddleware;
