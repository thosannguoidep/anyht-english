"use strict";

const mongoose = require("mongoose");

const appSettingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    value: { type: mongoose.Schema.Types.Mixed, default: {} },
    updatedAt: { type: String, default: () => new Date().toISOString() }
  },
  { collection: "app_settings", versionKey: false }
);

module.exports = mongoose.models.AnyhtAppSetting || mongoose.model("AnyhtAppSetting", appSettingSchema);
