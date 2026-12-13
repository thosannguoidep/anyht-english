"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const mongoDbManager = require("./mongoDbManager.cjs");

const DATA_DIR = mongoDbManager.DATA_DIR || path.join(__dirname, "data");
const KEYS_FILE = path.join(DATA_DIR, "api_keys.json");
const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(KEYS_FILE)) {
    fs.writeFileSync(KEYS_FILE, "[]", "utf8");
  }
} catch (e) {}

function loadKeys() {
  try {
    const list = JSON.parse(fs.readFileSync(KEYS_FILE, "utf8"));
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function saveKeys(keys) {
  try {
    fs.writeFileSync(KEYS_FILE, JSON.stringify(keys, null, 2), "utf8");
  } catch (e) {}
  return mongoDbManager.syncKeysToAtlas(keys);
}

function randomSegment(len) {
  const bytes = crypto.randomBytes(len);
  let out = "";
  for (let i = 0; i < len; i++) {
    out += KEY_ALPHABET[bytes[i] % KEY_ALPHABET.length];
  }
  return out;
}

function createRandomAnyhtKey(existingSet) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const candidate = "anyht-" + randomSegment(4) + "-" + randomSegment(4) + "-" + randomSegment(4);
    if (!existingSet.has(candidate.toLowerCase())) {
      return candidate;
    }
  }
  return "anyht-" + crypto.randomBytes(6).toString("hex").toUpperCase();
}

function normalizeCustomAnyhtKey(rawCustom) {
  const cleaned = String(rawCustom || "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9_-]/g, "");

  if (!cleaned) return "";

  let finalKey = cleaned;
  if (!finalKey.toLowerCase().startsWith("anyht")) {
    finalKey = "anyht-" + finalKey.replace(/^[-_]+/, "");
  } else {
    // Chuẩn hóa chữ 'anyht' ở đầu luôn viết thường đúng chuẩn
    finalKey = "anyht" + finalKey.slice(5);
  }
  return finalKey;
}

function generateKeys(options = {}) {
  const keys = loadKeys();
  const existingSet = new Set(keys.map(k => String(k.key || "").toLowerCase()));
  const note = String(options.note || "").trim().slice(0, 140);
  const createdBy = String(options.createdBy || "admin");
  const customSuffix = String(options.customSuffix || "").trim();

  const created = [];

  if (customSuffix) {
    const customKey = normalizeCustomAnyhtKey(customSuffix);
    if (customKey.length < 8) {
      throw new Error("Mã Key tùy chỉnh phải có ít nhất 3 ký tự phía sau tiền tố 'anyht-'.");
    }
    if (existingSet.has(customKey.toLowerCase())) {
      throw new Error("Mã Key '" + customKey + "' đã tồn tại trên hệ thống. Vui lòng chọn mã khác.");
    }

    const rec = {
      id: "key_" + Date.now() + "_" + crypto.randomBytes(3).toString("hex"),
      key: customKey,
      note: note,
      status: "UNUSED", // UNUSED | BOUND | REVOKED
      boundUserId: null,
      boundUserEmail: null,
      boundUserName: null,
      createdBy: createdBy,
      createdAt: new Date().toISOString(),
      activatedAt: null
    };
    keys.unshift(rec);
    saveKeys(keys);
    return [rec];
  }

  const count = Math.min(100, Math.max(1, parseInt(options.count, 10) || 1));
  for (let i = 0; i < count; i++) {
    const newKeyStr = createRandomAnyhtKey(existingSet);
    existingSet.add(newKeyStr.toLowerCase());
    const rec = {
      id: "key_" + Date.now() + "_" + i + "_" + crypto.randomBytes(3).toString("hex"),
      key: newKeyStr,
      note: note,
      status: "UNUSED",
      boundUserId: null,
      boundUserEmail: null,
      boundUserName: null,
      createdBy: createdBy,
      createdAt: new Date().toISOString(),
      activatedAt: null
    };
    created.push(rec);
  }

  const updated = [...created, ...keys];
  saveKeys(updated);
  return created;
}

function getUserActiveKeyRecord(userId) {
  if (!userId) return null;
  const keys = loadKeys();
  return (
    keys.find(function (k) {
      return k.boundUserId === userId && k.status === "BOUND";
    }) || null
  );
}

function activateKeyForUser(rawKeyInput, user) {
  if (!user || !user.id) {
    const err = new Error("Bạn bắt buộc phải đăng nhập tài khoản trước khi nạp Key API.");
    err.statusCode = 401;
    throw err;
  }

  const trimmed = String(rawKeyInput || "").trim();
  if (!trimmed) {
    const err = new Error("Vui lòng nhập mã Key API do Admin cấp.");
    err.statusCode = 400;
    throw err;
  }

  if (!trimmed.toLowerCase().startsWith("anyht")) {
    const err = new Error("Mã Key API không chính xác. Vui lòng kiểm tra lại hoặc inbox Admin để nhận Key!");
    err.statusCode = 400;
    throw err;
  }

  const keys = loadKeys();
  const target = keys.find(function (k) {
    return String(k.key || "").toLowerCase() === trimmed.toLowerCase();
  });

  if (!target) {
    const err = new Error("Mã Key API không chính xác. Vui lòng kiểm tra lại hoặc inbox Admin để nhận Key!");
    err.statusCode = 404;
    throw err;
  }

  if (target.status === "REVOKED") {
    const err = new Error("Key API này đã bị Quản trị viên thu hồi hoặc vô hiệu hóa.");
    err.statusCode = 403;
    throw err;
  }

  // Ràng buộc cứng: Mỗi Key API chỉ dùng được cho 1 tài khoản duy nhất
  if (target.boundUserId && target.boundUserId !== user.id) {
    const err = new Error(
      "Key API này đã được kích hoạt trên một tài khoản khác! Mỗi Key API chỉ dùng được ở 1 tài khoản duy nhất."
    );
    err.statusCode = 409;
    throw err;
  }

  // Nếu chính tài khoản này đã kích hoạt 1 key khác còn hiệu lực, không làm tốn key mới của học viên
  const alreadyActive = keys.find(function (k) {
    return k.boundUserId === user.id && k.status === "BOUND" && k.id !== target.id;
  });
  if (alreadyActive) {
    const err = new Error(
      "Tài khoản của bạn đã được mở khóa sẵn bằng Key (" + alreadyActive.key + "), không cần nạp thêm Key mới."
    );
    err.statusCode = 400;
    throw err;
  }

  target.status = "BOUND";
  target.boundUserId = user.id;
  target.boundUserEmail = user.email || "";
  target.boundUserName = user.fullName || "";
  target.activatedAt = target.activatedAt || new Date().toISOString();

  saveKeys(keys);
  return target;
}

function performAdminKeyAction(keyId, action) {
  const keys = loadKeys();
  const idx = keys.findIndex(function (k) {
    return k.id === keyId;
  });
  if (idx === -1) {
    const err = new Error("Không tìm thấy Key API này.");
    err.statusCode = 404;
    throw err;
  }

  const rec = keys[idx];
  if (action === "delete") {
    keys.splice(idx, 1);
    saveKeys(keys);
    return { deleted: true, id: keyId };
  }

  if (action === "revoke") {
    rec.status = "REVOKED";
    saveKeys(keys);
    return rec;
  }

  if (action === "restore") {
    rec.status = rec.boundUserId ? "BOUND" : "UNUSED";
    saveKeys(keys);
    return rec;
  }

  if (action === "unbind") {
    rec.status = "UNUSED";
    rec.boundUserId = null;
    rec.boundUserEmail = null;
    rec.boundUserName = null;
    rec.activatedAt = null;
    saveKeys(keys);
    return rec;
  }

  const err = new Error("Thao tác quản trị không hợp lệ.");
  err.statusCode = 400;
  throw err;
}

function getKeysWithStats() {
  const keys = loadKeys();
  let unused = 0;
  let bound = 0;
  let revoked = 0;

  keys.forEach(function (k) {
    if (k.status === "REVOKED") revoked++;
    else if (k.status === "BOUND" && k.boundUserId) bound++;
    else unused++;
  });

  return {
    keys: keys,
    stats: {
      total: keys.length,
      unused: unused,
      bound: bound,
      revoked: revoked
    }
  };
}

function grantDirectKeyForUser(user, createdBy) {
  if (!user || !user.id) {
    throw new Error("Không tìm thấy thông tin học viên để cấp Key.");
  }
  const existing = getUserActiveKeyRecord(user.id);
  if (existing) return existing;

  const keys = loadKeys();
  const existingSet = new Set(keys.map(k => String(k.key || "").toLowerCase()));
  const newKeyStr = createRandomAnyhtKey(existingSet);
  const nowIso = new Date().toISOString();

  const rec = {
    id: "key_" + Date.now() + "_" + crypto.randomBytes(3).toString("hex"),
    key: newKeyStr,
    note: "Admin cấp trực tiếp cho " + (user.email || user.fullName || user.id),
    status: "BOUND",
    boundUserId: user.id,
    boundUserEmail: user.email || "",
    boundUserName: user.fullName || "",
    createdBy: String(createdBy || "admin"),
    createdAt: nowIso,
    activatedAt: nowIso
  };
  keys.unshift(rec);
  saveKeys(keys);
  return rec;
}

function unbindAllKeysOfUser(userId) {
  if (!userId) return;
  const keys = loadKeys();
  let changed = false;
  keys.forEach(function (k) {
    if (k.boundUserId === userId) {
      k.status = "UNUSED";
      k.boundUserId = null;
      k.boundUserEmail = null;
      k.boundUserName = null;
      k.activatedAt = null;
      changed = true;
    }
  });
  if (changed) saveKeys(keys);
}

module.exports = {
  loadKeys: loadKeys,
  generateKeys: generateKeys,
  getUserActiveKeyRecord: getUserActiveKeyRecord,
  activateKeyForUser: activateKeyForUser,
  performAdminKeyAction: performAdminKeyAction,
  getKeysWithStats: getKeysWithStats,
  grantDirectKeyForUser: grantDirectKeyForUser,
  unbindAllKeysOfUser: unbindAllKeysOfUser
};
