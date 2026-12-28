function notFound(req, res) {
  return res.status(404).json({
    success: false,
    message: 'Route not found',
  });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let status = err.statusCode || 500;
  let message = err.message || 'Server error';
  let errors = err.errors;

  if (err.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400)) {
    status = 400;
    message = 'Invalid JSON request body';
  } else if (err.name === 'ValidationError' && err.errors) {
    status = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  } else if (err.name === 'CastError') {
    status = 400;
    message = `Invalid value for ${err.path}`;
  } else if (err.code === 11000) {
    status = 409;
    message = `Duplicate value: ${Object.keys(err.keyValue || {}).join(', ') || 'resource already exists'}`;
  }

  if (status >= 500 && process.env.NODE_ENV === 'production') {
    message = 'Internal server error';
  }

  const body = { success: false, message };
  if (errors) body.errors = errors;
  if (process.env.NODE_ENV !== 'production' && err.stack) {
    body.stack = err.stack;
  }

  return res.status(status).json(body);
}

module.exports = {
  notFound,
  errorHandler,
};
