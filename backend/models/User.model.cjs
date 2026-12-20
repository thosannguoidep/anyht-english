"use strict";

const mongoose = require("mongoose");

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
      xp: { type: Number, default: 0 },
      streak: { type: Number, default: 0 },
      longestStreak: { type: Number, default: 0 },
      checkinDates: { type: [String], default: [] },
      claimedXpKeys: { type: [String], default: [] },
      lastCheckinDate: { type: String, default: "" },
      xpInitializedV2: { type: Boolean, default: true },
      roadmapDoneCount: { type: Number, default: 0 },
      jpDoneCount: { type: Number, default: 0 },
      jpKanjiCount: { type: Number, default: 0 },
      srsCount: { type: Number, default: 0 },
      espAvgScore: { type: Number, default: 0 },
      tacn1BestScore: { type: Number, default: 0 },
      lastStudyAt: { type: String, default: "" },
      studyProgress: { type: mongoose.Schema.Types.Mixed, default: {} }
    },
    createdAt: { type: String, default: () => new Date().toISOString() }
  },
  { collection: "users", minimize: false, versionKey: false }
);

module.exports = mongoose.models.AnyhtUser || mongoose.model("AnyhtUser", userSchema);
