"use strict";

const mongoDbManager = require("../mongoDbManager.cjs");

/**
 * Middleware khôi phục đường dẫn gốc từ Vercel Rewrite (?__pathname=/api/...)
 * đồng thời đảm bảo kết nối MongoDB Atlas sẵn sàng và đẩy hết dữ liệu trước khi Serverless trả phản hồi.
 */
async function vercelPathMiddleware(req, res, next) {
  const origEnd = res.end.bind(res);
  res.end = function (...args) {
    if (mongoDbManager.hasPendingSyncs && mongoDbManager.hasPendingSyncs()) {
      mongoDbManager.flushPendingSyncs().finally(() => origEnd(...args));
      return res;
    }
    return origEnd(...args);
  };

  try {
    const reqUrl = new URL(req.url, "http://localhost");
    const rewrittenPath = reqUrl.searchParams.get("__pathname");
    if (rewrittenPath) {
      const cleanPath = decodeURIComponent(
        rewrittenPath.startsWith("/") ? rewrittenPath : "/" + rewrittenPath
      );
      reqUrl.searchParams.delete("__pathname");
      const cleanQuery = reqUrl.searchParams.toString();
      req.url = cleanPath + (cleanQuery ? "?" + cleanQuery : "");
    }
  } catch (e) {
    return res.status(400).json({ success: false, message: "Đường dẫn yêu cầu không hợp lệ." });
  }

  const pathname = req.path || req.url.split("?")[0];
  if (
    pathname.startsWith("/api/auth/") ||
    pathname.startsWith("/api/admin/") ||
    pathname === "/api/public-config"
  ) {
    try {
      await mongoDbManager.ensureReady();
    } catch (e) {}
  }

  return next();
}

module.exports = vercelPathMiddleware;
