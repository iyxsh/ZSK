#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
生成 math/classical-texts.html —— 「中国数学原典全文」卷

设计原则
--------
1. 原文是主角：每部文献按「书志 → 原文 → 训诂 → 全译 → 数学解」五段式呈现。
2. 原文逐字照录、分段独立，不做删节；出处与版本随段标注。
3. 数据与呈现分离：新增文献只需在 texts/ 下追加一条 dict，再重跑本脚本。
4. 输出为纯静态 HTML，零外部依赖，可直接双击打开、可打印、可 Ctrl+F 全文检索。

用法
----
    python tools/gen_texts.py
"""
import html
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, os.pardir))
sys.path.insert(0, HERE)

from texts import WORKS, VERSION_NOTE  # noqa: E402

OUT = os.path.join(ROOT, "math", "classical-texts.html")

TITLE = "中国数学原典全文 | 学科知识库"
DESC = ("《周髀算经》《九章算术》《孙子算经》《张丘建算经》《海岛算经》刘徽注、"
        "《缉古算经》《数书九章》《测圆海镜》《四元玉鉴》《算法统宗》等中国数学原典原文全文，"
        "逐段附难字训诂、白话全译与数学解读。")


# --------------------------------------------------------------------------
# 行内标记：[[专名]] → 朱砂点线；{{数学}} → 等宽；其余转义
# --------------------------------------------------------------------------
def inline(text):
    text = html.escape(text, quote=False)
    text = re.sub(r"\[\[(.+?)\]\]", r'<em class="k">\1</em>', text)
    text = re.sub(r"\{\{(.+?)\}\}", r'<em class="n">\1</em>', text)
    return text


def paras(items):
    return "\n".join("      <p>%s</p>" % inline(x) for x in items)


def render_work(w, idx):
    o = []
    o.append('    <article class="tx-work" id="%s">' % w["id"])
    o.append("      <h2>%s<span class=\"dyn\">%s</span></h2>" % (html.escape(w["title"]), html.escape(w["dyn"])))

    # 书志
    meta = w.get("meta") or []
    if meta:
        o.append('      <div class="tx-meta">')
        for k, v in meta:
            o.append("        <dl><dt>%s</dt><dd>%s</dd></dl>" % (html.escape(k), inline(v)))
        o.append("      </div>")

    if w.get("lede"):
        o.append('      <p class="sub" style="font-size:var(--fs-base);line-height:1.9">%s</p>' % inline(w["lede"]))

    if w.get("toc_note"):
        o.append('      <div class="note">%s</div>' % inline(w["toc_note"]))

    # 分段
    for bi, b in enumerate(w["blocks"], 1):
        o.append('      <section class="tx-block" id="%s-%02d">' % (w["id"], bi))
        head = "        <h3>%s" % inline(b["head"])
        if b.get("chap"):
            head += '<span class="chap">%s</span>' % html.escape(b["chap"])
        head += "</h3>"
        o.append(head)

        # 原文
        o.append('        <div class="orig">')
        if b.get("src"):
            o.append('          <span class="src-mark">%s</span>' % inline(b["src"]))
        for p in b["orig"]:
            o.append("          <p>%s</p>" % inline(p))
        o.append("        </div>")

        # 训诂
        if b.get("gloss"):
            o.append('        <div class="gloss">')
            o.append('          <span class="t">难字训诂</span>')
            o.append("          <dl>")
            for k, v in b["gloss"]:
                o.append("            <dt>%s</dt><dd>%s</dd>" % (html.escape(k), inline(v)))
            o.append("          </dl>")
            o.append("        </div>")

        # 译文
        if b.get("tr"):
            o.append('        <div class="tr">')
            o.append('          <span class="lbl">白 话</span>')
            for p in b["tr"]:
                o.append("          <p>%s</p>" % inline(p))
            o.append("        </div>")

        # 数学解（允许内部 HTML）
        if b.get("math"):
            o.append('        <div class="mathnote">')
            o.append('          <span class="lbl">数学解读</span>')
            o.append("          " + b["math"])
            o.append("        </div>")

        if b.get("edition"):
            o.append('        <div class="edition"><b>版本：</b>%s</div>' % inline(b["edition"]))

        o.append("      </section>")

    if w.get("tail"):
        o.append('      <div class="note good">%s</div>' % inline(w["tail"]))

    o.append("    </article>")
    return "\n".join(o)


# --------------------------------------------------------------------------
# 生成后自检：标签配平 / 行内标记残留 / 关键内容存在
# 目的：源数据里少写一个开标签（或多写一个闭标签）时立刻失败，
#       而不是等到成品被发现排版错乱。历史上已因遗漏 <b> 开标签出现过一次。
# --------------------------------------------------------------------------
VOID_TAGS = {"br", "hr", "img", "input", "meta", "link", "area", "base", "col",
             "embed", "source", "track", "wbr", "path", "rect", "circle", "line",
             "polyline", "polygon", "ellipse", "stop", "use"}

REQUIRED_KEYS = ["大衍总数术", "割之弥细", "三人同行七十稀", "欲求超胜",
                 "百鸡", "雉兔同笼", "立天元一", "隙积", "开方作法本源"]


def selfcheck(doc):
    problems = []

    # 1 标签配平
    counts = {}
    for m in re.finditer(r"<(\w+)([\s/>])", doc):
        counts.setdefault(m.group(1).lower(), [0, 0])[0] += 1
    for m in re.finditer(r"</(\w+)\s*>", doc):
        counts.setdefault(m.group(1).lower(), [0, 0])[1] += 1
    for t, (o, c) in counts.items():
        if t in VOID_TAGS:
            continue
        if o != c:
            problems.append("标签 <%s> open=%d close=%d（相差 %d）" % (t, o, c, o - c))

    # 2 行内标记残留（未被 inline() 消费掉的原文标记）
    for pat, name in [(r"\[\[", "[[ 专名标记"), (r"\{\{", "{{ 数学标记"),
                      (r"__[A-Z_]{2,}__", "占位符")]:
        if re.search(pat, doc):
            problems.append("残留 %s" % name)

    # 3 关键内容存在性
    for k in REQUIRED_KEYS:
        if k not in doc:
            problems.append("缺少关键内容：%s" % k)

    if problems:
        print("!! 自检未通过，已中止写入：")
        for p in problems:
            print("   -", p)
        raise SystemExit(1)
    print("  自检通过：标签配平 / 无标记残留 / 关键内容齐备")


def build():
    works_html = []
    toc = []
    side = []
    live = [w for w in WORKS if not w.get("draft")]
    n_blocks = sum(len(w["blocks"]) for w in live)
    n_orig = sum(len(b["orig"]) for w in live for b in w["blocks"])

    for i, w in enumerate(live, 1):
        works_html.append(render_work(w, i))
        toc.append(
            '        <a href="#%s">%s<span class="d">%s</span></a>'
            % (w["id"], html.escape(w["title"]), html.escape(w["dyn"]))
        )
        side.append('        <a href="#%s"><span class="n">%02d</span>%s</a>' % (w["id"], i, html.escape(w["short"])))

    html_doc = """<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(title)s</title>
<meta name="description" content="%(desc)s">
<link rel="stylesheet" href="../assets/css/kb.css">
</head>
<body>

<header class="hero">
  <div class="hero-in">
    <div class="eyebrow">CLASSICAL TEXTS · 原典全文</div>
    <h1>中国数学原典全文</h1>
    <p class="lede">
      本卷是「卷一 · 中国古典数学」的<b>原文底本</b>：不做节录，逐段照录原书文字——
      给出<b>完整的问、答、术</b>，并随段附<b>难字训诂</b>、<b>白话全译</b>与<b>数学解读</b>。
      文书之体例、术文之措辞、筹算之步骤，都保留原貌，便于与今日算法逐条对勘。
    </p>
    <div class="meta">
      <span>%(nwork)d 部文献</span><span>·</span>
      <span>%(nblock)d 个小节</span><span>·</span>
      <span>%(norig)d 段原文</span><span>·</span>
      <span>全离线 · 可打印 · 可全文检索</span>
    </div>
  </div>
</header>

<main class="wrap">
  <div class="layout">

    <aside class="side">
      <h5>原典目录</h5>
%(side)s
      <h5>相关卷次</h5>
      <a href="classical.html"><span class="n">卷一</span>古典数学史</a>
      <a href="modern.html"><span class="n">卷二</span>现代数学体系</a>
      <a href="open-problems.html"><span class="n">卷三</span>未解问题</a>
      <a href="timeline.html"><span class="n">卷四</span>数学史年表</a>
    </aside>

    <div>
      <div class="tx-tools" role="group" aria-label="阅读控制">
        <span class="lbl">字号</span>
        <button data-fs="s">小</button>
        <button data-fs="m" class="on">中</button>
        <button data-fs="l">大</button>
        <button data-fs="xl">特大</button>
        <span class="lbl" style="margin-left:10px">显示</span>
        <button data-tg="tr" class="on">译文</button>
        <button data-tg="gloss" class="on">训诂</button>
        <button data-tg="math" class="on">解读</button>
        <button data-tg="only" title="只看原文：隐藏译文、训诂与解读">纯原文</button>
      </div>

      <div class="tx-body" id="txBody" data-fs="m">

  <section class="sec" id="intro" style="margin-top:0">
    <h2><span class="num">导读</span>怎么读这一卷</h2>
    <p>
      中国古典数学文献的独特之处是「<b>以术统题</b>」：先立一条算法（术曰），再用若干例题演示。
      因此读原文的关键是分清三样东西——<b>问</b>（条件与所求）、<b>答</b>（数值结果）、<b>术</b>（可复用的算法程序）。
      本卷对每个条目都保持这一结构，不做压缩。
    </p>
    <div class="note">
      <b>原文中的高频术语（先读这一栏，原文就通了）：</b>
      <ul style="margin:8px 0 0">
        <li><b>实 / 法</b>——分数除法中被除数称「实」，除数称「法」；「实如法而一」＝ 实 ÷ 法。「法」也因此引申为「算法、规则」。</li>
        <li><b>术曰</b>——算法条文，全书最核心的部分，相当于今日的「伪代码」。</li>
        <li><b>衰（cuī）分</b>——按给定比例分配；「列衰」即比例数列。</li>
        <li><b>秉 / 步 / 里 / 斛 / 斗</b>——量词。1 里 = 300 步（测望用），1 步 = 6 尺，1 斛 = 10 斗，1 秉 = 1 捆。</li>
        <li><b>幂 / 积</b>——面积称「幂」，体积（容积）称「积」。</li>
        <li><b>直除 / 维乘 / 互乘</b>——直除＝整行相减；维乘＝交叉相乘；互乘＝分子分母交叉相乘（通分）。</li>
        <li><b>开方 / 借算</b>——开平方称「开方」，「借一算」指在筹算板上借一根筹充当位值标尺。</li>
      </ul>
    </div>
    <div class="note warn">
      <b>关于准确性：</b>本卷原文以《算经十书》（中华书局钱宝琮校点本）、文渊阁《四库全书》本与
      维基文库影印四部丛刊本互校取字；异体字依底本，不改作今体。正式引用请核对纸本点校本。
      白话译文按数学义翻译，力求可读；训诂只注影响理解的难字与专业用语。
    </div>
  </section>

  <section class="sec" id="toc">
    <h2><span class="num">目录</span>本卷收录</h2>
    <div class="tx-toc">
%(toc)s
    </div>
    <div class="edition"><b>版本与校勘：</b>%(vernote)s</div>
  </section>

%(works)s

    <section class="sec" id="afterword">
      <h2><span class="num">附</span>原典之后的补遗说明</h2>
      <p>
        本卷目标是「<b>一部文献读得通</b>」，而不是「一部书影印完」。《九章算术》全书 246 题、
        《数书九章》全书 81 题、《四元玉鉴》全书 288 问，逐题照录将远超阅读所需。本卷的取法是把
        <b>每章（每门）的术文与最具代表性的完整条目</b>照录，使读者掌握该门的方法论与措辞体例，
        再按各书本卷标注的版本去查全本。凡属「仅录部分」的位置，均已在段内明确标注。
      </p>
      <div class="grid g2" style="margin-top:16px">
        <div class="card accent-cin">
          <h4>延伸方向一：域外原典对照</h4>
          <p>与《几何原本》徐光启译本对读，可看出「公理—证明」体系与「术—例」体系的结构差异；
          与印度《婆罗摩笈多历算书》、阿拉伯花拉子米《代数学》对读，可见一次同余式、负数、二次方程
          在不同文明中的独立发生。</p>
        </div>
        <div class="card accent-cin">
          <h4>延伸方向二：未入卷的中国文献</h4>
          <p>敦煌算书（《算经》残卷、《立成算经》）、西夏与回鹘文算书、明清民间珠算书
          （《算海说详》《数理精蕴》）、以及《九章算术》之外的汉简算书（张家山汉简《算数书》），
          均为本卷尚未覆盖的部分。</p>
        </div>
      </div>
    </section>

      </div>
    </div>
  </div>
</main>

<script src="../assets/data/kb-index.js"></script>
<script src="../assets/js/kb.js"></script>
<script>
(function () {
  var body = document.getElementById("txBody");
  var tools = document.querySelector(".tx-tools");
  if (!body || !tools) return;

  tools.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;

    if (b.dataset.fs) {
      body.setAttribute("data-fs", b.dataset.fs);
      tools.querySelectorAll("[data-fs]").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      return;
    }
    if (b.dataset.tg) {
      var kind = b.dataset.tg;
      var off = body.classList.toggle("hide-" + kind);
      b.classList.toggle("on", !off);
      return;
    }
    if (b.dataset.tg === undefined && b.getAttribute("data-tg") === "only") { /* 占位，不会走到 */ }
  });

  // 纯原文按钮：一键只留原文
  var only = tools.querySelector('[data-tg="only"]');
  if (only) {
    only.addEventListener("click", function () {
      var hide = !body.classList.contains("hide-tr");
      body.classList.toggle("hide-tr", hide);
      body.classList.toggle("hide-gloss", hide);
      body.classList.toggle("hide-math", hide);
      only.classList.toggle("on", hide);
      tools.querySelectorAll('[data-tg]:not([data-tg="only"])').forEach(function (x) {
        x.classList.toggle("on", !hide);
      });
    });
  }
})();
</script>
</body>
</html>
""" % {
        "title": TITLE,
        "desc": html.escape(DESC, quote=True),
        "nwork": len(live),
        "nblock": n_blocks,
        "norig": n_orig,
        "side": "\n".join(side),
        "toc": "\n".join(toc),
        "works": "\n\n".join(works_html),
        "vernote": VERSION_NOTE,
    }

    selfcheck(html_doc)

    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write(html_doc)

    kb = os.path.getsize(OUT) / 1024.0
    print("wrote %s" % OUT)
    print("  works=%d blocks=%d orig-paras=%d size=%.1f KB" % (len(live), n_blocks, n_orig, kb))


if __name__ == "__main__":
    build()
