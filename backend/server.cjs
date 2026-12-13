const userAuthService = require("./userAuthService.cjs");
const aiSpeakingService = require("./aiSpeakingService.cjs");
const apiKeyService = require("./apiKeyService.cjs");
const mongoDbManager = require("./mongoDbManager.cjs");
const http = require("http");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");
const { exec } = require("child_process");

// ============================================================================
// CẤU HÌNH BẢO MẬT ADMIN (BẠN CÓ THỂ ĐỔI TÀI KHOẢN & MẬT KHẨU TẠI ĐÂY)
// ============================================================================
const ADMIN_USERNAME = process.env.ADMIN_USER || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASS || "Anyht@2026";
const SECRET_LOGIN_PATH = process.env.ADMIN_GATE || "/anyht-gate";
const SESSION_TTL_MS = 4 * 60 * 60 * 1000; // Phiên Admin tự hết hạn sau 4 giờ

// Mã hóa mật khẩu bằng scrypt + Khóa ký phiên ổn định (tương thích cả Local & Vercel Serverless)
const PASSWORD_SALT = crypto.createHash("md5").update("anyht_admin_salt_v2").digest();
const ADMIN_PASSWORD_HASH = crypto.scryptSync(ADMIN_PASSWORD, PASSWORD_SALT, 64);
const SESSION_SECRET = crypto
  .createHash("sha256")
  .update(process.env.SESSION_SECRET || (ADMIN_USERNAME + ":" + ADMIN_PASSWORD + ":anyht_admin_sid_v2"))
  .digest();

const revokedAdminTokens = new Set();
const loginAttempts = new Map();       // ip -> { count, lockedUntil }

let currentPort = Number(process.env.PORT) || 5000;
const FRONTEND_DIR = fs.existsSync(path.join(__dirname, "..", "frontend"))
  ? path.join(__dirname, "..", "frontend")
  : path.join(__dirname, ".vercel_public");
const ADMIN_UI_DIR = path.join(__dirname, "admin-ui");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".cjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function signToken(payloadStr) {
  const b64 = Buffer.from(payloadStr, "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(b64).digest("hex");
  return b64 + "." + sig;
}

function verifySignedCookie(rawCookieValue) {
  if (!rawCookieValue || rawCookieValue.indexOf(".") === -1) return null;
  const parts = rawCookieValue.split(".");
  if (parts.length !== 2) return null;
  const [b64, sig] = parts;
  if (revokedAdminTokens.has(b64)) return null;

  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(b64).digest("hex");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(b64, "base64url").toString("utf8"));
    if (!parsed || !parsed.u || Date.now() > Number(parsed.exp || 0)) return null;
    return { token: b64, username: parsed.u };
  } catch (e) {
    return null;
  }
}

function parseCookies(req) {
  const list = {};
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return list;
  cookieHeader.split(";").forEach(function (cookie) {
    const idx = cookie.indexOf("=");
    if (idx > -1) {
      const key = cookie.slice(0, idx).trim();
      const val = decodeURIComponent(cookie.slice(idx + 1).trim());
      list[key] = val;
    }
  });
  return list;
}

function getAuthenticatedAdmin(req) {
  const cookies = parseCookies(req);
  return verifySignedCookie(cookies["anyht_admin_sid"]);
}

// Trả về trang 404 giống hệt trang không tồn tại để ẩn giấu hoàn toàn sự tồn tại của /admin
function sendStealth404(res) {
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end(
    '<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>404 Not Found</title></head>' +
    '<body style="font-family:sans-serif;background:#f8fafc;color:#334155;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">' +
    '<div style="text-align:center;"><h1 style="font-size:48px;margin:0;color:#0f172a;">404</h1>' +
    '<p style="margin:8px 0 20px;">Trang bạn tìm kiếm không tồn tại trên hệ thống.</p>' +
    '<a href="/" style="color:#2563eb;text-decoration:none;font-weight:bold;">&larr; Quay về trang chủ</a></div></body></html>'
  );
}

function sendJson(res, code, data, extraHeaders = {}) {
  res.writeHead(code, Object.assign({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }, extraHeaders));
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise(function (resolve, reject) {
    let raw = "";
    req.on("data", function (chunk) {
      raw += chunk;
      if (raw.length > 32 * 1024) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", function () {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

function loadEspUnitsFromFiles() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);

  const files = [
    "unit01/vocab.js", "unit01/practice.js", "unit01/translation.js", "unit01/index.js",
    "unit02/vocab.js", "unit02/practice.js", "unit02/translation.js", "unit02/index.js",
    "unit03/vocab.js", "unit03/practice.js", "unit03/translation.js", "unit03/index.js",
    "unit04/vocab.js", "unit04/practice.js", "unit04/translation.js", "unit04/index.js",
    "unit05/vocab.js", "unit05/practice.js", "unit05/translation.js", "unit05/index.js",
    "unit06/vocab.js", "unit06/practice.js", "unit06/translation.js", "unit06/index.js",
    "unit07/vocab.js", "unit07/practice.js", "unit07/translation.js", "unit07/index.js",
    "unit08/vocab.js", "unit08/practice.js", "unit08/translation.js", "unit08/index.js",
    "revision/vocab.js", "revision/practice.js", "revision/translation.js", "revision/index.js"
  ];

  files.forEach(function (rel) {
    const fullPath = path.join(FRONTEND_DIR, "src", "data", "itEsp", rel);
    if (fs.existsSync(fullPath)) {
      try { vm.runInContext(fs.readFileSync(fullPath, "utf8"), sandbox); } catch (e) {}
    }
  });

  return {
    unit1: sandbox.window.Unit1Data || { id: "unit1", title: "Unit 1: Working in IT", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit2: sandbox.window.Unit2Data || { id: "unit2", title: "Unit 2: IT Systems", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit3: sandbox.window.Unit3Data || { id: "unit3", title: "Unit 3: Data Communication", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit4: sandbox.window.Unit4Data || { id: "unit4", title: "Unit 4: Databases & Spreadsheets", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit5: sandbox.window.Unit5Data || { id: "unit5", title: "Unit 5: Choice", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit6: sandbox.window.Unit6Data || { id: "unit6", title: "Unit 6: Interactions", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit7: sandbox.window.Unit7Data || { id: "unit7", title: "Unit 7: Development", vocabulary: [], mcqs: [], matching: [], translations: [] },
    unit8: sandbox.window.Unit8Data || { id: "unit8", title: "Unit 8: IT Solutions", vocabulary: [], mcqs: [], matching: [], translations: [] },
    revision: sandbox.window.RevisionData || { id: "revision", title: "End-of-Course Revision", vocabulary: [], mcqs: [], matching: [], translations: [] }
  };
}

function serveFile(res, filePath, noStore = false) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    return sendStealth404(res);
  }
  const ext = path.extname(filePath).toLowerCase();
  const headers = { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" };
  if (noStore) headers["Cache-Control"] = "no-store, no-cache, must-revalidate";
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
}

async function requestHandler(req, res) {
  const origEnd = res.end.bind(res);
  res.end = function (...args) {
    if (mongoDbManager.hasPendingSyncs && mongoDbManager.hasPendingSyncs()) {
      mongoDbManager.flushPendingSyncs().finally(() => origEnd(...args));
      return res;
    }
    return origEnd(...args);
  };

  const reqUrl = new URL(req.url, "http://localhost:" + currentPort);
  let pathname = "/";
  try {
    const rewrittenPath = reqUrl.searchParams.get("__pathname");
    if (rewrittenPath) {
      pathname = decodeURIComponent(rewrittenPath.startsWith("/") ? rewrittenPath : "/" + rewrittenPath);
      reqUrl.searchParams.delete("__pathname");
      const cleanQuery = reqUrl.searchParams.toString();
      req.url = pathname + (cleanQuery ? "?" + cleanQuery : "");
    } else {
      pathname = decodeURIComponent(reqUrl.pathname);
    }
  } catch (e) {
    return sendStealth404(res);
  }

  if (
    pathname.indexOf("/api/auth/") === 0 ||
    pathname.indexOf("/api/admin/") === 0
  ) {
    await mongoDbManager.ensureReady();
  }

  // 1. CHẶN TUYỆT ĐỐI MỌI TRUY CẬP TRỰC TIẾP VÀO THƯ MỤC /backend/...
  if (pathname.toLowerCase().indexOf("/backend") === 0) {
    return sendStealth404(res);
  }

  // 2. CỔNG ĐĂNG NHẬP BÍ MẬT (/anyht-gate)
  if (pathname === SECRET_LOGIN_PATH && req.method === "GET") {
    const admin = getAuthenticatedAdmin(req);
    if (admin) {
      res.writeHead(302, { Location: "/admin" });
      return res.end();
    }
    return serveFile(res, path.join(ADMIN_UI_DIR, "login.html"), true);
  }

  // 3. API XÁC THỰC ĐĂNG NHẬP ADMIN (CÓ CHỐNG BRUTE-FORCE DÒ MẬT KHẨU)
  if (pathname === "/api/admin/login" && req.method === "POST") {
    const clientIp = req.socket.remoteAddress || "unknown";
    const record = loginAttempts.get(clientIp) || { count: 0, lockedUntil: 0 };

    if (Date.now() < record.lockedUntil) {
      const waitMin = Math.ceil((record.lockedUntil - Date.now()) / 60000);
      return sendJson(res, 429, {
        success: false,
        message: "Nhập sai quá nhiều lần. Vui lòng thử lại sau " + waitMin + " phút."
      });
    }

    try {
      const body = await readJsonBody(req);
      const inputUser = String(body.username || "");
      const inputPass = String(body.password || "");

      const inputPassHash = crypto.scryptSync(inputPass, PASSWORD_SALT, 64);
      const userMatch = inputUser === ADMIN_USERNAME;
      const passMatch = crypto.timingSafeEqual(inputPassHash, ADMIN_PASSWORD_HASH);

      if (!userMatch || !passMatch) {
        record.count += 1;
        if (record.count >= 5) {
          record.lockedUntil = Date.now() + 15 * 60 * 1000;
        }
        loginAttempts.set(clientIp, record);
        return sendJson(res, 401, {
          success: false,
          message: "Sai tài khoản hoặc mật khẩu Quản trị viên! (Còn " + Math.max(0, 5 - record.count) + " lần thử)"
        });
      }

      loginAttempts.delete(clientIp);
      const tokenPayload = JSON.stringify({
        u: ADMIN_USERNAME,
        exp: Date.now() + SESSION_TTL_MS,
        n: crypto.randomBytes(8).toString("hex")
      });
      const signedVal = encodeURIComponent(signToken(tokenPayload));
      const isHttps = req.headers["x-forwarded-proto"] === "https";
      const cookieStr = "anyht_admin_sid=" + signedVal + "; HttpOnly; Path=/; Max-Age=14400; SameSite=Strict" + (isHttps ? "; Secure" : "");

      return sendJson(res, 200, { success: true }, { "Set-Cookie": cookieStr });
    } catch (err) {
      return sendJson(res, 400, { success: false, message: "Yêu cầu không hợp lệ." });
    }
  }

  // 4. API ĐĂNG XUẤT ADMIN
  if (pathname === "/api/admin/logout" && req.method === "POST") {
    const admin = getAuthenticatedAdmin(req);
    if (admin) revokedAdminTokens.add(admin.token);
    return sendJson(res, 200, { success: true }, {
      "Set-Cookie": "anyht_admin_sid=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict"
    });
  }

  // 5. BẢO VỆ TOÀN BỘ API QUẢN TRỊ (/api/admin/*) & TRANG (/admin) BẰNG STEALTH 404
  if (pathname.indexOf("/api/admin/") === 0) {
    const admin = getAuthenticatedAdmin(req);
    if (!admin) return sendStealth404(res);

    if (pathname === "/api/admin/me") {
      return sendJson(res, 200, {
        authenticated: true,
        username: admin.username,
        mongo: mongoDbManager.getStatus()
      });
    }
    if (pathname === "/api/admin/units") {
      return sendJson(res, 200, { success: true, units: loadEspUnitsFromFiles() });
    }
    if (pathname === "/api/admin/mongodb/status" && req.method === "GET") {
      return sendJson(res, 200, { success: true, mongo: mongoDbManager.getStatus() });
    }
    if (pathname === "/api/admin/mongodb/connect" && req.method === "POST") {
      try {
        const body = await readJsonBody(req);
        const status = await mongoDbManager.connectToMongoUri(body.uri, true);
        return sendJson(res, 200, {
          success: true,
          message: "Đã kết nối và đồng bộ thành công dữ liệu lên MongoDB Atlas!",
          mongo: status,
          studentsData: userAuthService.getAdminStudentsList(),
          keysData: apiKeyService.getKeysWithStats()
        });
      } catch (err) {
        return sendJson(res, 400, {
          success: false,
          message: err.message || "Không thể kết nối MongoDB Atlas.",
          mongo: mongoDbManager.getStatus()
        });
      }
    }
    if (pathname === "/api/admin/mongodb/pull" && req.method === "POST") {
      try {
        if (!mongoDbManager.isConnected()) {
          return sendJson(res, 400, { success: false, message: "Chưa kết nối MongoDB Atlas. Hãy kết nối URI trước." });
        }
        await mongoDbManager.pullFromAtlasToLocal();
        return sendJson(res, 200, {
          success: true,
          message: "Đã kéo dữ liệu mới nhất từ MongoDB Atlas về hệ thống!",
          mongo: mongoDbManager.getStatus(),
          studentsData: userAuthService.getAdminStudentsList(),
          keysData: apiKeyService.getKeysWithStats()
        });
      } catch (err) {
        return sendJson(res, 400, { success: false, message: err.message || "Đồng bộ từ Atlas thất bại." });
      }
    }
    if (pathname === "/api/admin/mongodb/disconnect" && req.method === "POST") {
      const body = await readJsonBody(req).catch(() => ({}));
      const status = await mongoDbManager.disconnectMongo(Boolean(body.clearEnv));
      return sendJson(res, 200, {
        success: true,
        message: "Đã ngắt kết nối MongoDB Atlas (Hệ thống vẫn hoạt động an toàn trên tệp cục bộ).",
        mongo: status
      });
    }
    if (pathname === "/api/admin/students" && req.method === "GET") {
      if (mongoDbManager.isConnected()) {
        await mongoDbManager.pullFromAtlasToLocal().catch(() => {});
      }
      return sendJson(res, 200, Object.assign({ success: true }, userAuthService.getAdminStudentsList()));
    }
    if (pathname === "/api/admin/students/action" && req.method === "POST") {
      try {
        const body = await readJsonBody(req);
        const result = userAuthService.performAdminStudentAction(
          String(body.userId || ""),
          String(body.action || ""),
          body.payload || {},
          admin.username
        );
        return sendJson(res, 200, {
          success: true,
          message: result.message,
          studentsData: userAuthService.getAdminStudentsList(),
          keysData: apiKeyService.getKeysWithStats()
        });
      } catch (err) {
        return sendJson(res, err.statusCode || 400, {
          success: false,
          message: err.message || "Không thể thực hiện thao tác học viên."
        });
      }
    }
    if (pathname === "/api/admin/keys" && req.method === "GET") {
      if (mongoDbManager.isConnected()) {
        await mongoDbManager.pullFromAtlasToLocal().catch(() => {});
      }
      return sendJson(res, 200, Object.assign({ success: true }, apiKeyService.getKeysWithStats()));
    }
    if (pathname === "/api/admin/keys/generate" && req.method === "POST") {
      try {
        const body = await readJsonBody(req);
        const created = apiKeyService.generateKeys({
          count: body.count,
          customSuffix: body.customSuffix,
          note: body.note,
          createdBy: admin.username
        });
        return sendJson(
          res,
          201,
          Object.assign({ success: true, created: created }, apiKeyService.getKeysWithStats())
        );
      } catch (err) {
        return sendJson(res, 400, { success: false, message: err.message || "Không thể tạo Key API." });
      }
    }
    if (pathname === "/api/admin/keys/action" && req.method === "POST") {
      try {
        const body = await readJsonBody(req);
        apiKeyService.performAdminKeyAction(String(body.id || ""), String(body.action || ""));
        return sendJson(res, 200, Object.assign({ success: true }, apiKeyService.getKeysWithStats()));
      } catch (err) {
        return sendJson(res, err.statusCode || 400, {
          success: false,
          message: err.message || "Không thể cập nhật trạng thái Key API."
        });
      }
    }
    return sendStealth404(res);
  }

  if (pathname === "/admin" || pathname === "/admin/") {
    const admin = getAuthenticatedAdmin(req);
    // Nếu người dùng thường chưa đăng nhập -> Trả về 404 Not Found (Tàng hình!)
    if (!admin) return sendStealth404(res);
    return serveFile(res, path.join(ADMIN_UI_DIR, "admin.html"), true);
  }

  // 6. CÁC API BÀI HỌC CÔNG KHAI CHO HỌC VIÊN
  if (pathname.indexOf("/api/ai/") === 0) {
    return aiSpeakingService.handleRequest(req, res, pathname);
  }
  if (pathname.indexOf("/api/auth/") === 0) {
    return userAuthService.handleRequest(req, res, pathname);
  }
  if (pathname === "/api/health") {
    return sendJson(res, 200, { status: "OK", port: currentPort });
  }
  if (pathname.indexOf("/api/units/") === 0) {
    const id = pathname.split("/")[3];
    const units = loadEspUnitsFromFiles();
    if (!units[id]) return sendJson(res, 404, { success: false, message: "Not found" });
    return sendJson(res, 200, { success: true, unit: units[id] });
  }

  // 7. PHỤC VỤ TỆP TĨNH FRONTEND AN TOÀN (CHỐNG LỖ HỔNG PATH TRAVERSAL ../ )
  const relPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const safeFrontendPath = path.resolve(FRONTEND_DIR, relPath);
  if (safeFrontendPath !== FRONTEND_DIR && safeFrontendPath.indexOf(FRONTEND_DIR + path.sep) !== 0) {
    return sendStealth404(res);
  }

  return serveFile(res, safeFrontendPath);
}

const server = http.createServer(requestHandler);

server.on("listening", function () {
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : currentPort;
  const base = "http://localhost:" + port;
  console.log("=================================================================");
  console.log("🛡️  HỆ THỐNG ĐÃ BẬT CHẾ ĐỘ BẢO VỆ ADMIN (STEALTH 404)!");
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

if (require.main === module) {
  server.listen(currentPort);
}

module.exports = requestHandler;
