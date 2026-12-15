"use strict";

function errorMiddleware(err, req, res, next) {
  if (res.headersSent) return next(err);
  const statusCode = err.statusCode || err.status || 500;
  const message =
    statusCode >= 500
      ? "Đã xảy ra lỗi xử lý trên máy chủ."
      : err.message || "Yêu cầu không hợp lệ.";

  if (statusCode >= 500) {
    console.error("[Express Error]", err.message || err);
  }

  return res.status(statusCode).json({
    success: false,
    message: message
  });
}

module.exports = errorMiddleware;
