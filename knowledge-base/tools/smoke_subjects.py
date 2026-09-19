# -*- coding: utf-8 -*-
"""渲染冒烟测试：在最小 DOM 桩下真实执行 subject.html 的内联脚本，
覆盖全部 35 个学科，验证：
  · 容器均产出内容（content 非空、side 非空）
  · 经典文献章节被渲染，且含原文/译解/为什么重要
  · 每个学科都能解析出所属门类（fac-<id> 链接）
  · 声明 spoke 的学科（math）渲染出「深度专卷」横幅与卷卡
"""
import io, re, json, subprocess, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, os.pardir))
KB = ROOT
NODE = "C:/Users/pc/.workbuddy/binaries/node/versions/22.22.2-3/node.exe"
html = io.open(os.path.join(KB, "subjects/subject.html"), encoding="utf-8").read()
inline = re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', html, re.S)[-1]

# 与页面 <script src> 保持一致的加载顺序
DATA = ["assets/data/kb-index.js", "assets/data/faculties.js", "assets/data/subjects.js",
        "assets/data/classics.js", "assets/data/deep-physics.js",
        "assets/data/deep-cs.js", "assets/data/subject-art.js", "assets/js/kb.js"]

runner = r"""
const fs = require('fs'), vm = require('vm');

function El(id){ this.id=id; this._html=""; this.textContent=""; this._cls=new Set(); this._attr={}; this.children=[]; }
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
El.prototype.querySelector = function(){ return null; };
El.prototype.querySelectorAll = function(){ return []; };

const nodes = {};
["heroEyebrow","heroTitle","heroLede","heroMeta","side","content"].forEach(i=>nodes[i]=new El(i));

const document = {
  title: "",
  getElementById(id){ return nodes[id] || (nodes[id]=new El(id)); },
  querySelector(){ return null; },
  querySelectorAll(){ return []; },
  addEventListener(){},
  removeEventListener(){},
  createElement(){ return new El("tmp"); },
  createTextNode(t){ var e=new El("text"); e.textContent=String(t); return e; },
  documentElement: new El("html"),
  head: new El("head"),
  body: new El("body")
};
const location = { pathname: "/knowledge-base/subjects/subject.html", search: "", hash: "", href: "" };
const window = { addEventListener(){}, matchMedia(){ return { matches:false, addListener(){}, addEventListener(){} }; }, localStorage:{ getItem(){return null;}, setItem(){}, removeItem(){} } };
const URLSearchParams = class { constructor(){ } get(){ return ID_PLACEHOLDER; } };

const sandbox = { document, window, location, URLSearchParams, console, setTimeout, Math, JSON, String, Array, Object, RegExp, Date };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const f of FILES_PLACEHOLDER) {
  vm.runInContext(fs.readFileSync(f, "utf8"), sandbox, { filename: f });
}
vm.runInContext(INLINE_PLACEHOLDER, sandbox, { filename: "subject-inline.js" });

const c = nodes.content.innerHTML, s = nodes.side.innerHTML;
console.log(JSON.stringify({
  title: document.title,
  contentLen: c.length,
  sideLen: s.length,
  hasClassics: c.includes('id="s-classics"'),
  hasOrig: c.includes('class="orig"'),
  hasTr: c.includes('class="tr"'),
  hasWhy: c.includes('为什么重要'),
  hasFacLink: /index\.html#fac-[a-z0-9-]+/.test(s),
  hasVolBanner: c.includes('vol-banner'),
  volCards: (c.match(/class="card pad-sm vol-card"/g) || []).length,
  secCount: (c.match(/<section class="sec"/g) || []).length
}));
"""

# 全部学科 id（从数据层读取，保证与数据同步）
def subject_ids():
    js = ("global.window={};"
          "require('./assets/data/subjects.js');"
          "console.log(JSON.stringify(global.window.SUBJECTS.map(s=>s.id)));")
    p = subprocess.run([NODE, "-e", js], cwd=KB, capture_output=True, text=True, encoding="utf-8")
    return json.loads(p.stdout.strip().splitlines()[-1])

def spoke_ids():
    js = ("global.window={};"
          "require('./assets/data/subjects.js');"
          "console.log(JSON.stringify(global.window.SUBJECTS.filter(s=>s.spoke).map(s=>s.id)));")
    p = subprocess.run([NODE, "-e", js], cwd=KB, capture_output=True, text=True, encoding="utf-8")
    return json.loads(p.stdout.strip().splitlines()[-1])

ids = subject_ids()
spokes = set(spoke_ids())
fails = []

for sid in ids:
    js = (runner
          .replace("ID_PLACEHOLDER", json.dumps(sid))
          .replace("FILES_PLACEHOLDER", json.dumps(DATA))
          .replace("INLINE_PLACEHOLDER", json.dumps(inline)))
    p = subprocess.run([NODE, "-e", js], cwd=KB, capture_output=True, text=True, encoding="utf-8")
    if p.returncode != 0:
        fails.append((sid, "RUNTIME ERROR", (p.stderr or "")[:400]))
        print("%-14s 运行时错误" % sid); continue
    try:
        d = json.loads(p.stdout.strip().splitlines()[-1])
    except Exception:
        fails.append((sid, "PARSE", p.stdout[:300])); continue

    ok = (d["contentLen"] > 2000 and d["sideLen"] > 100 and d["hasClassics"]
          and d["hasOrig"] and d["hasTr"] and d["hasWhy"] and d["hasFacLink"])
    # 专卷学科额外要求横幅 + 5 张卷卡
    if sid in spokes:
        ok = ok and d["hasVolBanner"] and d["volCards"] >= 5
    print("%-14s content=%-7d side=%-5d sec=%-3d classics=%-5s tr=%-5s fac=%-5s vol=%-2d %s"
          % (sid, d["contentLen"], d["sideLen"], d["secCount"], d["hasClassics"],
             d["hasTr"], d["hasFacLink"], d["volCards"], "SPOKE" if sid in spokes else ""))
    if not ok:
        fails.append((sid, "INCOMPLETE", json.dumps(d, ensure_ascii=False)[:300]))

print("\n================ RESULT ================")
print("subjects tested:", len(ids), "| spoke subjects:", len(spokes), "| failures:", len(fails))
for f in fails: print("  FAIL", f)
sys.exit(0 if not fails else 1)
