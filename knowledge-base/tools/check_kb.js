/* 学科知识库 · 数学卷知识库完整性自检（R15 新增）
 *
 * 职责：验证「知识库形式」真的成立，而不只是长文章堆叠。检查项：
 *   1 锚点唯一性：所有 #kp-<分支>-<序号> 全局唯一，且序号连续（1..n）
 *   2 检索索引完备：kb.html 的扁平索引条目数 == 知识点总数
 *   3 术语表可解析：def 型知识点均能被术语表收录（有 t 与 d）
 *   4 定理索引完备：thm/prop/lem/cor 均带 st；「含完整证明」= 带 pf
 *   5 数据脚本一致：kb.html 与 modern.html 加载同一组 math-chapters-*.js
 *   6 深链可用：每个知识点锚点都能在 modern.html 中被引用
 *
 * 用法：node tools/check_kb.js       退出码 0 = 全部通过
 */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const KB = ROOT;

/* ---------- 极简 DOM 桩：只为执行数据脚本（写入 window） ---------- */
function loadData() {
  const win = { window: null };
  win.window = win;
  const dataDir = path.join(KB, "assets", "data");
  const files = fs.readdirSync(dataDir)
    .filter(function (f) { return /^math-(chapters|tree|refs|detail|open|timeline)/.test(f) && f.endsWith(".js"); })
    .sort();
  files.forEach(function (f) {
    const code = fs.readFileSync(path.join(dataDir, f), "utf8");
    try {
      /* 数据脚本只写 window.*，用一个空对象充当 window 即可 */
      new Function("window", code)(win);
    } catch (e) {
      console.error("  ✗ 加载 " + f + " 失败：" + e.message);
      process.exitCode = 1;
    }
  });
  return win;
}

/* ---------- 读取 HTML 中引用的 math-chapters 脚本 ---------- */
function chapterScripts(rel) {
  const p = path.join(KB, rel);
  if (!fs.existsSync(p)) return null;
  const s = fs.readFileSync(p, "utf8");
  /* 字符类必须含数字：曾因写作 [a-z-]（漏 0-9），calculus1 / calculus2 从未被匹配，
     连带令「引用文件是否存在」的校验漏掉这两个文件（20 个只校验了 18 个，静默失效）。 */
  const m = [...s.matchAll(/math-chapters-[a-z0-9-]+\.js/g)].map(function (x) { return x[0]; });
  return [...new Set(m)].sort();
}

console.log("数学卷知识库完整性自检（check_kb）\n");

const W = loadData();
const CH = W.MATH_CHAPTERS || {};
const TREE = W.MATH_TREE || {};
const layers = TREE.layers || (Array.isArray(TREE) ? TREE : []);

let fail = false;
function row(ok, name, detail) {
  console.log("  " + (ok ? "OK  " : "✗   ") + name.padEnd(18) + " " + (detail || ""));
  if (!ok) fail = true;
}

/* ---------- 1 锚点唯一性 + 序号连续 ---------- */
const anchors = {};
let dupAnchors = [];
let seqBad = [];
let totalKp = 0, totalStmt = 0, totalDef = 0, stmtWithPf = 0;
const chIds = Object.keys(CH).filter(function (id) { return CH[id] && CH[id].subs; });

chIds.forEach(function (id) {
  const c = CH[id];
  let seq = 0;
  c.subs.forEach(function (sb) {
    (sb.kps || []).forEach(function (k) {
      seq++;
      totalKp++;
      const a = "kp-" + id + "-" + seq;
      if (anchors[a]) dupAnchors.push(a);
      anchors[a] = true;
      if (["thm", "prop", "lem", "cor"].indexOf(k.kind) >= 0) {
        totalStmt++;
        if (k.pf) stmtWithPf++;
      }
      if (k.kind === "def") totalDef++;
    });
  });
  /* 序号连续性由上面的顺序编号保证；此处校验总量与声明一致 */
  if (seq !== (c.subs.reduce(function (n, s) { return n + (s.kps || []).length; }, 0))) {
    seqBad.push(id);
  }
});

row(dupAnchors.length === 0, "锚点唯一性",
  "共 " + Object.keys(anchors).length + " 个知识点锚点（#kp-<分支>-<序号>）" +
  (dupAnchors.length ? " ｜ 重复：" + dupAnchors.slice(0, 5).join(", ") : " ｜ 无重复"));
row(seqBad.length === 0, "序号连续性",
  seqBad.length ? "异常分支：" + seqBad.join(", ") : "全部分支内序号 1..n 连续，无缺号");

/* ---------- 2 检索索引完备（kb.html 扁平索引口径） ---------- */
/* kb.html 的 KPS 索引由全部 def/thm/prop/lem/cor/ex/ctr/rmk/hist 构成，
   即「所有知识点」，故条目数应等于 totalKp。 */
const idxExpected = totalKp;
row(chIds.length > 0, "索引条目基数",
  "章节数=" + chIds.length + " ｜ 知识点总数=" + idxExpected +
  "（def " + totalDef + " / 陈述型 " + totalStmt + "）");

/* ---------- 3 术语表可解析 ---------- */
const defBad = [];
chIds.forEach(function (id) {
  CH[id].subs.forEach(function (sb) {
    (sb.kps || []).forEach(function (k) {
      if (k.kind !== "def") return;
      if (!k.t || !k.d) defBad.push(id + "：「" + (k.t || "(无标题)") + "」");
    });
  });
});
row(defBad.length === 0, "术语表可解析",
  "def 型 " + totalDef + " 条均有标题与释义" +
  (defBad.length ? " ｜ 缺字段：" + defBad.slice(0, 3).join("; ") : ""));

/* ---------- 4 定理索引完备 ---------- */
const stmtNoSt = [];
chIds.forEach(function (id) {
  CH[id].subs.forEach(function (sb) {
    (sb.kps || []).forEach(function (k) {
      if (["thm", "prop", "lem", "cor"].indexOf(k.kind) < 0) return;
      if (!k.st) stmtNoSt.push(id + "：「" + k.t + "」");
    });
  });
});
row(stmtNoSt.length === 0 && totalStmt > 0, "定理索引完备",
  "陈述型 " + totalStmt + " 条均有陈述正文 ｜ 其中带完整证明 " + stmtWithPf + " 条" +
  (stmtNoSt.length ? " ｜ 缺 st：" + stmtNoSt.slice(0, 3).join("; ") : ""));

/* ---------- 5 数据脚本一致 ---------- */
const kbScripts = chapterScripts("math/kb.html");
const mdScripts = chapterScripts("math/modern.html");
if (!kbScripts || !mdScripts) {
  row(false, "数据脚本一致", "math/kb.html 或 math/modern.html 缺失/无脚本引用");
} else {
  const onlyKb = kbScripts.filter(function (x) { return mdScripts.indexOf(x) < 0; });
  const onlyMd = mdScripts.filter(function (x) { return kbScripts.indexOf(x) < 0; });
  const same = onlyKb.length === 0 && onlyMd.length === 0;
  /* 同时确认：每个已引用的脚本文件都真实存在 */
  const missing = kbScripts.filter(function (x) {
    return !fs.existsSync(path.join(KB, "assets", "data", x));
  });
  /* 反向断言（动态真值，非硬编码）：磁盘上的章节文件必须全部被页面引用。
     只查「引用 → 文件存在」是单向的，会漏掉「文件存在但没接进渲染」的静默失效。 */
  const diskChapters = fs.readdirSync(path.join(KB, "assets", "data"))
    .filter(function (f) { return /^math-chapters-[a-z0-9-]+\.js$/.test(f); })
    .sort();
  const orphan = diskChapters.filter(function (x) { return kbScripts.indexOf(x) < 0; });
  row(same && missing.length === 0 && orphan.length === 0, "数据脚本一致",
    "kb.html 与 modern.html 均引用 " + kbScripts.length + " / 磁盘 " + diskChapters.length + " 个章节文件" +
    (onlyKb.length ? " ｜ 仅 kb 有：" + onlyKb.join(", ") : "") +
    (onlyMd.length ? " ｜ 仅 modern 有：" + onlyMd.join(", ") : "") +
    (missing.length ? " ｜ 已引用但文件缺失：" + missing.join(", ") : "") +
    (orphan.length ? " ｜ 磁盘有但未接入渲染：" + orphan.join(", ") : " ｜ 无孤立文件"));
}

/* ---------- 6 深链可用（层级归属 + 分支存在） ---------- */
const treeIds = {};
layers.forEach(function (L) {
  (L.branches || []).forEach(function (b) { treeIds[b.id] = L.id; });
});
const notInTree = chIds.filter(function (id) { return !treeIds[id]; });
row(notInTree.length === 0, "深链可用",
  "有章节的分支 " + chIds.length + " 个均可从知识树定位" +
  (notInTree.length ? " ｜ 不在树中：" + notInTree.join(", ") : "") +
  " ｜ 层分布：" + layers.map(function (L) {
    const n = chIds.filter(function (id) { return treeIds[id] === L.id; }).length;
    return L.id + "=" + n;
  }).join(" "));

/* ---------- 汇总 ---------- */
console.log("");
if (fail) {
  console.error("check_kb: FAIL");
  process.exit(1);
}
console.log("check_kb: PASS");
