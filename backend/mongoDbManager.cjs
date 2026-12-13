"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

// Tải mongoose từ backend/node_modules hoặc root node_modules (khi chạy trên Vercel)
let mongoose = null;
try {
  mongoose = require("mongoose");
} catch (e) {
  try {
    mongoose = require(path.join(__dirname, "node_modules", "mongoose"));
  } catch (e2) {
    mongoose = null;
  }
}

const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const ENV_FILE = path.join(__dirname, ".env");
const DATA_DIR = IS_SERVERLESS ? path.join(os.tmpdir(), "anyht_data") : path.join(__dirname, "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const KEYS_FILE = path.join(DATA_DIR, "api_keys.json");
const SESSIONS_FILE = path.join(DATA_DIR, "sessions.json");

try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
} catch (e) {}

let UserModel = null;
let ApiKeyModel = null;
let SessionModel = null;
let AppSettingModel = null;
let cachedOAuthConfig = null;

let connectionState = {
  connected: false,
  connecting: false,
  uri: "",
  maskedUri: "",
  host: "",
  dbName: "anyht_english",
  lastSyncAt: null,
  lastError: ""
};

function readEnvMongoUri() {
  if (process.env.MONGO_URI && String(process.env.MONGO_URI).trim()) {
    return String(process.env.MONGO_URI).trim();
  }
  if (!fs.existsSync(ENV_FILE)) return "";
  try {
    const lines = fs.readFileSync(ENV_FILE, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const idx = trimmed.indexOf("=");
      if (idx === -1) continue;
      const k = trimmed.slice(0, idx).trim();
      let v = trimmed.slice(idx + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1);
      }
      if (k === "MONGO_URI") return v.trim();
    }
  } catch (e) {}
  return "";
}

function writeEnvMongoUri(newUri) {
  process.env.MONGO_URI = newUri;
  if (IS_SERVERLESS) return;
  let lines = [];
  if (fs.existsSync(ENV_FILE)) {
    try {
      lines = fs.readFileSync(ENV_FILE, "utf8").split(/\r?\n/);
    } catch (e) {
      lines = [];
    }
  }
  let found = false;
  const updated = lines.map(line => {
    if (line.trim().startsWith("MONGO_URI=")) {
      found = true;
      return "MONGO_URI=" + newUri;
    }
    return line;
  });
  if (!found) {
    updated.push("MONGO_URI=" + newUri);
  }
  fs.writeFileSync(ENV_FILE, updated.filter((l, i, arr) => !(i === arr.length - 1 && l === "")).join("\n") + "\n", "utf8");
  process.env.MONGO_URI = newUri;
}

function maskMongoUri(uri) {
  if (!uri) return "";
  return String(uri).replace(/(mongodb(?:\+srv)?:\/\/[^:/@]+:)([^@]+)(@)/i, "$1********$3");
}

function ensureModels() {
  if (!mongoose) return false;
  if (UserModel && ApiKeyModel && SessionModel) return true;

  const userSchema = new mongoose.Schema(
    {
      id: { type: String, required: true, unique: true, index: true },
      fullName: { type: String, default: "Học viên" },
      email: { type: String, required: true, index: true },
      passwordSalt: { type: String, default: "" },
      passwordHash: { type: String, default: "" },
      passwordSetByUser: { type: Boolean, default: false },
      customNameSet: { type: Boolean, default: false },
      customAvatarSet: { type: Boolean, default: false },
      provider: { type: String, default: "email" },
      providerId: { type: String, default: "" },
      avatarUrl: { type: String, default: "" },
      googleAvatarUrl: { type: String, default: "" },
      avatarColor: { type: String, default: "#4f46e5" },
      phone: { type: String, default: "" },
      birthday: { type: String, default: "" },
      targetGoal: { type: String, default: "Chinh phục Lộ trình 48 Ngày & Tiếng Anh CNTT" },
      bio: { type: String, default: "" },
      role: { type: String, default: "STUDENT" },
      isBlocked: { type: Boolean, default: false },
      learningStats: {
        xp: { type: Number, default: 2450 },
        streak: { type: Number, default: 1 },
        roadmapDoneCount: { type: Number, default: 0 },
        srsCount: { type: Number, default: 0 },
        espAvgScore: { type: Number, default: 0 },
        tacn1BestScore: { type: Number, default: 0 },
        lastStudyAt: { type: String, default: "" }
      },
      createdAt: { type: String, default: () => new Date().toISOString() }
    },
    { collection: "users", minimize: false, versionKey: false }
  );

  const apiKeySchema = new mongoose.Schema(
    {
      id: { type: String, required: true, unique: true, index: true },
      key: { type: String, required: true, unique: true, index: true },
      note: { type: String, default: "" },
      status: { type: String, enum: ["UNUSED", "BOUND", "REVOKED"], default: "UNUSED" },
      boundUserId: { type: String, default: null, index: true },
      boundUserEmail: { type: String, default: null },
      boundUserName: { type: String, default: null },
      createdBy: { type: String, default: "admin" },
      createdAt: { type: String, default: () => new Date().toISOString() },
      activatedAt: { type: String, default: null }
    },
    { collection: "api_keys", versionKey: false }
  );

  const sessionSchema = new mongoose.Schema(
    {
      sid: { type: String, required: true, unique: true, index: true },
      userId: { type: String, required: true, index: true },
      expiresAt: { type: Number, required: true }
    },
    { collection: "sessions", versionKey: false }
  );

  const appSettingSchema = new mongoose.Schema(
    {
      key: { type: String, required: true, unique: true, index: true },
      value: { type: mongoose.Schema.Types.Mixed, default: {} }
    },
    { collection: "app_settings", minimize: false, versionKey: false }
  );

  UserModel = mongoose.models.AnyhtUser || mongoose.model("AnyhtUser", userSchema);
  ApiKeyModel = mongoose.models.AnyhtApiKey || mongoose.model("AnyhtApiKey", apiKeySchema);
  SessionModel = mongoose.models.AnyhtSession || mongoose.model("AnyhtSession", sessionSchema);
  AppSettingModel = mongoose.models.AnyhtAppSetting || mongoose.model("AnyhtAppSetting", appSettingSchema);
  return true;
}

function readLocalJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return parsed !== undefined && parsed !== null ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeLocalJson(filePath, data) {
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  } catch (e) {}
}

function isConnected() {
  return Boolean(mongoose && mongoose.connection && mongoose.connection.readyState === 1 && connectionState.connected);
}

// Đồng bộ 2 chiều ban đầu khi vừa kết nối: đẩy dữ liệu local chưa có lên Atlas, sau đó lấy Atlas làm chuẩn
async function initialSyncWithAtlas() {
  if (!isConnected()) return;
  ensureModels();

  const localUsers = readLocalJson(USERS_FILE, []);
  const localKeys = readLocalJson(KEYS_FILE, []);
  const localSessionsObj = readLocalJson(SESSIONS_FILE, {});

  // 1. Đẩy các bản ghi local chưa tồn tại trên MongoDB Atlas lên trước để không mất dữ liệu cũ
  for (const u of localUsers) {
    if (!u || !u.id) continue;
    const exists = await UserModel.findOne({ id: u.id }).lean();
    if (!exists) {
      await UserModel.create(u);
    }
  }

  for (const k of localKeys) {
    if (!k || !k.id || !k.key) continue;
    const exists = await ApiKeyModel.findOne({ $or: [{ id: k.id }, { key: k.key }] }).lean();
    if (!exists) {
      await ApiKeyModel.create(k);
    }
  }

  const sids = Object.keys(localSessionsObj || {});
  for (const sid of sids) {
    const s = localSessionsObj[sid];
    if (!s || !s.userId) continue;
    if (Date.now() > Number(s.expiresAt || 0)) continue;
    await SessionModel.updateOne(
      { sid: sid },
      { $set: { sid: sid, userId: s.userId, expiresAt: s.expiresAt } },
      { upsert: true }
    );
  }

  // Đồng bộ cấu hình OAuth cục bộ lên Atlas (không qua GitHub) nếu có
  const localOAuthPath = path.join(__dirname, "oauth-config.json");
  if (!IS_SERVERLESS && fs.existsSync(localOAuthPath)) {
    try {
      const localOAuth = JSON.parse(fs.readFileSync(localOAuthPath, "utf8"));
      if (localOAuth && localOAuth.google && localOAuth.google.clientId) {
        await AppSettingModel.updateOne(
          { key: "oauth_config" },
          { $set: { key: "oauth_config", value: localOAuth } },
          { upsert: true }
        );
      }
    } catch (e) {}
  }

  // 2. Kéo dữ liệu chuẩn từ MongoDB Atlas về bộ đệm local
  await pullFromAtlasToLocal();
}

// Kéo dữ liệu mới nhất từ MongoDB Atlas về bộ đệm (để mọi chỉnh sửa trên MongoDB Atlas Web / Compass phản ánh ngay lập tức)
async function pullFromAtlasToLocal() {
  if (!isConnected()) return false;
  ensureModels();

  const [remoteUsers, remoteKeys, remoteSessions, oauthDoc] = await Promise.all([
    UserModel.find({}).sort({ createdAt: -1 }).lean(),
    ApiKeyModel.find({}).sort({ createdAt: -1 }).lean(),
    SessionModel.find({ expiresAt: { $gt: Date.now() } }).lean(),
    AppSettingModel.findOne({ key: "oauth_config" }).lean()
  ]);

  if (oauthDoc && oauthDoc.value) {
    cachedOAuthConfig = oauthDoc.value;
  }

  const cleanUsers = remoteUsers.map(u => {
    const copy = Object.assign({}, u);
    delete copy._id;
    return copy;
  });

  const cleanKeys = remoteKeys.map(k => {
    const copy = Object.assign({}, k);
    delete copy._id;
    return copy;
  });

  const sessObj = {};
  remoteSessions.forEach(s => {
    sessObj[s.sid] = { userId: s.userId, expiresAt: s.expiresAt };
  });

  writeLocalJson(USERS_FILE, cleanUsers);
  writeLocalJson(KEYS_FILE, cleanKeys);
  writeLocalJson(SESSIONS_FILE, sessObj);
  connectionState.lastSyncAt = new Date().toISOString();
  return true;
}

const pendingSyncPromises = new Set();

function trackSync(promise) {
  if (!promise || typeof promise.finally !== "function") return promise;
  pendingSyncPromises.add(promise);
  promise.finally(() => pendingSyncPromises.delete(promise));
  return promise;
}

function hasPendingSyncs() {
  return pendingSyncPromises.size > 0;
}

async function flushPendingSyncs() {
  if (!pendingSyncPromises.size) return;
  await Promise.allSettled(Array.from(pendingSyncPromises));
}

// Đẩy toàn bộ bộ đệm Users / Keys / Sessions hiện tại lên MongoDB Atlas (khi có thay đổi từ Web)
function syncUsersToAtlas(usersArray) {
  if (!isConnected()) return Promise.resolve();
  return trackSync((async () => {
    try {
      ensureModels();
      const list = Array.isArray(usersArray) ? usersArray : readLocalJson(USERS_FILE, []);
      const ops = list
        .filter(u => u && u.id)
        .map(u => ({
          updateOne: {
            filter: { id: u.id },
            update: { $set: u },
            upsert: true
          }
        }));
      if (ops.length) await UserModel.bulkWrite(ops);
      const keepIds = list.map(u => u.id).filter(Boolean);
      await UserModel.deleteMany({ id: { $nin: keepIds } });
      connectionState.lastSyncAt = new Date().toISOString();
    } catch (err) {
      connectionState.lastError = err.message;
    }
  })());
}

function syncKeysToAtlas(keysArray) {
  if (!isConnected()) return Promise.resolve();
  return trackSync((async () => {
    try {
      ensureModels();
      const list = Array.isArray(keysArray) ? keysArray : readLocalJson(KEYS_FILE, []);
      const ops = list
        .filter(k => k && k.id && k.key)
        .map(k => ({
          updateOne: {
            filter: { id: k.id },
            update: { $set: k },
            upsert: true
          }
        }));
      if (ops.length) await ApiKeyModel.bulkWrite(ops);
      const keepIds = list.map(k => k.id).filter(Boolean);
      await ApiKeyModel.deleteMany({ id: { $nin: keepIds } });
      connectionState.lastSyncAt = new Date().toISOString();
    } catch (err) {
      connectionState.lastError = err.message;
    }
  })());
}

function syncSessionsToAtlas(sessionsObj) {
  if (!isConnected()) return Promise.resolve();
  return trackSync((async () => {
    try {
      ensureModels();
      const obj = sessionsObj || readLocalJson(SESSIONS_FILE, {});
      const entries = Object.entries(obj).filter(([, s]) => s && s.userId && s.expiresAt > Date.now());
      const ops = entries.map(([sid, s]) => ({
        updateOne: {
          filter: { sid: sid },
          update: { $set: { sid: sid, userId: s.userId, expiresAt: s.expiresAt } },
          upsert: true
        }
      }));
      if (ops.length) await SessionModel.bulkWrite(ops);
      const keepSids = entries.map(([sid]) => sid);
      await SessionModel.deleteMany({ sid: { $nin: keepSids } });
    } catch (err) {}
  })());
}

async function connectToMongoUri(rawUri, persistToEnv = false) {
  if (!mongoose) {
    throw new Error("Không tìm thấy thư viện mongoose trong backend/node_modules.");
  }

  const trimmed = String(rawUri || "").trim();
  if (!trimmed) {
    throw new Error("Vui lòng nhập chuỗi kết nối MongoDB Atlas (bắt đầu bằng mongodb+srv:// hoặc mongodb://).");
  }
  if (!/^mongodb(\+srv)?:\/\//i.test(trimmed)) {
    throw new Error("Chuỗi kết nối không hợp lệ! Chuỗi chuẩn phải bắt đầu bằng 'mongodb+srv://' hoặc 'mongodb://'.");
  }
  if (trimmed.includes("<password>") || trimmed.includes("<db_password>")) {
    throw new Error("Bạn chưa thay chữ <db_password> trong chuỗi kết nối bằng mật khẩu thật của Database User trên MongoDB Atlas!");
  }

  connectionState.connecting = true;
  connectionState.lastError = "";

  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }

    ensureModels();
    await mongoose.connect(trimmed, {
      dbName: "anyht_english",
      serverSelectionTimeoutMS: 9000
    });

    connectionState.connected = true;
    connectionState.connecting = false;
    connectionState.uri = trimmed;
    connectionState.maskedUri = maskMongoUri(trimmed);
    connectionState.host = mongoose.connection.host || "MongoDB Atlas Cluster";
    connectionState.dbName = mongoose.connection.name || "anyht_english";
    connectionState.lastError = "";

    if (persistToEnv) {
      writeEnvMongoUri(trimmed);
    }

    await initialSyncWithAtlas();
    console.log("🍃 [MongoDB Atlas] Đã kết nối thành công tới:", connectionState.host, "| DB:", connectionState.dbName);
    return getStatus();
  } catch (err) {
    connectionState.connected = false;
    connectionState.connecting = false;
    connectionState.lastError = err.message || "Không thể kết nối tới MongoDB Atlas.";
    throw new Error("Kết nối MongoDB Atlas thất bại: " + connectionState.lastError);
  }
}

async function disconnectMongo(clearEnv = false) {
  if (mongoose && mongoose.connection.readyState !== 0) {
    try {
      await mongoose.disconnect();
    } catch (e) {}
  }
  connectionState.connected = false;
  connectionState.connecting = false;
  connectionState.host = "";
  if (clearEnv) {
    writeEnvMongoUri("");
    connectionState.uri = "";
    connectionState.maskedUri = "";
  }
  return getStatus();
}

async function autoConnectFromEnvOnBoot() {
  const savedUri = readEnvMongoUri();
  if (!savedUri) return;
  connectionState.uri = savedUri;
  connectionState.maskedUri = maskMongoUri(savedUri);
  try {
    await connectToMongoUri(savedUri, false);
  } catch (err) {
    console.warn("⚠️  [MongoDB Atlas] Chưa thể tự động kết nối khi khởi động:", err.message);
  }
}

function getStatus() {
  const savedUri = connectionState.uri || readEnvMongoUri();
  return {
    connected: isConnected(),
    connecting: connectionState.connecting,
    hasConfiguredUri: Boolean(savedUri),
    maskedUri: maskMongoUri(savedUri),
    host: isConnected() ? (mongoose.connection.host || connectionState.host) : "",
    dbName: connectionState.dbName || "anyht_english",
    collections: ["users", "api_keys", "sessions"],
    lastSyncAt: connectionState.lastSyncAt,
    lastError: connectionState.lastError
  };
}

let bootPromise = null;
let lastServerlessPullAt = 0;

async function ensureReady() {
  if (!isConnected()) {
    const savedUri = readEnvMongoUri();
    if (savedUri) {
      if (!bootPromise) {
        bootPromise = connectToMongoUri(savedUri, false).finally(() => {
          bootPromise = null;
        });
      }
      try {
        await bootPromise;
      } catch (e) {}
    }
  } else if (IS_SERVERLESS && Date.now() - lastServerlessPullAt > 2500) {
    lastServerlessPullAt = Date.now();
    try {
      await pullFromAtlasToLocal();
    } catch (e) {}
  }
}

function getCachedOAuthConfig() {
  return cachedOAuthConfig;
}

module.exports = {
  DATA_DIR: DATA_DIR,
  IS_SERVERLESS: IS_SERVERLESS,
  ensureReady: ensureReady,
  hasPendingSyncs: hasPendingSyncs,
  flushPendingSyncs: flushPendingSyncs,
  getCachedOAuthConfig: getCachedOAuthConfig,
  isConnected: isConnected,
  getStatus: getStatus,
  connectToMongoUri: connectToMongoUri,
  disconnectMongo: disconnectMongo,
  autoConnectFromEnvOnBoot: autoConnectFromEnvOnBoot,
  pullFromAtlasToLocal: pullFromAtlasToLocal,
  syncUsersToAtlas: syncUsersToAtlas,
  syncKeysToAtlas: syncKeysToAtlas,
  syncSessionsToAtlas: syncSessionsToAtlas
};
