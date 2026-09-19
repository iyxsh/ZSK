# -*- coding: utf-8 -*-
"""通用页面冒烟测试：对每个含内联脚本的 HTML 页面，
按页面自身的 <script src> 顺序加载脚本，再在最小 DOM 桩下真实执行内联脚本，
验证：脚本无运行时异常、页面标题被设置、主要容器产出内容。

用法： python tools/smoke_pages.py [页面相对路径 ...]
不带参数时扫描全站 HTML。
"""
import io, os, re, json, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, os.pardir))
KB = ROOT
NODE = "C:/Users/pc/.workbuddy/binaries/node/versions/22.22.2-3/node.exe"

# 主容器候选（任一有内容即认为渲染成功）
HOST_CANDIDATES = ["content", "facGrid", "facSections", "subjectGrid", "facTable",
                   "bridgeTable", "cmpTable", "layerHost", "themeHost", "methodHost",
                   "mileHost", "pathHost", "bookHost", "mscHost", "millTable",
                   "millCards", "hilbertTable", "landauCards", "smaleTable",
                   "classicList", "newsTable", "txBody", "timeline", "mscTable",
                   "mapBar", "mapMatrix", "mapDetail"]

# 指定页面必须非空的容器（这些容器的内容 100% 由 JS 生成，空即代表渲染失败）
REQUIRE = {
    "index.html": ["facGrid", "mapBar", "mapMatrix", "mapDetail", "subjectGrid"],
    "subjects/index.html": ["facGrid", "facSections", "cmpTable"],
    "subjects/map.html": ["facTable", "bridgeTable"],
    # 知识库检索页：四名录 + 层概览均须产出内容
    "math/kb.html": ["sumHost", "res", "symTbl", "glossTbl", "thmTbl", "pgHost", "totDeep"],
    # 现代数学卷：五层分支宿主
    "math/modern.html": ["layerHost", "methodHost"],
}
# 需要取回 HTML 做结构计数与禁止片段检查的容器
PROBE = {
    "index.html": ["mapBar", "mapMatrix", "mapDetail"],
    "subjects/index.html": ["facSections"],
    "subjects/map.html": ["facTable"],
    "subjects/subject.html": ["content"],
    "math/kb.html": ["sumHost", "glossTbl", "thmTbl", "pgHost"],
    "math/modern.html": ["layerHost"],
}
# 结构计数断言：容器 → [(用于计数的片段, 期望个数)]
# 期望个数可为 int（静态）或 str（动态表达式名，由 data_counts() 在数据层实测得出，
# 例："dyn:glossRows"）。**凡是随内容增删而变的数字一律用动态**——
# 硬编码魔法数会在铺开新章节时静默失效（R15·B 教训）。
COUNTS = {
    "index.html": [
        ("mapBar", 'class="map-chip"', 10),    # 全部 + 9 门类
        ("mapMatrix", 'class="map-row"', 9),   # 9 扇门类
        ("mapMatrix", 'data-id="', 35),        # 35 个学科（每个恰好一块瓦片；不含 map-tiles 容器）
        ("mapMatrix", 'data-kind="fac"', 9),   # 9 个门类入口
        ("mapMatrix", 'title="', 35),          # 每块瓦片一个 tooltip
        ("mapBar", 'style="background:var(--', 9),  # 9 个门类圆点颜色拼接正确（多一层 -- 会变 0）
    ],
    # 知识库页：层概览卡 5 层 + 合计 1 张；进度行 = 知识树分支总数；术语表/定理表须有大表。
    # 以下四项计数**全部从数据层动态实测**（见 data_counts()）：
    #   术语表行 = def 型知识点数 + 有章节的分支数（每个分支一行 <th colspan> 组头）
    #   定理总索引行 = 陈述型（thm/prop/lem/cor）知识点总数
    #   进度行 = 知识树全部分支数
    # 这样新铺开章节时无需改测试（曾因写死 123/218 而在 L2 铺开后失效）。
    "math/kb.html": [
        ("sumHost", 'class="lay-card"', 6),                    # 5 层卡 + 1 张合计卡（层数固定）
        ("pgHost", 'class="pg-row"', "dyn:treeBranches"),       # 分支总数
        ("glossTbl", "<tr", "dyn:glossRows"),                   # def 数 + 有章节分支数
        ("thmTbl", "<tr", "dyn:stmtKps"),                       # 陈述型知识点总数
    ],
    # 现代数学卷：分支块数 = 知识树分支总数（分支卡 id="b-<分支id>"）
    "math/modern.html": [
        ("layerHost", 'id="b-', "dyn:treeBranches"),
    ],
}
# 禁止出现的片段（期望个数 0）。专抓「静默失效」类缺陷：
# 这类缺陷不报错、不影响计数，只在渲染时才看得见。
FORBID = {
    "index.html": [
        ("mapBar", "var(----", "CSS 变量拼接多了一层 --（颜色会静默失效）"),
        ("mapBar", 'style=""', "空的 style 属性"),
        ("mapMatrix", 'title=""', "空的 title 属性"),
        ("mapMatrix", '" >', "标签内多余空格（属性拼接断裂的典型症状）"),
        ("mapDetail", "undefined", "详情面板出现 undefined（字段名写错）"),
    ],
    "subjects/subject.html": [("content", ">undefined<", "渲染出 undefined")],
    "subjects/index.html":   [("facSections", "undefined", "渲染出 undefined")],
    "subjects/map.html":     [("facTable", "undefined", "渲染出 undefined")],
}

RUNNER = r"""
const fs = require('fs'), vm = require('vm');

function El(id){ this.id=id; this._html=""; this.textContent=""; this._attr={}; this.children=[]; }
Object.defineProperty(El.prototype, "innerHTML", {
  get(){ return this._html; }, set(v){ this._html=String(v); }
});
El.prototype.classList = { add(){}, remove(){}, toggle(){}, contains(){ return false; } };
El.prototype.setAttribute = function(k,v){ this._attr[k]=String(v); };
El.prototype.getAttribute = function(k){ return this._attr[k] !== undefined ? this._attr[k] : null; };
El.prototype.removeAttribute = function(k){ delete this._attr[k]; };
El.prototype.hasAttribute = function(k){ return this._attr[k] !== undefined; };
El.prototype.appendChild = function(c){ this.children.push(c); return c; };
El.prototype.insertBefore = function(c){ this.children.push(c); return c; };
El.prototype.removeChild = function(c){ return c; };
El.prototype.addEventListener = function(){};
El.prototype.removeEventListener = function(){};
El.prototype.setAttributeNS = function(){};
/* 真实 DOM 元素拥有的属性，桩也须提供，否则「合法写法」在桩里反而报错。
   注意：style 必须是**对象**（可写属性），parentNode 不能为 undefined
   （脚本里 `if (old) old.parentNode.removeChild(old)` 是合法防御式写法）。 */
El.prototype.style = {};
El.prototype.hidden = false;
El.prototype.dataset = {};
El.prototype.parentNode = { removeChild: function(){ return null; } };
El.prototype.firstChild = null;
El.prototype.innerHTML = "";
El.prototype.insertAdjacentHTML = function(pos, html){ this._html += String(html || ""); };
El.prototype.closest = function(){ return new El("closest"); };
El.prototype.focus = function(){};
El.prototype.blur = function(){};
El.prototype.getBoundingClientRect = function(){ return { top:0, left:0, width:0, height:0, right:0, bottom:0 }; };
El.prototype.scrollIntoView = function(){};
// querySelector/All 返回桩，避免脚本在 null 上取属性。
// 关键：若选择器里含 #id（如 "#glossTbl tbody"），必须解析到**同一个** id 节点，
// 否则脚本把行写进一个临时桩，而探针从 id 节点取回 0 行 —— 会产生假阴性。
const ids = IDS_PLACEHOLDER;
const nodes = {};
ids.forEach(i => nodes[i] = new El(i));
function nodeFor(id){ return nodes[id] || (nodes[id] = new El(id)); }
function idInSelector(sel){
  const m = String(sel || "").match(/#([A-Za-z_][\w-]*)/);
  return m ? m[1] : null;
}
El.prototype.querySelector = function(sel){
  const id = idInSelector(sel);
  return id ? nodeFor(id) : new El("qs");
};
El.prototype.querySelectorAll = function(){
  /* 返回空集：本工程的内联脚本对 querySelectorAll 只做遍历/计数，
     真实的「批量元素」断言由 browser_test.js 在真浏览器里完成。 */
  return [];
};

const document = {
  title: "",
  getElementById(id){ return nodeFor(id); },
  /* 同 El.prototype.querySelector：含 #id 的选择器解析到同一节点，
     使 "#glossTbl tbody" 这类写法写入的内容能被探针从 glossTbl 取回。 */
  querySelector(sel){ const id = idInSelector(sel); return id ? nodeFor(id) : new El("qs"); },
  querySelectorAll(){ return []; },
  addEventListener(){},
  removeEventListener(){},
  createElement(){ return new El("tmp"); },
  createTextNode(t){ var e = new El("text"); e.textContent = String(t); return e; },
  documentElement: new El("html"),
  head: new El("head"),
  body: new El("body")
};
const location = { pathname: PAGE_PLACEHOLDER, search: "", hash: "", href: "" };
const window = { addEventListener(){}, matchMedia(){ return { matches:false, addListener(){}, addEventListener(){} }; }, localStorage:{ getItem(){return null;}, setItem(){}, removeItem(){} } };
const URLSearchParams = class { constructor(){} get(){ return null; } };

const sandbox = { document, window, location, URLSearchParams, console, setTimeout, clearTimeout, Math, JSON, String, Number, Array, Object, RegExp, Date, parseFloat, parseInt, isNaN, encodeURIComponent, decodeURIComponent };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const f of FILES_PLACEHOLDER) {
  try { vm.runInContext(fs.readFileSync(f, "utf8"), sandbox, { filename: f }); }
  catch (e) { console.log(JSON.stringify({ error: "加载 " + f + " 失败: " + e.message })); process.exit(2); }
}
vm.runInContext(INLINE_PLACEHOLDER, sandbox, { filename: "page-inline.js" });

const lens = {};
Object.keys(nodes).forEach(k => { lens[k] = nodes[k]._html.length; });
const hosts = HOSTS_PLACEHOLDER;
const probe = {};
PROBELIST_TOKEN.forEach(k => { probe[k] = nodes[k] ? nodes[k]._html : ""; });
console.log(JSON.stringify({ title: document.title, lens: lens, hosts: hosts, probe: probe }));
"""


def pages():
    out = []
    for root, dirs, files in os.walk(KB):
        dirs[:] = [d for d in dirs if d not in (".git", "node_modules", "tools")]
        for f in files:
            if f.endswith(".html"):
                out.append(os.path.join(root, f))
    return sorted(out)


def data_counts():
    """在数据层实测结构计数，供 COUNTS 里的 "dyn:<key>" 使用。

    为什么需要它：站点内容在持续铺开（数学 65 个分支逐支升级为完整章节），
    任何写死的数字都会在下一次铺开后**静默失效**——测试仍报绿，实际断言已无意义。
    故凡随内容增删而变的计数一律在此实测。

    返回 {} 表示数据层不可用；调用方对缺失的 key 跳过断言（打印原因），不误报失败。
    """
    js = r'''
const fs = require("fs"), vm = require("vm"), path = require("path");
const DATA = path.join(process.cwd(), "assets", "data");
const ctx = { window: {}, console };
vm.createContext(ctx);
fs.readdirSync(DATA).filter(f => /^math-(tree|chapters).*\.js$/.test(f)).forEach(f => {
  try { vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), ctx, { filename: f }); } catch (e) {}
});
const CH = ctx.window.MATH_CHAPTERS || {};
const TREE = ctx.window.MATH_TREE || {};
const STMT = { thm: 1, prop: 1, lem: 1, cor: 1 };
let treeBranches = 0, defs = 0, stmts = 0, chN = 0;
((TREE.layers) || []).forEach(L => { treeBranches += (L.branches || []).length; });
Object.keys(CH).forEach(id => {
  const c = CH[id]; if (!c || !c.subs) return;
  chN++;
  c.subs.forEach(s => (s.kps || []).forEach(k => {
    if (k.kind === "def") defs++;
    if (STMT[k.kind]) stmts++;
  }));
});
/* 术语表：每个 def 型知识点一行 + 每个「有章节的分支」一个组头行 */
console.log(JSON.stringify({ treeBranches: treeBranches, glossRows: defs + chN, stmtKps: stmts, chapters: chN, defs: defs }));
'''
    tmp = os.path.join(tempfile.gettempdir(), "_kb_data_counts.js")
    try:
        io.open(tmp, "w", encoding="utf-8").write(js)
        p = subprocess.run([NODE, tmp], cwd=KB, capture_output=True, text=True, encoding="utf-8")
        return json.loads(p.stdout.strip().splitlines()[-1])
    except Exception:
        return {}
    finally:
        try: os.remove(tmp)
        except OSError: pass


DYN = data_counts()
if DYN:
    print("[数据层实测] 分支总数=%d ｜ 有章节分支=%d ｜ 定义型=%d ｜ 陈述型=%d "
          "（术语表期望行=%d）\n"
          % (DYN["treeBranches"], DYN["chapters"], DYN["defs"], DYN["stmtKps"], DYN["glossRows"]))
else:
    print("[数据层实测] 不可用——动态计数断言将跳过（静态断言仍执行）\n")


targets = sys.argv[1:] or [os.path.relpath(p, KB).replace("\\", "/") for p in pages()]
fails = []

for rel in targets:
    fp = os.path.join(KB, rel)
    if not os.path.exists(fp):
        fails.append((rel, "MISSING", "")); continue
    h = io.open(fp, encoding="utf-8").read()
    inline_list = re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', h, re.S)
    if not inline_list:
        print("%-34s 无内联脚本，跳过" % rel); continue
    inline = inline_list[-1]
    # 按顺序取本页引用的脚本（仅本地）
    srcs = [s for s in re.findall(r'<script[^>]*\bsrc="([^"]+)"', h)
            if not re.match(r"^(https?:|data:|//)", s)]
    d = os.path.dirname(fp)
    files = [os.path.relpath(os.path.normpath(os.path.join(d, s.split("?")[0])), KB).replace("\\", "/")
             for s in srcs]
    ids = sorted(set(re.findall(r'\sid="([^"]+)"', h)) | set(HOST_CANDIDATES))

    js = (RUNNER
          .replace("IDS_PLACEHOLDER", json.dumps(ids))
          .replace("PAGE_PLACEHOLDER", json.dumps("/knowledge-base/" + rel))
          .replace("FILES_PLACEHOLDER", json.dumps(files))
          .replace("HOSTS_PLACEHOLDER", json.dumps(HOST_CANDIDATES))
          .replace("PROBELIST_TOKEN", json.dumps(PROBE.get(rel, [])))
          .replace("INLINE_PLACEHOLDER", json.dumps(inline)))
    # 内联脚本可能很大，写临时文件执行（避免 Windows 命令行长度上限）。
    # 必须写系统临时目录：写进项目目录会在脚本异常退出时留下 *_smoke_page.js，
    # 污染 verify.py 的「JS 文件数」统计，制造难以追查的计数漂移。
    tmp = os.path.join(tempfile.gettempdir(), "_kb_smoke_page.js")
    io.open(tmp, "w", encoding="utf-8").write(js)
    try:
        p = subprocess.run([NODE, tmp], cwd=KB, capture_output=True, text=True, encoding="utf-8")
    finally:
        try: os.remove(tmp)
        except OSError: pass
    if p.returncode != 0:
        fails.append((rel, "RUNTIME", (p.stderr or "")[:300]))
        print("%-34s 运行时错误" % rel)
        continue
    try:
        o = json.loads(p.stdout.strip().splitlines()[-1])
    except Exception:
        fails.append((rel, "PARSE", p.stdout[:200])); continue
    if o.get("error"):
        fails.append((rel, "LOAD", o["error"])); print("%-34s %s" % (rel, o["error"])); continue

    # 仅当内联脚本确实写入 innerHTML 时，才要求容器产出内容
    dynamic = ".innerHTML" in inline
    lens = o["lens"]
    probe = o.get("probe", {})

    # ---- 结构计数断言 ----
    counted = COUNTS.get(rel, [])
    for hid, frag, want in counted:
        # 动态期望值：形如 "dyn:<key>"，由 data_counts() 在数据层实测得出。
        # 数据层不可用时降级为「跳过该断言」而非误报失败（并打印原因）。
        if isinstance(want, str) and want.startswith("dyn:"):
            key = want[4:]
            if key not in DYN:
                print("      %-12s %-24s 跳过（动态期望 %s 不可得）" % (hid, frag, key))
                continue
            want = DYN[key]
        got = probe.get(hid, "").count(frag)
        flag = "OK" if got == want else "✗ 期望 %d" % want
        print("      %-12s %-24s 实际 %-4d %s" % (hid, frag, got, flag))
        if got != want:
            fails.append((rel, "COUNT", "%s 中 %s = %d，期望 %d" % (hid, frag, got, want)))

    # ---- 禁止片段断言（抓「静默失效」）----
    for hid, frag, why in FORBID.get(rel, []):
        got = probe.get(hid, "").count(frag)
        if got:
            print("      %-12s %-24s 出现 %-4d ✗ %s" % (hid, frag, got, why))
            fails.append((rel, "FORBIDDEN", "%s 中出现 %r ×%d：%s" % (hid, frag, got, why)))

    # ---- 必需容器断言 ----
    req = REQUIRE.get(rel)
    if req:
        empty = [k for k in req if lens.get(k, 0) < 1]
        print("%-34s %-14s %-6d %s"
              % (rel, "必需容器", len(req), "全部非空" if not empty else "空容器: " + ",".join(empty)))
        if empty:
            fails.append((rel, "EMPTY-HOST", ",".join(empty)))
        continue

    host_best = max([(lens.get(k, 0), k) for k in o["hosts"]] + [(0, "")])
    ok = (host_best[0] > 500) if dynamic else True
    print("%-34s title=%-22s %-14s %-6d %s"
          % (rel, (o["title"] or "(静态)")[:22], host_best[1] or "-", host_best[0],
             "动态" if dynamic else "静态"))
    if not ok:
        fails.append((rel, "EMPTY", json.dumps(lens, ensure_ascii=False)[:220]))

print("\n================ RESULT ================")
print("pages tested:", len(targets), "| failures:", len(fails))
for f in fails: print("  FAIL", f)
sys.exit(0 if not fails else 1)
