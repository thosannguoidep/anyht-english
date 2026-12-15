"use strict";

const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const ADMIN_USERNAME = process.env.ADMIN_USER || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASS || "Anyht@2026";
const SECRET_LOGIN_PATH = process.env.ADMIN_GATE || "/anyht-gate";
const ADMIN_JWT_TTL_SEC = 4 * 60 * 60; // 4 giờ

const ADMIN_JWT_SECRET =
  process.env.JWT_ADMIN_SECRET ||
  process.env.SESSION_SECRET ||
  crypto
    .createHash("sha256")
    .update(ADMIN_USERNAME + ":" + ADMIN_PASSWORD + ":anyht_admin_jwt_v3")
    .digest("hex");

const revokedAdminJtis = new Set();

function sendStealth404(res) {
  res.status(404).type("html").send(
    '<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>404 Not Found</title></head>' +
    '<body style="font-family:sans-serif;background:#f8fafc;color:#334155;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">' +
    '<div style="text-align:center;"><h1 style="font-size:48px;margin:0;color:#0f172a;">404</h1>' +
    '<p style="margin:8px 0 20px;">Trang bạn tìm kiếm không tồn tại trên hệ thống.</p>' +
    '<a href="/" style="color:#2563eb;text-decoration:none;font-weight:bold;">&larr; Quay về trang chủ</a></div></body></html>'
  );
}

function signAdminJwt(username) {
  const jti = crypto.randomBytes(12).toString("hex");
  return jwt.sign(
    { sub: username, role: "ADMIN", jti: jti },
    ADMIN_JWT_SECRET,
    { expiresIn: ADMIN_JWT_TTL_SEC }
  );
}

function getAuthenticatedAdmin(req) {
  const rawToken = req.cookies && req.cookies.anyht_admin_sid;
  if (!rawToken) return null;
  try {
    const decoded = jwt.verify(String(rawToken), ADMIN_JWT_SECRET);
    if (!decoded || decoded.role !== "ADMIN" || !decoded.sub) return null;
    if (decoded.jti && revokedAdminJtis.has(decoded.jti)) return null;
    return { username: decoded.sub, jti: decoded.jti || "" };
  } catch (e) {
    return null;
  }
}

function revokeAdminToken(jti) {
  if (jti) revokedAdminJtis.add(jti);
}

function requireAdminAuth(req, res, next) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return sendStealth404(res);
  }
  req.admin = admin;
  return next();
}

module.exports = {
  ADMIN_USERNAME,
  ADMIN_PASSWORD,
  SECRET_LOGIN_PATH,
  ADMIN_JWT_TTL_SEC,
  sendStealth404,
  signAdminJwt,
  getAuthenticatedAdmin,
  revokeAdminToken,
  requireAdminAuth
};
