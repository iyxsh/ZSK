/* 跨平台 UI 验收 —— 真实浏览器（系统 Chrome + CDP），零下载
 *
 * 判定分两级：
 *   P0 硬性失败（退出码 1）：页面横向溢出、元素未被容器容纳
 *      —— 这两类是「布局破损」，在窄屏上会直接导致内容不可读/不可点
 *   P1 软性提示（不影响退出码，只打印）：
 *      触控目标 <32px、字号 <11.5px
 *      —— 前者按 WCAG 2.5.8 对「被 <label> 包裹且 label 实测 ≥32px」的控件豁免
 *         （豁免须可验证，不能凭主观判断）；后者区分正文与徽标/上下标/图注
 *
 * 关键修正（相对 v1 审计）：
 *   1. SVG 内部元素会被 SVG 的 overflow:hidden 裁剪 → 跳过（否则整片图形误报超宽）
 *   2. 被祖先 overflow-x:auto/hidden 容纳的元素不算页面级溢出 → 跳过
 *   3. 页面级溢出只信 documentElement.scrollWidth，不靠逐个元素推算
 *
 * 用法：node tools/check_platform.js [--verbose]
 */
const { spawn } = require("child_process");
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const ROOT = path.resolve(__dirname, "..");
const CHROME = process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9334;
const WIDTHS = [1440, 1024, 768, 430, 390, 360, 320];
const PAGES = ["index.html", "subjects/index.html", "subjects/map.html",
  "subjects/subject.html", "math/index.html", "math/modern.html", "math/kb.html",
  "math/classical.html", "math/timeline.html", "math/open-problems.html",
  "math/classical-texts.html"];
const VERBOSE = process.argv.indexOf("--verbose") >= 0;

let ws, sid = 1;
const pending = new Map();

function connect(url) {
  return new Promise((res, rej) => {
    http.get(url + "/json/version", r => {
      let d = ""; r.on("data", c => d += c);
      r.on("end", () => {
        ws = new WebSocket(JSON.parse(d).webSocketDebuggerUrl);
        ws.onopen = res; ws.onerror = rej;
        ws.onmessage = e => {
          const m = JSON.parse(e.data);
          if (m.id && pending.has(m.id)) {
            const p = pending.get(m.id); pending.delete(m.id);
            m.error ? p.rej(new Error(m.error.message)) : p.res(m.result);
          }
        };
      });
    }).on("error", rej);
  });
}
function send(method, params, sessionId) {
  return new Promise((res, rej) => {
    const id = sid++;
    pending.set(id, { res, rej });
    const t = setTimeout(() => { if (pending.has(id)) { pending.delete(id); rej(new Error(method + " 超时")); } }, 20000);
    if (t.unref) t.unref();
    ws.send(JSON.stringify({ id, method, params: params || {}, ...(sessionId ? { sessionId } : {}) }));
  });
}

const AUDIT = `(() => {
  const de = document.documentElement;
  const vw = de.clientWidth;
  const out = { vw, pageOverflow: Math.max(0, de.scrollWidth - vw), culprits: [], tiny: [], smallText: [] };

  function inSvg(el){ let p = el; while (p && p !== document.body) { if (p.tagName && p.tagName.toLowerCase()==='svg') return true; p = p.parentElement; } return false; }
  function clipped(el){
    let p = el.parentElement;
    while (p && p !== document.body) {
      const ox = getComputedStyle(p).overflowX;
      if (ox === 'auto' || ox === 'scroll' || ox === 'hidden') return true;
      p = p.parentElement;
    }
    return false;
  }

  for (const el of Array.from(document.body.querySelectorAll('*'))) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    if (inSvg(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right > vw + 2 && !clipped(el)) {
      out.culprits.push({ tag: el.tagName.toLowerCase(),
        cls: (el.getAttribute('class')||'').slice(0,44),
        right: Math.round(r.right), w: Math.round(r.width) });
    }
    if (el.matches('a,button,input,select,summary,[role="button"]') && el.offsetParent !== null) {
      /* 豁免：被 <label> 包裹的表单控件——有效点击区是 label。
         豁免必须可验证：label 实测须 ≥32px，否则仍判为缺陷。 */
      let exempt = false;
      const lab = el.closest('label');
      if (lab) { const lr = lab.getBoundingClientRect(); if (lr.height >= 32 && lr.width >= 32) exempt = true; }
      if (!exempt && (r.height < 32 || r.width < 32)) {
        out.tiny.push({ tag: el.tagName.toLowerCase(), cls:(el.getAttribute('class')||'').slice(0,34),
          w: Math.round(r.width), h: Math.round(r.height), txt:(el.textContent||'').trim().slice(0,16) });
      }
    }
    if (el.children.length === 0 && (el.textContent||'').trim().length > 8 && !inSvg(el)) {
      const fsz = parseFloat(cs.fontSize);
      if (fsz && fsz < 11.5) out.smallText.push({ cls:(el.getAttribute('class')||'').slice(0,30), fs: fsz.toFixed(1), txt:(el.textContent||'').trim().slice(0,20) });
    }
  }
  out.culprits = out.culprits.slice(0, 6);
  out.tiny = out.tiny.slice(0, 8);
  out.smallText = out.smallText.slice(0, 6);
  return out;
})()`;

(async () => {
  if (!fs.existsSync(CHROME)) { console.log("  跳过：未找到 Chrome（" + CHROME + "）"); process.exit(0); }
  const userDir = path.join(os.tmpdir(), "zsk-platform-" + Date.now());
  const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=" + PORT,
    "--user-data-dir=" + userDir, "--no-first-run", "--disable-gpu",
    "--allow-file-access-from-files", "--window-size=1440,900"], { stdio: "ignore" });

  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) {
    await new Promise(r => setTimeout(r, 300));
    try { await connect("http://127.0.0.1:" + PORT); ready = true; } catch (e) { }
  }
  if (!ready) { console.log("  Chrome 启动失败"); chrome.kill(); process.exit(1); }

  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const att = await send("Target.attachToTarget", { targetId, flatten: true });
  const S = att.sessionId;
  await send("Page.enable", {}, S); await send("Runtime.enable", {}, S);

  console.log("  页面 × 宽度组合：" + PAGES.length + " × " + WIDTHS.length + " = " + (PAGES.length * WIDTHS.length));
  const rows = [];
  for (const page of PAGES) {
    for (const w of WIDTHS) {
      await send("Emulation.setDeviceMetricsOverride",
        { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 500 }, S);
      await send("Page.navigate", { url: "file:///" + ROOT.replace(/\\/g, "/") + "/" + page }, S);
      await new Promise(r => setTimeout(r, 850));
      let res;
      try { res = (await send("Runtime.evaluate", { expression: AUDIT, returnByValue: true }, S)).result.value; }
      catch (e) { console.log("    " + page + " @" + w + " 求值失败：" + e.message); continue; }

      const p0 = [], p1 = [];
      if (res.pageOverflow > 0) p0.push("页面横向溢出 +" + res.pageOverflow + "px");
      if (res.culprits.length) p0.push(res.culprits.length + " 元素未被容纳");
      if (res.tiny.length) p1.push(res.tiny.length + " 触控目标<32px");
      if (res.smallText.length) p1.push(res.smallText.length + " 处字号<11.5px");
      rows.push({ page, w, p0, p1, res });

      const mark = p0.length ? "✗" : (p1.length ? "·" : "✓");
      const txt = p0.concat(p1).join(" ｜ ") || "无";
      if (VERBOSE || p0.length || (p1.length && w <= 430)) {
        console.log("  " + mark + " " + page.padEnd(26) + " @" + String(w).padStart(4) + "  " + txt);
        if (p0.length && res.culprits.length)
          console.log("       未容纳: " + res.culprits.map(x => x.tag + (x.cls ? "." + x.cls : "") + " →right=" + x.right + "(w" + x.w + ")").join("  "));
        if (p1.length && res.tiny.length)
          console.log("       触控: " + res.tiny.map(x => x.tag + "." + x.cls + " " + x.w + "×" + x.h + " 「" + x.txt + "」").join("  "));
      }
    }
  }

  const p0rows = rows.filter(r => r.p0.length);
  const p1rows = rows.filter(r => !r.p0.length && r.p1.length);
  const clean = rows.length - p0rows.length - p1rows.length;
  console.log("\n  ── 跨平台审计汇总（" + rows.length + " 个组合）──");
  console.log("     P0 布局破损（横向溢出 / 元素未容纳）：" + p0rows.length);
  console.log("     P1 可触性与可读性提示：             " + p1rows.length);
  console.log("     完全达标：                          " + clean);

  const agg = {};
  rows.forEach(r => {
    r.res.tiny.forEach(x => { const k = x.tag + (x.cls ? "." + x.cls : ""); agg[k] = (agg[k] || 0) + 1; });
  });
  const keys = Object.keys(agg).sort((a, b) => agg[b] - agg[a]);
  if (keys.length) {
    console.log("     残余 P1 元素（去重）：");
    keys.slice(0, 8).forEach(k => console.log("       " + k.padEnd(34) + agg[k] + " 次"));
  }

  fs.writeFileSync(path.join(os.tmpdir(), "zsk_platform_audit.json"), JSON.stringify(rows, null, 1), "utf8");
  ws.close(); chrome.kill();
  process.exit(p0rows.length ? 1 : 0);
})().catch(e => { console.error("  ERR " + e.message); process.exit(1); });
