"use strict";

const Joi = require("joi");

const adminLoginSchema = Joi.object({
  username: Joi.string().trim().min(1).required().messages({
    "string.empty": "Vui lòng nhập tài khoản Quản trị viên.",
    "any.required": "Vui lòng nhập tài khoản Quản trị viên."
  }),
  password: Joi.string().min(1).required().messages({
    "string.empty": "Vui lòng nhập mật khẩu Quản trị viên.",
    "any.required": "Vui lòng nhập mật khẩu Quản trị viên."
  })
}).unknown(true);

const mongoConnectSchema = Joi.object({
  uri: Joi.string().trim().min(10).required().messages({
    "string.empty": "Vui lòng dán chuỗi kết nối MONGO_URI từ MongoDB Atlas.",
    "any.required": "Vui lòng dán chuỗi kết nối MONGO_URI từ MongoDB Atlas."
  })
}).unknown(true);

const generateKeysSchema = Joi.object({
  count: Joi.number().integer().min(1).max(50).default(1),
  customSuffix: Joi.string().trim().max(40).allow("").optional(),
  note: Joi.string().trim().max(200).allow("").optional(),
  scopes: Joi.array().items(Joi.string().trim()).min(1).optional()
}).unknown(true);

const keyActionSchema = Joi.object({
  id: Joi.string().trim().required(),
  action: Joi.string().valid("revoke", "restore", "unbind", "delete", "update_scopes").required().messages({
    "any.only": "Thao tác Key API không hợp lệ."
  }),
  payload: Joi.object().optional()
}).unknown(true);

const studentActionSchema = Joi.object({
  userId: Joi.string().trim().required(),
  action: Joi.string().valid("grant_key", "set_scopes", "revoke_key", "toggle_block", "reset_password", "delete_user").required().messages({
    "any.only": "Thao tác quản lý học viên không hợp lệ."
  }),
  payload: Joi.object().optional()
}).unknown(true);

const publicSettingsSchema = Joi.object({
  showArchivedTacn1: Joi.boolean().required().messages({
    "any.required": "Thiếu trạng thái ẩn/hiện Kho Lưu Trữ."
  })
}).unknown(true);

module.exports = {
  adminLoginSchema,
  mongoConnectSchema,
  generateKeysSchema,
  keyActionSchema,
  studentActionSchema,
  publicSettingsSchema
};
