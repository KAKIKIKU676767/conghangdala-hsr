/* ===================================================================
   把 assets/avatars/ 下的图片打包进 js/avatars.js（data URL）。
   这个文件只在通过 file:// 直接打开 index.html 时才会被加载：
   浏览器会认为本地文件图片「跨域」，让 canvas 被污染而无法导出分享图。
   Node 18+ 运行：
       node tools/build-avatars.js
   =================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
require(path.join(ROOT, "js", "data.js"));
const DATA = globalThis.DATASET;

if (!DATA || !Array.isArray(DATA.items)) {
  console.error("没有读到 js/data.js 里的 DATASET");
  process.exit(1);
}

const map = {};
const missing = [];
for (const it of DATA.items) {
  let file = path.join(ROOT, it.img || "");
  if (!fs.existsSync(file)) file = path.join(ROOT, "assets", "avatars", `${it.id}.webp`);
  if (!fs.existsSync(file)) { missing.push(it.id); continue; }
  const ext = path.extname(file).toLowerCase();
  const mime = ext === ".png" ? "image/png" : (ext === ".jpg" || ext === ".jpeg") ? "image/jpeg" : "image/webp";
  map[it.id] = `data:${mime};base64,` + fs.readFileSync(file).toString("base64");
}

if (missing.length) {
  console.warn("缺少图片（已跳过）：", missing.join(", "));
}

const js = `/* 自动生成，请勿手改。修改头像后运行 node tools/build-avatars.js */
(function (root) {
  root.AVATARS = ${JSON.stringify(map)};
})(typeof window !== "undefined" ? window : globalThis);
`;
fs.writeFileSync(path.join(ROOT, "js", "avatars.js"), js);
console.log(`已写入 js/avatars.js：${Object.keys(map).length} 个头像，${(js.length / 1024 / 1024).toFixed(2)} MB`);
