const http = require("http");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const PORT = process.env.PORT || 5000;
const FRONTEND_DIR = path.join(__dirname, "..", "frontend");
const ADMIN_UI_DIR = path.join(__dirname, "admin-ui");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function loadEspUnitsFromFiles() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);

  const files = [
    "unit01/vocab.js", "unit01/practice.js", "unit01/translation.js", "unit01/index.js",
    "unit02/vocab.js", "unit02/practice.js", "unit02/translation.js", "unit02/index.js",
    "unit03/vocab.js", "unit03/practice.js", "unit03/translation.js", "unit03/index.js"
  ];

  files.forEach((rel) => {
    const fullPath = path.join(FRONTEND_DIR, "src", "data", "itEsp", rel);
    if (fs.existsSync(fullPath)) {
      vm.runInContext(fs.readFileSync(fullPath, "utf8"), sandbox);
    }
  });

  return {
    unit1: sandbox.window.Unit1Data || null,
    unit2: sandbox.window.Unit2Data || null,
    unit3: sandbox.window.Unit3Data || null
  };
}

function sendJson(res, code, data) {
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
  });
  res.end(JSON.stringify(data));
}

function serveFile(res, filePath) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("404 Not Found");
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "Access-Control-Allow-Origin": "*" });
    return res.end();
  }

  const reqUrl = new URL(req.url, "http://localhost:" + PORT);
  const pathname = decodeURIComponent(reqUrl.pathname);

  // 1. REST API Back-end
  if (pathname === "/api/health") {
    return sendJson(res, 200, { status: "OK", port: PORT });
  }
  if (pathname === "/api/units") {
    return sendJson(res, 200, { success: true, units: loadEspUnitsFromFiles() });
  }
  if (pathname.startsWith("/api/units/")) {
    const id = pathname.split("/")[3];
    const units = loadEspUnitsFromFiles();
    if (!units[id]) return sendJson(res, 404, { success: false, message: "Not found" });
    return sendJson(res, 200, { success: true, unit: units[id] });
  }

  // 2. Giao diện Quản trị Back-end (/admin)
  if (pathname === "/admin" || pathname === "/admin/") {
    return serveFile(res, path.join(ADMIN_UI_DIR, "admin.html"));
  }
  if (pathname.startsWith("/frontend/")) {
    return serveFile(res, path.join(FRONTEND_DIR, pathname.replace("/frontend/", "")));
  }

  // 3. Giao diện Học viên Front-end (/)
  const feFile = pathname === "/" ? path.join(FRONTEND_DIR, "index.html") : path.join(FRONTEND_DIR, pathname);
  return serveFile(res, feFile);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log("⚠️ Cổng " + PORT + " đang bận. Hãy chạy lệnh: Stop-Process -Name node -Force rồi chạy lại.");
  } else {
    console.error(err);
  }
});

server.listen(PORT, () => {
  console.log("=========================================================");
  console.log("🚀 ĐÃ KHỞI ĐỘNG HỆ THỐNG THÀNH CÔNG!");
  console.log("🎨 Giao diện Học viên (Front-end): http://localhost:" + PORT);
  console.log("⚙️ Giao diện Quản trị (Back-end) : http://localhost:" + PORT + "/admin");
  console.log("=========================================================");
});