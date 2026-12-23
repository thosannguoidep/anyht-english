"use strict";

const path = require("path");
const bcrypt = require("bcryptjs");
const mongoDbManager = require("../mongoDbManager.cjs");
const userAuthService = require("../userAuthService.cjs");
const apiKeyService = require("../apiKeyService.cjs");
const { loadEspUnitsFromFiles } = require("./public.controller.cjs");
const {
  ADMIN_USERNAME,
  ADMIN_PASSWORD,
  ADMIN_JWT_TTL_SEC,
  sendStealth404,
  signAdminJwt,
  getAuthenticatedAdmin,
  revokeAdminToken
} = require("../middlewares/auth.middleware.cjs");

const ADMIN_UI_DIR = path.join(__dirname, "..", "admin-ui");
const ADMIN_PASSWORD_BCRYPT_HASH = bcrypt.hashSync(ADMIN_PASSWORD, 10);
const loginAttempts = new Map(); // ip -> { count, lockedUntil }

function renderGateLogin(req, res) {
  const admin = getAuthenticatedAdmin(req);
  if (admin) {
    return res.redirect(302, "/admin");
  }
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  return res.sendFile(path.join(ADMIN_UI_DIR, "login.html"));
}

function renderAdminPanel(req, res) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) return sendStealth404(res);
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  return res.sendFile(path.join(ADMIN_UI_DIR, "admin.html"));
}

function login(req, res) {
  const clientIp = req.ip || (req.socket && req.socket.remoteAddress) || "unknown";
  const record = loginAttempts.get(clientIp) || { count: 0, lockedUntil: 0 };

  if (Date.now() < record.lockedUntil) {
    const waitMin = Math.ceil((record.lockedUntil - Date.now()) / 60000);
    return res.status(429).json({
      success: false,
      message: "Nhập sai quá nhiều lần. Vui lòng thử lại sau " + waitMin + " phút."
    });
  }

  const inputUser = String(req.body.username || "");
  const inputPass = String(req.body.password || "");
  const userMatch = inputUser === ADMIN_USERNAME;
  const passMatch = bcrypt.compareSync(inputPass, ADMIN_PASSWORD_BCRYPT_HASH);

  if (!userMatch || !passMatch) {
    record.count += 1;
    if (record.count >= 5) {
      record.lockedUntil = Date.now() + 15 * 60 * 1000;
    }
    loginAttempts.set(clientIp, record);
    return res.status(401).json({
      success: false,
      message: "Sai tài khoản hoặc mật khẩu Quản trị viên! (Còn " + Math.max(0, 5 - record.count) + " lần thử)"
    });
  }

  loginAttempts.delete(clientIp);
  const jwtToken = signAdminJwt(ADMIN_USERNAME);
  const isHttps = req.headers["x-forwarded-proto"] === "https";

  res.cookie("anyht_admin_sid", jwtToken, {
    httpOnly: true,
    path: "/",
    maxAge: ADMIN_JWT_TTL_SEC * 1000,
    sameSite: "strict",
    secure: isHttps
  });
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ success: true });
}

function logout(req, res) {
  const admin = getAuthenticatedAdmin(req);
  if (admin && admin.jti) revokeAdminToken(admin.jti);
  res.clearCookie("anyht_admin_sid", {
    httpOnly: true,
    path: "/",
    sameSite: "strict"
  });
  return res.status(200).json({ success: true });
}

function getMe(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    authenticated: true,
    username: req.admin.username,
    mongo: mongoDbManager.getStatus(),
    publicSettings: mongoDbManager.getPublicSettings()
  });
}

async function getPublicSettings(req, res) {
  if (mongoDbManager.isConnected()) {
    await mongoDbManager.pullFromAtlasToLocal().catch(() => {});
  }
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    success: true,
    settings: mongoDbManager.getPublicSettings()
  });
}

async function updatePublicSettings(req, res) {
  try {
    const saved = await mongoDbManager.savePublicSettings({
      showArchivedTacn1: Boolean(req.body.showArchivedTacn1)
    });
    return res.status(200).json({
      success: true,
      settings: saved,
      message: saved.showArchivedTacn1
        ? "Đã BẬT hiển thị Kho Lưu Trữ (Tiếng Anh CNTT 1 & Ôn Thi TACN 1) ngoài trang học viên!"
        : "Đã ẨN HOÀN TOÀN Kho Lưu Trữ (Tiếng Anh CNTT 1 & Ôn Thi TACN 1) khỏi trang học viên!"
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Không thể lưu cài đặt hiển thị."
    });
  }
}

function getUnits(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    success: true,
    units: loadEspUnitsFromFiles()
  });
}

function getMongoStatus(req, res) {
  return res.status(200).json({
    success: true,
    mongo: mongoDbManager.getStatus()
  });
}

async function connectMongo(req, res) {
  try {
    const status = await mongoDbManager.connectToMongoUri(req.body.uri, true);
    return res.status(200).json({
      success: true,
      message: "Đã kết nối và đồng bộ thành công dữ liệu lên MongoDB Atlas!",
      mongo: status,
      studentsData: userAuthService.getAdminStudentsList(),
      keysData: apiKeyService.getKeysWithStats()
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Không thể kết nối MongoDB Atlas.",
      mongo: mongoDbManager.getStatus()
    });
  }
}

async function pullMongo(req, res) {
  try {
    if (!mongoDbManager.isConnected()) {
      return res.status(400).json({
        success: false,
        message: "Chưa kết nối MongoDB Atlas. Hãy kết nối URI trước."
      });
    }
    await mongoDbManager.pullFromAtlasToLocal();
    return res.status(200).json({
      success: true,
      message: "Đã kéo dữ liệu mới nhất từ MongoDB Atlas về hệ thống!",
      mongo: mongoDbManager.getStatus(),
      studentsData: userAuthService.getAdminStudentsList(),
      keysData: apiKeyService.getKeysWithStats()
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Đồng bộ từ Atlas thất bại."
    });
  }
}

async function disconnectMongo(req, res) {
  const status = await mongoDbManager.disconnectMongo(Boolean(req.body && req.body.clearEnv));
  return res.status(200).json({
    success: true,
    message: "Đã ngắt kết nối MongoDB Atlas (Hệ thống vẫn hoạt động an toàn trên tệp cục bộ).",
    mongo: status
  });
}

async function getStudents(req, res) {
  if (mongoDbManager.isConnected()) {
    await mongoDbManager.pullFromAtlasToLocal().catch(() => {});
  }
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json(Object.assign({ success: true }, userAuthService.getAdminStudentsList()));
}

function studentAction(req, res) {
  try {
    const result = userAuthService.performAdminStudentAction(
      String(req.body.userId || ""),
      String(req.body.action || ""),
      req.body.payload || {},
      req.admin.username
    );
    return res.status(200).json({
      success: true,
      message: result.message,
      studentsData: userAuthService.getAdminStudentsList(),
      keysData: apiKeyService.getKeysWithStats()
    });
  } catch (err) {
    return res.status(err.statusCode || 400).json({
      success: false,
      message: err.message || "Không thể thực hiện thao tác học viên."
    });
  }
}

async function getKeys(req, res) {
  if (mongoDbManager.isConnected()) {
    await mongoDbManager.pullFromAtlasToLocal().catch(() => {});
  }
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json(Object.assign({ success: true }, apiKeyService.getKeysWithStats()));
}

function generateKeys(req, res) {
  try {
    const created = apiKeyService.generateKeys({
      count: req.body.count,
      customSuffix: req.body.customSuffix,
      note: req.body.note,
      scopes: req.body.scopes,
      createdBy: req.admin.username
    });
    return res.status(201).json(
      Object.assign({ success: true, created: created }, apiKeyService.getKeysWithStats())
    );
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Không thể tạo Key API."
    });
  }
}

function keyAction(req, res) {
  try {
    apiKeyService.performAdminKeyAction(
      String(req.body.id || ""),
      String(req.body.action || ""),
      req.body.payload || {}
    );
    return res.status(200).json(
      Object.assign(
        {
          success: true,
          studentsData: userAuthService.getAdminStudentsList()
        },
        apiKeyService.getKeysWithStats()
      )
    );
  } catch (err) {
    return res.status(err.statusCode || 400).json({
      success: false,
      message: err.message || "Không thể cập nhật trạng thái Key API."
    });
  }
}

module.exports = {
  renderGateLogin,
  renderAdminPanel,
  login,
  logout,
  getMe,
  getPublicSettings,
  updatePublicSettings,
  getUnits,
  getMongoStatus,
  connectMongo,
  pullMongo,
  disconnectMongo,
  getStudents,
  studentAction,
  getKeys,
  generateKeys,
  keyAction
};
