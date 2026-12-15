"use strict";

const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    sid: { type: String, required: true, unique: true, index: true },
    userId: { type: String, required: true, index: true },
    expiresAt: { type: Number, required: true }
  },
  { collection: "sessions", versionKey: false }
);

module.exports = mongoose.models.AnyhtSession || mongoose.model("AnyhtSession", sessionSchema);
