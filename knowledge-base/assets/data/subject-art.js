/* ============================================================
   学科知识库 · 深挖学科配图（内联 SVG）
   挂载方式：window.SUBJECT_ART[<subject-id>] = { svg: "…", cap: "…" }
   说明：SVG 使用与全站一致的显式浅色填充（与数学卷 9 张图同一约定），
        不依赖 CSS 变量，因此深色主题下仍保持可读的图面。
   ============================================================ */
window.SUBJECT_ART = window.SUBJECT_ART || {};

/* ---------------- 物理学：层次结构与两大未解前沿 ---------------- */
window.SUBJECT_ART.physics = {
  cap: "物理学的纵向结构：下三层是已建立并互相贯通的理论，最上层是两处尚未打通的前沿。" +
       "值得注意的是两侧的箭头——量子引力之所以难，正因为它必须同时容纳「相对论」与「量子场论」两套不相容的语言。",
  svg: `<svg viewBox="0 0 680 430" width="100%" style="max-width:860px;display:block;margin:0 auto;min-width:560px"
     font-family="PingFang SC, Microsoft YaHei, sans-serif" role="img"
     aria-label="物理学层次结构与两大未解前沿示意图">
  <defs>
    <marker id="phyArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#9aa3ad"/>
    </marker>
  </defs>

  <!-- 行标注 -->
  <text x="14" y="24" font-size="10.5" fill="#78818e">前沿（未打通）</text>
  <text x="14" y="152" font-size="10.5" fill="#78818e">综合层</text>
  <text x="14" y="250" font-size="10.5" fill="#78818e">基础理论</text>
  <text x="14" y="352" font-size="10.5" fill="#78818e">经典根基</text>

  <!-- 顶层：两大未解前沿 -->
  <g>
    <rect x="96" y="34" width="228" height="66" rx="10" fill="#fdf1ef" stroke="#e0a79f"/>
    <text x="112" y="56" font-size="12.5" font-weight="700" fill="#b23a2f">量子引力（未解）</text>
    <text x="112" y="73" font-size="9.5" fill="#7d5b57">弦论 / 圈量子引力 / 渐近安全</text>
    <text x="112" y="88" font-size="9.5" fill="#7d5b57">尚无实验判别方案</text>
  </g>
  <g>
    <rect x="356" y="34" width="228" height="66" rx="10" fill="#fdf6e6" stroke="#e3c78c"/>
    <text x="372" y="56" font-size="12.5" font-weight="700" fill="#a8761d">暗物质 / 暗能量（未解）</text>
    <text x="372" y="73" font-size="9.5" fill="#7a6a4b">占宇宙能量约 95%</text>
    <text x="372" y="88" font-size="9.5" fill="#7a6a4b">候选粒子均未被确证</text>
  </g>

  <!-- 箭头：综合层 → 前沿 -->
  <path d="M210 152 L210 104" stroke="#9aa3ad" stroke-width="1.4" marker-end="url(#phyArrow)"/>
  <path d="M470 152 L470 104" stroke="#9aa3ad" stroke-width="1.4" marker-end="url(#phyArrow)"/>
  <text x="218" y="132" font-size="9.5" fill="#9aa3ad">必须同时容纳两套语言</text>

  <!-- 综合层 -->
  <g>
    <rect x="96" y="152" width="228" height="62" rx="10" fill="#ecf5f6" stroke="#9dc6cb"/>
    <text x="112" y="174" font-size="12.5" font-weight="700" fill="#1f6270">量子场论</text>
    <text x="112" y="191" font-size="9.5" fill="#5a757a">标准模型 · 规范场论 · 重整化</text>
    <text x="112" y="206" font-size="9.5" fill="#5a757a">多体激发 · 有效场论</text>
  </g>
  <g>
    <rect x="356" y="152" width="228" height="62" rx="10" fill="#ecf5f6" stroke="#9dc6cb"/>
    <text x="372" y="174" font-size="12.5" font-weight="700" fill="#1f6270">凝聚态与多体理论</text>
    <text x="372" y="191" font-size="9.5" fill="#5a757a">能带 · 超导 · 拓扑物态</text>
    <text x="372" y="206" font-size="9.5" fill="#5a757a">涌现与准粒子</text>
  </g>

  <!-- 箭头：基础 → 综合 -->
  <path d="M210 246 L210 218" stroke="#9aa3ad" stroke-width="1.4" marker-end="url(#phyArrow)"/>
  <path d="M470 246 L470 218" stroke="#9aa3ad" stroke-width="1.4" marker-end="url(#phyArrow)"/>

  <!-- 基础理论 -->
  <g>
    <rect x="76" y="248" width="248" height="58" rx="10" fill="#eef1fc" stroke="#a8b6e0"/>
    <text x="92" y="270" font-size="12.5" font-weight="700" fill="#3452b5">相对论</text>
    <text x="92" y="287" font-size="9.5" fill="#5d6890">狭义 · 广义 · 弯曲时空 · 引力波</text>
  </g>
  <g>
    <rect x="356" y="248" width="248" height="58" rx="10" fill="#eef1fc" stroke="#a8b6e0"/>
    <text x="372" y="270" font-size="12.5" font-weight="700" fill="#3452b5">量子力学</text>
    <text x="372" y="287" font-size="9.5" fill="#5d6890">波函数 · 不确定性 · 测量公设</text>
  </g>

  <!-- 横向：不相容提示 -->
  <path d="M324 277 L356 277" stroke="#b23a2f" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="340" y="305" font-size="9.5" fill="#b23a2f" text-anchor="middle">两者数学基础不相容</text>

  <!-- 箭头：经典 → 基础 -->
  <path d="M150 342 L150 314" stroke="#9aa3ad" stroke-width="1.4" marker-end="url(#phyArrow)"/>
  <path d="M250 342 L250 314" stroke="#9aa3ad" stroke-width="1.4" marker-end="url(#phyArrow)"/>
  <path d="M430 342 L430 314" stroke="#9aa3ad" stroke-width="1.4" marker-end="url(#phyArrow)"/>
  <path d="M530 342 L530 314" stroke="#9aa3ad" stroke-width="1.4" marker-end="url(#phyArrow)"/>

  <!-- 经典根基 -->
  <g>
    <rect x="60" y="344" width="120" height="52" rx="9" fill="#f2efe9" stroke="#cfc8ba"/>
    <text x="120" y="366" font-size="11.5" font-weight="700" fill="#46505c" text-anchor="middle">经典力学</text>
    <text x="120" y="382" font-size="9" fill="#78818e" text-anchor="middle">作用量原理</text>
  </g>
  <g>
    <rect x="190" y="344" width="120" height="52" rx="9" fill="#f2efe9" stroke="#cfc8ba"/>
    <text x="250" y="366" font-size="11.5" font-weight="700" fill="#46505c" text-anchor="middle">电磁学</text>
    <text x="250" y="382" font-size="9" fill="#78818e" text-anchor="middle">规范不变性</text>
  </g>
  <g>
    <rect x="370" y="344" width="120" height="52" rx="9" fill="#f2efe9" stroke="#cfc8ba"/>
    <text x="430" y="366" font-size="11.5" font-weight="700" fill="#46505c" text-anchor="middle">热力学</text>
    <text x="430" y="382" font-size="9" fill="#78818e" text-anchor="middle">熵与第二定律</text>
  </g>
  <g>
    <rect x="500" y="344" width="120" height="52" rx="9" fill="#f2efe9" stroke="#cfc8ba"/>
    <text x="560" y="366" font-size="11.5" font-weight="700" fill="#46505c" text-anchor="middle">统计物理</text>
    <text x="560" y="382" font-size="9" fill="#78818e" text-anchor="middle">配分函数</text>
  </g>
</svg>`
};

/* ---------------- 计算机科学：计算复杂性类关系 ---------------- */
window.SUBJECT_ART.cs = {
  cap: "计算复杂性类的包含关系。四个同心区域是<b>已证明</b>的严格包含链；" +
       "「NP 完全」是贴着 NP 边界的一圈最难问题；红色虚线处是整门学科的中心悬案——" +
       "P 与 NP 之间究竟是一道窄缝还是一整个层级。",
  svg: `<svg viewBox="0 0 680 450" width="100%" style="max-width:820px;display:block;margin:0 auto;min-width:540px"
     font-family="PingFang SC, Microsoft YaHei, sans-serif" role="img"
     aria-label="计算复杂性类包含关系示意图">
  <defs>
    <marker id="csArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#78818e"/>
    </marker>
  </defs>

  <!-- EXPTIME -->
  <ellipse cx="336" cy="196" rx="298" ry="176" fill="#f2efe9" stroke="#cfc8ba" stroke-width="1.4"/>
  <text x="60" y="42" font-size="12.5" font-weight="700" fill="#46505c">EXPTIME</text>
  <text x="60" y="57" font-size="9" fill="#78818e">指数时间可解</text>

  <!-- PSPACE -->
  <ellipse cx="336" cy="196" rx="232" ry="136" fill="#fdf6e6" stroke="#e3c78c" stroke-width="1.4"/>
  <text x="122" y="82" font-size="12.5" font-weight="700" fill="#a8761d">PSPACE</text>
  <text x="122" y="97" font-size="9" fill="#8a7a55">多项式空间可解</text>

  <!-- NP -->
  <ellipse cx="330" cy="192" rx="158" ry="94" fill="#eef1fc" stroke="#a8b6e0" stroke-width="1.4"/>
  <text x="192" y="118" font-size="12.5" font-weight="700" fill="#3452b5">NP</text>
  <text x="192" y="133" font-size="9" fill="#5d6890">解可被快速验证</text>

  <!-- NP 完全（贴边圆环） -->
  <ellipse cx="330" cy="192" rx="158" ry="94" fill="none" stroke="#b23a2f" stroke-width="2.4" stroke-dasharray="7 5"/>
  <text x="452" y="150" font-size="10.5" font-weight="700" fill="#b23a2f">NP 完全</text>
  <text x="452" y="164" font-size="8.5" fill="#a5706a">SAT / TSP / 背包 …</text>

  <!-- P -->
  <ellipse cx="306" cy="208" rx="80" ry="48" fill="#ecf5f6" stroke="#9dc6cb" stroke-width="1.4"/>
  <text x="306" y="204" font-size="13" font-weight="700" fill="#1f6270" text-anchor="middle">P</text>
  <text x="306" y="221" font-size="8.5" fill="#5a757a" text-anchor="middle">多项式时间可解</text>

  <!-- P = NP ? 标注 -->
  <path d="M386 208 L452 208" stroke="#b23a2f" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#csArrow)"/>
  <text x="466" y="212" font-size="11.5" font-weight="700" fill="#b23a2f">P = NP ？</text>
  <text x="466" y="227" font-size="8.5" fill="#a5706a">千禧年七问之一</text>

  <!-- 内嵌小图例：其他类 -->
  <g>
    <rect x="396" y="252" width="248" height="86" rx="9" fill="#fbfaf7" stroke="#e2ddd3"/>
    <text x="410" y="272" font-size="10.5" font-weight="700" fill="#46505c">其他重要类（关系见下）</text>
    <text x="410" y="291" font-size="9" fill="#5b6672">BPP　概率多项式时间（有界错误）</text>
    <text x="410" y="306" font-size="9" fill="#5b6672">BQP　量子多项式时间</text>
    <text x="410" y="321" font-size="9" fill="#5b6672">#P　计数问题的类（比 NP 更难）</text>
    <text x="410" y="333" font-size="8.5" fill="#a8761d">P ⊆ BPP ⊆ PSPACE，P ⊆ BQP ⊆ PSPACE</text>
  </g>

  <!-- 底部：已知与未知 -->
  <g>
    <rect x="34" y="382" width="612" height="52" rx="9" fill="#ffffff" stroke="#e2ddd3"/>
    <text x="48" y="402" font-size="9.5" fill="#2b7a55">已证明：P ⊆ NP ⊆ PSPACE ⊆ EXPTIME，且 P ⊊ EXPTIME（时间层次定理）</text>
    <text x="48" y="419" font-size="9.5" fill="#b23a2f">未解决：P 与 NP 是否相等　｜　BQP 与 NP 的关系　｜　NP 与 coNP 是否相等</text>
  </g>
</svg>`
};
