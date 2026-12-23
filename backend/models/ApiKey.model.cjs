"use strict";

const mongoose = require("mongoose");

const apiKeySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    key: { type: String, required: true, unique: true, index: true },
    scopes: { type: [String], default: ["it_esp"] },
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

module.exports = mongoose.models.AnyhtApiKey || mongoose.model("AnyhtApiKey", apiKeySchema);
