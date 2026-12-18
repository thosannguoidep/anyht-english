"use strict";

const express = require("express");
const adminController = require("../controllers/admin.controller.cjs");
const { requireAdminAuth, sendStealth404 } = require("../middlewares/auth.middleware.cjs");
const { validateBody } = require("../middlewares/validate.middleware.cjs");
const {
  adminLoginSchema,
  mongoConnectSchema,
  generateKeysSchema,
  keyActionSchema,
  studentActionSchema,
  publicSettingsSchema
} = require("../validators/admin.validator.cjs");

const router = express.Router();

// Đăng nhập / Đăng xuất Admin (JWT HttpOnly Cookie + BCryptJS + chống Brute-Force)
router.post("/login", validateBody(adminLoginSchema), adminController.login);
router.post("/logout", adminController.logout);

// Bảo vệ toàn bộ tuyến /api/admin/* bên dưới bằng JWT Middleware (Stealth 404 nếu chưa xác thực)
router.use(requireAdminAuth);

router.get("/me", adminController.getMe);
router.get("/settings", adminController.getPublicSettings);
router.post("/settings", validateBody(publicSettingsSchema), adminController.updatePublicSettings);
router.get("/units", adminController.getUnits);

// Quản trị kết nối MongoDB Atlas
router.get("/mongodb/status", adminController.getMongoStatus);
router.post("/mongodb/connect", validateBody(mongoConnectSchema), adminController.connectMongo);
router.post("/mongodb/pull", adminController.pullMongo);
router.post("/mongodb/disconnect", adminController.disconnectMongo);

// Quản lý học viên
router.get("/students", adminController.getStudents);
router.post("/students/action", validateBody(studentActionSchema), adminController.studentAction);

// Quản lý Key API (anyht-...)
router.get("/keys", adminController.getKeys);
router.post("/keys/generate", validateBody(generateKeysSchema), adminController.generateKeys);
router.post("/keys/action", validateBody(keyActionSchema), adminController.keyAction);

router.use((req, res) => sendStealth404(res));

module.exports = router;
