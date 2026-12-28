const mongoose = require('mongoose');

function validateObjectId(param = 'id') {
  return (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params[param])) {
      return res.status(400).json({
        success: false,
        message: 'Invalid id',
      });
    }
    return next();
  };
}

module.exports = validateObjectId;
