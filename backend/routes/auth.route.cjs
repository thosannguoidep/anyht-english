"use strict";

const express = require("express");
const authController = require("../controllers/auth.controller.cjs");
const { validateBody } = require("../middlewares/validate.middleware.cjs");
const {
  registerSchema,
  loginSchema,
  profileUpdateSchema,
  changePasswordSchema,
  forgotSendOtpSchema,
  resetPasswordSchema,
  activateKeySchema,
  syncProgressSchema
} = require("../validators/auth.validator.cjs");

const router = express.Router();

// Tài khoản Email & Mật khẩu (Joi Validation -> BCryptJS -> JWT Cookie)
router.post("/register", validateBody(registerSchema), authController.handleAuthRoute);
router.post("/login", validateBody(loginSchema), authController.handleAuthRoute);
router.post("/logout", authController.handleAuthRoute);
router.get("/me", authController.handleAuthRoute);

// Hồ sơ cá nhân & Mật khẩu
router.post("/profile", validateBody(profileUpdateSchema), authController.handleAuthRoute);
router.post("/change-password", validateBody(changePasswordSchema), authController.handleAuthRoute);

// Khôi phục mật khẩu OTP
router.post("/forgot-send-otp", validateBody(forgotSendOtpSchema), authController.handleAuthRoute);
router.post("/reset-password", validateBody(resetPasswordSchema), authController.handleAuthRoute);

// Kích hoạt Key API (anyht-...) & Đồng bộ tiến độ học tập lên MongoDB Atlas
router.post("/activate-key", validateBody(activateKeySchema), authController.handleAuthRoute);
router.post("/sync-progress", validateBody(syncProgressSchema), authController.handleAuthRoute);

// OAuth 2.0 (Google / Facebook / Apple) & các tuyến Auth bổ sung
router.all("*", authController.handleAuthRoute);

module.exports = router;
