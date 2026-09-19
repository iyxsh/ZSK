# -*- coding: utf-8 -*-
"""学科知识库 · 全站综合验收（常驻回归脚本）

用法：  python tools/verify.py
退出码 0 表示全部通过；非 0 时逐项打印问题。

原始说明：全站综合验收
检查项：
  1 全部 JS 语法（node --check）
  2 全部 HTML 本地链接与页内锚点
  3 内联 SVG 是否合法 XML
  4 HTML 标签配平
  5 关键内容存在性
  6 数据完整性（35 学科 / 9 门类 / 经典文献 / spoke 专卷）
  7 JS↔CSS 契约（动态状态必须有 CSS 承接）+ JS 事件接线
  8 目录统计
"""
import io, os, re, sys, subprocess, json
import xml.etree.ElementTree as ET

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, os.pardir))
KB = ROOT
NODE = "C:/Users/pc/.workbuddy/binaries/node/versions/22.22.2-3/node.exe"
problems = []
stats = {}


def walk(ext):
    out = []
    for root, dirs, files in os.walk(KB):
        dirs[:] = [d for d in dirs if d not in (".git", "node_modules")]
        for f in files:
            if f.endswith(ext):
                out.append(os.path.join(root, f))
    return sorted(out)


htmls = walk(".html")
jss = walk(".js")

# ---------- 1 JS 语法 ----------
js_bad = []
for f in jss:
    p = subprocess.run([NODE, "--check", f], capture_output=True, text=True, encoding="utf-8")
    if p.returncode != 0:
        js_bad.append((f, (p.stderr or "")[:200]))
print("[1] JS 语法：检查 %d 个文件，失败 %d" % (len(jss), len(js_bad)))
for f, e in js_bad:
    problems.append(("JS-SYNTAX", f, e))

# ---------- 2 链接与锚点 ----------
# 收集所有 html 的 id 集合（用于跨页锚点校验）
idmap = {}
for f in htmls:
    h = io.open(f, encoding="utf-8").read()
    idmap[os.path.relpath(f, KB).replace("\\", "/")] = set(re.findall(r'\sid="([^"]+)"', h))

# 动态生成的 id（由 JS 注入）白名单：s-classics / layer-* / b-* / fac-* 等
DYNAMIC = re.compile(r"^(s-classics|layer-L\d|b-[a-z0-9-]+|s-[a-z]+|fac-[a-z0-9-]+)$")

link_checked = link_bad = anchor_checked = anchor_bad = 0
for f in htmls:
    h = io.open(f, encoding="utf-8").read()
    d = os.path.dirname(f)
    rel = os.path.relpath(f, KB).replace("\\", "/")
    for m in re.finditer(r'(?:href|src)="([^"]+)"', h):
        u = m.group(1)
        if re.match(r"^(https?:|mailto:|data:|javascript:)", u):
            continue
        # 页面内 JS 拼接出的动态 URL（如 'index.html#fac-' + FAC.id + ''）不计入静态校验
        if "' +" in u or '" +' in u or "${" in u:
            continue
        clean, _, frag = u.partition("#")
        if clean:
            tgt = os.path.normpath(os.path.join(d, clean.split("?")[0]))
            link_checked += 1
            if not os.path.exists(tgt):
                link_bad += 1
                problems.append(("LINK", rel, u))
            if frag:
                # 目标文件的 id 集合
                trel = os.path.relpath(tgt, KB).replace("\\", "/")
                ids = idmap.get(trel)
                if ids is not None and frag not in ids:
                    # 可能是 JS 动态生成
                    if not DYNAMIC.match(frag):
                        anchor_bad += 1
                        problems.append(("ANCHOR", rel, u))
        elif frag:
            anchor_checked += 1
            if frag not in idmap[rel] and not DYNAMIC.match(frag):
                # 同页锚点也需排除动态
                anchor_bad += 1
                problems.append(("ANCHOR-SAME", rel, "#" + frag))
    # 同页 href="#x"
    for m in re.finditer(r'href="#([^"]+)"', h):
        frag = m.group(1)
        anchor_checked += 1
        if frag not in idmap[rel] and not DYNAMIC.match(frag):
            anchor_bad += 1
            problems.append(("ANCHOR-SAME", rel, "#" + frag))

print("[2] 本地链接：检查 %d，缺失 %d ｜ 锚点：检查 %d，可疑 %d"
      % (link_checked, link_bad, anchor_checked, anchor_bad))

# ---------- 3 SVG XML ----------
svg_total = svg_bad = 0
for f in htmls:
    h = io.open(f, encoding="utf-8").read()
    for m in re.finditer(r"<svg\b.*?</svg>", h, re.S):
        svg_total += 1
        frag = m.group(0)
        # 补 SVG 命名空间后解析
        if "xmlns=" not in frag.split(">", 1)[0]:
            frag = frag.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"', 1)
        try:
            ET.fromstring(frag)
        except Exception as e:
            svg_bad += 1
            problems.append(("SVG", os.path.relpath(f, KB), str(e)[:160]))
print("[3] 内联 SVG：共 %d 个，非法 %d" % (svg_total, svg_bad))

# ---------- 4 标签配平 ----------
# 仅在「真实标记区」计数：先剥离 <script>/<style> 的**内容**（保留标签本身），
# 以及 HTML 注释 <!-- ... -->。理由：脚本里的字符串模板与注释中的示例标签
# （如白名单说明 "<code>/<b>/<sup> 等"、锚点格式 "#kp-<分支>-<序号>"）
# 不是文档标记，计进去只会产生假阳性。
VOID = {"br", "hr", "img", "input", "meta", "link", "area", "base", "col",
        "embed", "source", "track", "wbr", "path", "rect", "circle", "line",
        "polyline", "polygon", "ellipse", "stop", "use", "text"}


def markup_only(h):
    """剥离 script/style 内容与 HTML 注释，只保留真实标记。"""
    h = re.sub(r"(<script\b[^>]*>)[\s\S]*?(</script\s*>)", r"\1\2", h, flags=re.I)
    h = re.sub(r"(<style\b[^>]*>)[\s\S]*?(</style\s*>)", r"\1\2", h, flags=re.I)
    h = re.sub(r"<!--[\s\S]*?-->", "", h)
    return h


bal_bad = []
for f in htmls:
    h = markup_only(io.open(f, encoding="utf-8").read())
    rel = os.path.relpath(f, KB).replace("\\", "/")
    counts = {}
    for m in re.finditer(r"<(\w+)([\s/>])", h):
        t = m.group(1).lower()
        counts.setdefault(t, [0, 0])[0] += 1
    for m in re.finditer(r"</(\w+)\s*>", h):
        t = m.group(1).lower()
        counts.setdefault(t, [0, 0])[1] += 1
    for t, (o, c) in counts.items():
        if t in VOID:
            continue
        if o != c:
            bal_bad.append((rel, t, o, c))
            problems.append(("BALANCE", rel, "%s open=%d close=%d" % (t, o, c)))
print("[4] 标签配平：异常 %d 项" % len(bal_bad))

# ---------- 5 关键内容 ----------
KEYS = {
    "math/classical.html": ["割之弥细", "物不知数", "大衍总数术", "开方作法本源", "阅全文"],
    "math/classical-texts.html": ["自序", "圆田术注", "望海岛", "雉兔同笼", "三人同行七十稀", "欲求超胜"],
    "math/modern.html": ["五层知识体系", "依赖关系图", "统一主题", "MSC2020"],
    "math/open-problems.html": ["千禧年", "希尔伯特", "兰道"],
    "subjects/subject.html": ["s-classics", "要义", "原文", "spoke"],
    "subjects/index.html": ["经典文献", "九大门类"],
    "subjects/map.html": ["门类", "跨学科", "学习路径"],
    "index.html": ["九大门类", "全部学科", "深度专卷", "学科版图", "mapBar", "mapMatrix", "mapDetail", "map-flow"],
}
missing = []
for rel, ks in KEYS.items():
    h = io.open(os.path.join(KB, rel), encoding="utf-8").read()
    for k in ks:
        if k not in h:
            missing.append((rel, k))
            problems.append(("CONTENT", rel, k))
print("[5] 关键内容：缺失 %d 项" % len(missing))
for m in missing:
    print("     -", m)

# ---------- 6 数据完整性 ----------
# 调用常驻数据自检脚本，校验 35 学科 / 9 门类 / 经典文献 / spoke / 字段齐备
import subprocess as _sp
_dc = os.path.join(HERE, "check_data.js")
if os.path.exists(_dc):
    _p = _sp.run([NODE, _dc, "--json"], capture_output=True, text=True, encoding="utf-8")
    try:
        _j = json.loads((_p.stdout or "").strip().splitlines()[-1])
        _info = _j.get("info", {})
        print("[6] 数据完整性：SUBJECTS=%s FACULTIES=%s CLASSICS=%s(orig %s/gist %s) ｜ 问题 %d"
              % (_info.get("subjects"), _info.get("faculties"), _info.get("classicsEntries"),
                 _info.get("classicsOrig"), _info.get("classicsGist"), len(_j.get("errors", []))))
        # 期望值锚定：R3 基线
        EXPECT = {"subjects": 35, "faculties": 9}
        for k, v in EXPECT.items():
            if _info.get(k) != v:
                problems.append(("DATA-COUNT", k, "期望 %s 实得 %s" % (v, _info.get(k))))
        for e in _j.get("errors", []):
            problems.append(("DATA", e.split(":")[0], e))
    except Exception as ex:
        problems.append(("DATA-RUN", "check_data.js", str(ex)[:160]))
        print("[6] 数据完整性：脚本执行异常")
else:
    problems.append(("DATA-RUN", "check_data.js", "脚本缺失"))

# ---------- 7 JS ↔ CSS 契约 ----------
# JS 动态写入的属性/类，必须有 CSS 规则承接；否则交互会「无报错地失效」。
css_path = os.path.join(KB, "assets", "css", "kb.css")
css = io.open(css_path, encoding="utf-8").read()
CONTRACT = [
    ('.map-matrix[data-focus] .map-row', 'index.html 版图聚焦：压暗非当前门类'),
    ('.map-row.is-on',                   'index.html 版图聚焦：当前门类整行复原'),
    ('.map-chip[aria-pressed="true"]',   'index.html 门类筛选条选中态'),
    ('.map-tile',                        'index.html 学科瓦片'),
    ('.map-fac',                         'index.html 门类行入口'),
    ('.map-detail',                      'index.html 联动详情面板'),
    ('.vol-banner',                      'subject.html 深度专卷横幅'),
    ('a.vol-card',                       'subject.html 专卷卷卡'),
]
css_missing = [c for c, _ in CONTRACT if c not in css]
print("[7] JS↔CSS 契约：检查 %d 条，缺 CSS 规则 %d" % (len(CONTRACT), len(css_missing)))
for c in css_missing:
    problems.append(("CSS-CONTRACT", "assets/css/kb.css", c))

# JS 侧事件接线：交互版图的事件注册与状态写入必须都在
idx_src = io.open(os.path.join(KB, "index.html"), encoding="utf-8").read()
WIRING = [
    ('bar.addEventListener("click"',        '门类筛选条点击'),
    ('matrix.addEventListener("mouseover"', '瓦片悬停联动'),
    ('matrix.addEventListener("focusin"',   '键盘焦点联动'),
    ('matrix.addEventListener("mouseleave"','移出复原'),
    ('setAttribute("data-focus"',           '写入聚焦状态'),
    ('removeAttribute("data-focus")',       '清除聚焦状态'),
    ('applyFocus(',                         '聚焦应用函数'),
    ('aria-pressed',                        '无障碍选中态'),
]
wire_missing = [w for w, _ in WIRING if w not in idx_src]
print("    JS 事件接线：检查 %d 项，缺失 %d" % (len(WIRING), len(wire_missing)))
for w in wire_missing:
    problems.append(("JS-WIRING", "index.html", w))

# ---------- 8 统计 ----------
print("\n[8] 目录统计")
for label, pat in [("HTML", ".html"), ("JS", ".js"), ("CSS", ".css"), ("MD", ".md"), ("PY", ".py")]:
    fs = walk(pat)
    total = sum(os.path.getsize(x) for x in fs)
    print("    %-5s %2d 个  %8.1f KB" % (label, len(fs), total / 1024.0))
size = 0
for root, dirs, files in os.walk(KB):
    for f in files:
        size += os.path.getsize(os.path.join(root, f))
print("    合计  %.1f KB" % (size / 1024.0))

# ---------- 临时文件残留（本项目约定：临时文件一律以 _ 前缀命名，且不得留在仓库内） ----------
# 注意：__init__.py 之类的 dunder 名是合法包标记，不算临时文件。
stray = []
for root, dirs, files in os.walk(KB):
    dirs[:] = [d for d in dirs if d not in (".git", "node_modules")]
    for f in files:
        if f.startswith("_") and not f.startswith("__"):
            stray.append(os.path.relpath(os.path.join(root, f), KB).replace("\\", "/"))
if stray:
    print("    临时文件残留：%d 个" % len(stray))
    for s in stray:
        print("      -", s)
        problems.append(("STRAY-TEMP", s, "临时文件未清理"))
else:
    print("    临时文件残留：0")

print("\n================ 验收结论 ================")
print("存在问题：%d" % len(problems))
for p in problems[:40]:
    print("  ", p)
sys.exit(0 if not problems else 1)
