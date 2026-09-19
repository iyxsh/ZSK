/* ============================================================
   学科知识库 · 数据自检（供 tools/verify.py 调用，也可单独运行）
   用法：  node tools/check_data.js        # 人读摘要
           node tools/check_data.js --json # 机器读（verify.py 用）
   检查：
     D1 SUBJECTS 数量与 id 唯一性
     D2 每个 subject 都有 faculty，且 faculty 必在 FACULTIES 中
     D3 FACULTIES 数量与 id/glyph/tone 合法性（tone 必须为短令牌）
     D4 每个 subject 都有 classics 条目，条目字段完整
     D5 spoke 声明合法（href 指向的专卷目录存在，list 非空）
     D6 必备字段（id/name/en/glyph/desc）无缺失，glyph 不重复
   ============================================================ */
const path = require('path');
const fs = require('fs');

global.window = {};
const D = path.join(process.cwd(), 'assets/data');
require(path.join(D, 'subjects.js'));
require(path.join(D, 'faculties.js'));
require(path.join(D, 'classics.js'));

const S = global.window.SUBJECTS || [];
const F = global.window.FACULTIES || [];
const C = global.window.CLASSICS || {};
const errs = [];
const info = {};

const REQ_S = ['id', 'name', 'glyph', 'tone', 'faculty', 'tagline', 'intro'];
const REQ_S_ARR = ['tree', 'branches', 'concepts', 'milestones', 'open'];
const TONES = new Set(['cin', 'dai', 'ind', 'gold', 'jade']);
const REQ_F = ['id', 'name', 'en', 'glyph', 'tone', 'desc'];

info.subjects = S.length;
info.faculties = F.length;

/* D1 id 唯一 */
const sIds = S.map(s => s.id);
sIds.filter((x, i, a) => a.indexOf(x) !== i).forEach(x => errs.push('D1 重复 subject id: ' + x));

/* D2 faculty 归属 */
S.forEach(s => {
  if (!s.faculty) errs.push('D2 缺 faculty: ' + s.id);
  else if (!F.some(f => f.id === s.faculty)) errs.push('D2 faculty 未登记: ' + s.id + ' -> ' + s.faculty);
});

/* D3 faculties 合法性 */
const fIds = F.map(f => f.id);
fIds.filter((x, i, a) => a.indexOf(x) !== i).forEach(x => errs.push('D3 重复 faculty id: ' + x));
F.forEach(f => {
  REQ_F.forEach(k => { if (!f[k]) errs.push('D3 faculty 缺字段 ' + k + ': ' + f.id); });
  if (f.tone && !TONES.has(f.tone)) errs.push('D3 tone 非法（须为短令牌）: ' + f.id + ' -> ' + f.tone);
});

/* D4 classics 覆盖与字段 */
const cKeys = Object.keys(C).filter(k => k[0] !== '_');
S.forEach(s => { if (!cKeys.includes(s.id)) errs.push('D4 缺经典文献: ' + s.id); });
cKeys.filter(k => !sIds.includes(k)).forEach(k => errs.push('D4 孤立经典文献 key（无对应学科）: ' + k));
let cEntries = 0, cOrig = 0, cGist = 0;
cKeys.forEach(k => (C[k] || []).forEach((e, i) => {
  cEntries++;
  if (e.t === 'orig') cOrig++; else if (e.t === 'gist') cGist++;
  else errs.push('D4 条目 t 非法: ' + k + '#' + i + ' -> ' + e.t);
  if (!e.w) errs.push('D4 条目缺文献名 w: ' + k + '#' + i);
  if (e.t === 'orig' && !e.orig) errs.push('D4 orig 条目缺原文: ' + k + '#' + i);
  if (!e.why) errs.push('D4 条目缺 why: ' + k + '#' + i);
  if (!e.tr) errs.push('D4 条目缺译解 tr: ' + k + '#' + i);
}));
info.classicsEntries = cEntries;
info.classicsOrig = cOrig;
info.classicsGist = cGist;

/* D5 spoke 合法性 */
S.filter(s => s.spoke).forEach(s => {
  const sp = s.spoke;
  if (!sp.href) errs.push('D5 spoke 缺 href: ' + s.id);
  else {
    const tgt = path.join(process.cwd(), 'subjects', sp.href);
    if (!fs.existsSync(tgt)) errs.push('D5 spoke href 目标不存在: ' + s.id + ' -> ' + sp.href);
  }
  if (!Array.isArray(sp.list) || !sp.list.length) errs.push('D5 spoke.list 为空: ' + s.id);
});
info.spokes = S.filter(s => s.spoke).map(s => s.id);

/* D6 必备字段与 glyph */
S.forEach(s => REQ_S.forEach(k => { if (!s[k]) errs.push('D6 subject 缺字段 ' + k + ': ' + s.id); }));
S.forEach(s => REQ_S_ARR.forEach(k => {
  if (!Array.isArray(s[k]) || !s[k].length) errs.push('D6 subject 缺内容数组 ' + k + ': ' + s.id);
}));
S.forEach(s => ['method', 'path', 'refs'].forEach(k => {
  if (!s[k]) errs.push('D6 subject 缺字段 ' + k + ': ' + s.id);
}));
const gl = S.map(s => s.glyph);
gl.filter((x, i, a) => a.indexOf(x) !== i).forEach(x => errs.push('D6 重复 glyph: ' + x));
const fgl = F.map(f => f.glyph);
fgl.filter((x, i, a) => a.indexOf(x) !== i).forEach(x => errs.push('D6 重复 faculty glyph: ' + x));

/* 门类分布 */
info.byFaculty = {};
F.forEach(f => { info.byFaculty[f.id] = S.filter(s => s.faculty === f.id).map(s => s.id); });

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ ok: errs.length === 0, errors: errs, info }, null, 0));
} else {
  console.log(`SUBJECTS=${S.length}  FACULTIES=${F.length}  CLASSICS=${cEntries} (orig ${cOrig} / gist ${cGist})`);
  Object.keys(info.byFaculty).forEach(k => console.log('  ' + k + ' -> ' + info.byFaculty[k].join(',')));
  console.log(errs.length ? ('发现 ' + errs.length + ' 项问题：\n  ' + errs.join('\n  ')) : '数据自检全部通过。');
}
process.exit(errs.length === 0 ? 0 : 1);
