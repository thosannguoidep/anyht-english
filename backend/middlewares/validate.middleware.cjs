"use strict";

/**
 * Middleware xác thực dữ liệu đầu vào bằng Joi (Joi.dev)
 */
function validateBody(schema) {
  return function (req, res, next) {
    if (!schema || typeof schema.validate !== "function") return next();
    const { error, value } = schema.validate(req.body || {}, {
      abortEarly: true,
      stripUnknown: false
    });
    if (error) {
      const msg = (error.details && error.details[0] && error.details[0].message) || "Dữ liệu đầu vào không hợp lệ.";
      return res.status(400).json({
        success: false,
        message: msg
      });
    }
    req.body = value;
    return next();
  };
}

module.exports = {
  validateBody
};
