"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const mongoDbManager = require("./mongoDbManager.cjs");

const DATA_DIR = mongoDbManager.DATA_DIR || path.join(__dirname, "data");
const KEYS_FILE = path.join(DATA_DIR, "api_keys.json");
const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const ALL_SCOPE_IDS = [
  "roadmap48",
  "jp_n5",
  "jp_n4",
  "jp_n3",
  "jp_n2",
  "jp_n1",
  "ai_en",
  "ai_jp",
  "srs",
  "mistake_bank",
  "it_esp"
];

const SCOPE_LABELS = {
  roadmap48: "48 Ngày Lấy Gốc",
  jp_n5: "Tiếng Nhật N5",
  jp_n4: "Tiếng Nhật N4",
  jp_n3: "Tiếng Nhật N3",
  jp_n2: "Tiếng Nhật N2",
  jp_n1: "Tiếng Nhật N1",
  ai_en: "Luyện Nói AI Anh",
  ai_jp: "Luyện Nói AI Nhật",
  srs: "Flashcard Nhớ Lâu",
  mistake_bank: "Ôn Tập Câu Sai",
  it_esp: "Tiếng Anh CNTT 1"
};

try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(KEYS_FILE)) {
    fs.writeFileSync(KEYS_FILE, "[]", "utf8");
  }
} catch (e) {}

function normalizeScopes(rawScopes) {
  if (!Array.isArray(rawScopes)) return [];
  const rawStrs = rawScopes.map(function (s) { return String(s || "").trim(); }).filter(Boolean);
  if (rawStrs.indexOf("ALL") !== -1 || rawStrs.indexOf("*") !== -1) {
    return ALL_SCOPE_IDS.slice();
  }
  const set = new Set();
  rawStrs.forEach(function (s) {
    if (ALL_SCOPE_IDS.indexOf(s) !== -1) {
      set.add(s);
    }
  });
  return ALL_SCOPE_IDS.filter(function (id) { return set.has(id); });
}

// Key cũ tạo trước thời điểm chia quyền từng phần sẽ chỉ giữ đúng quyền Tiếng Anh CNTT 1 (it_esp) như ban đầu
function getKeyEffectiveScopes(keyRec) {
  if (keyRec && Array.isArray(keyRec.scopes) && keyRec.scopes.length > 0) {
    const clean = normalizeScopes(keyRec.scopes);
    if (clean.length > 0) return clean;
  }
  return ["it_esp"];
}

function formatScopeLabels(scopes) {
  const list = normalizeScopes(scopes);
  if (list.length === ALL_SCOPE_IDS.length) {
    return "Toàn bộ 11 phần học (Full VIP)";
  }
  return list.map(function (id) { return SCOPE_LABELS[id] || id; }).join(", ");
}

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

  let scopes;
  if (options.scopes === undefined) {
    scopes = ALL_SCOPE_IDS.slice();
  } else {
    scopes = normalizeScopes(options.scopes);
    if (!scopes.length) {
      throw new Error("Vui lòng tích chọn ít nhất 1 phần học cần mở khóa cho Key API này.");
    }
  }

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
      scopes: scopes,
      note: note,
      status: "UNUSED",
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
      scopes: scopes.slice(),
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

function getUserActiveKeyRecords(userId) {
  if (!userId) return [];
  const keys = loadKeys();
  return keys.filter(function (k) {
    return k.boundUserId === userId && k.status === "BOUND";
  });
}

function getUserActiveKeyRecord(userId) {
  const list = getUserActiveKeyRecords(userId);
  return list[0] || null;
}

function getUserUnlockedScopes(userId) {
  const records = getUserActiveKeyRecords(userId);
  if (!records.length) return [];
  const unionSet = new Set();
  records.forEach(function (rec) {
    getKeyEffectiveScopes(rec).forEach(function (sc) {
      unionSet.add(sc);
    });
  });
  return ALL_SCOPE_IDS.filter(function (id) { return unionSet.has(id); });
}

function userHasScope(userId, scopeId) {
  if (!userId || !scopeId) return false;
  return getUserUnlockedScopes(userId).indexOf(scopeId) !== -1;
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

  if (target.boundUserId && target.boundUserId !== user.id) {
    const err = new Error(
      "Key API này đã được kích hoạt trên một tài khoản khác! Mỗi Key API chỉ dùng được ở 1 tài khoản duy nhất."
    );
    err.statusCode = 409;
    throw err;
  }

  const targetScopes = getKeyEffectiveScopes(target);
  if (target.boundUserId === user.id && target.status === "BOUND") {
    return Object.assign({}, target, {
      scopes: targetScopes,
      newlyUnlockedScopes: targetScopes
    });
  }

  const currentScopes = getUserUnlockedScopes(user.id);
  const newScopes = targetScopes.filter(function (sc) {
    return currentScopes.indexOf(sc) === -1;
  });

  if (newScopes.length === 0) {
    const err = new Error(
      "Tài khoản của bạn đã mở khóa sẵn phần học này (" + formatScopeLabels(targetScopes) + "), không cần nạp trùng Key mới!"
    );
    err.statusCode = 400;
    throw err;
  }

  target.status = "BOUND";
  target.scopes = targetScopes;
  target.boundUserId = user.id;
  target.boundUserEmail = user.email || "";
  target.boundUserName = user.fullName || "";
  target.activatedAt = target.activatedAt || new Date().toISOString();

  saveKeys(keys);
  return Object.assign({}, target, {
    scopes: targetScopes,
    newlyUnlockedScopes: newScopes
  });
}

function performAdminKeyAction(keyId, action, payload) {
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

  if (action === "update_scopes") {
    const nextScopes = normalizeScopes(payload && payload.scopes);
    if (!nextScopes.length) {
      const err = new Error("Vui lòng chọn ít nhất 1 phần học cho Key API này.");
      err.statusCode = 400;
      throw err;
    }
    rec.scopes = nextScopes;
    saveKeys(keys);
    return rec;
  }

  const err = new Error("Thao tác quản trị không hợp lệ.");
  err.statusCode = 400;
  throw err;
}

function getKeysWithStats() {
  const keys = loadKeys().map(function (k) {
    return Object.assign({}, k, {
      scopes: getKeyEffectiveScopes(k)
    });
  });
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
    availableScopes: ALL_SCOPE_IDS.map(function (id) {
      return { id: id, label: SCOPE_LABELS[id] || id };
    }),
    stats: {
      total: keys.length,
      unused: unused,
      bound: bound,
      revoked: revoked
    }
  };
}

function grantDirectKeyForUser(user, rawScopes, createdBy) {
  if (!user || !user.id) {
    throw new Error("Không tìm thấy thông tin học viên để cấp Key.");
  }
  const addScopes = (Array.isArray(rawScopes) && rawScopes.length)
    ? normalizeScopes(rawScopes)
    : ALL_SCOPE_IDS.slice();
  if (!addScopes.length) {
    throw new Error("Vui lòng chọn ít nhất 1 phần học cần cấp quyền.");
  }

  const keys = loadKeys();
  const activeList = keys.filter(function (k) {
    return k.boundUserId === user.id && k.status === "BOUND";
  });

  if (activeList.length > 0) {
    const primary = activeList[0];
    const merged = normalizeScopes(getKeyEffectiveScopes(primary).concat(addScopes));
    primary.scopes = merged;
    saveKeys(keys);
    return primary;
  }

  const existingSet = new Set(keys.map(k => String(k.key || "").toLowerCase()));
  const newKeyStr = createRandomAnyhtKey(existingSet);
  const nowIso = new Date().toISOString();

  const rec = {
    id: "key_" + Date.now() + "_" + crypto.randomBytes(3).toString("hex"),
    key: newKeyStr,
    scopes: addScopes,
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

function setUserScopesByAdmin(user, rawScopes, createdBy) {
  if (!user || !user.id) {
    throw new Error("Không tìm thấy thông tin học viên.");
  }
  const nextScopes = normalizeScopes(rawScopes);
  if (!nextScopes.length) {
    unbindAllKeysOfUser(user.id);
    return { key: null, scopes: [] };
  }

  const keys = loadKeys();
  const activeList = keys.filter(function (k) {
    return k.boundUserId === user.id && k.status === "BOUND";
  });

  if (activeList.length > 0) {
    const primary = activeList[0];
    primary.scopes = nextScopes;
    // Gỡ các key phụ thừa của cùng học viên để tập quyền khớp tuyệt đối với lựa chọn của Admin
    for (let i = 1; i < activeList.length; i++) {
      activeList[i].status = "UNUSED";
      activeList[i].boundUserId = null;
      activeList[i].boundUserEmail = null;
      activeList[i].boundUserName = null;
      activeList[i].activatedAt = null;
    }
    saveKeys(keys);
    return primary;
  }

  return grantDirectKeyForUser(user, nextScopes, createdBy);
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
  ALL_SCOPE_IDS: ALL_SCOPE_IDS,
  SCOPE_LABELS: SCOPE_LABELS,
  normalizeScopes: normalizeScopes,
  getKeyEffectiveScopes: getKeyEffectiveScopes,
  formatScopeLabels: formatScopeLabels,
  loadKeys: loadKeys,
  generateKeys: generateKeys,
  getUserActiveKeyRecord: getUserActiveKeyRecord,
  getUserActiveKeyRecords: getUserActiveKeyRecords,
  getUserUnlockedScopes: getUserUnlockedScopes,
  userHasScope: userHasScope,
  activateKeyForUser: activateKeyForUser,
  performAdminKeyAction: performAdminKeyAction,
  getKeysWithStats: getKeysWithStats,
  grantDirectKeyForUser: grantDirectKeyForUser,
  setUserScopesByAdmin: setUserScopesByAdmin,
  unbindAllKeysOfUser: unbindAllKeysOfUser
};
