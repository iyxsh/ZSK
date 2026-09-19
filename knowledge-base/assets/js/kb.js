/* ============================================================
   学科知识库 · 共用脚本
   职责：导航/页脚注入、主题切换、侧栏滚动高亮、全文检索
   无任何外部依赖，离线可用
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 全站导航定义（单一事实源） ---------- */
  var NAV = [
    { href: "index.html",                label: "总览" },
    { href: "subjects/index.html",       label: "学科总览" },
    { href: "subjects/map.html",         label: "学科地图" },
    { href: "math/index.html",           label: "数学专卷" },
    { href: "math/classical-texts.html", label: "原典全文" },
    { href: "math/open-problems.html",   label: "未解问题" }
  ];

  function depth() {
    // 依据当前文件到知识库根的距离计算相对前缀
    var p = location.pathname.replace(/\\/g, "/");
    var i = p.indexOf("/knowledge-base/");
    if (i < 0) return "";
    var rest = p.slice(i + "/knowledge-base/".length);
    var segs = rest.split("/").filter(Boolean);
    segs.pop(); // 去掉文件名
    return segs.length ? new Array(segs.length + 1).join("../") : "";
  }

  function currentFile() {
    return location.pathname.replace(/\\/g, "/").split("/").pop() || "index.html";
  }

  function renderChrome() {
    var pre = depth();
    var cur = currentFile();

    var bar = document.createElement("header");
    bar.className = "topbar";
    var links = NAV.map(function (n) {
      var f = n.href.split("/").pop();
      var on = (f === cur) ? " on" : "";
      return '<a class="' + on.trim() + '" href="' + pre + n.href + '">' + n.label + "</a>";
    }).join("");
    bar.innerHTML =
      '<div class="topbar-in">' +
        '<a class="brand" href="' + pre + 'index.html"><span class="seal">知</span>' +
          '<span>学科知识库<small>KNOWLEDGE BASE</small></span></a>' +
        '<nav class="nav">' + links + "</nav>" +
        '<div class="tools">' +
          '<button class="icon-btn" id="kbSearchBtn" title="检索 (按 /)" aria-label="检索">⌕</button>' +
          '<button class="icon-btn" id="kbThemeBtn" title="切换深浅色" aria-label="切换主题">◐</button>' +
        "</div>" +
      "</div>";

    var sp = document.createElement("div");
    sp.className = "search-panel";
    sp.id = "kbSearchPanel";
    sp.innerHTML =
      '<div class="search-box">' +
        '<input id="kbSearchInput" type="search" placeholder="检索知识点 / 定理 / 文献 / 未解问题…" autocomplete="off">' +
        '<div class="search-results" id="kbSearchResults"></div>' +
      "</div>";

    document.body.insertBefore(sp, document.body.firstChild);
    document.body.insertBefore(bar, document.body.firstChild);

    document.getElementById("kbSearchBtn").addEventListener("click", openSearch);
    document.getElementById("kbThemeBtn").addEventListener("click", toggleTheme);
    bindSearch();
  }

  function renderFooter() {
    var pre = depth();
    var f = document.createElement("footer");
    f.className = "foot";
    f.innerHTML =
      '<div class="foot-in">' +
        "<div><b>学科知识库</b> · 离线自包含 HTML 站点 · 无外部依赖</div>" +
        '<div>' +
          '<a href="' + pre + 'index.html">总览</a> · ' +
          '<a href="' + pre + 'math/index.html">数学</a> · ' +
          '<a href="' + pre + 'math/open-problems.html">未解问题</a> · ' +
          '<a href="' + pre + 'subjects/index.html">学科总览</a>' +
        "</div>" +
        "<div>古典文献原文以中华书局等点校本为校勘基准，本库仅作知识梳理与索引之用。</div>" +
      "</div>";
    document.body.appendChild(f);
  }

  /* ---------- 主题 ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("kb-theme", t); } catch (e) {}
  }
  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(cur);
  }
  (function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("kb-theme"); } catch (e) {}
    applyTheme(saved || "light");
  })();

  /* ---------- 侧栏滚动高亮 ---------- */
  function scrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".side a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      if (el) map[id] = a;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var a = map[en.target.id];
        if (!a) return;
        links.forEach(function (x) { x.classList.remove("on"); });
        a.classList.add("on");
      });
    }, { rootMargin: "-72px 0px -70% 0px", threshold: 0 });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------- 全文检索 ---------- */
  var IDX = [];
  function buildIndex() {
    IDX = [];
    var pre = depth();
    // 人工登记的核心条目（跨页面）
    var raw = (window.KB_INDEX || []);
    raw.forEach(function (it) {
      IDX.push({ t: it.t, d: it.d || "", k: (it.k || "").toLowerCase(), u: pre + it.u, s: it.s || "" });
    });
    // 自动收录当前页所有带 id 的标题
    document.querySelectorAll("h2[id], h3[id], h4[id]").forEach(function (h) {
      var sec = h.closest("section, .sec");
      var title = h.textContent.trim();
      IDX.push({
        t: title,
        d: (sec ? (sec.querySelector(".sub, .lede") || {}).textContent || "" : "").slice(0, 90),
        k: (title + " " + h.textContent).toLowerCase(),
        u: location.pathname.split("/").pop() + "#" + h.id,
        s: "本页"
      });
    });
  }

  function openSearch() {
    var p = document.getElementById("kbSearchPanel");
    p.classList.add("on");
    var i = document.getElementById("kbSearchInput");
    i.value = "";
    renderResults("");
    setTimeout(function () { i.focus(); }, 10);
  }
  function closeSearch() { document.getElementById("kbSearchPanel").classList.remove("on"); }

  function renderResults(q) {
    var box = document.getElementById("kbSearchResults");
    q = q.trim().toLowerCase();
    var out;
    if (!q) {
      out = IDX.slice(0, 12);
    } else {
      out = IDX.filter(function (it) {
        return it.k.indexOf(q) >= 0 || it.t.toLowerCase().indexOf(q) >= 0;
      }).slice(0, 40);
    }
    if (!out.length) { box.innerHTML = '<div class="search-empty">未找到匹配条目，试试更短的关键词。</div>'; return; }
    box.innerHTML = out.map(function (it) {
      return '<a href="' + it.u + '"><div class="t">' + it.t +
        (it.s ? ' <span class="tag">' + it.s + "</span>" : "") +
        '</div><div class="d">' + (it.d || "") + "</div></a>";
    }).join("");
  }

  function bindSearch() {
    var panel = document.getElementById("kbSearchPanel");
    var input = document.getElementById("kbSearchInput");
    panel.addEventListener("click", function (e) { if (e.target === panel) closeSearch(); });
    input.addEventListener("input", function () { renderResults(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = document.querySelector("#kbSearchResults a");
        if (first) location.href = first.getAttribute("href");
      }
      if (e.key === "Escape") closeSearch();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && !/input|textarea/i.test((e.target.tagName || ""))) { e.preventDefault(); openSearch(); }
      if (e.key === "Escape") closeSearch();
    });
  }

  /* ---------- 启动 ---------- */
  function boot() {
    renderChrome();
    renderFooter();
    buildIndex();
    scrollSpy();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.KB = { openSearch: openSearch, toggleTheme: toggleTheme };
})();
