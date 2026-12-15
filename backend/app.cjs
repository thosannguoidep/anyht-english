"use strict";

const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");
const fs = require("fs");

const vercelPathMiddleware = require("./middlewares/vercelPath.middleware.cjs");
const { sendStealth404 } = require("./middlewares/auth.middleware.cjs");
const errorMiddleware = require("./middlewares/error.middleware.cjs");
const rootRouter = require("./routes/index.route.cjs");
const { FRONTEND_DIR } = require("./controllers/public.controller.cjs");

const app = express();

app.set("trust proxy", 1);
app.disable("x-powered-by");

// 1. Khôi phục đường dẫn Vercel Rewrite & đảm bảo đồng bộ MongoDB Atlas
app.use(vercelPathMiddleware);

// 2. Chặn tuyệt đối mọi truy cập trực tiếp vào mã nguồn /backend/...
app.use((req, res, next) => {
  if (String(req.path || "").toLowerCase().startsWith("/backend")) {
    return sendStealth404(res);
  }
  return next();
});

// 3. Phân tích JSON body & Cookie (Express + cookie-parser)
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(cookieParser());

// 4. Gắn toàn bộ hệ thống Router MVC (Auth, Admin, AI, Public)
app.use("/", rootRouter);

// 5. Phục vụ tệp tĩnh Frontend (khi chạy cục bộ hoặc tự host)
if (fs.existsSync(FRONTEND_DIR)) {
  app.use(
    express.static(FRONTEND_DIR, {
      index: "index.html",
      dotfiles: "ignore"
    })
  );
}

// 6. Dự phòng Stealth 404 cho các đường dẫn không tồn tại
app.use((req, res) => sendStealth404(res));

// 7. Bộ xử lý lỗi tập trung Express
app.use(errorMiddleware);

module.exports = app;
