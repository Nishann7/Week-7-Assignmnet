// Nishant Karki
// Forwards errors from asynchronous route handlers to the central error middleware.
const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

module.exports = asyncHandler;
