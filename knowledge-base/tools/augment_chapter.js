#!/usr/bin/env node
/*
 * augment_chapter.js — 安全地为「现代数学卷」分支章节追加内容（不破坏现有数据）。
 *
 * 设计目标：消灭历史上「分段拼接接缝处漏逗号 / 写错 ];」导致的语法崩溃。
 *   - 用 vm 加载现有文件中的 window.MATH_CHAPTERS[id] 对象（兼容两种文件风格）。
 *   - 应用补丁（追加 kps / 新增子节 / 追加 pitfalls·books·next）。
 *   - 用 JSON.stringify 重新序列化（统一为 IIFE + 引号键风格），覆写原文件。
 *   - 写回前做 reparse 守卫：若新内容无法再被 vm 解析，则拒绝写入并报错退出。
 *
 * 用法：
 *   node tools/augment_chapter.js <id> <patch.js> [--dry-run]
 *
 * patch.js 必须是 CommonJS 模块，导出：
 *   module.exports = {
 *     addToSubs: { "<现有子节id>": [ kp, kp, ... ], ... },
 *     newSubs:    [ { id, t, p, kps:[...] }, ... ],
 *     addPitfalls: [ { t, d }, ... ],
 *     addBooks:    [ { a, t, y, p, c, n }, ... ],
 *     addNext:     [ { t, d } | "字符串", ... ]
 *   }
 *
 * kp 形状（与渲染器契约一致，note 必填）：
 *   def      { kind:"def", t, d, note }
 *   thm|prop|lem|cor { kind, t, st, pf, note }      // pf 以 ∎ 结尾
 *   ex       { kind:"ex", t, q, a, note }
 *   ctr      { kind:"ctr", t, d, note }
 *   rmk|hist { kind, t, d, note }
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const id = process.argv[2];
const patchPath = process.argv[3];
const dryRun = process.argv.includes("--dry-run");

if (!id || !patchPath) {
  console.error("用法: node augment_chapter.js <id> <patch.js> [--dry-run]");
  process.exit(1);
}

const dataDir = path.resolve(__dirname, "..", "assets", "data");
const file = path.join(dataDir, `math-chapters-${id}.js`);

if (!fs.existsSync(file)) { console.error("NO_FILE", file); process.exit(2); }
if (!fs.existsSync(patchPath)) { console.error("NO_PATCH", patchPath); process.exit(2); }

const src = fs.readFileSync(file, "utf8");

// ---- 1. 加载现有章节对象 ----
function loadChapter(source, label) {
  const ctx = { window: {}, Math, JSON, console };
  vm.createContext(ctx);
  try {
    vm.runInContext(source, ctx, { filename: label });
  } catch (e) {
    console.error("EVAL_FAIL", label, e.message);
    process.exit(3);
  }
  const chap = ctx.window.MATH_CHAPTERS && ctx.window.MATH_CHAPTERS[id];
  if (!chap || !Array.isArray(chap.subs)) { console.error("NO_CHAP", id); process.exit(4); }
  return chap;
}

const chap = loadChapter(src, file);

// ---- 2. 加载补丁 ----
let patch;
try {
  patch = require(path.resolve(patchPath));
} catch (e) {
  console.error("PATCH_LOAD_FAIL", e.message);
  process.exit(5);
}
patch = patch || {};

// ---- 3. 应用补丁 ----
const subIndex = {};
chap.subs.forEach((s) => { if (s && s.id) subIndex[s.id] = s; });

let addedKps = 0;
if (Array.isArray(patch.newSubs)) {
  for (const ns of patch.newSubs) {
    if (!ns || !ns.id || !ns.t) { console.error("BAD_NEWSUB", JSON.stringify(ns).slice(0, 80)); process.exit(6); }
    chap.subs.push(ns);
    addedKps += Array.isArray(ns.kps) ? ns.kps.length : 0;
  }
}
if (patch.addToSubs && typeof patch.addToSubs === "object") {
  for (const [sid, kps] of Object.entries(patch.addToSubs)) {
    const sub = subIndex[sid];
    if (!sub) { console.error("NO_SUB", sid); process.exit(7); }
    if (!Array.isArray(sub.kps)) sub.kps = [];
    if (!Array.isArray(kps)) { console.error("BAD_KPS_FOR", sid); process.exit(8); }
    for (const kp of kps) {
      if (!kp || !kp.kind || !kp.t) { console.error("BAD_KP", JSON.stringify(kp).slice(0, 80)); process.exit(9); }
      if (!kp.note) { console.error("KP_MISSING_NOTE", kp.t); process.exit(10); }
      sub.kps.push(kp);
      addedKps++;
    }
  }
}
if (Array.isArray(patch.addPitfalls)) chap.pitfalls = (chap.pitfalls || []).concat(patch.addPitfalls);
if (Array.isArray(patch.addBooks)) chap.books = (chap.books || []).concat(patch.addBooks);
if (Array.isArray(patch.addNext)) chap.next = (chap.next || []).concat(patch.addNext);

// ---- 4. 重新序列化（统一风格：IIFE + 引号键 + 2 空格缩进） ----
const out =
  `/* 数学分支章节 · ${id} · augmented by augment_chapter.js */\n` +
  `(function () {\n` +
  `  window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};\n` +
  `  window.MATH_CHAPTERS["${id}"] = ${JSON.stringify(chap, null, 2)};\n` +
  `})();\n`;

// ---- 5. reparse 守卫 ----
const reparsed = loadChapter(out, "reparse");
const reparsedKps = reparsed.subs.reduce((a, s) => a + (Array.isArray(s.kps) ? s.kps.length : 0), 0);
const origKps = chap.subs.reduce((a, s) => a + (Array.isArray(s.kps) ? s.kps.length : 0), 0);
if (reparsedKps !== origKps) { console.error("REPARSE_KPS_MISMATCH", reparsedKps, origKps); process.exit(11); }

if (dryRun) {
  console.log("DRY_RUN OK", id, "origSubs=", chap.subs.length, "addedKps=", addedKps, "totalKps=", origKps);
  process.exit(0);
}

fs.writeFileSync(file, out, "utf8");
console.log("APPLIED", id, "subs=", chap.subs.length, "addedKps=", addedKps, "totalKps=", origKps);
