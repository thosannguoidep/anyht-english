"use strict";

const fs = require("fs");
const path = require("path");

const srcFrontend = path.resolve(__dirname, "..", "frontend");
const destPublic = path.resolve(__dirname, ".vercel_public");

if (fs.existsSync(destPublic)) {
  fs.rmSync(destPublic, { recursive: true, force: true });
}

if (!fs.existsSync(srcFrontend)) {
  console.error("Khong tim thay thu muc ../frontend. Neu ban dang deploy tren Vercel, hay bat 'Include source files outside of the Root Directory' hoac de trong Root Directory.");
  process.exit(1);
}

fs.cpSync(srcFrontend, destPublic, { recursive: true });
console.log("[Vercel Build] Da dong goi frontend vao backend/.vercel_public thanh cong!");
