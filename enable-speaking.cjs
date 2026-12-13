"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = __dirname;
const feIndex = path.join(rootDir, "frontend", "index.html");
const serverFile = path.join(rootDir, "backend", "server.cjs");
const aiServiceFile = path.join(rootDir, "backend", "aiSpeakingService.cjs");
const aiCtrlFile = path.join(rootDir, "frontend", "src", "controllers", "aiSpeakingController.js");

// 1. Kiểm tra cú pháp 2 tệp AI trước khi nối
[aiServiceFile, aiCtrlFile].forEach(function (file) {
  const code = fs.readFileSync(file, "utf8");
  new vm.Script(code, { filename: path.basename(file) });
  console.log("✅ Cú pháp chuẩn 100%: " + path.basename(file));
});

// 2. Gắn thẻ script vào frontend/index.html
let html = fs.readFileSync(feIndex, "utf8");
html = html.replace(/<script[^>]*aiSpeakingController\.js[^>]*><\/script>\s*/g, "");
const scriptTag = '  <script src="./src/controllers/aiSpeakingController.js?v=' + Date.now() + '"></script>';
html = html.includes("</body>")
  ? html.replace("</body>", scriptTag + "\n</body>")
  : html + "\n" + scriptTag;
fs.writeFileSync(feIndex, html, "utf8");
console.log("✅ Đã gắn nút Luyện Nói AI vào frontend/index.html");

// 3. Gắn route /api/ai/ vào backend/server.cjs
let srv = fs.readFileSync(serverFile, "utf8");
if (!srv.includes("aiSpeakingService")) {
  srv = 'const aiSpeakingService = require("./aiSpeakingService.cjs");\n' + srv;
}
if (!srv.includes('"/api/ai/"')) {
  srv = srv.replace(
    'if (pathname === "/api/health") {',
    'if (pathname.indexOf("/api/ai/") === 0) {\n    return aiSpeakingService.handleRequest(req, res, pathname);\n  }\n  if (pathname === "/api/health") {'
  );
}
fs.writeFileSync(serverFile, srv, "utf8");
console.log("✅ Đã nối cổng /api/ai/* vào backend/server.cjs");
console.log("🎉 Hoàn tất! Giờ hãy chạy lệnh: node backend/server.cjs --open");