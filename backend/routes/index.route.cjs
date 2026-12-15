"use strict";

const express = require("express");
const adminController = require("../controllers/admin.controller.cjs");
const { SECRET_LOGIN_PATH } = require("../middlewares/auth.middleware.cjs");

const authRoute = require("./auth.route.cjs");
const adminRoute = require("./admin.route.cjs");
const aiRoute = require("./ai.route.cjs");
const publicRoute = require("./public.route.cjs");

const router = express.Router();

// Cổng đăng nhập & Giao diện Quản trị viên (Stealth 404)
router.get(SECRET_LOGIN_PATH, adminController.renderGateLogin);
router.get(["/admin", "/admin/"], adminController.renderAdminPanel);

// REST API phân tầng MVC
router.use("/api/auth", authRoute);
router.use("/api/admin", adminRoute);
router.use("/api/ai", aiRoute);
router.use("/api", publicRoute);

module.exports = router;
