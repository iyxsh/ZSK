#!/usr/bin/env node
/*
 * 知识库 v2 · 深度完整度 linter
 * ------------------------------------------------------------
 * 逐学科计算「统一深度 schema」的内容计数，断言 pilot 学科达阈值，
 * 输出全 35 学科 tier + 分表（信息性）。机器化「深度+广度」验收，
 * 使 R11/R12 痛点的「框架级空壳」可被自动发现。
 *
 * R14 新增：**分支章节 linter（方案甲）**
 *   「分支」不是知识最小单元，而是「一门课」。故 65 个数学分支中
 *   已写章节者须满足「子节 ≥5 / 知识点 ≥30 / 完整证明 ≥15 /
 *   例题+反例 ≥4 / 常见误解 ≥4 / 细粒度文献 ≥4」。
 *   数据层：assets/data/math-chapters-*.js → window.MATH_CHAPTERS[分支id]
 *   该规则对新写的每个分支生效；已写数输出为进度（信息性），
 *   单个已写分支不达阈值即 FAIL。
 *
 * 用法：node tools/check_depth.js
 * 退出码：pilot 任一未达阈值 或 任一已写章节不达标 → 1；否则 0
 */
const fs = require("fs");
const vm = require("vm");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const DATA = path.join(ROOT, "assets", "data");

const ctx = { window: {}, console };
vm.createContext(ctx);
/* 加载失败的文件（隔离收集，避免整体崩溃）。
   **必须声明在加载循环之前**——const 有暂时性死区（TDZ），
   声明在后会让循环里的 push 直接抛 ReferenceError。 */
const LOAD_ERR = [];
["subjects.js", "deep-physics.js", "deep-cs.js", "deep-chemistry.js", "deep-biology.js", "classics.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), ctx, { filename: f });
});
/* 分支章节数据（方案甲）：可选，缺文件则跳过该维度 */
const CH_FILES = fs.readdirSync(DATA).filter(function (f) {
  return /^math-chapters.*\.js$/.test(f);
});
["math-tree.js"].forEach(function (f) {
  if (fs.existsSync(path.join(DATA, f))) {
    vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), ctx, { filename: f });
  }
});
CH_FILES.forEach(function (f) {
  /* 逐个文件隔离加载：单个文件语法错误只该让「该分支」FAIL，
     不能让整张分表拿不到结果。曾因一个文件少一个大括号，
     导致 linter 在加载阶段整体崩溃、所有分支的校验结果全部丢失。 */
  try {
    vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), ctx, { filename: f });
  } catch (e) {
    LOAD_ERR.push({ f: f, msg: e.message });
  }
});

const S = ctx.window.SUBJECTS;
const DEEP = ctx.window.SUBJECTS_DEEP || {};
const CL = ctx.window.CLASSICS || {};
const CH = ctx.window.MATH_CHAPTERS || {};

const PILOTS = ["economics", "medicine", "math"];
const NEED = { defs: 8, keys: 4, examples: 3, exps: 4, people: 6, misc: 4, cross: 4, open: 3, refs: 5, classics: 2, milestones: 5, concepts: 5, branches: 4 };

/* 分支章节（方案甲）阈值：一个分支 = 一门课，须落到可学的粒度 */
const CH_NEED = { subs: 5, kps: 30, proofs: 15, examples: 4, pitfalls: 4, books: 4 };

function deepOf(s) { return s.deep || DEEP[s.id] || {}; }

let fail = false;
const rows = [];

S.forEach(function (s) {
  const d = deepOf(s);
  const c = {
    defs: (d.defs || []).length,
    keys: (d.keys || []).length,
    examples: (d.examples || []).length,
    exps: (d.exps || []).length,
    people: (d.people || []).length,
    misc: (d.misc || []).length,
    cross: (d.cross || []).length,
    open: (s.open || []).length,
    refs: (s.refs || []).length,
    classics: (CL[s.id] || []).length,
    milestones: (s.milestones || []).length,
    concepts: (s.concepts || []).length,
    branches: (s.branches || []).length
  };
  rows.push({ id: s.id, tier: s.tier, c: c });
});

console.log("学科深度完整度（统一 schema 计数）");
console.log("id            tier       defs keys examp exps people misc cross open refs clas mile conc bran");
rows.forEach(function (r) {
  const p = function (x) { return String(x).padStart(4); };
  console.log(
    r.id.padEnd(14) + " " + r.tier.padEnd(9) +
    p(r.c.defs) + p(r.c.keys) + p(r.c.examples) + p(r.c.exps) + p(r.c.people) + p(r.c.misc) + p(r.c.cross) +
    p(r.c.open) + p(r.c.refs) + p(r.c.classics) + p(r.c.milestones) + p(r.c.concepts) + p(r.c.branches)
  );
});

// pilot 断言
console.log("\nPilot 断言（阈值）：");
PILOTS.forEach(function (id) {
  const r = rows.filter(function (x) { return x.id === id; })[0];
  if (!r) { console.log("FAIL: pilot " + id + " 不在 SUBJECTS"); fail = true; return; }
  Object.keys(NEED).forEach(function (k) {
    const got = r.c[k];
    if (got < NEED[k]) {
      console.log("  FAIL " + id + " · " + k + " = " + got + " < " + NEED[k]);
      fail = true;
    }
  });
  if (!fail || true) {
    const ok = Object.keys(NEED).every(function (k) { return r.c[k] >= NEED[k]; });
    console.log("  " + (ok ? "PASS" : "FAIL") + " " + id + " (tier=" + r.tier + ")");
  }
});

const framework = rows.filter(function (r) { return r.tier === "framework"; }).length;
console.log("\n汇总：deep=" + (rows.length - framework) + " / framework(pending)=" + framework);

/* ---------------- 分支章节 linter（R14 · 方案甲） ---------------- */
console.log("\n分支章节完整度（方案甲：分支 → 子节 → 知识点）");
if (LOAD_ERR.length) {
  console.log("  ⚠ 以下文件加载失败（语法错误），其分支数据**未参与统计**：");
  LOAD_ERR.forEach(function (e) {
    console.log("      " + e.f + " → " + e.msg.split("\n")[0]);
  });
  console.log("      修复命令：node --check assets/data/" + LOAD_ERR[0].f);
  fail = true;
}
const chIds = Object.keys(CH);
/* 分档字数目标（用户 R15 拍板：L1/L2 每支 ≥4000 字为硬下限，L3+ ≥2500 字）。
   下面 TARGET 是「做透」的软目标，只提示不判定——它回答的问题是
   「哪些支虽然及格了，但离真正的知识库深度还差得远」。 */
const CH_TARGET = { L1: 12000, L2: 15000, L3: 8000, L4: 6000, L5: 6000 };
const HARD_FLOOR = { L1: 4000, L2: 4000, L3: 2500, L4: 2500, L5: 2500 };
/* 分支 → 层 id（用于分档）；取不到即按通用下限处理 */
const BR_LAYER = {};
(function () {
  const tree = ctx.window.MATH_TREE || {};
  (tree.layers || []).forEach(function (L) {
    (L.branches || []).forEach(function (b) { BR_LAYER[b.id] = L.id; });
  });
})();
const THIN = [];   /* 低于软目标的分支 */
if (!chIds.length) {
  console.log("  （无 math-chapters-*.js 数据：跳过）");
} else {
  console.log("  分支            subs  kps  pf  ex  ctr  pit  book  中文字数");
  chIds.forEach(function (id) {
    const c = CH[id] || {};
    let kps = 0, pf = 0, ex = 0, ctr = 0, chars = 0;
    (c.subs || []).forEach(function (s) {
      (s.kps || []).forEach(function (k) {
        kps++;
        if (k.pf) pf++;
        if (k.kind === "ex") ex++;
        if (k.kind === "ctr") ctr++;
        chars += [k.t, k.d, k.st, k.q, k.a, k.pf, k.note].filter(Boolean).join("")
          .replace(/[^\u4e00-\u9fff]/g, "").length;
      });
      chars += [s.t, s.p].filter(Boolean).join("").replace(/[^\u4e00-\u9fff]/g, "").length;
    });
    chars += [c.lead].filter(Boolean).join("").replace(/[^\u4e00-\u9fff]/g, "").length;
    const m = {
      subs: (c.subs || []).length,
      kps: kps,
      proofs: pf,
      examples: ex + ctr,
      pitfalls: (c.pitfalls || []).length,
      books: (c.books || []).length
    };
    const bad = Object.keys(CH_NEED).filter(function (k) { return m[k] < CH_NEED[k]; });
    if (bad.length) {
      console.log("  FAIL " + id.padEnd(14) + " " +
        String(m.subs).padStart(4) + String(m.kps).padStart(5) + String(m.proofs).padStart(4) +
        String(m.examples).padStart(4) + String(ctr).padStart(5) + String(m.pitfalls).padStart(5) +
        String(m.books).padStart(6) + String(chars).padStart(10));
      bad.forEach(function (k) {
        /* 区分「字段整个漏了」与「字段写了但数量不够」——
           前者是作者忘了写顶层数组，后者是内容量不足，两者修法完全不同。
           曾因只报「pitfalls = 0」而让人误以为阈值判错，实际是键根本不存在。 */
        const keyMissing = (k === "pitfalls" && c.pitfalls === undefined) ||
                           (k === "books" && c.books === undefined) ||
                           (k === "subs" && c.subs === undefined);
        console.log("       └ " + k + " = " + m[k] + " < " + CH_NEED[k] +
          (keyMissing ? "   ⚠ 该顶层字段在数据对象中**不存在**（不是数量不足，是整块漏写）"
                      : "   （字段存在，数量不足）"));
      });
      fail = true;
    } else {
      console.log("  PASS " + id.padEnd(14) + " " +
        String(m.subs).padStart(4) + String(m.kps).padStart(5) + String(m.proofs).padStart(4) +
        String(m.examples).padStart(4) + String(ctr).padStart(5) + String(m.pitfalls).padStart(5) +
        String(m.books).padStart(6) + String(chars).padStart(10) + "   （阈值 " +
        JSON.stringify(CH_NEED) + "）");
      /* 软目标：记录「及格但偏薄」的支 */
      const lay = BR_LAYER[id];
      const tgt = CH_TARGET[lay];
      if (tgt && chars < tgt) THIN.push({ id: id, lay: lay, chars: chars, tgt: tgt });
    }
  });
  if (THIN.length) {
    THIN.sort(function (a, b) { return a.chars / a.tgt - b.chars / b.tgt; });
    console.log("\n  分档字数软目标达成情况（不判定 PASS/FAIL，仅提示「做透」程度）");
    console.log("     目标：L1 ≥ " + CH_TARGET.L1 + " 字 ｜ L2 ≥ " + CH_TARGET.L2 +
      " 字 ｜ L3 ≥ " + CH_TARGET.L3 + " 字 ｜ L4/L5 ≥ " + CH_TARGET.L4 + " 字");
    THIN.forEach(function (t) {
      const pct = (t.chars / t.tgt * 100).toFixed(0);
      console.log("     偏薄 " + t.id.padEnd(16) + " [" + t.lay + "] " +
        String(t.chars).padStart(6) + " / " + String(t.tgt).padStart(6) + " 字  (" + pct + "%)");
    });
  }
  /* 进度：已写 / 全部分支 */
  const tree = ctx.window.MATH_TREE || {};
  const layers = tree.layers || (Array.isArray(tree) ? tree : []);
  let total = 0;
  layers.forEach(function (L) { total += (L.branches || []).length; });
  if (!total && tree.branches) { total = Object.keys(tree.branches).length; }
  console.log("  进度：" + chIds.length + " / " + (total || "?") + " 个分支已升级为完整章节" +
    (total ? "（" + (chIds.length / total * 100).toFixed(1) + "%）" : ""));

  /* ---------- 覆盖率（R15 新增）：把「全面性」变成可核查的量化指标 ----------
     分层统计：每层「已升级为完整章节」的分支数 / 该层总数，
     并给出全卷覆盖率。层顺序即「铺开优先级」（L1 → L5）。 */
  if (layers.length) {
    const chSet = {};
    chIds.forEach(function (id) { chSet[id] = true; });
    console.log("\n覆盖率（按层 · 层序即铺开优先级）");
    console.log("  层   名称                 已升级 / 总数   覆盖率");
    let allDone = 0, allTotal = 0;
    const layerRows = [];
    layers.forEach(function (L) {
      const bs = L.branches || [];
      const done = bs.filter(function (b) { return chSet[b.id]; }).length;
      allDone += done; allTotal += bs.length;
      const pct = bs.length ? (done / bs.length * 100).toFixed(1) : "0.0";
      layerRows.push({ id: L.id, name: L.name || "", done: done, n: bs.length, pct: pct });
    });
    const wName = Math.max.apply(null, layerRows.map(function (r) { return (r.name || "").length; }).concat([4]));
    layerRows.forEach(function (r) {
      const bar = "█".repeat(Math.round(parseFloat(r.pct) / 10)) +
                  "·".repeat(10 - Math.round(parseFloat(r.pct) / 10));
      console.log("  " + String(r.id).padEnd(5) + String(r.name).padEnd(wName + 2) +
        String(r.done + " / " + r.n).padStart(9) + "   " + r.pct.padStart(5) + "%  " + bar);
    });
    console.log("  " + "合计".padEnd(5) + String("").padEnd(wName + 2) +
      String(allDone + " / " + allTotal).padStart(9) + "   " +
      (allTotal ? (allDone / allTotal * 100).toFixed(1) : "0.0").padStart(5) + "%");
    console.log("  注：仅「已升级为完整章节」的分支计入分子；其余仍为 250 字级概览摘要。");
  }
}

if (fail) { console.error("\ncheck_depth: FAIL"); process.exit(1); }
console.log("\ncheck_depth: PASS");
