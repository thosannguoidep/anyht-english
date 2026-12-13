"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = __dirname;
const feIndex = path.join(rootDir, "frontend", "index.html");
const serverFile = path.join(rootDir, "backend", "server.cjs");
const authServiceFile = path.join(rootDir, "backend", "userAuthService.cjs");
const authCtrlFile = path.join(rootDir, "frontend", "src", "controllers", "authController.js");

// 1. Kiểm tra cú pháp 2 tệp mới trước khi tích hợp
[authServiceFile, authCtrlFile].forEach(function (file) {
  const code = fs.readFileSync(file, "utf8");
  new vm.Script(code, { filename: path.basename(file) });
  console.log("✅ Cú pháp hợp lệ 100%: " + path.basename(file));
});

// 2. Gắn authController.js vào frontend/index.html
let html = fs.readFileSync(feIndex, "utf8");
html = html.replace(/<script[^>]*authController\.js[^>]*><\/script>\s*/g, "");
const scriptTag = '  <script src="./src/controllers/authController.js?v=' + Date.now() + '"></script>';
html = html.includes("</body>")
  ? html.replace("</body>", scriptTag + "\n</body>")
  : html + "\n" + scriptTag;
fs.writeFileSync(feIndex, html, "utf8");
console.log("✅ Đã tích hợp giao diện Đăng nhập / Đăng ký vào frontend/index.html");

// 3. Gắn cổng /api/auth/* vào backend/server.cjs
let srv = fs.readFileSync(serverFile, "utf8");
if (!srv.includes("userAuthService")) {
  srv = 'const userAuthService = require("./userAuthService.cjs");\n' + srv;
}
if (!srv.includes('"/api/auth/"')) {
  srv = srv.replace(
    'if (pathname === "/api/health") {',
    'if (pathname.indexOf("/api/auth/") === 0) {\n    return userAuthService.handleRequest(req, res, pathname);\n  }\n  if (pathname === "/api/health") {'
  );
}
fs.writeFileSync(serverFile, srv, "utf8");
console.log("✅ Đã tích hợp API /api/auth/* vào backend/server.cjs");
console.log("🎉 Hoàn tất! Hãy khởi động lại máy chủ bằng lệnh: node backend/server.cjs");