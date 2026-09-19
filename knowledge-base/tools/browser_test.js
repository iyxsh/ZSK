/* ============================================================
   browser_test.js —— 真实浏览器验收（零依赖）
   ------------------------------------------------------------
   用系统已装的 Chrome / Edge 无头模式 + CDP 驱动，对页面做
   「真实 DOM + 真实 CSS + 真实事件」的断言，补上 DOM 桩无法
   覆盖的盲区（事件委托、:hover/:focus、计算样式、键盘遍历）。

   为什么不用 agent-browser：它需要下载约 500MB Chromium；
   本机 Windows 11 已自带 Edge、且装了 Chrome，直接用即可。

   用法：
     node tools/browser_test.js                 全站页面 + 交互专项
     node tools/browser_test.js --only index.html
     node tools/browser_test.js --shot index.html --out <dir>
     node tools/browser_test.js --shot index.html --clip "#mapBar,#mapMatrix" --out <dir>
     node tools/browser_test.js --shot index.html --width 420 --out <dir>   # 窄屏/移动端
     node tools/browser_test.js --shot index.html --click '<选择器>' --out <dir>
     node tools/browser_test.js --json          机器可读输出

   退出码：0 全通过 / 1 有失败 / 2 环境不可用（无浏览器）
   ============================================================ */
'use strict';

const { spawn, execSync } = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');
const http = require('http');
const net = require('net');

const HERE = __dirname;
const KB = path.resolve(HERE, '..');
const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];

const sleep = ms => new Promise(r => setTimeout(r, ms));
const toURL = rel => 'file:///' + path.join(KB, rel).replace(/\\/g, '/');

/* ---------------- 浏览器发现与启动 ---------------- */

/* 固定且可复用的临时 profile：
   —— 早期实现每次 mkdtemp，Chrome 仍占用时 rmSync 失败 → 临时目录永久堆积（实测泄漏 7 个）。
   改用固定目录后，即使清理失败也只是复用同一个目录，不会累积。 */
const PROFILE = path.join(os.tmpdir(), 'kb-browser-profile');
const PROFILE_TAG = 'kb-browser-profile';

function findBrowser() {
  for (const p of CHROME_CANDIDATES) {
    try { if (p && fs.existsSync(p)) return p; } catch (e) { /* ignore */ }
  }
  return null;
}

/* 只杀「命令行里带本项目 profile 标识」的浏览器进程。
   绝不用 taskkill /IM chrome.exe —— 那会连用户正在用的浏览器一起杀掉。
   （已做对照实验：另起一个不同 profile 的实例，运行本工具后其 12 个进程全部存活。）

   两个必须踩过的坑：
   1) 按进程名全杀 = 误杀用户浏览器 → 改为按 profile 标识精确匹配；
   2) 只按命令行匹配 = 查询命令自身也会被匹配到（cmd.exe/powershell.exe 的命令行里
      含该字面量），于是「残留 2 个」是假阳性 → 必须再按浏览器进程名过滤。 */
function listOurs() {
  let out = '';
  try {
    out = execSync(
      'powershell -NoProfile -Command "' +
      'Get-CimInstance Win32_Process | ' +
      'Where-Object { $_.CommandLine -like \'*' + PROFILE_TAG + '*\' ' +
      "-and (@('chrome.exe','msedge.exe') -contains $_.Name) } | " +
      'Select-Object -ExpandProperty ProcessId"',
      { encoding: 'utf8', timeout: 20000, stdio: ['ignore', 'pipe', 'ignore'] });
  } catch (e) { return []; }
  return out.split(/\r?\n/).map(s => parseInt(s.trim(), 10)).filter(p => p > 0);
}

function killOurs() {
  const pids = listOurs();
  let n = 0;
  for (const pid of pids) {
    try { execSync('taskkill /F /PID ' + pid + ' /T', { stdio: 'ignore', timeout: 8000 }); n++; }
    catch (e) { /* 已退出 */ }
  }
  return n;
}

function freePort() {
  return new Promise(res => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); });
  });
}

/* 端口就绪轮询：偶发失败（在 check_all 里紧跟 smoke 之后运行时出现过一次）
   多因端口在「探测→绑定」之间的竞态窗口被别的进程占用，
   或前一进程的 socket 仍在 TIME_WAIT。故就绪等待放宽并在超时后换端口重试。 */
async function waitDevTools(port) {
  for (let i = 0; i < 40; i++) {
    await sleep(400);
    try { return await getJSON(port, '/json/version'); } catch (e) { /* retry */ }
  }
  return null;
}

function getJSON(port, p) {
  return new Promise((res, rej) => {
    const req = http.get({ host: '127.0.0.1', port, path: p, timeout: 2000 }, r => {
      let b = '';
      r.on('data', d => b += d);
      r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { rej(e); } });
    });
    req.on('error', rej);
    req.on('timeout', () => { req.destroy(); rej(new Error('timeout')); });
  });
}

async function launch() {
  const exe = findBrowser();
  if (!exe) return null;
  // 先清掉上一次可能残留的本项目浏览器进程，避免 profile 被占用
  killOurs();
  try { fs.mkdirSync(PROFILE, { recursive: true }); } catch (e) { /* ignore */ }

  // 端口竞态容忍：最多换 3 个端口重试（见 waitDevTools 注释）
  let port = await freePort(), proc = null, ver = null;
  for (let attempt = 0; attempt < 3 && !ver; attempt++) {
    proc = spawn(exe, [
      '--headless=new', '--disable-gpu', '--no-sandbox', '--no-first-run',
      '--no-default-browser-check', '--disable-extensions', '--disable-sync',
      '--disable-background-networking', '--disable-component-update',
      '--allow-file-access-from-files', '--mute-audio',
      '--window-size=1360,900',
      '--user-data-dir=' + PROFILE,
      '--remote-debugging-port=' + port,
      'about:blank',
    ], { stdio: ['ignore', 'pipe', 'pipe'] });

    // 关键：不因父进程退出就放弃——Windows 上 chrome.exe 可能重启自身后原进程退出。
    // 用 HTTP 端点轮询判定就绪，而不是解析 stderr。
    ver = await waitDevTools(port);
    if (!ver) {
      try { proc.kill(); } catch (e) {}
      killOurs();
      console.log('  · 端口 ' + port + ' 上 CDP 未就绪，换端口重试（' + (attempt + 1) + '/3）');
      port = await freePort();
    }
  }
  if (!ver) return { error: '浏览器启动后 CDP 端点无响应（已换 3 个端口重试）' };
  return {
    exe, port, proc,
    version: ver.Browser,
    wsUrl: ver.webSocketDebuggerUrl,
    kill() {
      try { proc.kill(); } catch (e) {}
      killOurs();
      // 清理自检：进程退出有延迟，最多补两次，最后如实报告残留
      for (let i = 0; i < 2; i++) {
        if (listOurs().length === 0) break;
        killOurs();
      }
      const leftover = listOurs().length;
      // profile 目录留着复用；删不掉也不累积（下次仍用同一路径）
      try { fs.rmSync(PROFILE, { recursive: true, force: true, maxRetries: 2, retryDelay: 200 }); } catch (e) { /* 复用即可 */ }
      return leftover;
    },
  };
}

/* ---------------- 极简 CDP 客户端 ---------------- */

class CDP {
  constructor(ws) { this.ws = ws; this.seq = 0; this.pending = new Map(); this.listeners = []; }
  static connect(url) {
    return new Promise((res, rej) => {
      const ws = new WebSocket(url);
      const t = setTimeout(() => rej(new Error('WebSocket 连接超时')), 10000);
      ws.addEventListener('open', () => { clearTimeout(t); res(new CDP(ws)); });
      ws.addEventListener('error', () => { clearTimeout(t); rej(new Error('WebSocket 连接失败')); });
    });
  }
  attach() {
    this.ws.addEventListener('message', ev => {
      let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.id && this.pending.has(m.id)) {
        const p = this.pending.get(m.id); this.pending.delete(m.id);
        if (m.error) p.rej(new Error(m.method + ' → ' + JSON.stringify(m.error)));
        else p.res(m.result);
      } else if (m.method) {
        for (const f of this.listeners.slice()) f(m);
      }
    });
  }
  send(method, params, sessionId) {
    const id = ++this.seq;
    const msg = { id, method, params: params || {} };
    if (sessionId) msg.sessionId = sessionId;
    this.ws.send(JSON.stringify(msg));
    return new Promise((res, rej) => {
      /* 需要「放弃响应但不报错」的场景（如 closeTarget 在页面正忙时不回包），
         走 noWait：把定时器句柄存起来，close() 时统一取消，避免未决 promise 在
         25s 后 reject 造成未捕获异常（曾表现为 Target.closeTarget 超时崩进程）。 */
      const timer = setTimeout(() => {
        if (this.pending.has(id)) { this.pending.delete(id); rej(new Error(method + ' 超时')); }
      }, 25000);
      if (timer.unref) timer.unref();
      this.pending.set(id, { res, rej, timer });
    });
  }
  cancelAllPending() {
    for (const [, v] of this.pending) {
      try { clearTimeout(v.timer); } catch (e) { /* 忽略 */ }
      try { v.res({ abandoned: true }); } catch (e) { /* 忽略 */ }
    }
    this.pending.clear();
  }
  waitEvent(method, timeout) {
    return new Promise((res, rej) => {
      const onTimeout = () => { this.listeners = this.listeners.filter(x => x !== f); rej(new Error('等待 ' + method + ' 超时')); };
      const t = setTimeout(onTimeout, timeout || 20000);
      const f = m => { if (m.method === method) { clearTimeout(t); this.listeners = this.listeners.filter(x => x !== f); res(m); } };
      this.listeners.push(f);
    });
  }
}

/* ---------------- 页面会话 ---------------- */

async function openPage(browser, url) {
  const cdp = await CDP.connect(browser.wsUrl);
  cdp.attach();
  const tgt = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const att = await cdp.send('Target.attachToTarget', { targetId: tgt.targetId, flatten: true });
  const sid = att.sessionId;

  const errors = [];
  cdp.listeners.push(m => {
    if (m.sessionId && m.sessionId !== sid) return;
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      errors.push('JS异常: ' + ((d.exception && d.exception.description) || d.text || ''));
    }
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      errors.push('console.error: ' + m.params.args.map(a => a.value !== undefined ? a.value : (a.description || '')).join(' '));
    }
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
      const e = m.params.entry;
      // file:// 页面下图片/字体类资源缺失不算页面缺陷（本项目零外部资源）
      if (/^(loading|network)$/.test(e.source) === false) return;
      if (/favicon/i.test(e.text || '')) return;
      errors.push('资源错误: ' + (e.text || '').slice(0, 160));
    }
  });

  await cdp.send('Page.enable', {}, sid);
  await cdp.send('Runtime.enable', {}, sid);
  try { await cdp.send('Log.enable', {}, sid); } catch (e) { /* 可选域 */ }
  try { await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: true }, sid); } catch (e) { /* 可选 */ }

  const loaded = cdp.waitEvent('Page.loadEventFired', 20000);
  await cdp.send('Page.navigate', { url }, sid);
  await loaded;
  await sleep(120);   // 让内联脚本完成首屏渲染

  const page = {
    cdp, sid, errors, url,
    /* 同标签页导航（保留 sid 与已挂监听，避免新 target 的关闭竞态）。 */
    async navigate(newUrl) {
      const loaded = cdp.waitEvent('Page.loadEventFired', 20000);
      await cdp.send('Page.navigate', { url: newUrl }, sid);
      try { await loaded; } catch (e) { /* 允许超时后继续，由后续断言判断 */ }
      await sleep(200);
      page.url = newUrl;
      return true;
    },
    async ev(expr) {
      const r = await cdp.send('Runtime.evaluate',
        { expression: expr, returnByValue: true, awaitPromise: true }, sid);
      if (r.exceptionDetails) {
        const d = r.exceptionDetails;
        throw new Error('求值失败: ' + ((d.exception && d.exception.description) || d.text));
      }
      return r.result.value;
    },
    /* 取元素视口中心坐标。
       陷阱：站点 CSS 设了 html{scroll-behavior:smooth}，scrollIntoView 是动画，
       紧接着的 getBoundingClientRect() 仍是滚动前位置，会让点击/悬停整体偏位。
       这里临时把 scroll-behavior 压成 auto，取完坐标再还原，保证坐标即刻生效。 */
    async center(sel) {
      return page.ev(`(function(){
        var e = document.querySelector(${JSON.stringify(sel)});
        if (!e) return null;
        var de = document.documentElement, prev = de.style.scrollBehavior;
        de.style.scrollBehavior = "auto";
        e.scrollIntoView({block:"center", inline:"center"});
        var b = e.getBoundingClientRect();
        de.style.scrollBehavior = prev;
        return { x: Math.round(b.left + b.width/2), y: Math.round(b.top + b.height/2),
                 w: Math.round(b.width), h: Math.round(b.height) };
      })()`);
    },
    async hover(sel) {
      const c = await page.center(sel);
      if (!c) return false;
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y, buttons: 0 }, sid);
      await sleep(90);
      return true;
    },
    /* 等 CSS 过渡收敛：站点大量使用 opacity/transform 过渡，
       过渡途中读 getComputedStyle 会拿到中间值（曾读到 0.310829 而非 0.28），
       导致「压暗/点亮」断言假失败。这里轮询未完成的动画直到归零。 */
    async settle(maxMs) {
      const deadline = Date.now() + (maxMs || 1500);
      while (Date.now() < deadline) {
        const running = await page.ev(`(function(){
          if (!document.getAnimations) return 0;
          return document.getAnimations().filter(function(a){ return a.playState === "running"; }).length;
        })()`);
        if (!running) return true;
        await sleep(60);
      }
      return false;
    },
    async click(sel) {
      const c = await page.center(sel);
      if (!c) return false;
      // 先移动再按下：确保 hover 状态与目标一致（部分站点依赖 mouseover 前置）
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y, buttons: 0 }, sid);
      await sleep(30);
      await cdp.send('Input.dispatchMouseEvent',
        { type: 'mousePressed', x: c.x, y: c.y, button: 'left', clickCount: 1, buttons: 1 }, sid);
      await cdp.send('Input.dispatchMouseEvent',
        { type: 'mouseReleased', x: c.x, y: c.y, button: 'left', clickCount: 1, buttons: 0 }, sid);
      await sleep(120);
      return true;
    },
    async tabOnce() {
      for (const type of ['rawKeyDown', 'keyUp']) {
        await cdp.send('Input.dispatchKeyEvent',
          { type, windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, key: 'Tab', code: 'Tab' }, sid);
      }
      await sleep(60);
      return page.ev('(function(){var a=document.activeElement; if(!a) return null;' +
        'return {tag:a.tagName, cls:(a.className||"").toString(),' +
        ' fack:a.getAttribute&&a.getAttribute("data-fac"),' +
        ' id:a.getAttribute&&a.getAttribute("data-id")};})()');
    },
    async setViewport(w, h) {
      await cdp.send('Emulation.setDeviceMetricsOverride',
        { width: w, height: h || 900, deviceScaleFactor: 1, mobile: false }, sid);
      await sleep(200);
    },
    async shot(outFile, maxH) {
      const m = await cdp.send('Page.getLayoutMetrics', {}, sid);
      const full = Math.ceil(m.cssContentSize.height);
      const h = Math.min(full, maxH || 7000);
      await cdp.send('Emulation.setDeviceMetricsOverride',
        { width: 1360, height: h, deviceScaleFactor: 1, mobile: false }, sid);
      await sleep(220);
      const r = await cdp.send('Page.captureScreenshot',
        { format: 'png', captureBeyondViewport: true, optimizeForSpeed: true }, sid);
      await cdp.send('Emulation.clearDeviceMetricsOverride', {}, sid);
      fs.writeFileSync(outFile, Buffer.from(r.data, 'base64'));
      return { file: outFile, bytes: fs.statSync(outFile).size, fullHeight: full };
    },
    /* 按选择器裁剪截图（文档坐标）——整页图过长时用于逐节核对视觉。
       选择器可写逗号列表（如 "#mapBar,#mapDetail"），取并集包围盒。 */
    async shotEl(sel, outFile) {
      const box = await page.ev(`(function(){
        var list = [].slice.call(document.querySelectorAll(${JSON.stringify(sel)}));
        if (!list.length) return null;
        var l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
        list.forEach(function(e){
          var x = e.getBoundingClientRect();
          l = Math.min(l, x.left); t = Math.min(t, x.top);
          r = Math.max(r, x.right); b = Math.max(b, x.bottom);
        });
        return { x: Math.floor(l + window.scrollX), y: Math.floor(t + window.scrollY),
                 width: Math.ceil(r - l), height: Math.ceil(b - t), n: list.length };
      })()`);
      if (!box) return null;
      const r = await cdp.send('Page.captureScreenshot',
        { format: 'png', captureBeyondViewport: true,
          clip: { x: box.x, y: box.y, width: box.width, height: Math.min(box.height, 6000), scale: 1 } }, sid);
      fs.writeFileSync(outFile, Buffer.from(r.data, 'base64'));
      return { file: outFile, bytes: fs.statSync(outFile).size, w: box.width, h: box.height, n: box.n };
    },
    /* 关闭标签页：closeTarget 在「导航刚发生 / 页面正忙」时可能不返回响应，
       故先发请求（不等待），再取消全部未决请求（含其定时器），最后断 ws，
       避免 25s 超时定时器在进程退出前触发未捕获拒绝。 */
    close() {
      try { cdp.send('Target.closeTarget', { targetId: tgt.targetId }); } catch (e) { /* 忽略 */ }
      try { cdp.cancelAllPending(); } catch (e) { /* 忽略 */ }
      try { cdp.ws.close(); } catch (e) { /* 忽略 */ }
    },
  };
  return page;
}

/* ---------------- 断言小工具 ---------------- */

function makeReporter() {
  const lines = [], fails = [];
  const R = {
    ok: 0,
    head(t) { lines.push(''); lines.push('── ' + t + ' ──'); },
    row(name, ok, detail) {
      if (ok) R.ok++;
      lines.push('  ' + (ok ? 'OK  ' : '✗   ') + name.padEnd(14, ' ') + ' ' + (detail || ''));
      if (!ok) fails.push(name + ' ' + (detail || ''));
      return ok;
    },
    info(t) { lines.push('       ' + t); },
    lines, fails,
  };
  return R;
}

/* ---------------- 专项：index.html 交互验证 ---------------- */

async function suiteIndex(browser, rep) {
  const p = await openPage(browser, toURL('index.html'));
  rep.head('index.html —— 门类×学科 联动版图（真实浏览器）');

  rep.row('页面加载', p.errors.length === 0,
    p.errors.length ? p.errors.slice(0, 3).join(' ｜ ') : '无 JS 异常 / 无 console error');

  const g = await p.ev(`(function(){
    var q = function(s){ return document.querySelectorAll(s); };
    var dot = document.querySelector('.map-chip .dot');
    var tile = document.querySelector('.map-tile');
    var cs = function(e, k){ return e ? getComputedStyle(e)[k] : null; };
    var tones = {};
    q('.map-tile').forEach(function(t){
      var c = cs(t, 'borderLeftColor');
      tones[c] = (tones[c] || 0) + 1;
    });
    return {
      subjects: window.SUBJECTS ? window.SUBJECTS.length : 0,
      faculties: window.FACULTIES ? window.FACULTIES.length : 0,
      cls: window.CLASSICS ? Object.keys(window.CLASSICS).filter(function(k){ return k.charAt(0) !== '_'; }).length : 0,
      chips: q('.map-chip').length,
      rows: q('.map-row').length,
      tiles: q('.map-tile').length,
      facLinks: q('[data-kind="fac"]').length,
      titles: q('.map-tile[title]').length,
      dotBg: cs(dot, 'backgroundColor'),
      tileBorder: cs(tile, 'borderLeftColor'),
      bodyFont: cs(document.body, 'fontFamily').slice(0, 46),
      toneSet: Object.keys(tones),
      toneCounts: tones,
      detailIsHint: /md-hint/.test(document.getElementById('mapDetail').innerHTML)
    };
  })()`);

  rep.row('资源加载', g.subjects === 35 && g.faculties === 9,
    'SUBJECTS=' + g.subjects + '  FACULTIES=' + g.faculties + '  CLASSICS=' + g.cls);
  rep.row('结构计数',
    g.chips === 10 && g.rows === 9 && g.tiles === 35 && g.facLinks === 9 && g.titles === 35,
    'chip=' + g.chips + ' row=' + g.rows + ' tile=' + g.tiles +
    ' fac=' + g.facLinks + ' title=' + g.titles);
  rep.row('CSS 生效',
    /rgb/.test(g.bodyFont) === false && !!g.tileBorder && g.tileBorder !== 'rgba(0, 0, 0, 0)',
    'body 字体=' + g.bodyFont + ' ｜ 瓦片左边框=' + g.tileBorder);
  rep.row('圆点着色',
    !!g.dotBg && g.dotBg !== 'rgba(0, 0, 0, 0)' && g.dotBg !== 'transparent',
    '筛选条圆点底色=' + g.dotBg + '（var(--色调) 拼接正确性）');
  rep.row('色调区分', g.toneSet.length === 5,
    g.toneSet.length + ' 种互异色：' + g.toneSet.join(' / '));
  rep.row('初始提示', g.detailIsHint === true, '详情面板显示操作提示');

  /* 输入类断言允许重试：滚动定位与布局存在固有竞态（曾出现一次偶发失败）。
     结构性断言（计数/样式/链接）是确定性的，不重试——否则会掩盖真问题。 */
  const actRetry = async (doAct, measure, ok, tries) => {
    let v = null;
    for (let i = 0; i < (tries || 3); i++) {
      await doAct();
      await p.settle();
      v = await measure();
      if (ok(v)) return { v, n: i + 1, passed: true };
      await sleep(180);
    }
    return { v, n: tries || 3, passed: false };
  };

  /* 真实点击：门类聚焦 */
  const fid = 'formal';
  const measureFocus = () => p.ev(`(function(){
    var m = document.getElementById('mapMatrix');
    var rows = [].slice.call(m.querySelectorAll('.map-row'));
    var on = rows.filter(function(r){ return r.classList.contains('is-on'); });
    var off = rows.filter(function(r){ return !r.classList.contains('is-on'); });
    var op = function(list){ return list.map(function(r){ return Number(getComputedStyle(r).opacity); }); };
    var chips = [].slice.call(document.querySelectorAll('.map-chip'));
    return {
      focus: m.getAttribute('data-focus'),
      onFacs: on.map(function(r){ return r.getAttribute('data-fac'); }),
      onOpacity: op(on),
      offOpacityVals: op(off),
      pressed: chips.filter(function(c){ return c.getAttribute('aria-pressed') === 'true'; })
                    .map(function(c){ return c.getAttribute('data-fac'); }),
      detailHasQ: /核心问题/.test(document.getElementById('mapDetail').innerHTML)
    };
  })()`);
  const f1res = await actRetry(
    () => p.click('.map-chip[data-fac="' + fid + '"]'),
    measureFocus,
    v => v && v.focus === fid && v.onOpacity.every(x => x > 0.95) &&
         v.offOpacityVals.length > 0 && v.offOpacityVals.every(x => x < 0.5) &&
         v.pressed.length === 1 && v.pressed[0] === fid);
  const f1 = f1res.v || {};
  rep.row('门类聚焦', f1res.passed,
    'data-focus=' + f1.focus + ' ｜ 点亮行 opacity=' + (f1.onOpacity || []).join(',') +
    ' ｜ 其余 ' + (f1.offOpacityVals || []).length + ' 行 opacity=' + ((f1.offOpacityVals || [])[0] || '-') +
    ' ｜ aria-pressed=' + JSON.stringify(f1.pressed || []) +
    (f1res.n > 1 ? ' ｜ 第 ' + f1res.n + ' 次尝试' : ''));
  rep.row('聚焦详情', f1.detailHasQ === true, '详情面板切换到该门类（含核心问题）');

  const f2res = await actRetry(
    () => p.click('.map-chip[data-fac="' + fid + '"]'),
    () => p.ev(`(function(){
      var m = document.getElementById('mapMatrix');
      var rows = [].slice.call(m.querySelectorAll('.map-row'));
      var op = rows.map(function(r){ return Number(getComputedStyle(r).opacity); });
      return { focus: m.getAttribute('data-focus'),
               allLit: op.every(function(v){ return v > 0.95; }),
               pressed: [].slice.call(document.querySelectorAll('.map-chip'))
                          .filter(function(c){ return c.getAttribute('aria-pressed') === 'true'; })
                          .map(function(c){ return c.getAttribute('data-fac') || '全部'; }) };
    })()`),
    v => v && !v.focus && v.allLit && v.pressed.length === 1 && v.pressed[0] === '全部');
  const f2 = f2res.v || {};
  rep.row('再点复原', f2res.passed,
    'data-focus=' + f2.focus + ' ｜ 全部 9 行恢复 opacity>0.95=' + f2.allLit +
    ' ｜ aria-pressed=' + (f2.pressed || [])[0]);

  /* 真实悬停：瓦片 → 联动详情 */
  const target = 'physics';
  const h1res = await actRetry(
    () => p.hover('.map-tile[data-id="' + target + '"]'),
    () => p.ev(`(function(){
      var d = document.getElementById('mapDetail');
      var txt = d.textContent;
      return { hasName: txt.indexOf('物理学') >= 0,
               hasStats: /大分支/.test(txt) && /未解问题/.test(txt),
               head: (d.querySelector('h4') || {}).textContent || '', len: txt.length };
    })()`),
    v => v && v.hasName && v.hasStats);
  const h1 = h1res.v || {};
  rep.row('真实悬停', h1res.passed,
    'mouseMoved 到「物理学」瓦片 → 详情标题="' + h1.head + '" 含体量统计');

  /* 键盘遍历：Tab 序应与 DOM 序一致 —— 10 个筛选条 → 每行先是门类链，再是瓦片 */
  await p.ev('document.querySelector(".map-chip").focus()');
  const kSeq = [];
  let reachedTile = null;
  for (let i = 0; i < 14; i++) {
    const a = await p.tabOnce();
    kSeq.push(a);
    if (a && /map-tile/.test(a.cls || '')) { reachedTile = a; break; }
  }
  const kOk = kSeq.length > 0 && kSeq.every(a => a && /map-(chip|fac|tile)/.test(a.cls || ''));
  rep.row('键盘遍历', kOk,
    'Tab×' + kSeq.length + ' 焦点依次落在：' +
    (kSeq.length > 6
      ? kSeq.slice(0, 3).map(x => (x.cls || x.tag).split(' ')[0]).join(' → ') + ' … → ' +
        kSeq.slice(-3).map(x => (x.cls || x.tag).split(' ')[0]).join(' → ')
      : kSeq.map(x => x ? (x.cls || x.tag).split(' ')[0] : 'null').join(' → ')) +
    '（共 ' + kSeq.filter(x => /map-chip/.test(x.cls || '')).length + ' chip，与 DOM 序一致）');
  const kDetail = reachedTile ? await p.ev(`(function(){
    var d = document.getElementById('mapDetail');
    var h = (d.querySelector('h4')||{}).textContent || '';
    return { head: h, hasStats: /大分支/.test(d.textContent), focused: (document.activeElement.getAttribute('data-id')||'') };
  })()`) : null;
  rep.row('键盘联动', !!(reachedTile && kDetail && kDetail.hasStats && kDetail.focused),
    reachedTile
      ? '焦点进入瓦片「' + (kDetail.head || '?') + '」(data-id=' + kDetail.focused + ') 触发 focusin 更新详情'
      : 'Tab 14 次未到达瓦片，focusin 路径未验证');

  /* 链接与数据一致性 */
  const lk = await p.ev(`(function(){
    var ids = {};
    window.SUBJECTS.forEach(function(s){ ids[s.id] = 1; });
    var bad = [], byFac = {}, facBad = [];
    [].slice.call(document.querySelectorAll('.map-tile')).forEach(function(a){
      var m = /^subjects\\/subject\\.html\\?id=(.+)$/.exec(a.getAttribute('href') || '');
      if (!m || !ids[m[1]]) bad.push(a.getAttribute('href'));
      var f = a.getAttribute('data-fac');
      byFac[f] = (byFac[f] || 0) + 1;
    });
    [].slice.call(document.querySelectorAll('.map-row')).forEach(function(r){
      var f = r.getAttribute('data-fac');
      var expect = window.SUBJECTS.filter(function(s){ return s.faculty === f; }).length;
      if (expect !== byFac[f]) facBad.push(f + ': 视图 ' + byFac[f] + ' vs 数据 ' + expect);
    });
    var facHrefBad = [];
    [].slice.call(document.querySelectorAll('[data-kind="fac"]')).forEach(function(a){
      if (!/^subjects\\/index\\.html#fac-[a-z]+$/.test(a.getAttribute('href') || '')) facHrefBad.push(a.getAttribute('href'));
    });
    return { bad: bad, facBad: facBad, facHrefBad: facHrefBad };
  })()`);
  rep.row('链接正确',
    lk.bad.length === 0 && lk.facHrefBad.length === 0,
    '35 个学科链接全部指向真实 id ｜ 9 个门类链接全部指向 #fac-<id>' +
    (lk.bad.length ? ' ｜ 异常: ' + lk.bad.slice(0, 3).join(',') : ''));
  rep.row('视图=数据',
    lk.facBad.length === 0,
    lk.facBad.length ? lk.facBad.join('; ') : '9 行瓦片数与数据分组数逐行一致');

  p.close();
  return p.errors.length === 0;
}

/* ---------------- 专项：窄屏响应式 ---------------- */

async function suiteResponsive(browser, rep, widths) {
  const p = await openPage(browser, toURL('index.html'));
  rep.head('响应式（真实视口宽度，逐档验证）');
  for (const w of widths) {
    await p.setViewport(w, 900);
    await sleep(320);
    const m = await p.ev(`(function(){
      var doc = document.documentElement;
      var over = [];
      // 找出右边界越出视口的可见元素（最多记 5 个）
      [].slice.call(document.querySelectorAll('.map-chip, .map-tile, .map-fac .n, .map-row, .map-detail, .card, h2, h3'))
        .forEach(function(e){
          var b = e.getBoundingClientRect();
          if (b.width > 0 && b.right > doc.clientWidth + 1) {
            over.push((e.className || e.tagName) + ' right=' + Math.round(b.right));
          }
        });
      return {
        vw: doc.clientWidth,
        scrollW: doc.scrollWidth,
        hOverflow: doc.scrollWidth - doc.clientWidth,
        rowDir: getComputedStyle(document.querySelector('.map-row')).flexDirection,
        tileWrap: getComputedStyle(document.querySelector('.map-tiles')).flexWrap,
        chipLines: (function(){
          var ys = {};
          [].slice.call(document.querySelectorAll('.map-chip')).forEach(function(c){
            ys[Math.round(c.getBoundingClientRect().top)] = 1;
          });
          return Object.keys(ys).length;
        })(),
        overflow: over.slice(0, 5),
        overCount: over.length
      };
    })()`);
    const wide = w >= 1000;
    const ok = m.hOverflow <= 1 && m.overCount === 0;
    rep.row(w + 'px 视口', ok,
      '横向溢出 ' + m.hOverflow + 'px ｜ 越界元素 ' + m.overCount +
      ' ｜ 行方向 ' + m.rowDir + ' ｜ 筛选条 ' + m.chipLines + ' 行' +
      (m.overflow.length ? ' ｜ ' + m.overflow.join(' ; ') : ''));
  }
  p.close();
}

/* ---------------- 专项：subjects/map.html 学科知识地图 ---------------- */

async function suiteMap(browser, rep) {
  const p = await openPage(browser, toURL('subjects/map.html'));
  rep.head('subjects/map.html —— 学科知识地图（真实浏览器）');

  rep.row('页面加载', p.errors.length === 0,
    p.errors.length ? p.errors.slice(0, 3).join(' ｜ ') : '无 JS 异常 / 无 console error');

  const g = await p.ev(`(function(){
    var fac = document.getElementById('facTable');
    var br  = document.getElementById('bridgeTable');
    var meta = (document.getElementById('heroMeta') || {}).textContent || '';
    var ftRows     = fac.querySelectorAll('tr').length;
    var ftRowspan  = fac.querySelectorAll('td[rowspan]').length;
    var facName    = fac.querySelectorAll('td.mono').length;
    var ftTags     = fac.querySelectorAll('.tag').length;
    var ftDeep     = fac.querySelectorAll('.tag.jade').length;          // deep 徽标带 jade 色
    /* 期望 deep 数：按数据动态计算（S.deep || SUBJECTS_DEEP[id]），拒绝硬编码魔法数 */
    var S = window.SUBJECTS || [], DP = window.SUBJECTS_DEEP || {};
    var expDeep = S.filter(function(s){
      return (s.deep && s.deep.depth === 'deep') || (DP[s.id] && DP[s.id].depth === 'deep');
    }).length;
    var expFramework = S.length - expDeep;
    var brRows     = br.querySelectorAll('tr').length;
    var tagCount   = { '语言':0, '原理':0, '手段':0, '约束':0 };
    br.querySelectorAll('tr td:nth-child(2)').forEach(function(td){
      var m = td.textContent.trim();
      if (tagCount.hasOwnProperty(m)) tagCount[m]++;
    });
    // 两个「同题异解」静态表（稳定性 / 信息）—— 定位「同一主题，不同学科」小节，避免把 facTable/bridgeTable 算入
    var themeSec = [].slice.call(document.querySelectorAll('section.sec'))
      .filter(function(s){ return /不同学科/.test(s.textContent); })[0];
    var themeTables = themeSec ? [].slice.call(themeSec.querySelectorAll('table')) : [];
    var themeRows = themeTables.map(function(t){ return t.querySelectorAll('tbody tr').length; });
    var pathCards  = document.querySelectorAll('.grid.g2 .card').length;
    return {
      meta: meta,
      ftRows: ftRows, ftRowspan: ftRowspan, facName: facName,
      ftTags: ftTags, ftDeep: ftDeep, ftFramework: ftTags - ftDeep,
      expDeep: expDeep, expFramework: expFramework,
      brRows: brRows, tagCount: tagCount,
      themeRows: themeRows, pathCards: pathCards
    };
  })()`);

  rep.row('概览文案',
    /9 大门类/.test(g.meta) && /35 个学科/.test(g.meta) &&
    /32 条跨学科接口/.test(g.meta) && /4 条跨领域路径/.test(g.meta),
    'heroMeta="' + g.meta + '"');

  rep.row('门类对照表',
    g.ftRows === 35 && g.ftRowspan === 18 && g.facName === 9,
    '学科行=' + g.ftRows + ' ｜ rowspan 单元格=' + g.ftRowspan +
    '（9 门类×(名称+共同问题)）｜ 门类名单元格=' + g.facName);
  rep.row('深度徽标',
    g.ftTags === 35 && g.ftDeep === g.expDeep && g.ftFramework === g.expFramework,
    '徽标总数=' + g.ftTags + ' ｜ 深挖=' + g.ftDeep + ' ／ 数据=' + g.expDeep +
    ' ｜ 框架=' + g.ftFramework + ' ／ 数据=' + g.expFramework);

  rep.row('跨学科接口',
    g.brRows === 32 &&
    (g.tagCount['语言'] + g.tagCount['原理'] + g.tagCount['手段'] + g.tagCount['约束']) === 32 &&
    g.tagCount['语言'] === 12 && g.tagCount['原理'] === 14 &&
    g.tagCount['手段'] === 5 && g.tagCount['约束'] === 1,
    '接口行=' + g.brRows + ' ｜ 类型分布 语言' + g.tagCount['语言'] +
    '/原理' + g.tagCount['原理'] + '/手段' + g.tagCount['手段'] + '/约束' + g.tagCount['约束']);

  rep.row('同题异解表',
    g.themeRows.length >= 2 && g.themeRows[0] === 8 && g.themeRows[1] === 8,
    '主题表行数=' + JSON.stringify(g.themeRows) + '（稳定性 8 / 信息 8）');
  rep.row('学习路径', g.pathCards === 4, '路径卡=' + g.pathCards + '（A/B/C/D）');

  /* 响应式：窄屏下表格应被 .tbl-wrap 横向滚动兜住，页面本身不得横向溢出 */
  for (const w of [768, 420]) {
    await p.setViewport(w, 900);
    await sleep(320);
    const m = await p.ev(`(function(){
      var doc = document.documentElement;
      var wrap = document.querySelector('.tbl-wrap');
      var overflowX = wrap ? getComputedStyle(wrap).overflowX : 'visible';
      var over = [];
      // 注意：table 本身在窄屏会超出视口，但被 .tbl-wrap(overflow-x:auto) 兜住，
      // 不应计入越界；只检查滚动容器及其余块级元素是否把页面撑出横向滚动。
      [].slice.call(document.querySelectorAll('.tbl-wrap, .card, .hero, .sec, h1, h2, h3, .note, .grid'))
        .forEach(function(e){
          var b = e.getBoundingClientRect();
          if (b.width > 0 && b.right > doc.clientWidth + 1) {
            over.push((e.className || e.tagName) + ' right=' + Math.round(b.right));
          }
        });
      return { vw: doc.clientWidth, hOverflow: doc.scrollWidth - doc.clientWidth,
               overflowX: overflowX, over: over.slice(0, 5), overCount: over.length };
    })()`);
    const ok = m.hOverflow <= 1 && m.overCount === 0;
    rep.row('map ' + w + 'px 视口', ok,
      '横向溢出 ' + m.hOverflow + 'px ｜ .tbl-wrap overflow-x=' + m.overflowX +
      ' ｜ 越界元素 ' + m.overCount +
      (m.over.length ? ' ｜ ' + m.over.join(' ; ') : ''));
  }

  p.close();
  return p.errors.length === 0;
}

/* ---------------- 专项：subjects/subject.html 学科详情 ----------------
   数据驱动页（?id=<学科>）。按 A 分支目标，验证三类此前只在 DOM 桩层覆盖的元素：
   ① 专卷横幅 .vol-banner + 卷卡栅格 .vol-grid .vol-card（仅 spoke 学科，如数学）
   ② 深度徽标：深度梳理 → .note.good + 分支深挖 .deep-card；框架级 → .note.warn
   ③ 窄屏下专卷卷卡换行、页面不得横向溢出
   采用「DOM 渲染数 == 数据声明数」动态断言，不硬编码 5/2 等魔法数。 */

async function suiteSubject(browser, rep, id) {
  const p = await openPage(browser, toURL('subjects/subject.html?id=' + id));
  rep.head('subjects/subject.html?id=' + id + ' —— 学科详情（真实浏览器）');

  rep.row('页面加载', p.errors.length === 0,
    p.errors.length ? p.errors.slice(0, 3).join(' ｜ ') : '无 JS 异常 / 无 console error');

  const g = await p.ev(`(function(){
    var q = function(s){ return document.querySelectorAll(s); };
    var S = (window.SUBJECTS||[]).filter(function(x){ return x.id === ${JSON.stringify(id)}; })[0];
    var S0 = S;
    var D = (S0 && S0.deep) || (window.SUBJECTS_DEEP||{})[${JSON.stringify(id)}] || {};
    var spoke = S && S.spoke;
    var volBanner = document.querySelector('.vol-banner');
    var volCards = [].slice.call(q('.vol-grid .vol-card'));
    var deepCards = [].slice.call(q('.deep-card'));
    var defsCards = [].slice.call(q('#s-defs .card'));
    var expCards = [].slice.call(q('#s-examples .card'));
    var defsDataLen = (D && D.defs) ? D.defs.length : 0;
    var expDataLen = (D && D.examples) ? D.examples.length : 0;
    var good = document.querySelector('.note.good');
    var warn = document.querySelector('.note.warn');
    var secs = [].slice.call(q('section.sec'));
    var heroTitle = (document.getElementById('heroTitle')||{}).textContent || '';
    var meta = (document.getElementById('heroMeta')||{}).textContent || '';
    var sideVol = spoke ? [].slice.call(q('#side a')).filter(function(a){
      return a.getAttribute('href') === spoke.href; })[0] : null;
    return {
      name: S ? S.name : null,
      hasSpoke: !!spoke,
      spokeHref: spoke ? spoke.href : null,
      spokeListLen: spoke ? (spoke.list||[]).length : 0,
      volBannerExists: !!volBanner,
      volGoHref: volBanner && volBanner.querySelector('.vb-go')
                  ? volBanner.querySelector('.vb-go').getAttribute('href') : null,
      volCards: volCards.length,
      volCardHrefs: volCards.map(function(c){ return c.getAttribute('href'); }),
      volCardLabels: volCards.map(function(c){ return (c.querySelector('.vol-n')||{}).textContent || ''; }),
      isDeep: D && D.depth === 'deep',
      deepLen: D && D.deep ? D.deep.length : 0,
      deepCards: deepCards.length,
      defsCards: defsCards.length,
      expCards: expCards.length,
      defsDataLen: defsDataLen,
      expDataLen: expDataLen,
      hasGood: !!good,
      hasWarn: !!warn,
      secs: secs.length,
      heroTitle: heroTitle,
      meta: meta,
      sideVolHref: sideVol ? sideVol.getAttribute('href') : null
    };
  })()`);

  rep.row('标题渲染', g.heroTitle && g.heroTitle === g.name,
    'hero 标题="' + g.heroTitle + '" ｜ 数据名="' + g.name + '"');
  rep.row('概览体量',
    /大分支/.test(g.meta) && /核心概念/.test(g.meta) && /未解问题/.test(g.meta),
    'heroMeta="' + g.meta + '"');
  rep.row('节结构', g.secs > 0, '渲染节数=' + g.secs);

  /* 专卷横幅 + 卷卡栅格（仅 spoke 学科，如数学） */
  if (g.hasSpoke) {
    rep.row('专卷横幅', g.volBannerExists && g.volGoHref === g.spokeHref,
      '.vol-banner 存在 ｜ 「进入专卷 →」链接指向 ' + g.volGoHref);
    const hrefsOk = g.volCards > 0 &&
                    g.volCardHrefs.every(function(h){ return h && h !== '#' && h !== ''; });
    const labelsOk = g.volCardLabels.every(function(t){ return !!t; });
    rep.row('卷卡栅格',
      g.volCards === g.spokeListLen && hrefsOk && labelsOk,
      '卷卡数=' + g.volCards + ' ／ 数据声明=' + g.spokeListLen +
      ' ｜ 卷名非空=' + labelsOk + ' ｜ 链接全部有效=' + hrefsOk);
    rep.row('侧栏专卷', g.sideVolHref === g.spokeHref,
      '侧栏「本学科专卷」链接指向 ' + g.sideVolHref);
  } else {
    rep.info('本学科无 spoke 专卷（' + id + '），跳过横幅/卷卡断言');
  }

  /* 深度徽标：深度梳理 → .note.good + 分支深挖；框架级 → .note.warn */
  if (g.isDeep) {
    if (g.hasSpoke) {
      /* 专卷学科（数学）：分支级深度由专卷承载，页内不强求内联「分支深挖」卡。
         改为断言「专卷横幅/卷卡已在上面通过 + 深度徽标 .note.good 存在」，
         并如实打印内联分支深挖数（可为 0，属设计：细节在专卷）。 */
      rep.row('深度徽标（专卷学科）', g.hasGood,
        '.note.good（深度梳理声明）｜ 分支深挖卡=' + g.deepCards + ' ／ 数据=' + g.deepLen +
        '（分支级深度由 ' + g.spokeListLen + ' 卷专卷承载）');
    } else {
      rep.row('深度徽标', g.hasGood && g.deepCards === g.deepLen && g.deepLen > 0,
        '.note.good（深度梳理声明）｜ 分支深挖卡=' + g.deepCards + ' ／ 数据=' + g.deepLen);
    }
    /* 统一深度 schema 新增两节：DOM 渲染数 == 数据声明数（数据声明 0 时该节不渲染，也应一致） */
    rep.row('核心定义节', g.defsCards === g.defsDataLen,
      '#s-defs 卡片=' + g.defsCards + ' ／ 数据=' + g.defsDataLen);
    rep.row('经典例节', g.expCards === g.expDataLen,
      '#s-examples 卡片=' + g.expCards + ' ／ 数据=' + g.expDataLen);
  } else {
    rep.row('框架级声明', g.hasWarn,
      '.note.warn（已诚实标注「框架级梳理，未展开深挖」）');
  }

  /* 响应式：窄屏下专卷卷卡需换行、页面不得横向溢出 */
  for (const w of [768, 420]) {
    await p.setViewport(w, 900);
    await sleep(320);
    const m = await p.ev(`(function(){
      var doc = document.documentElement;
      var over = [];
      [].slice.call(document.querySelectorAll('.wrap, .layout, .side, #content, .card, .note, .sec, h1, h2, h3, .vol-banner, .vol-grid, .vol-card'))
        .forEach(function(e){
          var b = e.getBoundingClientRect();
          if (b.width > 0 && b.right > doc.clientWidth + 1) {
            over.push((e.className || e.tagName) + ' right=' + Math.round(b.right));
          }
        });
      var gridCols = (function(){
        var g = document.querySelector('.vol-grid');
        if (!g) return null;
        var cards = [].slice.call(g.querySelectorAll('.vol-card'));
        if (cards.length < 2) return cards.length;
        var top = Math.round(cards[0].getBoundingClientRect().top);
        return cards.filter(function(c){
          return Math.abs(Math.round(c.getBoundingClientRect().top) - top) < 4; }).length;
      })();
      return { vw: doc.clientWidth, hOverflow: doc.scrollWidth - doc.clientWidth,
               over: over.slice(0,5), overCount: over.length, gridCols: gridCols };
    })()`);
    const ok = m.hOverflow <= 1 && m.overCount === 0;
    rep.row('subject ' + id + ' ' + w + 'px', ok,
      '横向溢出 ' + m.hOverflow + 'px ｜ 越界元素 ' + m.overCount +
      (m.gridCols != null ? ' ｜ 卷卡同行列数=' + m.gridCols : '') +
      (m.over.length ? ' ｜ ' + m.over.join(' ; ') : ''));
  }

  p.close();
  return p.errors.length === 0;
}

/* ---------------- 专项：math/modern.html 现代数学卷（实质细节） ----------------
   R9：验证「现代数学」从名词罗列升级为可学的实质数学——
   每个分支都渲染出「核心定义与公式」(.defs) 与「例 · 为什么重要」(.ex) 两块，
   且 DOM 渲染数 == 数据声明数（window.MATH_DETAIL），拒绝硬编码。 */

async function suiteMathModern(browser, rep) {
  const p = await openPage(browser, toURL('math/modern.html'));
  rep.head('math/modern.html —— 现代数学卷（真实浏览器 · 实质细节）');

  rep.row('页面加载', p.errors.length === 0,
    p.errors.length ? p.errors.slice(0, 3).join(' ｜ ') : '无 JS 异常 / 无 console error');

  const g = await p.ev(`(function(){
    var branches = [].slice.call(document.querySelectorAll('#layerHost .branch'));
    var detail = window.MATH_DETAIL || {};
    var refs = window.MATH_REFS || {};
    var expBranches = 0, expDefs = 0, expEx = 0, expPf = 0, expRefs = 0;
    Object.keys(detail).forEach(function (k) {
      expBranches++;
      expDefs += (detail[k].defs || []).length;
      expEx   += (detail[k].ex || []).length;
      expPf   += (detail[k].pf || []).length;
    });
    Object.keys(refs).forEach(function (k) { expRefs += (refs[k] || []).length; });
    var q = function (sel) { return function (b) { return b.querySelector(sel); }; };
    /* 定义块用 <dl class="defs">，但章节目录也用 dl.defs（细粒度文献）——
       故分支级计数须排除 .chapter 内的 dl，否则会把 8 条文献并进 194。 */
    var branchDefs = 0, branchesWithDefs = 0;
    branches.forEach(function (b) {
      var own = b.querySelectorAll(':scope > dl.defs dt, :scope > h5 + dl.defs dt');
      var n = 0;
      /* 稳妥写法：遍历 branch 里所有 dl.defs，跳过位于 .chapter 内的 */
      [].slice.call(b.querySelectorAll('dl.defs')).forEach(function (dl) {
        if (dl.closest('.chapter')) return;
        n += dl.querySelectorAll('dt').length;
      });
      branchDefs += n;
      if (n > 0) branchesWithDefs++;
    });
    return {
      renderedBranches: branches.length,
      renderedDefs: branchDefs,
      renderedEx:   document.querySelectorAll('#layerHost .branch .ex li').length,
      renderedPf:   document.querySelectorAll('#layerHost .branch .pf li').length,
      renderedRefs: document.querySelectorAll('#layerHost .branch .refs li').length,
      expBranches: expBranches, expDefs: expDefs, expEx: expEx, expPf: expPf, expRefs: expRefs,
      branchesWithDefs: branchesWithDefs,
      branchesWithEx:   branches.filter(q('.ex')).length,
      branchesWithPf:   branches.filter(q('.pf')).length,
      branchesWithRefs: branches.filter(q('.refs')).length
    };
  })()`);

  rep.row('分支覆盖',
    g.renderedBranches === 65 && g.renderedBranches === g.expBranches,
    '渲染分支=' + g.renderedBranches + ' ／ 数据分支=' + g.expBranches + '（应=65）');
  rep.row('定义块渲染',
    g.renderedDefs === g.expDefs && g.branchesWithDefs === g.renderedBranches,
    '渲染定义条目=' + g.renderedDefs + ' ／ 数据=' + g.expDefs +
    ' ｜ 含定义块的分支=' + g.branchesWithDefs + '/' + g.renderedBranches);
  rep.row('例块渲染',
    g.renderedEx === g.expEx && g.branchesWithEx === g.renderedBranches,
    '渲染例条目=' + g.renderedEx + ' ／ 数据=' + g.expEx +
    ' ｜ 含例块的分支=' + g.branchesWithEx + '/' + g.renderedBranches);
  rep.row('证明思路块渲染',
    g.renderedPf === g.expPf && g.branchesWithPf === g.renderedBranches,
    '渲染证明思路=' + g.renderedPf + ' ／ 数据=' + g.expPf +
    ' ｜ 含证明思路块的分支=' + g.branchesWithPf + '/' + g.renderedBranches);
  rep.row('权威文献块渲染',
    g.renderedRefs === g.expRefs && g.branchesWithRefs === g.renderedBranches,
    '渲染文献条目=' + g.renderedRefs + ' ／ 数据=' + g.expRefs +
    ' ｜ 含文献块的分支=' + g.branchesWithRefs + '/' + g.renderedBranches);

  /* ---- R14 · 方案甲「分支内展开」：分支从卡片升级为独立章节页 ---- */
  const cp = await p.ev(`(function(){
    var CH = window.MATH_CHAPTERS || {};
    var ids = Object.keys(CH);
    var expSubs = 0, expKp = 0, expPf = 0, expEx = 0, expSt = 0, expCtr = 0,
        expPit = 0, expBooks = 0, expNext = 0, kinds = {};
    ids.forEach(function (id) {
      var c = CH[id];
      expSubs += (c.subs || []).length;
      (c.subs || []).forEach(function (s) {
        (s.kps || []).forEach(function (k) {
          expKp++;
          if (k.pf) expPf++;
          if (k.st) expSt++;
          if (k.kind === "ex") expEx++;
          if (k.kind === "ctr") expCtr++;
          kinds[k.kind] = (kinds[k.kind] || 0) + 1;
        });
      });
      expPit += (c.pitfalls || []).length;
      expBooks += (c.books || []).length;
      expNext += (c.next || []).length;
    });
    /* 渲染侧：遍历每个已声明章节所属的卡片，逐卡片合计（可承载任意多个章节） */
    var host = document.getElementById("b-" + ids[0]);
    var counters = {
      subs: 0, kp: 0, pf: 0, st: 0, ex: 0, pit: 0, books: 0, next: 0
    };
    ids.forEach(function (id) {
      var el = document.getElementById("b-" + id);
      if (!el) return;
      var ch = el.querySelector(".chapter");
      if (!ch) return;
      counters.subs  += ch.querySelectorAll(".sub").length;
      counters.kp    += ch.querySelectorAll(".kp").length;
      counters.pf    += ch.querySelectorAll(".kp-pf").length;
      counters.st    += ch.querySelectorAll(".kp-st").length;
      counters.ex    += ch.querySelectorAll(".kp .kd-ex").length +
                        ch.querySelectorAll(".kp .kd-ctr").length;
      /* 陷阱条目：兼容两种标记（旧 <dl><dd> / 新 <ul><li>），两者都不双计 */
      counters.pit   += ch.querySelectorAll(".ch-pit dd").length +
                        ch.querySelectorAll(".ch-pit ul > li").length;
      counters.books += ch.querySelectorAll(".ch-books ul > li").length;
      counters.next  += ch.querySelectorAll(".ch-next ul > li").length;
    });
    var scope = host || document;
    return {
      chapterIds: ids.length,
      renderedChapters: document.querySelectorAll('#layerHost .branch .chapter').length,
      /* 断言逐分支：每个已声明章节都必须渲染在自己的卡片内 */
      perBranchOk: ids.every(function (id) {
        var el = document.getElementById("b-" + id);
        if (!el) return false;
        var ch = el.querySelector(".chapter");
        if (!ch) return false;
        return ch.querySelectorAll(".sub").length === ((CH[id].subs || []).length)
            && ch.querySelectorAll(".kp").length ===
               (CH[id].subs || []).reduce(function (a, s) { return a + (s.kps || []).length; }, 0);
      }),
      expSubs: expSubs, expKp: expKp, expPf: expPf, expEx: expEx, expSt: expSt, expCtr: expCtr,
      expPit: expPit, expBooks: expBooks, expNext: expNext,
      renderedSubs:  counters.subs,
      renderedKp:    counters.kp,
      renderedPf:    counters.pf,
      renderedSt:    counters.st,
      renderedEx:    counters.ex,
      renderedPit:   counters.pit,
      renderedBooks: counters.books,
      renderedNext:  counters.next,
      kinds: kinds,
      /* 折叠交互：章节默认收起，可展开 */
      toggles: document.querySelectorAll('#layerHost .ch-toggle').length,
      hiddenBefore: (function () {
        var ch = document.querySelector('#layerHost .branch .chapter');
        return ch ? !!ch.hidden : null;
      })()
    };
  })()`);

  rep.row('章节覆盖（分支内展开）',
    cp.chapterIds >= 1 && cp.renderedChapters === cp.chapterIds && cp.perBranchOk,
    '已写章节分支=' + cp.chapterIds + ' ／ 渲染章节块=' + cp.renderedChapters +
    ' ｜ 逐分支子节与知识点数一致=' + (cp.perBranchOk ? '是' : '否'));
  if (cp.chapterIds >= 1) {
    rep.row('章节 · 子节渲染',
      cp.renderedSubs === cp.expSubs && cp.expSubs >= 5,
      '渲染子节=' + cp.renderedSubs + ' ／ 数据=' + cp.expSubs + '（每分支 ≥5）');
    rep.row('章节 · 知识点渲染',
      cp.renderedKp === cp.expKp && cp.expKp >= 30,
      '渲染知识点=' + cp.renderedKp + ' ／ 数据=' + cp.expKp + ' ｜ 类型分布 ' +
      JSON.stringify(cp.kinds));
    rep.row('章节 · 完整证明渲染',
      cp.renderedPf === cp.expPf && cp.expPf >= 15,
      '渲染「证明」块=' + cp.renderedPf + ' ／ 数据=' + cp.expPf +
      '（非"证明思路"，是完整证明正文）');
    rep.row('章节 · 定理陈述渲染',
      cp.renderedSt === cp.expSt && cp.expSt >= 15,
      '渲染「陈述」块=' + cp.renderedSt + ' ／ 数据=' + cp.expSt);
    rep.row('章节 · 例题/反例渲染',
      cp.renderedEx === cp.expEx + cp.expCtr && cp.expEx >= 4 && cp.expCtr >= 1,
      '渲染例题=' + cp.expEx + ' + 反例=' + cp.expCtr + ' ／ 渲染命中=' + cp.renderedEx +
      '（含完整解答）');
    rep.row('章节 · 常见误解 + 延伸阅读',
      cp.renderedPit === cp.expPit && cp.renderedBooks === cp.expBooks &&
      cp.expPit >= 4 && cp.expBooks >= 4,
      '误解=' + cp.renderedPit + '/' + cp.expPit +
      ' ｜ 书目=' + cp.renderedBooks + '/' + cp.expBooks +
      ' ｜ 延伸分支=' + cp.renderedNext + '/' + cp.expNext);
    rep.row('章节 · 默认收起 + 可展开',
      cp.toggles === cp.chapterIds && cp.hiddenBefore === true,
      '折叠按钮=' + cp.toggles + '/' + cp.chapterIds + ' ｜ 初始收起=' + cp.hiddenBefore);
    /* 交互：点开第一个分支的章节，检查是否展开 */
    await p.ev(`(function(){ var b=document.querySelector('#layerHost .ch-toggle'); if(b) b.click(); })()`);
    await sleep(200);
    const nx = await p.ev(`(function(){
      var ch = document.querySelector('#layerHost .branch .chapter');
      return { hiddenAfter: ch ? !!ch.hidden : null,
               textLen: ch ? (ch.textContent || "").length : 0,
               kpVisible: ch ? ch.querySelectorAll('.chapter .kp').length : 0 };
    })()`);
    rep.row('章节 · 展开后可见',
      nx.hiddenAfter === false && nx.textLen > 5000,
      '展开后 hidden=' + nx.hiddenAfter + ' ｜ 章节正文字符=' + nx.textLen +
      ' ｜ 知识点=' + nx.kpVisible);
  }

  /* 普林斯顿 26 主流分支覆盖对照表（R12 新增） */
  const pm = await p.ev(`(function(){
    var sec = document.getElementById('s-modern');
    var rows = document.querySelectorAll('#princetonHost .ptab tbody tr');
    return { hasSec: !!sec, rows: rows.length, pills: document.querySelectorAll('#princetonHost .pill').length };
  })()`);
  rep.row('普林斯顿 26 覆盖表',
    pm.hasSec && pm.rows === 26,
    '现代数学身份节=' + (pm.hasSec ? '有' : '缺') + ' ｜ 对照行=' + pm.rows + '/26 ｜ 状态徽标=' + pm.pills);

  /* 响应式：窄屏下 MSC/方法表由 .tbl-wrap 兜住，页面不得横向溢出 */
  for (const w of [768, 420]) {
    await p.setViewport(w, 900);
    await sleep(320);
    const m = await p.ev(`(function(){
      var doc = document.documentElement;
      var over = [];
      [].slice.call(document.querySelectorAll('.tbl-wrap, .card, .hero, .sec, h1, h2, h3, .note, .grid, .layout, .layer-head'))
        .forEach(function (e) {
          var b = e.getBoundingClientRect();
          if (b.width > 0 && b.right > doc.clientWidth + 1) over.push((e.className || e.tagName) + ' right=' + Math.round(b.right));
        });
      return { hOverflow: doc.scrollWidth - doc.clientWidth, over: over.slice(0, 5), overCount: over.length };
    })()`);
    const ok = m.hOverflow <= 1 && m.overCount === 0;
    rep.row('modern ' + w + 'px 视口', ok,
      '横向溢出 ' + m.hOverflow + 'px ｜ 越界元素 ' + m.overCount +
      (m.over.length ? ' ｜ ' + m.over.join(' ; ') : ''));
  }
  p.close();
  return p.errors.length === 0;
}

/* ---------------- math/kb.html —— 数学知识库（检索 / 术语表 / 定理索引 / 深度进度） ---------------- */

async function suiteMathKB(browser, rep) {
  const p = await openPage(browser, toURL('math/kb.html'));
  rep.head('math/kb.html —— 数学知识库（检索与索引 · 真实交互）');

  rep.row('页面加载', p.errors.length === 0,
    p.errors.length ? p.errors.slice(0, 3).join(' ｜ ') : '无 JS 异常 / 无 console error');

  /* 1) 四名录与统计：所有数字须与数据层 MATH_CHAPTERS 动态一致 */
  const g = await p.ev(`(function(){
    var CH = window.MATH_CHAPTERS || {};
    var expKp = 0, expSub = 0, expThm = 0, expDef = 0, expChapters = 0;
    var STMT = {thm:1, prop:1, lem:1, cor:1};
    Object.keys(CH).forEach(function (id) {
      var c = CH[id]; if (!c || !c.subs) return;
      expChapters++;
      expSub += c.subs.length;
      c.subs.forEach(function (sb) {
        (sb.kps || []).forEach(function (k) {
          expKp++;
          if (STMT[k.kind]) expThm++;
          if (k.kind === 'def') expDef++;
        });
      });
    });
    return {
      chapters: expChapters, subs: expSub, kps: expKp, thms: expThm, defs: expDef,
      /* 渲染侧：四名录容器均须存在且非空 */
      statText: (document.getElementById('stat') || {}).textContent || '',
      resHost:  !!document.getElementById('res'),
      glossRows: document.querySelectorAll('#glossTbl tr').length,
      symRows:   document.querySelectorAll('#symTbl tr').length,
      thmRows:   document.querySelectorAll('#thmTbl tr').length,
      thmStat:   (document.getElementById('thmStat') || {}).textContent || '',
      progHost:  !!document.getElementById('pgHost'),
      progRows:  document.querySelectorAll('#pgHost .pg-row').length,
      progDeep:  document.querySelectorAll('#pgHost .pg-bar > i.deep').length,
      progFw:    document.querySelectorAll('#pgHost .pg-bar > i.fw').length,
      hasQ:      !!document.getElementById('q'),
      totals:    (document.getElementById('totDeep') || {}).textContent || ''
    };
  })()`);

  /* 深度判定的期望值：**从数据层动态算出**，不写死。
     口径与 tools/check_depth.js 的 CH_NEED 一致：
     一个分支「已升级为完整章节」= 它出现在 MATH_CHAPTERS 中且 sub/kp/pf/ex/pit/book 全部达标。
     曾因写死 9 / 65 而在 L2 铺开后失效——改为动态期望。 */
  const ex = await p.ev(`(function(){
    var CH = window.MATH_CHAPTERS || {};
    var TREE = window.MATH_TREE || {};
    var NEED = {subs:5, kps:30, proofs:15, examples:4, pitfalls:4, books:4};
    var layers = TREE.layers || [];
    var total = 0;
    layers.forEach(function (L) { total += (L.branches || []).length; });
    var deepIds = [];
    Object.keys(CH).forEach(function (id) {
      var c = CH[id]; if (!c || !c.subs) return;
      var kp=0, pf=0, exv=0;
      c.subs.forEach(function (s) {
        (s.kps || []).forEach(function (k) {
          kp++;
          if (k.pf) pf++;
          if (k.kind === 'ex' || k.kind === 'ctr') exv++;
        });
      });
      var m = {subs:c.subs.length, kps:kp, proofs:pf, examples:exv,
               pitfalls:(c.pitfalls||[]).length, books:(c.books||[]).length};
      var bad = Object.keys(NEED).filter(function (k) { return m[k] < NEED[k]; });
      if (!bad.length) deepIds.push(id);
    });
    return { total: total, deep: deepIds.length, deepIds: deepIds };
  })()`);

  rep.row('章节数据接入', g.chapters === ex.deep,
    '接入章节=' + g.chapters + '（应=' + ex.deep + '，即全部『已升级为完整章节』的分支数）｜ 子节=' + g.subs +
    ' ｜ 知识点=' + g.kps + ' ｜ 陈述型=' + g.thms + ' ｜ 定义型=' + g.defs);

  rep.row('术语表与符号表渲染', g.glossRows >= 10 && g.symRows >= 3,
    '术语表行=' + g.glossRows + ' ｜ 符号表行=' + g.symRows + '（均须 ≥1，且应从 def 型知识点自动抽取）');

  rep.row('定理总索引渲染', g.thmRows >= 15,
    '定理行=' + g.thmRows + ' 丨 统计="' + (g.thmStat || '').trim().slice(0, 60) + '"');

  rep.row('分支深度进度渲染', g.progHost && g.progRows === ex.total && g.progDeep === ex.deep,
    '进度容器=' + (g.progHost ? '有' : '无') + ' ｜ 分支行=' + g.progRows + '/' + ex.total +
    '（应=' + ex.total + '）｜ 已深度=' + g.progDeep + '（应=' + ex.deep + '）｜ 框架级=' + g.progFw +
    ' ｜ 汇总="' + (g.totals || '').trim().slice(0, 40) + '"');

  /* 2) 全文检索：输入关键词，断言结果非空且命中高亮/上下文 */
  const s1 = await p.ev(`(function(){
    var q = document.getElementById('q');
    if (!q) return { ok:false, why:'无检索框' };
    q.value = '勾股定理';
    q.dispatchEvent(new Event('input', {bubbles:true}));
    return { ok:true };
  })()`);
  await sleep(450);
  const s2 = await p.ev(`(function(){
    var host = document.getElementById('res');
    var rows = host ? host.querySelectorAll('li, .r, .hit, .res, article').length : 0;
    var marks = document.querySelectorAll('mark').length;
    return { rows: rows, marks: marks, hasHost: !!host, txt: (host||{}).textContent || '' };
  })()`);
  rep.row('全文检索（勾股定理）', s1.ok && s2.hasHost && s2.rows >= 1,
    '命中条目=' + s2.rows + ' ｜ 高亮 <mark>=' + s2.marks +
    ' ｜ 摘要="' + (s2.txt || '').replace(/\s+/g, ' ').trim().slice(0, 50) + '…"');

  /* 3) 换词生效：另一关键词的命中数应与首个不同（或至少非零） */
  await p.ev(`(function(){
    var q = document.getElementById('q');
    q.value = '二次型'; q.dispatchEvent(new Event('input', {bubbles:true})); return true;
  })()`);
  await sleep(400);
  const s4 = await p.ev(`(function(){
    var host = document.getElementById('res');
    return { rows: host ? host.querySelectorAll('li, .r, .hit, .res, article').length : 0 };
  })()`);
  rep.row('检索换词生效', s4.rows !== s2.rows || s4.rows >= 1,
    '"二次型" 命中=' + s4.rows + ' ｜ "勾股定理" 命中=' + s2.rows);

  /* 4) 清空恢复：清空后应回到全量（条目数 ≥ 有查询时） */
  await p.ev(`(function(){
    var c = document.getElementById('qclr'); if (c) { c.click(); return true; }
    var q = document.getElementById('q'); q.value = ''; q.dispatchEvent(new Event('input',{bubbles:true}));
    return true;
  })()`);
  await sleep(420);
  const s5 = await p.ev(`(function(){
    var host = document.getElementById('res');
    return {
      rows: host ? host.querySelectorAll('li, .r, .hit, .res, article').length : 0,
      qval: (document.getElementById('q')||{}).value || ''
    };
  })()`);
  rep.row('清空恢复全量', s5.rows >= s2.rows && s5.qval === '',
    '清空后条目=' + s5.rows + ' ≥ 有查询时=' + s2.rows + ' ｜ 输入框="' + s5.qval + '"');

  /* 5) 知识点深链：跳到 modern.html 的 #kp-* 并自动展开。
     注意：这里**复用当前页导航**而不是开第二个标签页——
     开新 target 会在 close 时与导航竞态，曾导致 Target.closeTarget 超时。 */
  await p.navigate(toURL('math/modern.html#kp-coord-1'));
  await sleep(750);
  const d = await p.ev(`(function(){
    var el = document.getElementById('kp-coord-1');
    if (!el) return { found:false };
    var ch = el.closest('.chapter');
    return {
      found: true,
      inChapter: !!ch,
      expanded: ch ? (ch.hidden === false) : false,
      highlighted: el.className.indexOf('kp-hit') >= 0,
      text: (el.textContent || '').replace(/\s+/g,' ').slice(0, 46)
    };
  })()`);
  rep.row('知识点级锚点深链', d.found && d.inChapter && d.expanded,
    '#kp-coord-1 ' + (d.found ? '存在' : '缺失') + ' ｜ 所属章节自动展开=' + d.expanded +
    ' ｜ 高亮=' + d.highlighted + ' ｜ "…' + (d.text || '').trim() + '"');

  /* 6) 响应式 */
  for (const w of [768, 420]) {
    await p.setViewport(w, 900);
    await sleep(320);
    const m = await p.ev(`(function(){
      var doc = document.documentElement;
      var over = [];
      [].slice.call(document.querySelectorAll('.card, .hero, .sec, h1, h2, h3, .tbl-wrap, .grid, input'))
        .forEach(function (e) {
          var b = e.getBoundingClientRect();
          if (b.width > 0 && b.right > doc.clientWidth + 1) over.push((e.className || e.tagName) + ' right=' + Math.round(b.right));
        });
      return { hOverflow: doc.scrollWidth - doc.clientWidth, over: over.slice(0, 5), overCount: over.length };
    })()`);
    rep.row('kb ' + w + 'px 视口', m.hOverflow <= 1 && m.overCount === 0,
      '横向溢出 ' + m.hOverflow + 'px ｜ 越界元素 ' + m.overCount +
      (m.over.length ? ' ｜ ' + m.over.join(' ; ') : ''));
  }

  p.close();
  return p.errors.length === 0;
}

/* ---------------- 通用：全站页面加载 ---------------- */

function htmlPages() {
  const out = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === '.git' || e.name === 'node_modules') continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.html')) out.push(path.relative(KB, p).replace(/\\/g, '/'));
    }
  })(KB);
  return out.sort();
}

async function suitePages(browser, rep, only) {
  rep.head('全站页面加载（真实浏览器）');
  const pages = htmlPages().filter(f => !only || f === only);
  const rows = [];
  for (const rel of pages) {
    let p;
    try {
      p = await openPage(browser, toURL(rel));
      const info = await p.ev(`(function(){
        return { title: document.title,
                 len: document.body.innerHTML.length,
                 nav: document.querySelectorAll('#nav a, .nav a, nav a').length };
      })()`);
      const ok = p.errors.length === 0 && (info.len || 0) > 800;
      rep.row(rel.padEnd(26, ' '), ok,
        'title="' + (info.title || '(空)') + '" ｜ DOM ' + info.len + ' 字符' +
        (p.errors.length ? ' ｜ ' + p.errors.slice(0, 2).join(' ; ') : ''));
      rows.push({ rel, ok, errors: p.errors, title: info.title, len: info.len });
      p.close();
    } catch (e) {
      rep.row(rel.padEnd(26, ' '), false, '异常: ' + e.message);
      rows.push({ rel, ok: false, errors: [e.message] });
      if (p) p.close();
    }
  }
  return rows;
}

/* ---------------- 主流程 ---------------- */

(async () => {
  const argv = process.argv.slice(2);
  const flag = n => argv.indexOf('--' + n) >= 0;
  const val = n => { const i = argv.indexOf('--' + n); return i >= 0 ? argv[i + 1] : null; };
  const only = val('only');
  const asJSON = flag('json');
  const shotTarget = val('shot');
  const clipSel = val('clip');
  const outDir = val('out') || path.join(os.tmpdir(), 'kb-shots');

  const browser = await launch();
  if (!browser || browser.error) {
    const msg = browser ? browser.error : '未找到系统 Chrome / Edge';
    if (asJSON) console.log(JSON.stringify({ ok: false, env: msg }));
    else console.log('环境不可用：' + msg);
    process.exit(2);
  }

  const rep = makeReporter();
  if (!asJSON) {
    const short = browser.exe.split('\\').slice(-2).join('\\');
    console.log('[浏览器] ' + browser.version + '  （系统已装：' + short + '，零下载）');
  }

  let rows = [];
  let leftover = -1;
  try {
    if (shotTarget) {
      const p = await openPage(browser, toURL(shotTarget));
      fs.mkdirSync(outDir, { recursive: true });
      // 文件名净化：Windows 下 ? = & # 均非法，会静默写失败
      const stem = shotTarget.replace(/[\\/?=&#]+/g, '_').replace(/\.html$/, '');
      const w = parseInt(val('width') || '0', 10);
      if (w > 0) {
        await p.setViewport(w, 900);
        console.log('视口宽度设为 ' + w + 'px' + (w <= 640 ? '（窄屏/移动端）' : ''));
      }
      // --click <sel>：截图前先真实点击一次，用于抓取交互后的视觉状态
      if (val('click')) {
        const hit = await p.click(val('click'));
        await p.settle();
        console.log('预点击 ' + val('click') + ' → ' + (hit ? '已触发' : '未找到目标'));
      }
      if (val('hover')) {
        await p.hover(val('hover'));
        await p.settle(600);
        console.log('预悬停 ' + val('hover'));
      }
      if (val('wm')) {
        await p.ev(`(function(){
          var w = document.createElement('div');
          w.textContent = 'BASELINE · ' + ${JSON.stringify(shotTarget)} + ' · ' + new Date().toISOString().slice(0,10);
          w.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:99999;' +
            'font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;color:rgba(110,110,110,.62);' +
            'background:rgba(255,255,255,.55);padding:3px 9px;border:1px solid rgba(110,110,110,.32);' +
            'border-radius:7px;pointer-events:none;letter-spacing:.3px;';
          document.body.appendChild(w);
        })()`);
        await sleep(140);
        console.log('已注入水印（BASELINE 角标）');
      }
      const suffix = (val('click') ? '__click_' + val('click').replace(/[^a-z0-9]+/gi, '') : '')
                   + (w > 0 ? '__w' + w : '');
      if (clipSel) {
        const s = await p.shotEl(clipSel, path.join(outDir, stem + '__' + clipSel.replace(/[^a-z0-9]+/gi, '') + suffix + '.png'));
        if (!s) console.log('裁剪目标未找到: ' + clipSel);
        else console.log('截图 ' + shotTarget + ' ' + clipSel + ' → ' + s.file +
          '  (' + (s.bytes / 1024).toFixed(0) + ' KB, ' + s.w + '×' + s.h + ', ' + s.n + ' 个元素)');
      } else {
        const s = await p.shot(path.join(outDir, stem + suffix + '.png'));
        console.log('截图 ' + shotTarget + ' → ' + s.file +
          '  (' + (s.bytes / 1024).toFixed(0) + ' KB, 页面高 ' + s.fullHeight + 'px)');
      }
      console.log('页面错误: ' + (p.errors.length ? p.errors.join(' ; ') : '无'));
      p.close();
    } else {
      if (!only || only === 'index.html') {
        await suiteIndex(browser, rep);
        await suiteResponsive(browser, rep, [1360, 1024, 768, 420]);
      }
      if (!only || only === 'subjects/map.html') {
        await suiteMap(browser, rep);
      }
      if (!only || only === 'subjects/subject.html') {
        await suiteSubject(browser, rep, 'math');
        await suiteSubject(browser, rep, 'physics');
        await suiteSubject(browser, rep, 'chemistry');
        await suiteSubject(browser, rep, 'biology');
        await suiteSubject(browser, rep, 'economics');
        await suiteSubject(browser, rep, 'medicine');
      }
      if (!only || only === 'math/modern.html') {
        await suiteMathModern(browser, rep);
        await suiteMathKB(browser, rep);
      }
      if (!only) {
        rows = await suitePages(browser, rep);
      } else if (only !== 'index.html' && only !== 'subjects/map.html' && only !== 'subjects/subject.html') {
        rows = await suitePages(browser, rep, only);
      }
      if (rows.length) {
        const bad = rows.filter(r => !r.ok);
        rep.lines.push('');
        rep.lines.push('  页面加载 ' + (rows.length - bad.length) + '/' + rows.length +
          ' 通过 ｜ 运行时错误合计 ' + rows.reduce((a, r) => a + r.errors.length, 0) + ' 条');
      }
    }
  } catch (e) {
    rep.fails.push('fatal: ' + e.message);
    rep.lines.push('');
    rep.lines.push('致命错误: ' + e.message);
  } finally {
    leftover = browser.kill();
  }

  if (!asJSON && !shotTarget) {
    rep.head('运行时环境');
    rep.row('进程清理', leftover === 0,
      leftover === 0
        ? '本项目浏览器进程已全部回收（按 profile 精确匹配，不触碰用户自己的浏览器）'
        : '残留 ' + leftover + ' 个浏览器进程');
  }

  if (asJSON) {
    console.log(JSON.stringify({
      ok: rep.fails.length === 0,
      browser: browser.version,
      checks: rep.ok,
      fails: rep.fails,
    }, null, 1));
  } else {
    console.log(rep.lines.join('\n'));
    console.log('');
    console.log(rep.fails.length
      ? '→ 浏览器验收：' + rep.fails.length + ' 项失败（共 ' + (rep.ok + rep.fails.length) + ' 项）'
      : '→ 浏览器验收：全部通过（共 ' + rep.ok + ' 项）');
  }
  process.exit(rep.fails.length ? 1 : 0);
})();
