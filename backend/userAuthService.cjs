"use strict";

const fs = require("fs");
const path = require("path");
const https = require("https");
const crypto = require("crypto");
const querystring = require("querystring");
const apiKeyService = require("./apiKeyService.cjs");
const mongoDbManager = require("./mongoDbManager.cjs");

const DATA_DIR = mongoDbManager.DATA_DIR || path.join(__dirname, "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const SESSIONS_FILE = path.join(DATA_DIR, "sessions.json");
const OAUTH_CONFIG_FILE = path.join(__dirname, "oauth-config.json");
const SESSION_SECRET = crypto
  .createHash("sha256")
  .update((process.env.SESSION_SECRET || "anyht_english_user_session_v4") + "_user")
  .digest();

const oauthStates = new Map();
const finishTickets = new Map();
const resetOtps = new Map();

try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, "[]", "utf8");
  }
  if (!fs.existsSync(SESSIONS_FILE)) {
    fs.writeFileSync(SESSIONS_FILE, "{}", "utf8");
  }
  if (!mongoDbManager.IS_SERVERLESS && !fs.existsSync(OAUTH_CONFIG_FILE)) {
    fs.writeFileSync(
      OAUTH_CONFIG_FILE,
      JSON.stringify(
        {
          google: { clientId: "", clientSecret: "" },
          facebook: { appId: "", appSecret: "" },
          apple: { clientId: "", redirectUri: "" }
        },
        null,
        2
      ),
      "utf8"
    );
  }
} catch (e) {}

function loadSessionsObj() {
  try {
    const raw = JSON.parse(fs.readFileSync(SESSIONS_FILE, "utf8"));
    return raw && typeof raw === "object" ? raw : {};
  } catch (e) {
    return {};
  }
}

function saveSessionsObj(obj) {
  try {
    fs.writeFileSync(SESSIONS_FILE, JSON.stringify(obj, null, 2), "utf8");
  } catch (e) {}
  return mongoDbManager.syncSessionsToAtlas(obj);
}

function loadOAuthConfig() {
  let fileCfg = {};
  try {
    if (fs.existsSync(OAUTH_CONFIG_FILE)) {
      fileCfg = JSON.parse(fs.readFileSync(OAUTH_CONFIG_FILE, "utf8"));
    }
  } catch (e) {}

  const atlasCfg = (mongoDbManager.getCachedOAuthConfig && mongoDbManager.getCachedOAuthConfig()) || {};

  return {
    google: {
      clientId:
        process.env.GOOGLE_CLIENT_ID ||
        (fileCfg.google && fileCfg.google.clientId) ||
        (atlasCfg.google && atlasCfg.google.clientId) ||
        "",
      clientSecret:
        process.env.GOOGLE_CLIENT_SECRET ||
        (fileCfg.google && fileCfg.google.clientSecret) ||
        (atlasCfg.google && atlasCfg.google.clientSecret) ||
        ""
    },
    facebook: {
      appId:
        process.env.FACEBOOK_APP_ID ||
        (fileCfg.facebook && fileCfg.facebook.appId) ||
        (atlasCfg.facebook && atlasCfg.facebook.appId) ||
        "",
      appSecret:
        process.env.FACEBOOK_APP_SECRET ||
        (fileCfg.facebook && fileCfg.facebook.appSecret) ||
        (atlasCfg.facebook && atlasCfg.facebook.appSecret) ||
        ""
    },
    apple: {
      clientId:
        process.env.APPLE_CLIENT_ID ||
        (fileCfg.apple && fileCfg.apple.clientId) ||
        (atlasCfg.apple && atlasCfg.apple.clientId) ||
        "",
      redirectUri:
        process.env.APPLE_REDIRECT_URI ||
        (fileCfg.apple && fileCfg.apple.redirectUri) ||
        (atlasCfg.apple && atlasCfg.apple.redirectUri) ||
        ""
    }
  };
}

function loadUsers() {
  try {
    const list = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
  } catch (e) {}
  return mongoDbManager.syncUsersToAtlas(users);
}

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const JWT_USER_SECRET =
  process.env.JWT_SECRET ||
  process.env.SESSION_SECRET ||
  "anyht_english_jwt_secret_2026";

function hashPassword(password) {
  const hash = bcrypt.hashSync(String(password), 10);
  return { salt: "bcrypt", hash: hash };
}

function verifyPassword(password, salt, expectedHash) {
  if (!expectedHash) return false;
  // Hỗ trợ chuẩn BCryptJS mới ($2a$ / $2b$ / $2y$)
  if (String(expectedHash).indexOf("$2") === 0) {
    try {
      return bcrypt.compareSync(String(password), String(expectedHash));
    } catch (e) {
      return false;
    }
  }
  // Tương thích ngược với các tài khoản cũ đã mã hóa bằng scrypt trước đó
  if (!salt) return false;
  const computed = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(expectedHash, "hex");
  if (computed.length !== expected.length) return false;
  return crypto.timingSafeEqual(computed, expected);
}

function pickColor(email) {
  const palette = ["#2563eb", "#7c3aed", "#db2777", "#059669", "#d97706", "#0891b2"];
  let sum = 0;
  for (let i = 0; i < email.length; i++) sum += email.charCodeAt(i);
  return palette[sum % palette.length];
}

function mergeMaxScoreMap(prevMap, nextMap) {
  const out = {};
  const a = prevMap && typeof prevMap === "object" ? prevMap : {};
  const b = nextMap && typeof nextMap === "object" ? nextMap : {};
  Object.keys(a).forEach(function (k) {
    const v = Number(a[k]) || 0;
    if (v > 0) out[k] = v;
  });
  Object.keys(b).forEach(function (k) {
    const v = Number(b[k]) || 0;
    if (v > (out[k] || 0)) out[k] = v;
  });
  return out;
}

function mergeTruthyMap(prevMap, nextMap) {
  const out = {};
  const a = prevMap && typeof prevMap === "object" ? prevMap : {};
  const b = nextMap && typeof nextMap === "object" ? nextMap : {};
  Object.keys(a).forEach(function (k) {
    if (a[k]) out[k] = true;
  });
  Object.keys(b).forEach(function (k) {
    if (b[k]) out[k] = true;
  });
  return out;
}

function normalizeStudyProgress(rawProg) {
  const p = rawProg && typeof rawProg === "object" ? rawProg : {};
  const jp = p.japanese && typeof p.japanese === "object" ? p.japanese : {};
  const rm = p.roadmap48 && typeof p.roadmap48 === "object" ? p.roadmap48 : {};
  const validLvls = ["N5", "N4", "N3", "N2", "N1"];
  const activeLevel = validLvls.indexOf(jp.activeLevel) !== -1 ? jp.activeLevel : "N5";

  const masteredKanji = {};
  if (jp.masteredKanji && typeof jp.masteredKanji === "object") {
    Object.keys(jp.masteredKanji).slice(0, 2500).forEach(function (k) {
      if (jp.masteredKanji[k]) masteredKanji[k] = true;
    });
  }

  return {
    japanese: {
      activeLevel: activeLevel,
      lastLesson: Math.max(1, Number(jp.lastLesson) || 1),
      lastLessonByLevel: Object.assign(
        { N5: 1, N4: 26, N3: 51, N2: 71, N1: 91 },
        jp.lastLessonByLevel && typeof jp.lastLessonByLevel === "object" ? jp.lastLessonByLevel : {}
      ),
      completedLessons: mergeTruthyMap({}, jp.completedLessons),
      lessonBestScores: mergeMaxScoreMap({}, jp.lessonBestScores),
      masteredKanji: masteredKanji,
      mockBestScores: mergeMaxScoreMap({}, jp.mockBestScores),
      showRomaji: typeof jp.showRomaji === "boolean" ? jp.showRomaji : true
    },
    roadmap48: {
      completedDays: mergeTruthyMap({}, rm.completedDays),
      bestScores: mergeMaxScoreMap({}, rm.bestScores),
      audioScores: mergeMaxScoreMap({}, rm.audioScores)
    },
    srsCards: Array.isArray(p.srsCards) ? p.srsCards.slice(0, 1500) : [],
    mistakeBank: Array.isArray(p.mistakeBank) ? p.mistakeBank.slice(0, 600) : []
  };
}

function mergeStudyProgress(prevRaw, incomingRaw, forceReset) {
  if (forceReset) {
    return normalizeStudyProgress(incomingRaw || {});
  }
  const prev = normalizeStudyProgress(prevRaw);
  if (!incomingRaw || typeof incomingRaw !== "object") {
    return prev;
  }
  const incJp = incomingRaw.japanese && typeof incomingRaw.japanese === "object" ? incomingRaw.japanese : null;
  const incRm = incomingRaw.roadmap48 && typeof incomingRaw.roadmap48 === "object" ? incomingRaw.roadmap48 : null;

  let nextMasteredKanji = Object.assign({}, prev.japanese.masteredKanji);
  if (incJp && incJp.masteredKanji && typeof incJp.masteredKanji === "object") {
    Object.keys(incJp.masteredKanji).slice(0, 2500).forEach(function (k) {
      if (incJp.masteredKanji[k]) nextMasteredKanji[k] = true;
      else delete nextMasteredKanji[k];
    });
  }

  return normalizeStudyProgress({
    japanese: incJp
      ? {
          activeLevel: incJp.activeLevel || prev.japanese.activeLevel,
          lastLesson: Number(incJp.lastLesson) || prev.japanese.lastLesson,
          lastLessonByLevel: Object.assign({}, prev.japanese.lastLessonByLevel, incJp.lastLessonByLevel || {}),
          completedLessons: mergeTruthyMap(prev.japanese.completedLessons, incJp.completedLessons),
          lessonBestScores: mergeMaxScoreMap(prev.japanese.lessonBestScores, incJp.lessonBestScores),
          masteredKanji: nextMasteredKanji,
          mockBestScores: mergeMaxScoreMap(prev.japanese.mockBestScores, incJp.mockBestScores),
          showRomaji: typeof incJp.showRomaji === "boolean" ? incJp.showRomaji : prev.japanese.showRomaji
        }
      : prev.japanese,
    roadmap48: incRm
      ? {
          completedDays: mergeTruthyMap(prev.roadmap48.completedDays, incRm.completedDays),
          bestScores: mergeMaxScoreMap(prev.roadmap48.bestScores, incRm.bestScores),
          audioScores: mergeMaxScoreMap(prev.roadmap48.audioScores, incRm.audioScores)
        }
      : prev.roadmap48,
    srsCards: Array.isArray(incomingRaw.srsCards) ? incomingRaw.srsCards.slice(0, 1500) : prev.srsCards,
    mistakeBank: Array.isArray(incomingRaw.mistakeBank) ? incomingRaw.mistakeBank.slice(0, 600) : prev.mistakeBank
  });
}

function normalizeLearningStats(rawStats) {
  const s = rawStats && typeof rawStats === "object" ? rawStats : {};
  const checkinDates = Array.isArray(s.checkinDates)
    ? Array.from(new Set(s.checkinDates.filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d || "")); }))).sort().slice(-180)
    : [];
  const claimedXpKeys = Array.isArray(s.claimedXpKeys)
    ? Array.from(new Set(s.claimedXpKeys.map(function (k) { return String(k || "").trim(); }).filter(Boolean))).slice(-5000)
    : [];
  const isLegacyDummy = Number(s.xp) === 2450 && checkinDates.length === 0 && !s.xpInitializedV2;
  const xp = isLegacyDummy ? 0 : Math.max(0, Number(s.xp) || 0);
  const streak = isLegacyDummy ? 0 : Math.max(0, Number(s.streak) || 0);
  const longestStreak = Math.max(streak, Number(s.longestStreak) || 0);
  const studyProgress = normalizeStudyProgress(s.studyProgress);
  const jpDoneFromProg = Object.keys(studyProgress.japanese.completedLessons || {}).length;
  const jpKanjiFromProg = Object.keys(studyProgress.japanese.masteredKanji || {}).length;
  const rmDoneFromProg = Object.keys(studyProgress.roadmap48.completedDays || {}).length;

  return {
    xp: xp,
    streak: streak,
    longestStreak: longestStreak,
    checkinDates: checkinDates,
    claimedXpKeys: claimedXpKeys,
    lastCheckinDate: String(s.lastCheckinDate || (checkinDates.length ? checkinDates[checkinDates.length - 1] : "")),
    xpInitializedV2: true,
    roadmapDoneCount: Math.max(rmDoneFromProg, Number(s.roadmapDoneCount) || 0),
    jpDoneCount: Math.max(jpDoneFromProg, Number(s.jpDoneCount) || 0),
    jpKanjiCount: Math.max(jpKanjiFromProg, Number(s.jpKanjiCount) || 0),
    srsCount: Math.max((studyProgress.srsCards || []).length, Number(s.srsCount) || 0),
    espAvgScore: Math.max(0, Number(s.espAvgScore) || 0),
    tacn1BestScore: Math.max(0, Number(s.tacn1BestScore) || 0),
    lastStudyAt: String(s.lastStudyAt || ""),
    studyProgress: studyProgress
  };
}

function sanitizeUser(u) {
  const isAdmin = u.role === "ADMIN";
  const activeKeyRecs = apiKeyService.getUserActiveKeyRecords(u.id);
  const primaryKeyRec = activeKeyRecs[0] || null;
  const unlockedScopes = isAdmin
    ? apiKeyService.ALL_SCOPE_IDS.slice()
    : apiKeyService.getUserUnlockedScopes(u.id);

  return {
    id: u.id,
    fullName: u.fullName,
    email: u.email,
    provider: u.provider || "email",
    avatarUrl: u.avatarUrl || "",
    avatarColor: u.avatarColor || pickColor(u.email || "user"),
    phone: u.phone || "",
    birthday: u.birthday || "",
    targetGoal: u.targetGoal || "Chinh phục Lộ trình 48 Ngày & Tiếng Anh CNTT",
    bio: u.bio || "",
    passwordSetByUser: Boolean(u.passwordSetByUser),
    role: u.role || "STUDENT",
    unlockedScopes: unlockedScopes,
    activatedKeys: activeKeyRecs.map(function (kr) {
      return {
        id: kr.id,
        key: kr.key,
        scopes: apiKeyService.getKeyEffectiveScopes(kr),
        activatedAt: kr.activatedAt
      };
    }),
    espUnlocked: unlockedScopes.indexOf("it_esp") !== -1 || isAdmin,
    activatedKey: primaryKeyRec ? primaryKeyRec.key : (isAdmin ? "ADMIN-MASTER-KEY" : null),
    activatedAt: primaryKeyRec ? primaryKeyRec.activatedAt : null,
    learningStats: normalizeLearningStats(u.learningStats),
    createdAt: u.createdAt || new Date().toISOString()
  };
}

function upsertOAuthUser(profile) {
  const users = loadUsers();
  const email = String(profile.email || "").trim().toLowerCase();
  let user = users.find(function (u) {
    return (
      (email && u.email === email) ||
      (profile.providerId && u.provider === profile.provider && u.providerId === profile.providerId)
    );
  });

  if (!user) {
    const randomCred = hashPassword(crypto.randomBytes(24).toString("hex"));
    user = {
      id: "usr_" + Date.now() + "_" + crypto.randomBytes(3).toString("hex"),
      fullName: profile.fullName || (email ? email.split("@")[0] : "Học Viên"),
      email: email || (profile.provider + "_" + profile.providerId + "@oauth.user"),
      passwordSalt: randomCred.salt,
      passwordHash: randomCred.hash,
      passwordSetByUser: false,
      provider: profile.provider,
      providerId: String(profile.providerId || ""),
      avatarUrl: profile.avatarUrl || "",
      googleAvatarUrl: profile.avatarUrl || "",
      avatarColor: pickColor(email || profile.providerId || "u"),
      phone: "",
      birthday: "",
      targetGoal: "Chinh phục Lộ trình 48 Ngày & Tiếng Anh CNTT",
      bio: "",
      role: "STUDENT",
      createdAt: new Date().toISOString()
    };
    users.push(user);
  } else {
    if (profile.fullName && !user.customNameSet) {
      user.fullName = profile.fullName;
    }
    if (profile.avatarUrl) {
      user.googleAvatarUrl = profile.avatarUrl;
      if (!user.customAvatarSet) {
        user.avatarUrl = profile.avatarUrl;
      }
    }
    user.provider = profile.provider;
    if (profile.providerId) user.providerId = String(profile.providerId);
  }

  saveUsers(users);
  return user;
}

function signSessionId(sid) {
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(sid).digest("hex");
  return sid + "." + sig;
}

function verifySignedCookie(rawVal) {
  if (!rawVal) return null;

  // 1. Ưu tiên xác thực chuẩn JWT (3 đoạn header.payload.signature) — hoạt động stateless trên Vercel Serverless
  const dotParts = String(rawVal).split(".");
  if (dotParts.length === 3) {
    try {
      const decoded = jwt.verify(String(rawVal), JWT_USER_SECRET);
      if (decoded && decoded.sub && decoded.type === "student") {
        return { sid: decoded.jti || "", userId: decoded.sub, isJwt: true };
      }
    } catch (e) {
      return null;
    }
  }

  // 2. Tương thích ngược với phiên cookie HMAC cũ
  if (dotParts.length !== 2) return null;
  const sid = dotParts[0];
  const sig = dotParts[1];
  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(sid).digest("hex");
  if (sig !== expected) return null;

  const sessions = loadSessionsObj();
  const session = sessions[sid];
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    delete sessions[sid];
    saveSessionsObj(sessions);
    return null;
  }
  return { sid: sid, userId: session.userId };
}

function parseCookies(req) {
  const out = {};
  const header = req.headers.cookie;
  if (!header) return out;
  header.split(";").forEach(function (pair) {
    const idx = pair.indexOf("=");
    if (idx > -1) {
      out[pair.slice(0, idx).trim()] = decodeURIComponent(pair.slice(idx + 1).trim());
    }
  });
  return out;
}

function createSignedOAuthState(provider) {
  const payload = JSON.stringify({
    p: provider,
    exp: Date.now() + 15 * 60 * 1000,
    n: crypto.randomBytes(8).toString("hex")
  });
  const b64 = Buffer.from(payload, "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(b64).digest("hex");
  return b64 + "." + sig;
}

function verifySignedOAuthState(rawState, expectedProvider) {
  if (!rawState) return false;
  if (oauthStates.has(rawState)) {
    const rec = oauthStates.get(rawState);
    oauthStates.delete(rawState);
    return Boolean(rec && rec.provider === expectedProvider && Date.now() <= rec.expiresAt);
  }
  const parts = String(rawState).split(".");
  if (parts.length !== 2) return false;
  const [b64, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(b64).digest("hex");
  if (sig !== expectedSig) return false;
  try {
    const parsed = JSON.parse(Buffer.from(b64, "base64url").toString("utf8"));
    return Boolean(parsed && parsed.p === expectedProvider && Date.now() <= Number(parsed.exp || 0));
  } catch (e) {
    return false;
  }
}

function createSessionCookie(userId, rememberMe, isHttps) {
  const sid = crypto.randomBytes(16).toString("hex");
  const maxAgeSec = rememberMe ? 30 * 24 * 3600 : 12 * 3600;
  const token = jwt.sign(
    { sub: userId, type: "student", jti: sid },
    JWT_USER_SECRET,
    { expiresIn: maxAgeSec }
  );
  return (
    "anyht_user_sid=" +
    encodeURIComponent(token) +
    "; HttpOnly; Path=/; Max-Age=" +
    maxAgeSec +
    "; SameSite=Lax" +
    (isHttps ? "; Secure" : "")
  );
}

function getBaseUrl(req) {
  const proto = req.headers["x-forwarded-proto"] || "http";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:5000";
  return proto + "://" + host;
}

function isLocalhostRequest(req) {
  const host = String(req.headers.host || "").toLowerCase();
  const ip = String(req.socket.remoteAddress || "");
  return (
    (host.indexOf("localhost") === 0 || host.indexOf("127.0.0.1") === 0) &&
    (ip === "127.0.0.1" || ip === "::1" || ip === "::ffff:127.0.0.1")
  );
}

function resolveAuthenticatedUser(req, fallbackBody) {
  const users = loadUsers();
  const cookies = parseCookies(req);
  const sess = verifySignedCookie(cookies["anyht_user_sid"]);
  if (sess) {
    const found = users.find(function (u) { return u.id === sess.userId; });
    if (found && !found.isBlocked) return { users: users, user: found, refreshedCookie: "" };
  }

  // Khôi phục phiên liền mạch trên localhost nếu máy chủ vừa khởi động lại
  if (isLocalhostRequest(req) && fallbackBody && fallbackBody.id && fallbackBody.email) {
    const localFound = users.find(function (u) {
      return u.id === fallbackBody.id && u.email === String(fallbackBody.email).toLowerCase();
    });
    if (localFound && !localFound.isBlocked) {
      const newCookie = createSessionCookie(localFound.id, true);
      return { users: users, user: localFound, refreshedCookie: newCookie };
    }
  }

  return { users: users, user: null, refreshedCookie: "" };
}

function httpsRequestJson(urlStr, method, headers, bodyStr) {
  return new Promise(function (resolve, reject) {
    const parsedUrl = new URL(urlStr);
    const reqHeaders = Object.assign(
      {
        "Accept": "application/json",
        "User-Agent": "AnyhtEnglish-OAuth2-Client"
      },
      headers || {}
    );
    if (bodyStr) {
      reqHeaders["Content-Length"] = Buffer.byteLength(bodyStr);
    }

    const req = https.request(
      {
        hostname: parsedUrl.hostname,
        port: parsedUrl.port || 443,
        path: parsedUrl.pathname + parsedUrl.search,
        method: method || "GET",
        headers: reqHeaders
      },
      function (res) {
        let raw = "";
        res.on("data", function (chunk) {
          raw += chunk;
        });
        res.on("end", function () {
          let data = {};
          try {
            data = raw ? JSON.parse(raw) : {};
          } catch (e) {
            return reject(new Error("Phản hồi không hợp lệ từ máy chủ OAuth"));
          }
          if (res.statusCode >= 400) {
            const msg =
              data.error_description ||
              (data.error && data.error.message) ||
              data.error ||
              ("HTTP " + res.statusCode);
            return reject(new Error(String(msg)));
          }
          resolve(data);
        });
      }
    );

    req.setTimeout(15000, function () {
      req.destroy();
      reject(new Error("Quá thời gian kết nối tới máy chủ xác thực"));
    });
    req.on("error", reject);
    if (bodyStr) req.write(bodyStr);
    req.end();
  });
}

async function verifyAppleIdToken(idToken, expectedClientId) {
  const parts = String(idToken || "").split(".");
  if (parts.length !== 3) throw new Error("Apple id_token không hợp lệ");

  const header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
  const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));

  const jwks = await httpsRequestJson("https://appleid.apple.com/auth/keys", "GET");
  const matchedKey = (jwks.keys || []).find(function (k) {
    return k.kid === header.kid;
  });
  if (!matchedKey) throw new Error("Không tìm thấy khóa công khai Apple phù hợp");

  const publicKey = crypto.createPublicKey({ key: matchedKey, format: "jwk" });
  const isValidSig = crypto.verify(
    "RSA-SHA256",
    Buffer.from(parts[0] + "." + parts[1]),
    publicKey,
    Buffer.from(parts[2], "base64url")
  );

  if (!isValidSig) throw new Error("Chữ ký Apple id_token không hợp lệ");
  if (payload.iss !== "https://appleid.apple.com") throw new Error("Sai nguồn phát hành Apple");
  if (expectedClientId && payload.aud !== expectedClientId) throw new Error("Sai Apple Client ID");
  if (payload.exp * 1000 < Date.now()) throw new Error("Apple id_token đã hết hạn");

  return payload;
}

function sendJson(res, status, payload, extraHeaders) {
  const headers = Object.assign(
    {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    },
    extraHeaders || {}
  );
  res.writeHead(status, headers);
  res.end(JSON.stringify(payload));
}

function readRawString(req) {
  return new Promise(function (resolve, reject) {
    let raw = "";
    req.on("data", function (chunk) {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) {
        req.destroy();
        reject(new Error("Dữ liệu tải lên vượt quá 2MB"));
      }
    });
    req.on("end", function () {
      resolve(raw);
    });
    req.on("error", reject);
  });
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  const raw = await readRawString(req);
  return raw ? JSON.parse(raw) : {};
}

function escHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sendOAuthSuccessPage(res, user) {
  const cleanUser = sanitizeUser(user);
  const cookie = createSessionCookie(user.id, true);
  const html = [
    "<!DOCTYPE html><html lang=\"vi\"><head><meta charset=\"UTF-8\"><title>Đăng nhập thành công</title></head>",
    "<body style=\"font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#f8fafc;color:#0f172a;\">",
    "<div style=\"text-align:center;padding:24px;\">",
    "<div style=\"font-size:40px;margin-bottom:10px;\">✅</div>",
    "<h2 style=\"margin:0 0 6px;font-size:18px;\">Xác thực thành công!</h2>",
    "<p style=\"margin:0 0 16px;font-size:13px;color:#64748b;\">Xin chào " + escHtml(cleanUser.fullName) + ", cửa sổ này sẽ tự đóng...</p>",
    "<a href=\"/\" style=\"color:#4f46e5;font-size:13px;font-weight:600;\">Quay về trang học tập</a>",
    "</div>",
    "<script>",
    "  var userData = " + JSON.stringify(cleanUser) + ";",
    "  try { var bc = new BroadcastChannel('anyht_auth_channel'); bc.postMessage({ type: 'OAUTH_SUCCESS', user: userData }); } catch(e) {}",
    "  try { localStorage.setItem('anyht_oauth_done', JSON.stringify({ ts: Date.now(), user: userData })); } catch(e) {}",
    "  try { if (window.opener && !window.opener.closed) { window.opener.postMessage({ type: 'ANYHT_REAL_OAUTH_DONE', user: userData }, window.location.origin); } } catch(e) {}",
    "  setTimeout(function(){ window.close(); }, 300);",
    "</script></body></html>"
  ].join("");

  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "Set-Cookie": cookie
  });
  res.end(html);
}

function sendOAuthErrorPage(res, errorTitle, errorDetail) {
  const html = [
    "<!DOCTYPE html><html lang=\"vi\"><head><meta charset=\"UTF-8\"><title>Lỗi xác thực OAuth</title></head>",
    "<body style=\"font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#fef2f2;color:#7f1d1d;padding:20px;\">",
    "<div style=\"max-width:420px;background:#fff;border:1px solid #fecaca;border-radius:16px;padding:24px;box-shadow:0 10px 25px rgba(0,0,0,0.05);\">",
    "<h3 style=\"margin:0 0 8px;font-size:17px;\">❌ " + escHtml(errorTitle) + "</h3>",
    "<p style=\"margin:0 0 18px;font-size:13px;color:#991b1b;line-height:1.5;\">" + escHtml(errorDetail) + "</p>",
    "<button onclick=\"window.close()\" style=\"padding:10px 18px;border:none;border-radius:10px;background:#dc2626;color:#fff;font-weight:700;cursor:pointer;font-size:13px;\">Đóng cửa sổ</button>",
    "</div></body></html>"
  ].join("");

  res.writeHead(400, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
  res.end(html);
}

function sendMissingCredentialsSetupPage(res, req, provider) {
  const baseUrl = getBaseUrl(req);
  const callbackUrl = baseUrl + "/api/auth/callback/" + provider;

  if (!isLocalhostRequest(req)) {
    return sendOAuthErrorPage(
      res,
      "Chưa cấu hình biến môi trường OAuth / MongoDB trên Vercel",
      "Hãy kiểm tra biến MONGO_URI (hoặc GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET) trong Vercel Settings -> Environment Variables và thêm đường dẫn Callback sau vào Google Cloud Console: " +
        callbackUrl
    );
  }

  let portalName = "Google Cloud Console";
  let portalUrl = "https://console.cloud.google.com/apis/credentials";
  let idLabel = "Google Client ID";
  let secretLabel = "Google Client Secret";
  let noteHtml = "Tạo <strong>OAuth client ID (Web application)</strong> miễn phí tại Google Cloud và thêm đường dẫn Callback bên dưới vào mục <strong>Authorized redirect URIs</strong>.";

  if (provider === "facebook") {
    portalName = "Meta for Developers";
    portalUrl = "https://developers.facebook.com/apps/";
    idLabel = "Facebook App ID";
    secretLabel = "Facebook App Secret";
    noteHtml = "Tạo ứng dụng tại Meta for Developers (chọn Facebook Login) và thêm đường dẫn Callback bên dưới vào <strong>Valid OAuth Redirect URIs</strong>.";
  } else if (provider === "apple") {
    portalName = "Apple Developer Portal";
    portalUrl = "https://developer.apple.com/account/resources/identifiers/list/serviceId";
    idLabel = "Apple Services ID (VD: com.anyht.web)";
    secretLabel = "HTTPS Redirect URI đã xác minh trên Apple";
    noteHtml = "<strong>Lưu ý thực tế từ Apple:</strong> Apple bắt buộc tài khoản Apple Developer ($99/năm) và <strong>không cho phép http://localhost</strong> (bắt buộc tên miền https:// thật).";
  }

  const html = [
    "<!DOCTYPE html><html lang=\"vi\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\">",
    "<title>Kết nối OAuth Thật — " + escHtml(provider.toUpperCase()) + "</title></head>",
    "<body style=\"font-family:system-ui,-apple-system,sans-serif;background:#0f172a;color:#f8fafc;margin:0;padding:20px;display:flex;align-items:center;justify-content:center;min-height:100vh;\">",
    "<div style=\"width:100%;max-width:440px;background:#1e293b;border:1px solid #334155;border-radius:20px;padding:24px;box-sizing:border-box;\">",
    "  <div style=\"display:inline-block;padding:4px 10px;border-radius:999px;background:#312e81;color:#a5b4fc;font-size:11px;font-weight:700;margin-bottom:10px;\">CHẾ ĐỘ NHÀ PHÁT TRIỂN LOCALHOST</div>",
    "  <h2 style=\"margin:0 0 8px;font-size:18px;\">Cấu hình Đăng nhập " + escHtml(provider.toUpperCase()) + " Thật</h2>",
    "  <p style=\"margin:0 0 14px;font-size:12.5px;color:#cbd5e1;line-height:1.55;\">" + noteHtml + "</p>",
    "  <div style=\"background:#0f172a;border:1px solid #475569;border-radius:10px;padding:10px 12px;margin-bottom:14px;\">",
    "    <div style=\"font-size:11px;color:#94a3b8;margin-bottom:4px;\">1. Copy đường dẫn Callback URI này dán vào " + escHtml(portalName) + ":</div>",
    "    <code style=\"font-size:12px;color:#38bdf8;word-break:break-all;user-select:all;\">" + escHtml(callbackUrl) + "</code>",
    "  </div>",
    "  <a href=\"" + escHtml(portalUrl) + "\" target=\"_blank\" style=\"display:inline-block;margin-bottom:16px;color:#fbbf24;font-size:12.5px;font-weight:700;text-decoration:none;\">↗ Mở " + escHtml(portalName) + " để lấy khóa </a>",
    "  <form id=\"cfg-form\">",
    "    <label style=\"display:block;font-size:12px;font-weight:700;margin-bottom:5px;\">" + escHtml(idLabel) + "</label>",
    "    <input id=\"inp-id\" required placeholder=\"Dán mã vào đây...\" style=\"width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px;margin-bottom:12px;\" />",
    "    <label style=\"display:block;font-size:12px;font-weight:700;margin-bottom:5px;\">" + escHtml(secretLabel) + "</label>",
    "    <input id=\"inp-secret\" required placeholder=\"Dán mã bí mật vào đây...\" style=\"width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:13px;margin-bottom:16px;\" />",
    "    <button type=\"submit\" style=\"width:100%;padding:12px;border:none;border-radius:10px;background:#4f46e5;color:#fff;font-weight:700;font-size:13.5px;cursor:pointer;\">Lưu vào backend/oauth-config.json & Đăng nhập Thật</button>",
    "  </form>",
    "</div>",
    "<script>",
    "  document.getElementById('cfg-form').onsubmit = async function(e) {",
    "    e.preventDefault();",
    "    var r = await fetch('/api/auth/save-oauth-config', {",
    "      method: 'POST', headers: {'Content-Type': 'application/json'},",
    "      body: JSON.stringify({ provider: " + JSON.stringify(provider) + ", key1: document.getElementById('inp-id').value.trim(), key2: document.getElementById('inp-secret').value.trim() })",
    "    });",
    "    if (r.ok) { window.location.reload(); } else { alert('Không thể lưu cấu hình.'); }",
    "  };",
    "</script></body></html>"
  ].join("");

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
  res.end(html);
}

async function handleRequest(req, res, pathname) {
  if (req.method === "OPTIONS") {
    return sendJson(res, 200, { ok: true });
  }

  const reqUrl = new URL(req.url, getBaseUrl(req));
  const oauthCfg = loadOAuthConfig();

  if (pathname === "/api/auth/save-oauth-config" && req.method === "POST") {
    if (!isLocalhostRequest(req)) {
      return sendJson(res, 403, { success: false, message: "Forbidden" });
    }
    try {
      const body = await readJsonBody(req);
      let rawCfg = {};
      try { rawCfg = JSON.parse(fs.readFileSync(OAUTH_CONFIG_FILE, "utf8")); } catch (e) {}

      if (body.provider === "google") {
        rawCfg.google = { clientId: String(body.key1 || "").trim(), clientSecret: String(body.key2 || "").trim() };
      } else if (body.provider === "facebook") {
        rawCfg.facebook = { appId: String(body.key1 || "").trim(), appSecret: String(body.key2 || "").trim() };
      } else if (body.provider === "apple") {
        rawCfg.apple = { clientId: String(body.key1 || "").trim(), redirectUri: String(body.key2 || "").trim() };
      }

      fs.writeFileSync(OAUTH_CONFIG_FILE, JSON.stringify(rawCfg, null, 2), "utf8");
      return sendJson(res, 200, { success: true });
    } catch (e) {
      return sendJson(res, 400, { success: false, message: e.message });
    }
  }

  // OAuth 2.0 Authorize
  if (pathname.indexOf("/api/auth/oauth/") === 0 && req.method === "GET") {
    const provider = pathname.split("/")[4];
    const baseUrl = getBaseUrl(req);
    const state = createSignedOAuthState(provider);

    if (provider === "google") {
      if (!oauthCfg.google.clientId || !oauthCfg.google.clientSecret) {
        return sendMissingCredentialsSetupPage(res, req, "google");
      }
      const redirectUri = baseUrl + "/api/auth/callback/google";
      const authUrl =
        "https://accounts.google.com/o/oauth2/v2/auth?" +
        querystring.stringify({
          client_id: oauthCfg.google.clientId,
          redirect_uri: redirectUri,
          response_type: "code",
          scope: "openid email profile",
          state: state,
          prompt: "select_account"
        });
      res.writeHead(302, { Location: authUrl });
      return res.end();
    }

    if (provider === "facebook") {
      if (!oauthCfg.facebook.appId || !oauthCfg.facebook.appSecret) {
        return sendMissingCredentialsSetupPage(res, req, "facebook");
      }
      const redirectUri = baseUrl + "/api/auth/callback/facebook";
      const authUrl =
        "https://www.facebook.com/v20.0/dialog/oauth?" +
        querystring.stringify({
          client_id: oauthCfg.facebook.appId,
          redirect_uri: redirectUri,
          response_type: "code",
          scope: "public_profile,email",
          state: state
        });
      res.writeHead(302, { Location: authUrl });
      return res.end();
    }

    if (provider === "apple") {
      if (!oauthCfg.apple.clientId || !oauthCfg.apple.redirectUri) {
        return sendMissingCredentialsSetupPage(res, req, "apple");
      }
      const authUrl =
        "https://appleid.apple.com/auth/authorize?" +
        querystring.stringify({
          client_id: oauthCfg.apple.clientId,
          redirect_uri: oauthCfg.apple.redirectUri,
          response_type: "code id_token",
          response_mode: "form_post",
          scope: "name email",
          state: state
        });
      res.writeHead(302, { Location: authUrl });
      return res.end();
    }

    return sendOAuthErrorPage(res, "Nhà cung cấp không hợp lệ", "Không hỗ trợ phương thức này.");
  }

  // Callback Google
  if (pathname === "/api/auth/callback/google" && req.method === "GET") {
    const errParam = reqUrl.searchParams.get("error");
    if (errParam) {
      return sendOAuthErrorPage(res, "Đã hủy đăng nhập Google", "Phiên xác thực đã bị đóng (" + errParam + ").");
    }

    const code = reqUrl.searchParams.get("code") || "";
    const state = reqUrl.searchParams.get("state") || "";

    if (!verifySignedOAuthState(state, "google")) {
      return sendOAuthErrorPage(res, "Phiên OAuth hết hạn", "Vui lòng bấm Đăng nhập với Google lại.");
    }

    try {
      const redirectUri = getBaseUrl(req) + "/api/auth/callback/google";
      const tokenBody = querystring.stringify({
        code: code,
        client_id: oauthCfg.google.clientId,
        client_secret: oauthCfg.google.clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code"
      });

      const tokenRes = await httpsRequestJson(
        "https://oauth2.googleapis.com/token",
        "POST",
        { "Content-Type": "application/x-www-form-urlencoded" },
        tokenBody
      );

      const profile = await httpsRequestJson(
        "https://openidconnect.googleapis.com/v1/userinfo",
        "GET",
        { "Authorization": "Bearer " + tokenRes.access_token }
      );

      const user = upsertOAuthUser({
        provider: "google",
        providerId: profile.sub,
        fullName: profile.name,
        email: profile.email,
        avatarUrl: profile.picture || ""
      });

      return sendOAuthSuccessPage(res, user);
    } catch (err) {
      return sendOAuthErrorPage(res, "Lỗi xác thực Google OAuth", err.message);
    }
  }

  // Callback Facebook
  if (pathname === "/api/auth/callback/facebook" && req.method === "GET") {
    const errParam = reqUrl.searchParams.get("error");
    if (errParam) {
      return sendOAuthErrorPage(res, "Đã hủy đăng nhập Facebook", "Phiên đăng nhập Facebook đã bị hủy.");
    }

    const code = reqUrl.searchParams.get("code") || "";
    const state = reqUrl.searchParams.get("state") || "";

    if (!verifySignedOAuthState(state, "facebook")) {
      return sendOAuthErrorPage(res, "Phiên OAuth hết hạn", "Vui lòng thử đăng nhập bằng Facebook lại.");
    }

    try {
      const redirectUri = getBaseUrl(req) + "/api/auth/callback/facebook";
      const tokenUrl =
        "https://graph.facebook.com/v20.0/oauth/access_token?" +
        querystring.stringify({
          client_id: oauthCfg.facebook.appId,
          client_secret: oauthCfg.facebook.appSecret,
          redirect_uri: redirectUri,
          code: code
        });

      const tokenRes = await httpsRequestJson(tokenUrl, "GET");
      const profileUrl =
        "https://graph.facebook.com/me?" +
        querystring.stringify({
          fields: "id,name,email,picture.type(large)",
          access_token: tokenRes.access_token
        });

      const profile = await httpsRequestJson(profileUrl, "GET");
      const picUrl = profile.picture && profile.picture.data ? profile.picture.data.url : "";

      const user = upsertOAuthUser({
        provider: "facebook",
        providerId: profile.id,
        fullName: profile.name,
        email: profile.email || ("fb_" + profile.id + "@facebook.user"),
        avatarUrl: picUrl
      });

      return sendOAuthSuccessPage(res, user);
    } catch (err) {
      return sendOAuthErrorPage(res, "Lỗi xác thực Facebook", err.message);
    }
  }

  // Callback Apple
  if (pathname === "/api/auth/callback/apple" && (req.method === "POST" || req.method === "GET")) {
    try {
      const rawForm = req.method === "POST" ? await readRawString(req) : reqUrl.search.slice(1);
      const params = querystring.parse(rawForm);

      if (params.error) {
        return sendOAuthErrorPage(res, "Đã hủy đăng nhập Apple", String(params.error));
      }

      const state = String(params.state || "");
      if (!verifySignedOAuthState(state, "apple")) {
        return sendOAuthErrorPage(res, "Phiên Apple OAuth không hợp lệ", "State không khớp.");
      }

      const applePayload = await verifyAppleIdToken(params.id_token, oauthCfg.apple.clientId);
      let fullName = "";
      if (params.user) {
        try {
          const uObj = JSON.parse(String(params.user));
          if (uObj && uObj.name) {
            fullName = [uObj.name.lastName, uObj.name.firstName].filter(Boolean).join(" ").trim();
          }
        } catch (e) {}
      }

      const user = upsertOAuthUser({
        provider: "apple",
        providerId: applePayload.sub,
        fullName: fullName || (applePayload.email ? applePayload.email.split("@")[0] : "Apple User"),
        email: applePayload.email || "",
        avatarUrl: ""
      });

      const ticket = crypto.randomBytes(20).toString("hex");
      finishTickets.set(ticket, { user: user, expiresAt: Date.now() + 30000 });
      res.writeHead(303, { Location: "/api/auth/finish-ticket?t=" + ticket });
      return res.end();
    } catch (err) {
      return sendOAuthErrorPage(res, "Lỗi xác thực Apple ID", err.message);
    }
  }

  if (pathname === "/api/auth/finish-ticket" && req.method === "GET") {
    const t = reqUrl.searchParams.get("t") || "";
    const rec = finishTickets.get(t);
    finishTickets.delete(t);
    if (!rec || Date.now() > rec.expiresAt) {
      return sendOAuthErrorPage(res, "Phiên đăng nhập hết hạn", "Vui lòng đăng nhập lại.");
    }
    return sendOAuthSuccessPage(res, rec.user);
  }

  // Lấy thông tin phiên hiện tại
  if (pathname === "/api/auth/me" && req.method === "GET") {
    const resolved = resolveAuthenticatedUser(req, null);
    if (!resolved.user) return sendJson(res, 200, { authenticated: false, user: null });
    return sendJson(res, 200, { authenticated: true, user: sanitizeUser(resolved.user) });
  }

  // ==========================================================================
  // CẬP NHẬT HỒ SƠ CÁ NHÂN (TÊN, ẢNH ĐẠI DIỆN, SĐT, NGÀY SINH, MỤC TIÊU, BIO)
  // ==========================================================================
  if (pathname === "/api/auth/profile" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const resolved = resolveAuthenticatedUser(req, body);
      if (!resolved.user) {
        return sendJson(res, 401, { success: false, message: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!" });
      }

      const fullName = String(body.fullName || "").trim();
      if (!fullName || fullName.length < 2) {
        return sendJson(res, 400, { success: false, message: "Họ và tên hiển thị cần ít nhất 2 ký tự." });
      }

      const user = resolved.user;
      user.fullName = fullName.slice(0, 60);
      user.customNameSet = true;
      user.phone = String(body.phone || "").trim().slice(0, 20);
      user.birthday = String(body.birthday || "").trim().slice(0, 20);
      user.targetGoal = String(body.targetGoal || "").trim().slice(0, 120) || "Chinh phục Lộ trình 48 Ngày & Tiếng Anh CNTT";
      user.bio = String(body.bio || "").trim().slice(0, 300);

      if (typeof body.avatarUrl === "string") {
        if (body.avatarUrl === "__RESET_OAUTH_AVATAR__") {
          user.avatarUrl = user.googleAvatarUrl || "";
          user.customAvatarSet = false;
        } else if (body.avatarUrl.trim() !== user.avatarUrl) {
          user.avatarUrl = body.avatarUrl.trim();
          user.customAvatarSet = Boolean(user.avatarUrl);
        }
      }

      saveUsers(resolved.users);
      const headers = resolved.refreshedCookie ? { "Set-Cookie": resolved.refreshedCookie } : {};
      return sendJson(
        res,
        200,
        { success: true, message: "Đã lưu hồ sơ cá nhân thành công!", user: sanitizeUser(user) },
        headers
      );
    } catch (err) {
      return sendJson(res, 400, { success: false, message: err.message || "Không thể cập nhật hồ sơ." });
    }
  }

  // ==========================================================================
  // ĐỔI MẬT KHẨU HOẶC THIẾT LẬP MẬT KHẨU CHO TÀI KHOẢN GOOGLE / FACEBOOK
  // ==========================================================================
  if (pathname === "/api/auth/change-password" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const resolved = resolveAuthenticatedUser(req, body);
      if (!resolved.user) {
        return sendJson(res, 401, { success: false, message: "Vui lòng đăng nhập lại để đổi mật khẩu." });
      }

      const user = resolved.user;
      const currentPassword = String(body.currentPassword || "");
      const newPassword = String(body.newPassword || "");

      if (user.passwordSetByUser) {
        if (!verifyPassword(currentPassword, user.passwordSalt, user.passwordHash)) {
          return sendJson(res, 400, { success: false, message: "Mật khẩu hiện tại không chính xác." });
        }
      }

      if (newPassword.length < 6) {
        return sendJson(res, 400, { success: false, message: "Mật khẩu mới cần có ít nhất 6 ký tự." });
      }

      const cred = hashPassword(newPassword);
      user.passwordSalt = cred.salt;
      user.passwordHash = cred.hash;
      user.passwordSetByUser = true;
      saveUsers(resolved.users);

      const headers = resolved.refreshedCookie ? { "Set-Cookie": resolved.refreshedCookie } : {};
      return sendJson(
        res,
        200,
        {
          success: true,
          message: "Đã cập nhật mật khẩu bảo mật thành công!",
          user: sanitizeUser(user)
        },
        headers
      );
    } catch (err) {
      return sendJson(res, 400, { success: false, message: "Không thể cập nhật mật khẩu." });
    }
  }

  // Đăng ký Email
  if (pathname === "/api/auth/register" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const fullName = String(body.fullName || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");

      if (!fullName || fullName.length < 2) {
        return sendJson(res, 400, { success: false, message: "Vui lòng nhập họ và tên hợp lệ." });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { success: false, message: "Địa chỉ email không đúng định dạng." });
      }
      if (password.length < 6) {
        return sendJson(res, 400, { success: false, message: "Mật khẩu cần có ít nhất 6 ký tự." });
      }

      const users = loadUsers();
      if (users.find(function (u) { return u.email === email; })) {
        return sendJson(res, 409, { success: false, message: "Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập!" });
      }

      const cred = hashPassword(password);
      const newUser = {
        id: "usr_" + Date.now() + "_" + crypto.randomBytes(3).toString("hex"),
        fullName: fullName,
        email: email,
        passwordSalt: cred.salt,
        passwordHash: cred.hash,
        passwordSetByUser: true,
        provider: "email",
        avatarUrl: "",
        avatarColor: pickColor(email),
        phone: "",
        birthday: "",
        targetGoal: "Chinh phục Lộ trình 48 Ngày & Tiếng Anh CNTT",
        bio: "",
        role: "STUDENT",
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      saveUsers(users);

      const cookie = createSessionCookie(newUser.id, true);
      return sendJson(res, 201, { success: true, user: sanitizeUser(newUser) }, { "Set-Cookie": cookie });
    } catch (e) {
      return sendJson(res, 400, { success: false, message: "Dữ liệu đăng ký không hợp lệ." });
    }
  }

  // Đăng nhập Email
  if (pathname === "/api/auth/login" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      const rememberMe = Boolean(body.rememberMe);

      const users = loadUsers();
      const user = users.find(function (u) { return u.email === email; });
      if (!user || !verifyPassword(password, user.passwordSalt, user.passwordHash)) {
        return sendJson(res, 401, { success: false, message: "Địa chỉ email hoặc mật khẩu không chính xác." });
      }
      if (user.isBlocked) {
        return sendJson(res, 403, { success: false, message: "Tài khoản này đang bị tạm khóa bởi Quản trị viên." });
      }

      const cookie = createSessionCookie(user.id, rememberMe);
      return sendJson(res, 200, { success: true, user: sanitizeUser(user) }, { "Set-Cookie": cookie });
    } catch (e) {
      return sendJson(res, 400, { success: false, message: "Yêu cầu không hợp lệ." });
    }
  }

  // Quên mật khẩu OTP
  if (pathname === "/api/auth/forgot-send-otp" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const email = String(body.email || "").trim().toLowerCase();
      const users = loadUsers();
      const user = users.find(function (u) { return u.email === email; });
      if (!user) {
        return sendJson(res, 404, { success: false, message: "Không tìm thấy tài khoản nào với email này." });
      }
      const otp = String(Math.floor(100000 + Math.random() * 900000));
      resetOtps.set(email, { otp: otp, expiresAt: Date.now() + 5 * 60 * 1000 });
      return sendJson(res, 200, { success: true, otpPreview: otp });
    } catch (e) {
      return sendJson(res, 400, { success: false, message: "Không thể gửi mã OTP." });
    }
  }

  if (pathname === "/api/auth/reset-password" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const email = String(body.email || "").trim().toLowerCase();
      const otp = String(body.otp || "").trim();
      const newPassword = String(body.newPassword || "");

      const rec = resetOtps.get(email);
      if (!rec || Date.now() > rec.expiresAt || rec.otp !== otp) {
        return sendJson(res, 400, { success: false, message: "Mã xác thực OTP không đúng hoặc đã hết hạn." });
      }
      if (newPassword.length < 6) {
        return sendJson(res, 400, { success: false, message: "Mật khẩu mới cần ít nhất 6 ký tự." });
      }

      const users = loadUsers();
      const user = users.find(function (u) { return u.email === email; });
      if (!user) return sendJson(res, 404, { success: false, message: "Không tìm thấy tài khoản." });

      const cred = hashPassword(newPassword);
      user.passwordSalt = cred.salt;
      user.passwordHash = cred.hash;
      user.passwordSetByUser = true;
      saveUsers(users);
      resetOtps.delete(email);

      return sendJson(res, 200, { success: true });
    } catch (e) {
      return sendJson(res, 400, { success: false, message: "Không thể đặt lại mật khẩu." });
    }
  }

  // Kích hoạt Key API (anyht-...) gắn duy nhất cho 1 tài khoản đăng nhập
  if (pathname === "/api/auth/activate-key" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const resolved = resolveAuthenticatedUser(req, body);
      if (!resolved.user) {
        return sendJson(res, 401, {
          success: false,
          requireLogin: true,
          message: "Bạn bắt buộc phải đăng nhập tài khoản trước khi nạp Key API."
        });
      }

      const boundKey = apiKeyService.activateKeyForUser(body.apiKey, resolved.user);
      const unlockedNames = apiKeyService.formatScopeLabels(boundKey.newlyUnlockedScopes || boundKey.scopes);
      const headers = resolved.refreshedCookie ? { "Set-Cookie": resolved.refreshedCookie } : {};
      return sendJson(
        res,
        200,
        {
          success: true,
          message: "Kích hoạt Key API thành công! Đã mở khóa: " + unlockedNames + ".",
          key: boundKey.key,
          scopes: boundKey.scopes || [],
          newlyUnlockedScopes: boundKey.newlyUnlockedScopes || [],
          user: sanitizeUser(resolved.user)
        },
        headers
      );
    } catch (err) {
      return sendJson(res, err.statusCode || 400, {
        success: false,
        message: err.message || "Không thể kích hoạt Key API."
      });
    }
  }

  // Đồng bộ tiến độ học tập của học viên lên Database / MongoDB Atlas
  if (pathname === "/api/auth/sync-progress" && req.method === "POST") {
    try {
      const body = await readJsonBody(req);
      const resolved = resolveAuthenticatedUser(req, body);
      if (!resolved.user) {
        return sendJson(res, 200, { success: false, skipped: true });
      }
      const u = resolved.user;
      const forceReset = Boolean(body.resetProgress);
      const prevStats = forceReset ? normalizeLearningStats({}) : normalizeLearningStats(u.learningStats);
      const incomingDates = Array.isArray(body.checkinDates) ? body.checkinDates : [];
      const mergedDates = Array.from(
        new Set(
          prevStats.checkinDates
            .concat(incomingDates)
            .filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(String(d || "")); })
        )
      ).sort().slice(-180);

      const incomingClaimed = Array.isArray(body.claimedXpKeys) ? body.claimedXpKeys : [];
      const mergedClaimedKeys = Array.from(
        new Set(
          (prevStats.claimedXpKeys || [])
            .concat(incomingClaimed)
            .map(function (k) { return String(k || "").trim(); })
            .filter(Boolean)
        )
      ).slice(-5000);

      const nextXp = body.xp !== undefined ? Math.max(0, Number(body.xp) || 0) : prevStats.xp;
      const nextStreak = body.streak !== undefined ? Math.max(0, Number(body.streak) || 0) : prevStats.streak;
      const nextLongest = Math.max(prevStats.longestStreak, nextStreak, Number(body.longestStreak) || 0);
      const mergedStudyProgress = mergeStudyProgress(prevStats.studyProgress, body.studyProgress, forceReset);
      const jpDoneCnt = Object.keys(mergedStudyProgress.japanese.completedLessons || {}).length;
      const jpKanjiCnt = Object.keys(mergedStudyProgress.japanese.masteredKanji || {}).length;
      const rmDoneCnt = Object.keys(mergedStudyProgress.roadmap48.completedDays || {}).length;

      u.learningStats = {
        xp: nextXp,
        streak: nextStreak,
        longestStreak: nextLongest,
        checkinDates: mergedDates,
        claimedXpKeys: mergedClaimedKeys,
        lastCheckinDate: mergedDates.length ? mergedDates[mergedDates.length - 1] : prevStats.lastCheckinDate,
        xpInitializedV2: true,
        roadmapDoneCount: Math.max(rmDoneCnt, Number(body.roadmapDoneCount) || prevStats.roadmapDoneCount || 0),
        jpDoneCount: Math.max(jpDoneCnt, Number(body.jpDoneCount) || prevStats.jpDoneCount || 0),
        jpKanjiCount: Math.max(jpKanjiCnt, Number(body.jpKanjiCount) || prevStats.jpKanjiCount || 0),
        srsCount: body.srsCount !== undefined ? Math.max(0, Number(body.srsCount) || 0) : (mergedStudyProgress.srsCards || []).length,
        espAvgScore: Number(body.espAvgScore) || prevStats.espAvgScore || 0,
        tacn1BestScore: Number(body.tacn1BestScore) || prevStats.tacn1BestScore || 0,
        lastStudyAt: new Date().toISOString(),
        studyProgress: mergedStudyProgress
      };
      await saveUsers(resolved.users);
      return sendJson(res, 200, { success: true, learningStats: u.learningStats });
    } catch (err) {
      return sendJson(res, 400, { success: false });
    }
  }

  // Đăng xuất
  if (pathname === "/api/auth/logout" && req.method === "POST") {
    const cookies = parseCookies(req);
    const sess = verifySignedCookie(cookies["anyht_user_sid"]);
    if (sess) {
      const sessions = loadSessionsObj();
      delete sessions[sess.sid];
      saveSessionsObj(sessions);
    }
    return sendJson(
      res,
      200,
      { success: true },
      { "Set-Cookie": "anyht_user_sid=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax" }
    );
  }

  return sendJson(res, 404, { success: false, message: "Auth route not found" });
}

function getAdminStudentsList() {
  const users = loadUsers();
  const keys = apiKeyService.loadKeys();

  const keysByUser = new Map();
  keys.forEach(function (k) {
    if (k.boundUserId && k.status === "BOUND") {
      if (!keysByUser.has(k.boundUserId)) {
        keysByUser.set(k.boundUserId, []);
      }
      keysByUser.get(k.boundUserId).push(k);
    }
  });

  let unlockedCount = 0;
  let blockedCount = 0;

  const students = users
    .slice()
    .sort(function (a, b) {
      return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    })
    .map(function (u) {
      const userKeys = keysByUser.get(u.id) || [];
      const activeKey = userKeys[0] || null;
      const scopeSet = new Set();
      userKeys.forEach(function (kr) {
        apiKeyService.getKeyEffectiveScopes(kr).forEach(function (sc) {
          scopeSet.add(sc);
        });
      });
      const unlockedScopes = u.role === "ADMIN"
        ? apiKeyService.ALL_SCOPE_IDS.slice()
        : apiKeyService.ALL_SCOPE_IDS.filter(function (id) { return scopeSet.has(id); });

      if (unlockedScopes.length > 0) unlockedCount++;
      if (u.isBlocked) blockedCount++;

      return {
        id: u.id,
        fullName: u.fullName || "Học viên",
        email: u.email || "",
        provider: u.provider || "email",
        phone: u.phone || "",
        role: u.role || "STUDENT",
        isBlocked: Boolean(u.isBlocked),
        unlockedScopes: unlockedScopes,
        activatedKeys: userKeys.map(function (kr) {
          return {
            id: kr.id,
            key: kr.key,
            scopes: apiKeyService.getKeyEffectiveScopes(kr)
          };
        }),
        espUnlocked: unlockedScopes.indexOf("it_esp") !== -1,
        hasAnyKey: unlockedScopes.length > 0,
        activatedKey: activeKey ? activeKey.key : null,
        activatedKeyId: activeKey ? activeKey.id : null,
        learningStats: normalizeLearningStats(u.learningStats),
        createdAt: u.createdAt || ""
      };
    });

  return {
    students: students,
    stats: {
      total: students.length,
      unlocked: unlockedCount,
      blocked: blockedCount
    }
  };
}

function removeSessionsOfUser(userId) {
  const sessions = loadSessionsObj();
  let changed = false;
  Object.keys(sessions).forEach(function (sid) {
    if (sessions[sid] && sessions[sid].userId === userId) {
      delete sessions[sid];
      changed = true;
    }
  });
  if (changed) saveSessionsObj(sessions);
}

function performAdminStudentAction(userId, action, payload, adminUsername) {
  const users = loadUsers();
  const idx = users.findIndex(function (u) {
    return u.id === userId;
  });
  if (idx === -1) {
    const err = new Error("Không tìm thấy tài khoản học viên này.");
    err.statusCode = 404;
    throw err;
  }

  const user = users[idx];

  if (action === "grant_key") {
    const reqScopes = payload && Array.isArray(payload.scopes) && payload.scopes.length
      ? payload.scopes
      : apiKeyService.ALL_SCOPE_IDS;
    const rec = apiKeyService.grantDirectKeyForUser(user, reqScopes, adminUsername || "admin");
    return {
      message: "Đã cấp Key " + rec.key + " (" + apiKeyService.formatScopeLabels(rec.scopes) + ") cho " + user.fullName + "."
    };
  }

  if (action === "set_scopes") {
    const targetScopes = (payload && Array.isArray(payload.scopes)) ? payload.scopes : [];
    const rec = apiKeyService.setUserScopesByAdmin(user, targetScopes, adminUsername || "admin");
    if (!rec.key) {
      return { message: "Đã thu hồi toàn bộ quyền Key API của học viên " + user.fullName + "." };
    }
    return {
      message: "Đã cập nhật quyền Key API (" + apiKeyService.formatScopeLabels(rec.scopes) + ") cho " + user.fullName + "!"
    };
  }

  if (action === "revoke_key") {
    apiKeyService.unbindAllKeysOfUser(user.id);
    return { message: "Đã thu hồi toàn bộ quyền Key API của " + user.fullName + "." };
  }

  if (action === "toggle_block") {
    user.isBlocked = !user.isBlocked;
    saveUsers(users);
    if (user.isBlocked) {
      removeSessionsOfUser(user.id);
    }
    return {
      message: user.isBlocked
        ? "Đã tạm khóa tài khoản học viên " + user.email + "."
        : "Đã mở khóa lại tài khoản học viên " + user.email + "."
    };
  }

  if (action === "reset_password") {
    const newPwd = String((payload && payload.newPassword) || "").trim();
    if (newPwd.length < 6) {
      const err = new Error("Mật khẩu mới đặt cho học viên cần ít nhất 6 ký tự.");
      err.statusCode = 400;
      throw err;
    }
    const cred = hashPassword(newPwd);
    user.passwordSalt = cred.salt;
    user.passwordHash = cred.hash;
    user.passwordSetByUser = true;
    saveUsers(users);
    return { message: "Đã đặt lại mật khẩu mới cho tài khoản " + user.email + "." };
  }

  if (action === "delete_user") {
    apiKeyService.unbindAllKeysOfUser(user.id);
    removeSessionsOfUser(user.id);
    users.splice(idx, 1);
    saveUsers(users);
    return { message: "Đã xóa tài khoản học viên " + user.email + " và giải phóng Key liên kết." };
  }

  const err = new Error("Thao tác quản lý học viên không hợp lệ.");
  err.statusCode = 400;
  throw err;
}

module.exports = {
  handleRequest: handleRequest,
  resolveAuthenticatedUser: resolveAuthenticatedUser,
  sanitizeUser: sanitizeUser,
  getAdminStudentsList: getAdminStudentsList,
  performAdminStudentAction: performAdminStudentAction
};