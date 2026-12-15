"use strict";

const { exec } = require("child_process");
const app = require("./app.cjs");
const mongoDbManager = require("./mongoDbManager.cjs");
const {
  ADMIN_USERNAME,
  ADMIN_PASSWORD,
  SECRET_LOGIN_PATH
} = require("./middlewares/auth.middleware.cjs");

const currentPort = Number(process.env.PORT) || 5000;

if (require.main === module) {
  const server = app.listen(currentPort, function () {
    const addr = server.address();
    const port = typeof addr === "object" && addr ? addr.port : currentPort;
    const base = "http://localhost:" + port;
    console.log("=================================================================");
    console.log("🚀 ANYHT ENGLISH — EXPRESS.JS + MVC + MONGOOSE + JWT + BCRYPT + JOI");
    console.log("🎨 Trang Học viên (Công khai)  : " + base);
    console.log("🔑 Cổng đăng nhập Admin bí mật : " + base + SECRET_LOGIN_PATH);
    console.log("👤 Tài khoản mặc định          : " + ADMIN_USERNAME + " | Mật khẩu: " + ADMIN_PASSWORD);
    console.log("💡 Mẹo: Tại trang Học viên, nhấn Ctrl + Shift + A để mở cổng Admin");
    console.log("=================================================================");

    mongoDbManager.autoConnectFromEnvOnBoot();

    if (process.argv.includes("--open") && process.platform === "win32") {
      exec('cmd /c start "" "' + base + '"');
    }
  });

  server.on("error", function (err) {
    if (err.code === "EADDRINUSE") {
      console.error("❌ Cổng " + currentPort + " đang có Server cũ chạy! Hãy nhấn Ctrl + C ở Terminal cũ trước rồi chạy lại.");
      process.exit(1);
    } else {
      console.error("❌ Lỗi Server:", err);
    }
  });
}

// Xuất Express App cho Vercel Serverless (api/index.js)
module.exports = app;
