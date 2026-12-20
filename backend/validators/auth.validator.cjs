"use strict";

const Joi = require("joi");

const registerSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(80).required().messages({
    "string.empty": "Vui lòng nhập họ và tên.",
    "string.min": "Họ và tên cần có ít nhất 2 ký tự.",
    "any.required": "Vui lòng nhập họ và tên."
  }),
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({
    "string.email": "Địa chỉ email không hợp lệ.",
    "string.empty": "Vui lòng nhập địa chỉ email.",
    "any.required": "Vui lòng nhập địa chỉ email."
  }),
  password: Joi.string().min(6).max(128).required().messages({
    "string.min": "Mật khẩu phải có từ 6 ký tự trở lên.",
    "string.empty": "Vui lòng nhập mật khẩu.",
    "any.required": "Vui lòng nhập mật khẩu."
  })
}).unknown(true);

const loginSchema = Joi.object({
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({
    "string.email": "Địa chỉ email không hợp lệ.",
    "string.empty": "Vui lòng nhập địa chỉ email.",
    "any.required": "Vui lòng nhập địa chỉ email."
  }),
  password: Joi.string().min(1).required().messages({
    "string.empty": "Vui lòng nhập mật khẩu.",
    "any.required": "Vui lòng nhập mật khẩu."
  }),
  rememberMe: Joi.boolean().optional()
}).unknown(true);

const profileUpdateSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(80).optional().messages({
    "string.min": "Họ và tên hiển thị cần có ít nhất 2 ký tự."
  }),
  phone: Joi.string().trim().max(30).allow("").optional(),
  birthday: Joi.string().trim().max(30).allow("").optional(),
  targetGoal: Joi.string().trim().max(200).allow("").optional(),
  bio: Joi.string().trim().max(500).allow("").optional(),
  avatarUrl: Joi.string().max(1024 * 512).allow("").optional()
}).unknown(true);

const changePasswordSchema = Joi.object({
  currentPassword: Joi.string().allow("").optional(),
  newPassword: Joi.string().min(6).max(128).required().messages({
    "string.min": "Mật khẩu mới phải có từ 6 ký tự trở lên.",
    "any.required": "Vui lòng nhập mật khẩu mới."
  })
}).unknown(true);

const forgotSendOtpSchema = Joi.object({
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({
    "string.email": "Vui lòng nhập đúng định dạng email.",
    "any.required": "Vui lòng nhập địa chỉ email."
  })
}).unknown(true);

const resetPasswordSchema = Joi.object({
  email: Joi.string().trim().email({ tlds: { allow: false } }).required(),
  otp: Joi.string().trim().length(6).required().messages({
    "string.length": "Mã OTP phải gồm đúng 6 chữ số."
  }),
  newPassword: Joi.string().min(6).max(128).required().messages({
    "string.min": "Mật khẩu mới cần ít nhất 6 ký tự."
  })
}).unknown(true);

const activateKeySchema = Joi.object({
  apiKey: Joi.string().trim().min(4).max(120).required().messages({
    "string.empty": "Vui lòng nhập mã Key API kích hoạt.",
    "any.required": "Vui lòng nhập mã Key API kích hoạt."
  })
}).unknown(true);

const syncProgressSchema = Joi.object({
  xp: Joi.number().min(0).optional(),
  streak: Joi.number().min(0).optional(),
  longestStreak: Joi.number().min(0).optional(),
  checkinDates: Joi.array().items(Joi.string()).max(365).optional(),
  claimedXpKeys: Joi.array().items(Joi.string()).max(6000).optional(),
  lastCheckinDate: Joi.string().allow("").optional(),
  roadmapDoneCount: Joi.number().min(0).optional(),
  jpDoneCount: Joi.number().min(0).optional(),
  jpKanjiCount: Joi.number().min(0).optional(),
  srsCount: Joi.number().min(0).optional(),
  espAvgScore: Joi.number().min(0).optional(),
  tacn1BestScore: Joi.number().min(0).optional(),
  resetProgress: Joi.boolean().optional(),
  studyProgress: Joi.object().unknown(true).optional()
}).unknown(true);

module.exports = {
  registerSchema,
  loginSchema,
  profileUpdateSchema,
  changePasswordSchema,
  forgotSendOtpSchema,
  resetPasswordSchema,
  activateKeySchema,
  syncProgressSchema
};
