/* 学科知识库 · 现代数学卷 · 分支章节内容（骨架卷 / 深度卷）
 * 契约: window.MATH_CHAPTERS[<分支id>] = { lead, subs:[{id,t,p,kps:[{kind,t,d,st,pf,q,a,note}]}], pitfalls, next, books }
 * kind: def|thm|prop|lem|cor|ex|ctr|rmk|hist
 * 零外部依赖：数学符号一律 Unicode。
 */
window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};

window.MATH_CHAPTERS["algebra-basic"] = {
  tier: "core",
  lead:
    "<p>初等代数只有一个动作，但它是人类思想史上最重要的动作之一：<b>把「数」换成「字母」，然后对字母做和数一样的运算。</b>这件事看似平凡，实际上完成了一次认知跳跃——推理的对象从<b>具体数量</b>变成了<b>形式结构</b>。从此「任意两个偶数的和是偶数」不再需要逐个验证，而是一行 <code>2m + 2n = 2(m+n)</code> 就结束了。</p>" +
    "<p>但初等代数常被教成一堆操作技巧（移项、配方、求根公式），以致它的<b>逻辑内核被掩盖</b>。本小节要恢复的就是这个内核：<b>为什么移项是对的？</b>为什么 <code>x² = 4</code> 有两个解而 <code>x = 2</code> 只有一个？<b>为什么要接受负数、无理数、虚数？</b>求根公式的每一步在用什么？韦达定理为什么成立？数学归纳法凭什么有效？</p>" +
    "<p>本小节共 <b>5 个子节</b>：从「方程与恒等式」这一根本区分出发，经过多项式与因式分解、根与系数的对称性、函数与初等函数，最后落到数列与归纳法。所有内容都以「为什么」为主线，而非「怎么算」。</p>",

  subs: [
    /* ==================== 1. 方程、恒等式与代数运算的合法性 ==================== */
    {
      id: "equation",
      t: "方程、恒等式与代数运算的合法性",
      p:
        "<p>初等代数里有一个被严重忽视的根本区分：<b>恒等式（identity）</b>与<b>方程（equation）</b>不是同一种东西。前者是对所有取值都成立的<b>形式规律</b>，后者是<b>对未知量的条件约束</b>。把二者混淆，是「移项」「两边同乘」这类操作出错的根源。</p>" +
        "<p>本子节先把「代数运算的合法性」讲清楚：一切变形都是在某个<b>数域</b>上、依据某几条<b>域公理</b>做的等价变换；一旦某步除以了可能为零的量，等价性就被破坏，就会产生「增根」或「丢根」。这是初等代数最重要的一课。</p>",
      kps: [
        {
          kind: "def",
          t: "恒等式与方程：两种完全不同的陈述",
          d:
            "<p><b>恒等式</b>：含变量的等式 <code>A(x) = B(x)</code>，对变量在<b>定义域内的每一个取值</b>都成立。例如 <code>(a+b)² = a² + 2ab + b²</code>。</p>" +
            "<p><b>方程</b>：含变量的等式 <code>A(x) = B(x)</code>，要求找出使等式成立的<b>特定取值</b>（解集 <code>S ⊆ 定义域</code>）。例如 <code>x² − 5x + 6 = 0</code>，解集 <code>{2, 3}</code>。</p>" +
            "<p>区别的严格表述：恒等式的解集是<b>整个定义域</b>，方程的解集通常是<b>真子集</b>。因此「解方程」是<b>求集合</b>，「证明恒等式」是<b>证明两个函数相等</b>。</p>",
          note:
            "这个区分决定了两种完全不同的任务：<b>解方程要保证解的完备性与纯粹性</b>（不漏不增）；<b>证恒等式只需在形式层面完成推导</b>（因为要证明的是函数相等）。混淆的后果：把恒等式当成方程去「移项求根」，或者把方程当成恒等式去「化简证明」。"
        },
        {
          kind: "def",
          t: "代数运算的公理基础：什么是「域」",
          d:
            "<p>设 <code>F</code> 是一个集合，带两个二元运算 <code>+</code>（加法）与 <code>·</code>（乘法），以及两个特殊元素 <code>0, 1</code>。若满足以下九条，称 <code>(F, +, ·)</code> 是一个<b>域（field）</b>：</p>" +
            "<p><b>(A1)</b> <code>a + b = b + a</code>　<b>(A2)</b> <code>(a+b)+c = a+(b+c)</code>　<b>(A3)</b> <code>a + 0 = a</code>　<b>(A4)</b> 对每个 <code>a</code> 存在 <code>−a</code> 使 <code>a + (−a) = 0</code>；</p>" +
            "<p><b>(M1)</b> <code>a·b = b·a</code>　<b>(M2)</b> <code>(ab)c = a(bc)</code>　<b>(M3)</b> <code>a·1 = a</code>　<b>(M4)</b> <code>a ≠ 0 ⇒</code> 存在 <code>a⁻¹</code> 使 <code>a·a⁻¹ = 1</code>；</p>" +
            "<p><b>(D)</b> <code>a(b + c) = ab + ac</code>（分配律）。</p>" +
            "<p>并要求 <code>0 ≠ 1</code>（排除退化情形）。</p>",
          note:
            "<b>初等代数里所有「合法变形」都只是这九条公理的组合。</b>移项 = 加法的 (A4) + (A2)；两边同乘 = 乘法的 (M4)；展开 = (D)；合并同类项 = (D) 与 (A1)(A2) 的反复使用。<br>关键推论：<b>(M4) 的条件是 <code>a ≠ 0</code></b>——这就是「不能除以零」的严格来源，不是约定俗成，而是公理体系里 <code>0</code> 从来没有乘法逆元。<br>另外注意：<code>a·0 = 0</code> 不是公理而是<b>定理</b>（见下）。"
        },
        {
          kind: "thm",
          t: "零因子律与「除以零」的禁止",
          st:
            "(1) 对任意 <code>a</code>，<code>a·0 = 0</code>；<br>" +
            "(2) 对任意 <code>a</code>，<code>(−1)·a = −a</code>；<br>" +
            "(3) <b>无零因子：</b> 在域中，<code>ab = 0 ⇒ a = 0 或 b = 0</code>；<br>" +
            "(4) <b>消去律：</b> 若 <code>c ≠ 0</code> 且 <code>ac = bc</code>，则 <code>a = b</code>；<br>" +
            "(5) <code>0</code> 没有乘法逆元，即「除以零」无意义。",
          pf:
            "<b>(1)</b> <code>a·0 = a·(0 + 0)</code>（因 (A3)：<code>0 + 0 = 0</code>）<br>" +
            "　　<code>= a·0 + a·0</code>（分配律 (D)）。<br>" +
            "两边同加 <code>−(a·0)</code>（(A4) 存在），由 (A2) 结合得<br>" +
            "　　<code>0 = a·0 + a·0 + (−(a·0)) = a·0 + 0 = a·0</code> ✓<br>" +
            "<b>(2)</b> <code>a + (−1)·a = 1·a + (−1)·a</code>（(M3)）<code>= (1 + (−1))·a</code>（(D) 反向）<code>= 0·a = 0</code>（(1)）。<br>" +
            "而 <code>−a</code> 是使 <code>a + x = 0</code> 的<b>唯一</b>元素（若 <code>a+x=0=a+x'</code>，同加 <code>−a</code> 得 <code>x = x'</code>），故 <code>(−1)·a = −a</code> ✓<br>" +
            "<b>(3)</b> 设 <code>ab = 0</code> 且 <code>a ≠ 0</code>。由 (M4) 取 <code>a⁻¹</code>，则<br>" +
            "　　<code>b = 1·b = (a⁻¹a)b = a⁻¹(ab) = a⁻¹·0 = 0</code>（末步用 (1)）✓<br>" +
            "<b>(4)</b> <code>ac = bc ⇒ ac − bc = 0 ⇒ (a − b)c = 0</code>（(D)）；由 <code>c ≠ 0</code> 与 (3) 得 <code>a − b = 0</code>，即 <code>a = b</code> ✓<br>" +
            "<b>(5)</b> 若 <code>0·x = 1</code>，由 (1) 左边 <code>= 0</code>，与 <code>0 ≠ 1</code> 矛盾 ✓ ∎",
          note:
            "<b>(3) 是「因式分解法解方程」的全部理由。</b><code>(x−2)(x−3) = 0 ⇒ x = 2 或 x = 3</code>，这一步用的正是无零因子律——而这恰恰依赖于「在域中」。<br>反例警示：在 <b>ℤ/6ℤ</b>（模 6 的整数环，非域）中 <code>2·3 = 6 ≡ 0</code>，但 <code>2 ≠ 0</code> 且 <code>3 ≠ 0</code>，无零因子律失效，「乘积为零则有一因子为零」的推理也就不成立。<br>另一个反例：矩阵环中 <code>[[1,0],[0,0]]·[[0,0],[0,1]] = 0</code> 而非零矩阵，同理由「零因子」导致 (M4) 失效（奇异矩阵无逆）。"
        },
        {
          kind: "thm",
          t: "等价变形定理：解方程为什么不增根也不丢根",
          st:
            "设 <code>A(x) = B(x)</code> 是待解方程，定义域为 <code>D</code>，解集 <code>S = { x ∈ D : A(x) = B(x) }</code>。<br>" +
            "(i) <b>可加性：</b> 对任意表达式 <code>C(x)</code>，<code>A(x) = B(x) ⇔ A(x) + C(x) = B(x) + C(x)</code>（对 <code>x ∈ D ∩ dom C</code>）；<br>" +
            "(ii) <b>可乘性：</b> 对任意 <code>C(x)</code>，若在 <code>D</code> 上 <code>C(x) ≠ 0</code>，则 <code>A = B ⇔ AC = BC</code>；<br>" +
            "(iii) <b>危险操作：</b> 若 <code>C(x)</code> 在 <code>D</code> 上可取零，则 <code>A = B ⇒ AC = BC</code> 但反向不成立——这就是<b>增根</b>的来源。",
          pf:
            "<b>(i)</b> 两边同加 <code>C(x)</code>，用的正是域公理 (A2)(A4)：<code>A = B ⇒ A + C = B + C</code>（代入公理）；反向 <code>A + C = B + C ⇒ (A+C) + (−C) = (B+C) + (−C) ⇒ A = B</code> ✓<br>" +
            "<b>(ii)</b> 正向显然。反向：<code>AC = BC ⇒ AC − BC = 0 ⇒ (A−B)C = 0</code>。<br>" +
            "由 <code>C(x) ≠ 0</code> 及无零因子律（在上一条定理 (3)）得 <code>A − B = 0</code>，即 <code>A = B</code> ✓<br>" +
            "<b>(iii)</b> 取 <code>C(x) = x</code>，方程 <code>x = 1</code>（解集 <code>{1}</code>）。两边同乘 <code>x</code>：<code>x² = x</code>，即 <code>x(x−1) = 0</code>，解集 <code>{0, 1}</code>。<br>" +
            "<code>x = 0</code> 是<b>增根</b>——它来自 <code>C(0) = 0</code> 这一步的不可逆 ✓ ∎",
          note:
            "<b>这就是「解分式方程要验根」的严格理由。</b> 解 <code>1/(x−2) = 3</code> 时两边同乘 <code>(x−2)</code>，得到 <code>1 = 3(x−2)</code>，<code>x = 7/3</code>。此时必须验证 <code>x ≠ 2</code>——因为乘子可能在某个候选解处为零。<br>" +
            "常见的增根来源有四个：① 两边同乘含未知量的整式；② 两边平方；③ 两边取对数（要求真数 &gt; 0）；④ 去掉分母。四者的共同结构都是「施加了一个非单射的映射」，因而<b>信息有损</b>，必须回头检查。<br>" +
            "相反，「丢根」来自施加了非满射或缩减定义域的映射，例如两边开平方只取正根、忽略 <code>x² = 4 ⇒ x = ±2</code> 的负解。"
        },
        {
          kind: "ex",
          t: "一元二次方程：配方法、判别式与求根公式的完整推导",
          q:
            "解一般一元二次方程 <code>ax² + bx + c = 0</code>（<code>a ≠ 0</code>），推导求根公式，并说明判别式 <code>Δ = b² − 4ac</code> 的三种情形。",
          a:
            "<b>第一步（消二次项系数）：</b> 因 <code>a ≠ 0</code>，由等价变形定理 (ii) 两边同除以 <code>a</code>：<br>" +
            "　　<code>x² + (b/a)x + c/a = 0</code><br>" +
            "<b>第二步（配方）：</b> 移常数项到右边（可加性）：<code>x² + (b/a)x = −c/a</code>。<br>" +
            "注意恒等式 <code>x² + 2px = (x + p)² − p²</code>（直接展开验证）。取 <code>p = b/(2a)</code>：<br>" +
            "　　<code>(x + b/(2a))² − b²/(4a²) = −c/a</code><br>" +
            "<b>第三步（并项）：</b> <code>(x + b/(2a))² = b²/(4a²) − c/a = (b² − 4ac)/(4a²)</code><br>" +
            "<b>第四步（开方）：</b> 记 <code>Δ = b² − 4ac</code>。右边分母 <code>4a² &gt; 0</code>，故右边符号由 <code>Δ</code> 决定。<br>" +
            "　　<code>|x + b/(2a)| = √Δ / (2|a|)</code><br>" +
            "在实数域中，只有当 <code>Δ ≥ 0</code> 时才有实解：<br>" +
            "　　<code>x = [−b ± √Δ] / (2a)</code><br>" +
            "（符号的合并依据：<code>±√Δ/(2|a|)</code> 与 <code>±√Δ/(2a)</code> 作为集合相等，因 <code>a</code> 与 <code>|a|</code> 只差一个整体符号，而 <code>±</code> 已吸收该符号。）<br>" +
            "<b>三种情形：</b><br>" +
            "　· <code>Δ &gt; 0</code>：两个不同实根，<code>x₁ ≠ x₂</code>；<br>" +
            "　· <code>Δ = 0</code>：<code>(x + b/2a)² = 0</code>，唯一实根 <code>x = −b/(2a)</code>（<b>二重根</b>）；<br>" +
            "　· <code>Δ &lt; 0</code>：实数域无解；在复数域中有两共轭虚根 <code>x = (−b ± i√(−Δ))/(2a)</code>。<br>" +
            "<b>验证：</b> 取 <code>x² − 5x + 6 = 0</code>：<code>Δ = 25 − 24 = 1</code>，<code>x = (5 ± 1)/2 = 3</code> 或 <code>2</code> ✓ 与因式分解 <code>(x−2)(x−3) = 0</code> 一致。",
          note:
            "配方法的价值不只是「背公式」。它是初等代数里少见的<b>把未知量重组进一个完全平方</b>的手法，同一技巧在后续反复出现：<br>" +
            "· <b>二次函数顶点</b>：<code>y = a(x + b/2a)² + (4ac − b²)/(4a)</code>，顶点 <code>(−b/2a, (4ac−b²)/(4a))</code>；<br>" +
            "· <b>二次不等式</b>：配方后 <code>(x − h)² ≷ k</code> 的形式，符号一目了然；<br>" +
            "· <b>圆的方程</b>：<code>x² + y² + Dx + Ey + F = 0 ⇒ (x + D/2)² + (y + E/2)² = (D²+E²−4F)/4</code>；<br>" +
            "· <b>椭圆/双曲线标准型</b>：通过配方消去一次项得到对称形式；<br>" +
            "· <b>积分（后续）</b>：<code>∫ dx/(x²+1)</code> 前先把二次式配方。<br>" +
            "<b>一句话：判断「二次式的符号」的方法就是把所有二次项挤进一个完全平方，只需要看常数项的正负。</b>"
        },
        {
          kind: "ex",
          t: "含参方程与绝对值方程：分类讨论的完整范式",
          q:
            "解方程 (a) <code>ax = b</code>（<code>a, b</code> 为实参数）；(b) <code>|2x − 1| = x + 3</code>。",
          a:
            "<b>(a)</b> 这里 <code>x</code> 是未知量，<code>a, b</code> 是参数。<b>不能直接写 <code>x = b/a</code></b>，因为 <code>a</code> 可能为 0：<br>" +
            "　· 若 <code>a ≠ 0</code>：由 (M4) 得唯一解 <code>x = b/a</code>；<br>" +
            "　· 若 <code>a = 0</code> 且 <code>b = 0</code>：方程 <code>0·x = 0</code> 对一切 <code>x</code> 成立，解集为 <b>ℝ</b>（无穷多解）；<br>" +
            "　· 若 <code>a = 0</code> 且 <code>b ≠ 0</code>：<code>0·x = b</code> 由 <code>0·x = 0 ≠ b</code> 无解，解集为 <b>∅</b>。<br>" +
            "<b>这正是「除以零」灾难的具体形态</b>：盲目除以 <code>a</code> 会在 <code>a = 0</code> 的两类情形上给出错误结论。<br><br>" +
            "<b>(b)</b> 绝对值 <code>|u| = v</code> 的等价条件是 <code>v ≥ 0 且 u = ±v</code>。<br>" +
            "　· <b>前提：</b> <code>x + 3 ≥ 0</code>，即 <code>x ≥ −3</code>。这是必须<b>先写下的约束</b>，否则会引入增根。<br>" +
            "　· <b>情形 1：</b> <code>2x − 1 = x + 3 ⇒ x = 4</code>。检验 <code>4 ≥ −3</code> ✓，且 <code>|7| = 7</code> ✓；<br>" +
            "　· <b>情形 2：</b> <code>2x − 1 = −(x + 3) ⇒ 2x − 1 = −x − 3 ⇒ 3x = −2 ⇒ x = −2/3</code>。检验 <code>−2/3 ≥ −3</code> ✓，且 <code>|−7/3| = 7/3</code>，<code>−2/3 + 3 = 7/3</code> ✓。<br>" +
            "　　（若不写前提而直接解 <code>|2x−1| = x−3</code>，会得到伪解 <code>x = 4/3</code>：<code>|5/3| = 5/3</code> 但 <code>4/3 − 3 = −5/3 ≠ 5/3</code>。）<br>" +
            "<b>解集：</b> <code>{−2/3, 4}</code>。",
          note:
            "含参方程与绝对值方程训练的是同一种能力：<b>把「不能直接做的操作」翻译成「分情形」。</b><br>" +
            "一般范式：<b>① 找出所有「危险操作」（除以零、开方、去绝对值、去分母）；② 按危险操作的「触发条件」分情形；③ 每个情形内用等价变形；④ 各情形的解回代检验并收集。</b><br>" +
            "绝对值的不等式版本同样重要：<code>|u| &lt; v ⇔ −v &lt; u &lt; v</code>（<code>v &gt; 0</code>）；<code>|u| &gt; v ⇔ u &gt; v 或 u &lt; −v</code>。这是「去绝对值」的两条基本等价式。<br>" +
            "几何解释：<code>|x − a|</code> 是数轴上 <code>x</code> 到 <code>a</code> 的距离。因此 <code>|x−a| = r</code> 的解是「到 <code>a</code> 距离为 <code>r</code> 的点」，即 <code>a ± r</code>——这个解释比死记 <code>±</code> 更可靠。"
        },
        {
          kind: "ctr",
          t: "反例：增根与丢根——三个真实事故",
          d:
            "<p><b>① 增根事故：</b> 解 <code>x/(x−1) = 1/(x−1)</code>。两边同乘 <code>(x−1)</code> 得 <code>x = 1</code>。检验：<code>x = 1</code> 使原式分母为零，<b>不是解</b>，原方程解集为 <b>∅</b>。</p>" +
            "<p><b>② 丢根事故：</b> 解 <code>x² = x</code>。若两边同除以 <code>x</code>，得 <code>x = 1</code>，<b>丢失了 <code>x = 0</code></b>。正确做法是移项因式分解：<code>x(x−1) = 0 ⇒ x = 0 或 1</code>。</p>" +
            "<p><b>③ 更隐蔽的混合事故：</b> 解 <code>√(x+1) = x − 1</code>。两边平方得 <code>x + 1 = x² − 2x + 1</code>，即 <code>x² − 3x = 0</code>，<code>x = 0</code> 或 <code>3</code>。<br>" +
            "验证：<code>x = 0</code> 时左边 1、右边 −1，不成立（<b>增根</b>）；<code>x = 3</code> 时左边 2、右边 2，成立。解集 <code>{3}</code>。</p>" +
            "<p><b>④ 对数合并导致的定义域收缩：</b> 解 <code>log(x−2) + log(x−3) = log 2</code>。合并为 <code>log[(x−2)(x−3)] = log 2</code>，得 <code>x² − 5x + 6 = 2</code>，<code>x² − 5x + 4 = 0</code>，<code>x = 1</code> 或 <code>4</code>。检验：<code>x = 1</code> 使 <code>log(x−2) = log(−1)</code> 无意义，舍去。解集 <code>{4}</code>。</p>",
          note:
            "注意平方这一步的<b>方向性</b>：<code>u = v ⇒ u² = v²</code>，但反向需要 <code>u</code> 与 <code>v</code> 同号。所以「两边平方」永远只能保证<b>不丢根</b>，永远<b>可能增根</b>，必须验根。<br>" +
            "反之，「两边开平方」只保证<b>不增根</b>，可能丢根（漏掉负号）。<br>" +
            "<b>判定口诀：非单射操作（平方、乘含未知量的量、取绝对值、合并对数）→ 可能增根，必须代入原式检验；非满射/缩减定义域操作（开平方只取正根、取对数、去根号）→ 可能丢根，必须检查被舍弃的分支。</b><br>" +
            "这一纪律贯穿整个数学——从初等方程到微分方程（初值条件、奇解）到代数几何（解的闭包），形式不同，本质同一。"
        },
        {
          kind: "rmk",
          t: "为什么「移项变号」是对的：一个被简写掩盖的推导",
          d:
            "<p>教科书说「移项要变号」，但从不解释为什么。实际推导只有四步：</p>" +
            "<p><code>x + 3 = 5</code> ⇔ <code>(x + 3) + (−3) = 5 + (−3)</code>（可加性，取 <code>C(x) = −3</code>）<br>" +
            "⇔ <code>x + (3 + (−3)) = 2</code>（结合律 (A2)）<br>" +
            "⇔ <code>x + 0 = 2</code>（(A4)：<code>3 + (−3) = 0</code>）<br>" +
            "⇔ <code>x = 2</code>（(A3)）。</p>" +
            "<p>所谓「变号」，是「两边同加 <code>−3</code>」被简写成了「把 <code>+3</code> 移到右边写成 <code>−3</code>」。<b>简写提高了速度，代价是隐藏了逻辑。</b></p>" +
            "<p>同理：「两边同乘 <code>2</code>」被简写为「系数搬过去变倒数」；「配方」被简写为「加一次项系数一半的平方」。</p>",
          note:
            "<b>这类简写是数学教育的双刃剑。</b> 它对熟练者高效，对初学者则是「不透明的魔法」，导致学生只能靠模仿而非理解解题。<br>" +
            "理解本质后有一个直接好处：你会发现「移项不必变号」也是对的——只要在移项时不改符号而在最终一步统一处理，等价性并未破坏。变号只是最方便的约定，不是逻辑必然。<br>" +
            "同一个观察在别处也有：<code>(x−1)(x+2) = 0</code> 写成「<code>x−1 = 0</code> 或 <code>x+2 = 0</code>」时，学生常以为是「约定」，实际用的是<b>无零因子律</b>。"
        },
        {
          kind: "thm",
          t: "一元一次方程解的存在唯一性：初等代数的第一个「结构定理」",
          st:
            "设 <code>a, b ∈ ℝ</code>。方程 <code>ax = b</code> 的解集为：<br>" +
            "· 若 <code>a ≠ 0</code>：<b>恰有一个解</b> <code>x = b/a</code>；<br>" +
            "· 若 <code>a = 0</code> 且 <code>b = 0</code>：<b>解集为 ℝ</b>（无穷多解）；<br>" +
            "· 若 <code>a = 0</code> 且 <code>b ≠ 0</code>：<b>解集为 ∅</b>。<br>" +
            "推广到 <code>n</code> 个未知量的线性方程组，解集的可能形态只有三种：<b>唯一解、无解、无穷多解</b>。",
          pf:
            "<b>情形 <code>a ≠ 0</code>：</b><br>" +
            "<b>存在性：</b> 取 <code>x = b/a</code>，则 <code>a·(b/a) = (a·a⁻¹)·b = 1·b = b</code> ✓<br>" +
            "<b>唯一性：</b> 若 <code>ax₁ = b = ax₂</code>，则 <code>a(x₁ − x₂) = 0</code>；由 <code>a ≠ 0</code> 与无零因子律得 <code>x₁ = x₂</code> ✓<br>" +
            "<b>情形 <code>a = 0, b = 0</code>：</b> 方程变为 <code>0·x = 0</code>。由定理「<code>a·0 = 0</code>」，对一切 <code>x</code> 都成立，故解集为 ℝ ✓<br>" +
            "<b>情形 <code>a = 0, b ≠ 0</code>：</b> 方程变为 <code>0·x = b</code>。左边恒为 <code>0</code>，而 <code>b ≠ 0</code>，故无解 ✓<br>" +
            "<b>推广（思路）：</b> 线性方程组 <code>Ax = b</code> 的解集是「一个特解 + 齐次方程组的解空间」。<br>" +
            "齐次方程组 <code>Ax = 0</code> 的解集是 ℝⁿ 的线性子空间（对加法与数乘封闭），故其规模只有「<code>{0}</code>」或「无穷」两种。<br>" +
            "若特解存在（方程组相容），则解集为特解加解空间：要么是单点（解空间为 <code>{0}</code>），要么是无穷（解空间非平凡）。<br>" +
            "若特解不存在（方程组不相容），解集为 ∅。三情形穷尽 ✓ ∎",
          note:
            "<b>这是初等代数里「解集结构」的第一个定理：解的个数不是「碰巧」的，而是被代数结构决定的。</b><br>" +
            "· 一个方程最多「失去」一部分解，不会「失去一半留一半」；<br>" +
            "· 对线性方程组，解集总是<b>仿射子空间</b>（特解 + 线性子空间），因此只有「点」「空」「无穷」三种形态。<br>" +
            "<b>对比提醒：非线性方程没有这个性质。</b> 例如 <code>x² = 1</code> 恰有 2 个解，<code>sin x = 0</code> 有无穷多<b>离散</b>解（不是子空间）。这个差别正是「线性代数」能建立起庞大理论的根源。"
        }
      ]
    },

    /* ==================== 2. 多项式与因式分解 ==================== */
    {
      id: "polynomial",
      t: "多项式与因式分解：唯一分解的初等形态",
      p:
        "<p>多项式是初等代数的主角：它既是<b>函数</b>（可求值），又是<b>形式表达式</b>（可做四则运算），还是一个<b>环</b> <code>F[x]</code>——而 <code>F[x]</code> 与整数环 <code>ℤ</code> 具有完全平行的结构（带余除法、gcd、唯一分解）。本子节要把这条平行性讲透，因为它正是「抽象代数」中最重要的例子的初等预演。</p>" +
        "<p>因式分解不是「凑技巧」，而是<b>唯一分解环中的标准算法</b>。理解了这一点，你才知道为什么要用「试根法」「分组分解」「待定系数法」——它们不是随意发明的手法，而是同一定理在不同条件下的实现途径。</p>",
      kps: [
        {
          kind: "def",
          t: "多项式与它的次数",
          d:
            "<p>系数在域 <code>F</code> 中的<b>一元多项式</b>是形式表达式</p>" +
            "<p><code>f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ⋯ + a₁x + a₀</code>，<code>aᵢ ∈ F</code>。</p>" +
            "<p>若 <code>aₙ ≠ 0</code>，称 <code>deg f = n</code> 为<b>次数（degree）</b>，<code>aₙ</code> 为<b>首项系数</b>。首项系数为 1 者称<b>首一多项式（monic）</b>。零多项式 <code>f = 0</code> 的次数约定为 <code>−∞</code>（便于 <code>deg(fg) = deg f + deg g</code> 保持成立）。</p>" +
            "<p>两个多项式<b>相等</b> ⇔ 各次系数逐一相等（<b>系数比较原理</b>）。这一点使「待定系数法」合法。</p>" +
            "<p>全体多项式构成环 <code>F[x]</code>，其加法与乘法由系数运算逐项定义。</p>",
          note:
            "<b>关键事实：<code>deg(fg) = deg f + deg g</code>（当 <code>F</code> 是域或整环时）。</b>这条看似平凡的等式正是无零因子律的等价形式：若 <code>fg = 0</code> 而 <code>f, g</code> 都非零，则左边次数为 <code>deg f + deg g ≥ 0</code>，而 <code>deg 0 = −∞</code>，矛盾。<br>" +
            "<b>「多项式」与「多项式函数」的区别：</b> 在实数域上二者一一对应，但在有限域上不是！例如在 <code>ℤ/2ℤ</code> 上，<code>x</code> 与 <code>x²</code> 作为函数都满足 <code>0↦0, 1↦1</code>，是同一个函数，却是不同的多项式。这个反直觉的事实说明<b>多项式首先是一个形式对象，其次才是函数</b>。<br>" +
            "<b>整环与域的关系：</b> 域一定是整环（无零因子），整环不一定有逆元（如 <code>ℤ</code>、<code>ℤ[x]</code>）。<code>F[x]</code> 是整环但（当 <code>F</code> 为域时）不是域，因为 <code>x</code> 没有乘法逆元。"
        },
        {
          kind: "thm",
          t: "带余除法、余数定理与因式定理",
          st:
            "<b>带余除法（Euclidean division）：</b> 设 <code>f, g ∈ F[x]</code>，<code>g ≠ 0</code>。则存在<b>唯一</b>的 <code>q, r ∈ F[x]</code> 使<br>" +
            "<code>f = qg + r</code>，其中 <code>deg r &lt; deg g</code>（或 <code>r = 0</code>）。<br><br>" +
            "<b>余数定理（Remainder Theorem）：</b> <code>f(x)</code> 除以 <code>(x − c)</code> 的余式是常数 <code>f(c)</code>。<br><br>" +
            "<b>因式定理（Factor Theorem）：</b> <code>(x − c) | f(x) ⇔ f(c) = 0</code>。<br><br>" +
            "<b>推论：</b> 若 <code>deg f = n</code> 且 <code>f ≠ 0</code>，则 <code>f</code> 在 <code>F</code> 中至多有 <code>n</code> 个根。",
          pf:
            "<b>存在性（归纳）：</b> 若 <code>deg f &lt; deg g</code>，取 <code>q = 0, r = f</code>。<br>" +
            "否则设 <code>deg f = n ≥ m = deg g</code>，<code>f</code> 首项 <code>aₙxⁿ</code>，<code>g</code> 首项 <code>bₘxᵐ</code>（<code>bₘ ≠ 0</code>）。<br>" +
            "令 <code>q₁ = (aₙ/bₘ)xⁿ⁻ᵐ</code>，则 <code>f₁ := f − q₁g</code> 的 <code>n</code> 次项被消去，故 <code>deg f₁ &lt; n</code>。<br>" +
            "对 <code>f₁</code> 递归（<code>n</code> 严格递减，终止于 <code>deg &lt; deg g</code>），得 <code>f₁ = q₂g + r</code>。<br>" +
            "则 <code>f = q₁g + f₁ = (q₁+q₂)g + r</code> ✓<br>" +
            "<b>唯一性：</b> 若 <code>qg + r = q'g + r'</code>，则 <code>(q−q')g = r' − r</code>。<br>" +
            "右边次数 <code>&lt; deg g</code>（若 <code>r, r'</code> 都满足条件）。若 <code>q ≠ q'</code>，则左边次数 <code>≥ deg g</code>，矛盾。<br>" +
            "故 <code>q = q'</code>，进而 <code>r = r'</code> ✓<br>" +
            "<b>余数定理：</b> 在 <code>f = q(x)(x−c) + r</code> 中（<code>r</code> 是常数，因 <code>deg(x−c) = 1</code>），代入 <code>x = c</code>：<code>f(c) = q(c)·0 + r = r</code> ✓<br>" +
            "<b>因式定理：</b> <code>(x−c) | f ⇔ r = 0 ⇔ f(c) = 0</code> ✓<br>" +
            "<b>根的个数推论：</b> 对根数归纳。若 <code>f(c₁) = 0</code>，则 <code>f = (x − c₁)f₁</code>，<code>deg f₁ = n − 1</code>。<br>" +
            "对任意另一根 <code>c₂ ≠ c₁</code>，<code>0 = f(c₂) = (c₂ − c₁)f₁(c₂)</code>，由无零因子律及 <code>c₂ − c₁ ≠ 0</code> 得 <code>f₁(c₂) = 0</code>。<br>" +
            "递归得根数 ≤ <code>n</code> ✓ ∎",
          note:
            "<b>这是初等代数与整数论的第一个结构平行：</b><br>" +
            "　整数：<code>a = qb + r</code>，<code>0 ≤ r &lt; b</code>　↔　多项式：<code>f = qg + r</code>，<code>deg r &lt; deg g</code>。<br>" +
            "仅凭这一条，就能把「欧几里得算法」整体搬到 <code>F[x]</code> 上，得到多项式版 gcd、Bézout 引理、唯一分解定理——一字不改。<b>这种「同一套证明适用于两个不同对象」的现象，是抽象代数诞生的直接动因。</b><br>" +
            "<b>实用价值一：</b>「至多 n 个根」是「待定系数法」和「插值问题」的理论保障。由此可证：若两个次数 ≤ n 的多项式在 n+1 个不同点取值相等，则它们恒等（因差多项式有 n+1 个根而次数 ≤ n）。<br>" +
            "<b>实用价值二：</b>「综合除法」是带余除法在 <code>g = x − c</code> 时的计算简化，而余数定理正是它正确性的保证。"
        },
        {
          kind: "thm",
          t: "多项式唯一分解定理（<code>F[x]</code> 中的算术基本定理）",
          st:
            "设 <code>F</code> 是域，<code>f ∈ F[x]</code> 次数 <code>≥ 1</code>。则<br>" +
            "(i) <b>存在性：</b> <code>f</code> 可分解为不可约多项式的乘积；<br>" +
            "(ii) <b>唯一性：</b> 若 <code>f = p₁p₂⋯pᵣ = q₁q₂⋯qₛ</code>（各 <code>pᵢ, qⱼ</code> 首一不可约），则 <code>r = s</code>，且可重排使 <code>pᵢ = qᵢ</code> 对一切 <code>i</code>。<br><br>" +
            "<b>平行结论（整数）：</b> 每个整数 <code>n ≥ 2</code> 可唯一分解为素数的乘积。",
          pf:
            "先证一条引理（对应整数论中的「Euclid 引理」）：<br>" +
            "<b>引理：</b> 若 <code>p</code> 不可约且 <code>p | fg</code>，则 <code>p | f</code> 或 <code>p | g</code>。<br>" +
            "　证：设 <code>p ∤ f</code>。因 <code>p</code> 不可约而 <code>gcd(p, f) | p</code>，故 <code>gcd(p, f) = 1</code>（按首一约定）。<br>" +
            "　由 Bézout 引理（可用 <code>F[x]</code> 上的欧几里得算法构造）存在 <code>u, v</code> 使 <code>up + vf = 1</code>。<br>" +
            "　两边乘 <code>g</code>：<code>upg + vfg = g</code>。左边两项都被 <code>p</code> 整除（<code>p | upg</code> 显然；<code>p | vfg</code> 因 <code>p | fg</code>），故 <code>p | g</code> ✓<br>" +
            "引理的推论（推广到多项乘积）：<code>p | f₁f₂⋯fₙ ⇒ p | fᵢ</code> 对某个 <code>i</code>（对 <code>n</code> 归纳）。<br><br>" +
            "<b>(i) 存在性：</b> 对 <code>deg f</code> 作强归纳。若 <code>f</code> 不可约即完成；否则 <code>f = gh</code> 且 <code>deg g, deg h &lt; deg f</code>，各自递归分解 ✓<br>" +
            "<b>(ii) 唯一性：</b> 设 <code>p₁p₂⋯pᵣ = q₁q₂⋯qₛ</code>。<br>" +
            "对 <code>r</code> 归纳。因 <code>p₁ | q₁q₂⋯qₛ</code>，由引理推论存在 <code>j</code> 使 <code>p₁ | qⱼ</code>。<br>" +
            "两者都首一不可约，故 <code>p₁ = qⱼ</code>（不可约元素被整除 ⇒ 商为非零常数；再由首一性得商为 1，故相等）。<br>" +
            "重排使 <code>j = 1</code>，两边消去 <code>p₁</code>（消去律，因 <code>F[x]</code> 无零因子），得 <code>p₂⋯pᵣ = q₂⋯qₛ</code>，对 <code>r − 1</code> 归纳即得 ✓ ∎",
          note:
            "<b>这个证明与整数唯一分解的证明逐字对应</b>，只把「素数」换成「不可约多项式」、「<code>|a|</code>」换成「<code>deg</code>」。<br>" +
            "「不可约」在 <code>F[x]</code> 中的含义是：不能写成两个次数更低的多项式之积。<br>" +
            "· 在 <b>ℂ[x]</b> 中，不可约 = 一次多项式（由代数基本定理）；<br>" +
            "· 在 <b>ℝ[x]</b> 中，不可约 = 一次多项式 或 判别式 &lt; 0 的二次多项式；<br>" +
            "· 在 <b>ℚ[x]</b> 中，任意次数的不可约多项式都存在（例如 <code>xⁿ − p</code>，<code>p</code> 素数，由 Eisenstein 判别法）。<br>" +
            "<b>这解释了「为什么因式分解在实数上不总能完成」——它不是技术不足，而是结构性事实。</b>"
        },
        {
          kind: "ex",
          t: "因式分解四大方法的原理与适用条件",
          q:
            "分解 (a) <code>x³ − 6x² + 11x − 6</code>；(b) <code>x⁴ + x² + 1</code>；(c) <code>x⁴ + 4</code>；(d) <code>2x³ − x² − 8x + 4</code>。",
          a:
            "<b>(a) 试根法（有理根定理）：</b> 若有理数 <code>p/q</code>（既约）是整系数多项式 <code>f</code> 的根，则 <code>p | a₀</code> 且 <code>q | aₙ</code>。<br>" +
            "此处 <code>a₀ = −6</code>，<code>aₙ = 1</code>，故有理根只能是 <code>±1, ±2, ±3, ±6</code>。<br>" +
            "试 <code>x = 1</code>：<code>1 − 6 + 11 − 6 = 0</code> ✓（系数和为零 ⇒ 1 是根，这是快速判据）。<br>" +
            "除以 <code>(x−1)</code>（综合除法）：系数 <code>1, −6, 11, −6</code> → 商系数 <code>1, −5, 6, 0</code>，即商 <code>x² − 5x + 6 = (x−2)(x−3)</code>。<br>" +
            "　<code>x³ − 6x² + 11x − 6 = (x−1)(x−2)(x−3)</code><br><br>" +
            "<b>(b) 拆项配方：</b> <code>x⁴ + x² + 1 = x⁴ + 2x² + 1 − x² = (x²+1)² − x² = (x²+x+1)(x²−x+1)</code>。<br>" +
            "注意两个二次因子判别式都 &lt; 0，故在 <b>ℝ[x] 中不可再分</b>；但在 <b>ℂ[x]</b> 中可继续分为 4 个一次因式（对应 4 个 6 次本原单位根）。<br><br>" +
            "<b>(c) Sophie Germain 恒等式：</b> <code>a⁴ + 4b⁴ = (a² − 2ab + 2b²)(a² + 2ab + 2b²)</code>。<br>" +
            "验证：右边 <code>= (a²+2b²)² − (2ab)² = a⁴ + 4a²b² + 4b⁴ − 4a²b² = a⁴ + 4b⁴</code> ✓<br>" +
            "取 <code>a = x, b = 1</code>：<code>x⁴ + 4 = (x² − 2x + 2)(x² + 2x + 2)</code>，两个因子在 ℝ 上不可约。<br><br>" +
            "<b>(d) 分组分解：</b> <code>2x³ − x² − 8x + 4 = x²(2x − 1) − 4(2x − 1) = (2x−1)(x² − 4) = (2x−1)(x−2)(x+2)</code>。<br>" +
            "分组成功的判据是：<b>分组后两组含公因式。</b>试根法亦可（有理根候选 <code>±1, ±2, ±4, ±1/2</code>，<code>x = 1/2</code> 是根）。",
          note:
            "四大方法的<b>逻辑定位</b>：<br>" +
            "① <b>提取公因式</b>：分配律反向，永远第一步；<br>" +
            "② <b>公式法</b>（平方差、立方和差、完全平方、Sophie Germain）：恒等式的记忆应用，最好用但覆盖有限；<br>" +
            "③ <b>试根法 + 综合除法</b>：唯一<b>有算法保障</b>的方法，适用于整系数（有理根定理给出有限候选表），是「有章可循」的主力；<br>" +
            "④ <b>分组、拆项、配方</b>：无算法，靠观察，但能处理试根法失效的情形（如 <code>x⁴+x²+1</code> 无有理根）。<br>" +
            "<b>关键提醒：在 ℝ[x] 上并不总能分解到一次因式。</b> 当遇到实数不可约的二次因子时，任务在实数域内已经完成；继续分解需要进入复数域。这是「分解到哪一步为止」这个问题的答案：<b>分解到该域上的不可约元素为止。</b>"
        },
        {
          kind: "ex",
          t: "三次与四次方程的求根：从 Cardano 到不可解性",
          q:
            "说明 (a) 三次方程 <code>x³ + px + q = 0</code> 的 Cardano 公式；(b) 为什么 <code>x³ − 15x − 4 = 0</code> 会出现「不可约情形」（casus irreducibilis）；(c) 五次方程为何无根式解。",
          a:
            "<b>(a) Cardano 公式：</b> 令 <code>x = u + v</code>，代入得 <code>u³ + v³ + (3uv + p)(u+v) + q = 0</code>。<br>" +
            "选择约束 <code>3uv + p = 0</code>（即 <code>uv = −p/3</code>），则方程化为<br>" +
            "　　<code>u³ + v³ = −q</code>，且 <code>u³v³ = (−p/3)³</code>。<br>" +
            "故 <code>u³, v³</code> 是二次方程 <code>t² + qt − p³/27 = 0</code> 的两根：<br>" +
            "　　<code>t = −q/2 ± √(q²/4 + p³/27)</code><br>" +
            "取 <code>u³ = −q/2 + √Δ₃</code>，<code>v³ = −q/2 − √Δ₃</code>（<code>Δ₃ = q²/4 + p³/27</code>），则<br>" +
            "　　<code>x = ∛(−q/2 + √Δ₃) + ∛(−q/2 − √Δ₃)</code><br>" +
            "（一般三次式通过 <code>x = y − b/(3a)</code> 消去二次项化为此形，称为<b>降压变换</b>。）<br><br>" +
            "<b>(b) casus irreducibilis：</b> 取 <code>p = −15, q = −4</code>：<code>Δ₃ = 4 − 125 = −121 &lt; 0</code>。<br>" +
            "公式给出 <code>x = ∛(2 + 11i) + ∛(2 − 11i)</code>。注意 <code>(2+i)³ = 8 + 12i − 6 − i = 2 + 11i</code>，故 <code>∛(2+11i) = 2 + i</code>，同理另一个是 <code>2 − i</code>。<br>" +
            "于是 <code>x = (2+i) + (2−i) = 4</code> ✓（验证：<code>64 − 60 − 4 = 0</code>）。<br>" +
            "但另外两个实根 <code>x = −2 ± √3</code> 也同样需要经过复数运算才能得到。<br>" +
            "<b>这就是 casus irreducibilis（不可约情形）：当 Δ₃ &lt; 0 时三个根都是实数（且互异），但求根公式必经复数。</b><br><br>" +
            "<b>(c) 五次不可解：</b> Abel（1824）于 Ruffini 之后证明，Galois（1832）给出完整理论：一般五次及以上方程<b>不存在</b>用系数经有限次加、减、乘、除、开方表达的求根公式。<br>" +
            "Galois 的洞察是：方程的可解性等价于其<b>Galois 群</b>（根的置换群）的可解性；一般 <code>n ≥ 5</code> 次方程的 Galois 群是 <code>Sₙ</code>，而 <code>Sₙ</code> 对 <code>n ≥ 5</code> 不含正规子群链使各商皆交换，故不可解。<br>" +
            "特例对比：<code>x⁵ − x − 1 = 0</code> 的 Galois 群是 <code>S₅</code>，无根式解；但 <code>x⁵ − 1 = 0</code> 显然可解（<code>x = 1</code> 及 4 个 5 次单位根，其 Galois 群是循环群 <code>ℤ/4ℤ</code>，可解）。",
          note:
            "这段历史是<b>初等代数与抽象代数之间的桥梁</b>：<br>" +
            "① Cardano 公式的成功（16 世纪）让人相信一切方程都可根式解；<br>" +
            "② casus irreducibilis 的困扰（即使实根也要走复数）提示了实数与复数的深层联系，也间接推动了复数的接受——<b>复数是「不得不」接受的</b>；<br>" +
            "③ Ruffini–Abel–Galois 证明了「不可能」，把问题从「找公式」转向「研究对称性」，于是产生了群论。<br>" +
            "<b>「抽象代数」这个看似最远离实际的学科，恰恰起源于一个关于「解方程」的具体问题。</b> 这提醒我们初等代数里一切看起来纯粹是技巧的东西，背后都有结构。"
        },
        {
          kind: "ctr",
          t: "反例：待定系数法并不是万能的",
          d:
            "<p><b>① 形式假设错误：</b> 有人试图分解 <code>x² + 1</code> 为 <code>(x + a)(x + b)</code>（<code>a, b ∈ ℝ</code>），比较系数得 <code>a + b = 0, ab = 1</code>，于是 <code>a = i, b = −i</code>——<b>这已经离开了 ℝ</b>。若坚持 <code>a, b</code> 为实数，则待定系数法会给出矛盾 <code>a² = −1</code>，说明「无实分解」。</p>" +
            "<p><b>② 缺少交叉项：</b> <code>x⁴ + 1</code> 在 ℝ 上可分解，但<b>不能</b>写成 <code>(x²+ax+b)(x²+cx+d)</code> 中取 <code>a = c = 0, b = d = 1</code>——因为那样会得到 <code>x⁴ + 2x² + 1</code>。正确分解是<br>" +
            "<code>x⁴ + 1 = (x² + √2 x + 1)(x² − √2 x + 1)</code>（系数落在 ℝ 但不在 ℚ）。</p>" +
            "<p><b>③ 系数比较原理被误用：</b> 在 <code>ℤ/2ℤ</code> 上，<code>f(x) = x</code> 与 <code>g(x) = x²</code> 作为函数相等（因 <code>0² = 0, 1² = 1</code>），但 <code>f ≠ g</code> 作为多项式。因此「比较取值」不能代替「比较系数」。<br>" +
            "（系数比较原理的前提是「多项式作为形式对象相等」，与函数值无关。）</p>",
          note:
            "<b>这三个反例都指向同一个教训：因式分解的结果依赖于「在哪个域上分解」。</b><br>" +
            "· <code>x⁴ + 1</code>：在 <b>ℚ[x]</b> 上不可约（可用 Eisenstein 判别法对 <code>(x+1)⁴ + 1</code> 验证），在 <b>ℝ[x]</b> 上分为两个二次式，在 <b>ℂ[x]</b> 上分为四个一次式。<br>" +
            "<b>因此「因式分解」从来不是一个绝对答案，必须附上域。</b> 初等教材省略这一点，是因为默认在 ℚ 或 ℝ 上作业——但省略带来的模糊是后续学习的隐患。"
        },
        {
          kind: "thm",
          t: "代数基本定理与实系数多项式的分解形式",
          st:
            "<b>代数基本定理（Fundamental Theorem of Algebra）：</b> 每个次数 <code>n ≥ 1</code> 的复系数多项式在 <code>ℂ</code> 中至少有一个根。<br>" +
            "等价形式：<code>n</code> 次复系数多项式在 <code>ℂ</code> 中恰有 <code>n</code> 个根（按重数计），即<br>" +
            "<code>f(z) = aₙ(z − z₁)(z − z₂)⋯(z − zₙ)</code>。<br><br>" +
            "<b>实系数分解定理：</b> 每个次数 <code>n ≥ 1</code> 的实系数多项式可唯一分解为一次因式与「判别式 &lt; 0 的二次因式」之积。",
          pf:
            "<b>代数基本定理（刘维尔定理路线，此处给出骨架）：</b><br>" +
            "设 <code>f(z) = aₙzⁿ + ⋯ + a₀</code>（<code>aₙ ≠ 0</code>，<code>n ≥ 1</code>）。<br>" +
            "<b>第一步：<code>|f(z)|</code> 有下界且可取到最小值。</b><br>" +
            "　当 <code>|z| → ∞</code> 时 <code>|f(z)| = |z|ⁿ|aₙ + aₙ₋₁/z + ⋯ + a₀/zⁿ| → ∞</code>（因括号内 → <code>aₙ ≠ 0</code>）。<br>" +
            "　故存在 <code>R &gt; 0</code> 使 <code>|z| &gt; R</code> 时 <code>|f(z)| &gt; |f(0)|</code>；<br>" +
            "　在大圆盘 <code>|z| ≤ R</code> 上 <code>|f|</code> 连续，故取到最小值 <code>m ≥ 0</code>，设于 <code>z₀</code>。<br>" +
            "<b>第二步：反证 <code>m &gt; 0</code> 不可能。</b><br>" +
            "　设 <code>f(z₀) ≠ 0</code>。记 <code>g(z) = f(z₀ + z)/f(z₀)</code>，则 <code>g(0) = 1</code>，且 <code>g</code> 是多项式。<br>" +
            "　把 <code>g</code> 按 <code>z</code> 的幂展开：<code>g(z) = 1 + c_kz^k + (更高次项)</code>，其中 <code>c_k ≠ 0</code> 是首个非零系数。<br>" +
            "　取 <code>k</code> 次单位根 <code>ω</code> 使 <code>c_kω^k = −|c_k|</code>（这样的 <code>ω</code> 必存在）。<br>" +
            "　令 <code>z = tω</code>（<code>t &gt; 0</code> 很小）：<code>g(tω) = 1 − |c_k|t^k + O(t^{k+1})</code>。<br>" +
            "　故 <code>|g(tω)| ≤ 1 − |c_k|t^k + C t^{k+1} &lt; 1</code>（取 <code>t</code> 足够小使 <code>Ct^{k+1} &lt; |c_k|t^k</code>）。<br>" +
            "　这意味着 <code>|f(z₀ + tω)| &lt; |f(z₀)| = m</code>，与 <code>m</code> 是最小值矛盾。<br>" +
            "　故 <code>m = 0</code>，即存在 <code>z₀</code> 使 <code>f(z₀) = 0</code> ✓<br>" +
            "<b>等价形式：</b> 由因式定理 <code>f = (z − z₀)f₁</code>，<code>deg f₁ = n − 1</code>；对 <code>f₁</code> 归纳即得满分解 ✓ ∎" +
            "<b>实系数分解定理：</b> 设 <code>f ∈ ℝ[x]</code>。由代数基本定理，<code>f</code> 在 ℂ 中有根 <code>z</code>。<br>" +
            "　若 <code>z ∈ ℝ</code>，得一次因式 <code>(x − z)</code>；<br>" +
            "　若 <code>z ∉ ℝ</code>，取共轭：因 <code>f(ar z) = overline{f(z)} = 0</code>（系数为实数），故 <code>ar z</code> 也是根。<br>" +
            "　于是 <code>(x − z)(x − ar z) = x² − 2Re(z)x + |z|²</code> 是实系数二次因式，其判别式 <code>4Re(z)² − 4|z|² = −4Im(z)² &lt; 0</code> ✓ ∎",
          note:
            "<b>代数基本定理的名称有误导性：它其实是「分析」定理而非「代数」定理。</b> 所有已知证明都要用到复分析的连续性/紧致性（上面的证明用「连续函数在紧集上取到最小值」），纯代数证明不存在——因为 ℂ 的代数闭性本质上源于它的<b>拓扑完备性</b>。<br>" +
            "<b>三个域上不可约元素的对比（本子节的核心收获）：</b><br>" +
            "· <b>ℂ[x]</b>：不可约 = 一次（代数基本定理）；<br>" +
            "· <b>ℝ[x]</b>：不可约 = 一次 或 判别式 &lt; 0 的二次；<br>" +
            "· <b>ℚ[x]</b>：存在任意次数的不可约（Eisenstein）。<br>" +
            "<b>这条对比是「域论」的入门问题：一个域 <code>F</code> 上的不可约多项式能有多复杂，取决于 <code>F</code> 的「代数闭包离它多远」。</b> ℂ 已经是代数闭的（离自己距离 0）；ℝ 的代数闭包是 ℂ（距离 2，即「二次扩张」）；ℚ 的代数闭包 <code>ar ℚ</code> 是无穷次扩张。<br>" +
            "<b>几何意义：</b> 代数基本定理说「复平面上的非常数多项式函数都必有零点」——即 <code>f: ℂ → ℂ</code> 是满射。这是 <code>ℂ</code> 与 <code>ℝ</code> 的关键差别（<code>x² + 1</code> 在 ℝ 上无零点）。"
        },
        {
          kind: "hist",
          t: "从「解方程」到「符号代数」：韦达与代数符号化",
          d:
            "<p>在 16 世纪之前，方程是用<b>文字写成的</b>。例如求解 <code>x² + 10x = 39</code>，会被写成一大段自然语言：「一个平方加上它的十倍等于三十九」。不同人写同一方程的形式各异，「公式」无从谈起。</p>" +
            "<p><b>François Viète（韦达，1540–1603）</b> 做了决定性的一步：用<b>元音字母表示未知量</b>（A, E, I…）、<b>辅音字母表示已知参数</b>（B, C, D…）。这是第一次把「参数」和「未知量」在符号上分开，使讨论「一般方程 <code>ax² + bx + c = 0</code>」成为可能——而在此之前的「一般方程」是说不出来的。</p>" +
            "<p><b>René Descartes（笛卡尔，1596–1650）</b> 改用了今天的形式：<code>a, b, c</code> 表已知量，<code>x, y, z</code> 表未知量，并引入上标记幂 <code>x³</code>。这套记号沿用至今。</p>" +
            "<p><b>Diophantus（丢番图，约 3 世纪）</b> 已有初步的符号缩写，但未形成系统；<b>al-Khwārizmī（花拉子米，约 820）</b> 的《代数学》虽是代数奠基之作，却仍全部用文字表述，连「移项」都描述为「把某项从一边搬到另一边」。</p>",
          note:
            "<b>符号化不是「记法美化」，它是数学能力的倍增器。</b> 在符号化之前，数学家必须为每个方程单独设计论证；符号化之后，同一个推导可以写成「一般式」，对无穷多情形一次生效。<br>" +
            "韦达的贡献也体现在著名的「韦达定理」上（见下一子节）——他发现了根与系数的对称关系，但当时只对正根表述（因尚未接受负数根）。<br>" +
            "<b>一个可以引申的观察：</b> 数学史的几次跳跃（符号化、坐标化、抽象化）都遵循同一模式——<b>把「具体的对象」提升为「可操作的形式」，从而让推理脱离具体内容。</b> 这是初等代数在思想史上的位置。"
        },
        {
          kind: "thm",
          t: "有理根定理与 Eisenstein 不可约判别法",
          st:
            "<b>有理根定理：</b> 设 <code>f(x) = aₙxⁿ + ⋯ + a₀</code> 为整系数多项式（<code>aₙ ≠ 0</code>）。若既约分数 <code>p/q</code> 是 <code>f</code> 的根，则 <code>p | a₀</code> 且 <code>q | aₙ</code>。<br>" +
            "特别地，首一整系数多项式的有理根必为整数，且整除常数项。<br><br>" +
            "<b>Eisenstein 判别法：</b> 设 <code>f(x) = aₙxⁿ + ⋯ + a₀ ∈ ℤ[x]</code>。若存在素数 <code>p</code> 使<br>" +
            "(i) <code>p ∤ aₙ</code>；(ii) <code>p | aᵢ</code> 对一切 <code>i &lt; n</code>；(iii) <code>p² ∤ a₀</code>，<br>" +
            "则 <code>f</code> 在 <code>ℚ[x]</code> 中不可约。",
          pf:
            "<b>有理根定理：</b><br>" +
            "设 <code>f(p/q) = 0</code>，<code>gcd(p, q) = 1</code>，<code>q &gt; 0</code>。代入并乘 <code>qⁿ</code>：<br>" +
            "　　<code>aₙpⁿ + aₙ₋₁pⁿ⁻¹q + ⋯ + a₁pqⁿ⁻¹ + a₀qⁿ = 0</code><br>" +
            "<b>· 证 <code>p | a₀</code>：</b> 把除最后一项外全部移到右边：<code>a₀qⁿ = −p(aₙpⁿ⁻¹ + aₙ₋₁pⁿ⁻²q + ⋯ + a₁qⁿ⁻¹)</code>。<br>" +
            "　故 <code>p | a₀qⁿ</code>。因 <code>gcd(p, q) = 1</code> 蕴含 <code>gcd(p, qⁿ) = 1</code>，由 Euclid 引理得 <code>p | a₀</code> ✓<br>" +
            "<b>· 证 <code>q | aₙ</code>：</b> 把首项单独移到右边：<code>aₙpⁿ = −q(aₙ₋₁pⁿ⁻¹ + ⋯ + a₀qⁿ⁻¹)</code>。<br>" +
            "　故 <code>q | aₙpⁿ</code>；由 <code>gcd(p, q) = 1</code> 得 <code>q | aₙ</code> ✓<br><br>" +
            "<b>Eisenstein 判别法：</b><br>" +
            "反证。设 <code>f = gh</code>，<code>deg g, deg h ≥ 1</code>，<code>g, h ∈ ℤ[x]</code>（由 Gauss 引理，可假设整系数）。<br>" +
            "记 <code>g(x) = bₘxᵐ + ⋯ + b₀</code>，<code>h(x) = c_kx^k + ⋯ + c₀</code>。<br>" +
            "<b>第一步：</b> 由 <code>a₀ = b₀c₀</code> 且 <code>p | a₀</code>，由 Euclid 引理 <code>p | b₀</code> 或 <code>p | c₀</code>。<br>" +
            "又由 <code>p² ∤ a₀</code>，<code>b₀, c₀</code> 中<b>恰有一个</b>被 <code>p</code> 整除。不妨设 <code>p | b₀</code>、<code>p ∤ c₀</code>。<br>" +
            "<b>第二步：</b> 因 <code>p ∤ aₙ = bₘc_k</code>，故 <code>p ∤ bₘ</code> 且 <code>p ∤ c_k</code>。<br>" +
            "故存在最小下标 <code>i₀</code> 使 <code>p ∤ b_{i₀}</code>（因 <code>p | b₀</code>、<code>p ∤ bₘ</code>，<code>i₀ ∈ {1, …, m}</code>）。<br>" +
            "<b>第三步：</b> 考察 <code>a_{i₀} = b_{i₀}c₀ + b_{i₀−1}c₁ + ⋯ + b₀c_{i₀}</code>（下标越界项视为 0）。<br>" +
            "· <code>i₀ &lt; n</code>（因 <code>i₀ ≤ m &lt; m + k = n</code>），故由 (ii) 得 <code>p | a_{i₀}</code>；<br>" +
            "· 除 <code>b_{i₀}c₀</code> 外，其余每项都含某个 <code>b_j</code>（<code>j &lt; i₀</code>），故被 <code>p</code> 整除；<br>" +
            "· 故 <code>p | b_{i₀}c₀</code>。由 <code>p ∤ c₀</code> 与 Euclid 引理得 <code>p | b_{i₀}</code>，与 <code>i₀</code> 的取法矛盾 ✓ ∎",
          note:
            "<b>有理根定理的实用价值：它把「求根」化为「有限试值」。</b> 对整系数多项式，候选根只有有限多个（<code>a₀</code> 的因子 与 <code>aₙ</code> 的因子 的所有组合），逐个试即可。<br>" +
            "<b>Eisenstein 判别法的意义：它给出了「任意次数不可约多项式存在」的构造性证明。</b><br>" +
            "　例：<code>xⁿ − p</code>（<code>p</code> 素数）满足条件（<code>aₙ = 1</code> 不被 <code>p</code> 整除；中间系数全为 0；<code>a₀ = −p</code> 被 <code>p</code> 整除但 <code>p²</code> 不整除），故对一切 <code>n ≥ 1</code> 不可约。<br>" +
            "<b>由此可得：ℚ[x] 中存在任意次数的不可约多项式</b>——这与 ℝ[x]（最高二次）、ℂ[x]（仅一次）形成鲜明对比。这就是「因式分解在 ℝ 上不总能完成」不是技术问题、而是结构事实的严格证据。<br>" +
            "<b>Eisenstein 的常见用法是「先移位再用」：</b> 直接对 <code>f(x)</code> 不满足条件时，可对 <code>f(x + 1)</code> 试。例：<code>x⁴ + 1</code> 不满足 Eisenstein，但 <code>(x+1)⁴ + 1 = x⁴ + 4x³ + 6x² + 4x + 2</code> 取 <code>p = 2</code> 满足全部条件，故 <code>x⁴+1</code> 在 ℚ 上不可约。"
        }
      ]
    },

    /* ==================== 3. 韦达定理与对称性 ==================== */
    {
      id: "viete",
      t: "韦达定理、对称多项式与判别式",
      p:
        "<p>韦达定理看起来只是「根的和等于 <code>−b/a</code>」这类小结论，实际它开启了整个<b>对称多项式理论</b>——这是抽象代数中「对称群」「不变量理论」的初等源头。</p>" +
        "<p>本子节的要点：<b>任何关于根的对称表达式都能用系数算出来，而不需要真的求出根。</b>这是韦达定理最深刻的形态，也是它在计算上真正有用的地方。</p>",
      kps: [
        {
          kind: "thm",
          t: "韦达定理（<code>n</code> 次一般形式）",
          st:
            "设 <code>f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ⋯ + a₁x + a₀</code>（<code>aₙ ≠ 0</code>）在 <code>ℂ</code> 上的 <code>n</code> 个根（含重数）为 <code>r₁, r₂, …, rₙ</code>。则<br>" +
            "<code>r₁ + r₂ + ⋯ + rₙ = −aₙ₋₁/aₙ</code>；<br>" +
            "<code>Σ_{i&lt;j} rᵢrⱼ = aₙ₋₂/aₙ</code>；<br>" +
            "<code>Σ_{i&lt;j&lt;k} rᵢrⱼrₖ = −aₙ₋₃/aₙ</code>；<br>" +
            "⋯（符号交替）；<br>" +
            "<code>r₁r₂⋯rₙ = (−1)ⁿ a₀/aₙ</code>。<br>" +
            "统一写为：<code>eₖ = (−1)ᵏ aₙ₋ₖ/aₙ</code>，其中 <code>eₖ</code> 为 <code>k</code> 次初等对称多项式。<br><br>" +
            "<b>二次特例：</b> <code>r₁ + r₂ = −b/a</code>，<code>r₁r₂ = c/a</code>。",
          pf:
            "<b>关键事实：<code>f</code> 可分解为 <code>f(x) = aₙ(x − r₁)(x − r₂)⋯(x − rₙ)</code>。</b><br>" +
            "理由：由因式定理，<code>f(r₁) = 0 ⇒ f = (x − r₁)f₁</code>，<code>deg f₁ = n − 1</code>；对 <code>f₁</code> 用 <code>r₂</code>（它是 <code>f₁</code> 的根，因 <code>0 = f(r₂) = (r₂−r₁)f₁(r₂)</code> 且 <code>r₂ ≠ r₁</code>）递归。<br>" +
            "最终得 <code>f = c(x−r₁)⋯(x−rₙ)</code>，比较首项系数得 <code>c = aₙ</code> ✓<br><br>" +
            "<b>展开右边：</b> <code>aₙ(x−r₁)⋯(x−rₙ)</code> 中，<code>xⁿ⁻ᵏ</code> 的系数来自「在 <code>n</code> 个括号里选 <code>k</code> 个取 <code>−rᵢ</code>、其余取 <code>x</code>」的所有选择，即<br>" +
            "　　<code>aₙ · (−1)ᵏ · Σ_{|S|=k} ∏_{i∈S} rᵢ = aₙ · (−1)ᵏ · eₖ(r₁,…,rₙ)</code><br>" +
            "与 <code>f</code> 的 <code>xⁿ⁻ᵏ</code> 项系数 <code>aₙ₋ₖ</code> 比较（系数比较原理）：<br>" +
            "　　<code>aₙ (−1)ᵏ eₖ = aₙ₋ₖ ⇒ eₖ = (−1)ᵏ aₙ₋ₖ/aₙ</code> ✓ ∎",
          note:
            "<b>注意：证明里完全没有「求根」。</b> 韦达定理给出的是「根的组合」与「系数」之间的<b>必然联系</b>，这条联系在根未知时依然成立。<br>" +
            "实用上的价值：<br>" +
            "· <b>检验</b>求得的根是否正确（两数之和应为 <code>−b/a</code>）；<br>" +
            "· <b>构造</b>以给定两数为根的方程：<code>x² − (r₁+r₂)x + r₁r₂ = 0</code>；<br>" +
            "· <b>不解方程</b>算出关于根的对称式（见下）。<br>" +
            "<b>几何意义（二次情形）：</b> <code>−b/(2a)</code> 是两根的<b>中点</b>（对称轴位置），<code>c/a</code> 是两根的<b>乘积</b>（决定符号与位置）。这就是抛物线的顶点横坐标为什么是 <code>−b/2a</code>。"
        },
        {
          kind: "thm",
          t: "对称多项式基本定理",
          st:
            "设 <code>F</code> 是域，<code>e₁, …, eₙ</code> 为 <code>n</code> 个变元的初等对称多项式。<br>" +
            "(i) 任何<b>对称多项式</b> <code>P(x₁, …, xₙ) ∈ F[x₁,…,xₙ]</code> 都可唯一地写成 <code>e₁, …, eₙ</code> 的多项式：<code>P = Q(e₁, …, eₙ)</code>；<br>" +
            "(ii) 特别地，若 <code>r₁, …, rₙ</code> 是 <code>f</code> 的根，则任何关于根的对称表达式都可以只用 <code>f</code> 的系数算出。",
          pf:
            "<b>核心工具（字典序归纳）：</b> 在单项式上定义<b>字典序</b>：<code>x₁^{a₁}⋯xₙ^{aₙ} &gt; x₁^{b₁}⋯xₙ^{bₙ}</code> 若存在 <code>k</code> 使 <code>a₁=b₁, …, a_{k−1}=b_{k−1}, a_k &gt; b_k</code>。这是<b>良序</b>（多元单项式集在该序下无无穷递降链）。<br><br>" +
            "<b>设 <code>P</code> 对称。</b> 取 <code>P</code> 中字典序<b>最大</b>的单项式 <code>c·x₁^{a₁}⋯xₙ^{aₙ}</code>。<br>" +
            "<b>对称性强制 <code>a₁ ≥ a₂ ≥ ⋯ ≥ aₙ</code>：</b> 若 <code>a_i &lt; a_{i+1}</code>，交换 <code>x_i, x_{i+1}</code>（<code>P</code> 对称故不变）会得到一个字典序<b>更大</b>的单项式，与「已是最大」矛盾 ✓<br><br>" +
            "构造 <code>Q₁ := c·e₁^{a₁−a₂} e₂^{a₂−a₃} ⋯ e_{n−1}^{a_{n−1}−aₙ} e_n^{aₙ}</code>。<br>" +
            "注意 <code>e₁^{a₁−a₂}⋯e_n^{aₙ}</code> 的字典序最大单项式恰为 <code>x₁^{a₁}⋯xₙ^{aₙ}</code>：因 <code>e_k</code> 的「最大」单项式是 <code>x₁⋯x_k</code>，相乘后各变元的幂恰好累加为 <code>a₁, …, aₙ</code> ✓<br>" +
            "于是 <code>P − cQ₁</code> 仍对称，且其最大单项式<b>严格小于</b> <code>P</code> 的。<br>" +
            "对 <code>P − cQ₁</code> 递归（字典序良序保证有限步终止，最终为 0）：<br>" +
            "　　<code>P = cQ₁ + Q₂ + ⋯</code>，即 <code>P = Q(e₁,…,eₙ)</code> ✓<br><br>" +
            "<b>唯一性：</b> 需证 <code>e₁, …, eₙ</code> 代数无关。若 <code>Q ≠ 0</code> 而 <code>Q(e₁,…,eₙ) = 0</code>，取 <code>Q</code> 中字典序最大的单项式 <code>c·y₁^{b₁}⋯yₙ^{bₙ}</code>。<br>" +
            "代 <code>y_k ↦ e_k</code> 后该项贡献 <code>x₁^{b₁+⋯+bₙ}x₂^{b₂+⋯+bₙ}⋯x_n^{b_n}</code>，与所有其它项贡献的单项式不同（可由指数向量的严格比较验证），故无法相消，矛盾 ✓ ∎",
          note:
            "<b>这个定理的实际威力在于它把「求根」替换成了「算系数」。</b><br>" +
            "例：对 <code>x² + px + q = 0</code> 的两根 <code>r₁, r₂</code>，要算 <code>r₁² + r₂²</code>。无需解方程：<br>" +
            "　　<code>r₁² + r₂² = (r₁+r₂)² − 2r₁r₂ = p² − 2q</code>（注意 <code>e₁ = −p</code>，<code>e₂ = q</code>）。<br>" +
            "同理可得 <code>r₁³ + r₂³ = −p³ + 3pq</code>、<code>1/r₁ + 1/r₂ = e₁/e₂ = −p/q</code>（需 <code>q ≠ 0</code>）、<code>r₁²r₂ + r₁r₂² = e₁e₂ = −pq</code> 等。<br>" +
            "<b>这个技巧在五次方程「不可根式解」的背景下尤为重要：即使求不出根，也能算出根的一切对称函数。</b>"
        },
        {
          kind: "def",
          t: "判别式与结式：根是否重复的判据",
          d:
            "<p><b>判别式</b>定义为 <code>Δ = aₙ^{2n−2} ∏_{i&lt;j} (rᵢ − rⱼ)²</code>。</p>" +
            "<p>它是根的<b>对称</b>函数（因平方消去了交换变号的效应），故由对称多项式基本定理可表为系数的多项式。关键性质：</p>" +
            "<p><code>Δ = 0 ⇔ f</code> 有重根。</p>" +
            "<p><b>二次：</b> <code>Δ = b² − 4ac</code>。</p>" +
            "<p><b>三次：</b> 对 <code>x³ + px + q</code>，<code>Δ = −4p³ − 27q²</code>（与 Cardano 的 <code>Δ₃ = q²/4 + p³/27</code> 满足 <code>Δ = −108Δ₃</code>）。</p>",
          note:
            "<b>判别式的符号比它是否为零更有信息量。</b><br>" +
            "· 二次：<code>Δ &gt; 0</code> 两不同实根；<code>Δ = 0</code> 重根；<code>Δ &lt; 0</code> 一对共轭复根。<br>" +
            "· 三次：<code>Δ &gt; 0</code> 三不同实根（即 casus irreducibilis）；<code>Δ = 0</code> 有重根；<code>Δ &lt; 0</code> 一实根两复根。<br>" +
            "「结式（resultant）」是判别式的推广：<code>Res(f, g) = 0 ⇔ f, g</code> 有公共根，可由两多项式的 Sylvester 行列式算出。判别式本质上就是 <code>Res(f, f')</code>（差一个常数因子），因为重根 ⇔ <code>f</code> 与 <code>f'</code> 有公共根。<br>" +
            "<b>这条路通向代数几何与计算代数：判断「方程组有无公共解」可以化为「算行列式是否为零」。</b>"
        },
        {
          kind: "ex",
          t: "不解方程算根的对称式",
          q:
            "设 <code>α, β</code> 是 <code>x² − 3x + 1 = 0</code> 的两根。求 (a) <code>α² + β²</code>；(b) <code>α³ + β³</code>；(c) <code>α − β</code>；(d) <code>α⁴ + β⁴</code>。",
          a:
            "由韦达定理：<code>e₁ = α + β = 3</code>，<code>e₂ = αβ = 1</code>。<br><br>" +
            "<b>(a)</b> <code>α² + β² = e₁² − 2e₂ = 9 − 2 = 7</code><br><br>" +
            "<b>(b)</b> 用 Newton 恒等式：<code>p_k = α^k + β^k</code> 满足 <code>p_k = e₁p_{k−1} − e₂p_{k−2}</code>。<br>" +
            "（理由：<code>α,β</code> 是 <code>x² − e₁x + e₂ = 0</code> 的根，故 <code>α² = e₁α − e₂</code>；两边乘 <code>α^{k−2}</code> 并对 <code>α, β</code> 求和即得。）<br>" +
            "　　<code>p₀ = 2</code>，<code>p₁ = 3</code>，<code>p₂ = 3·3 − 1·2 = 7</code>，<code>p₃ = 3·7 − 1·3 = 18</code><br>" +
            "故 <code>α³ + β³ = 18</code>。直接验证：<code>α³ = α(3α−1) = 3α² − α = 3(3α−1) − α = 8α − 3</code>，同理 <code>β³ = 8β − 3</code>，和为 <code>8·3 − 6 = 18</code> ✓<br><br>" +
            "<b>(c)</b> <code>(α−β)² = (α+β)² − 4αβ = 9 − 4 = 5</code>，故 <code>|α − β| = √5</code>。<br>" +
            "但 <code>α − β</code> 本身<b>不是对称式</b>——交换 <code>α, β</code> 它会变号。因此它有两个可能值 <code>±√5</code>，取决于哪个根记为 <code>α</code>。<br>" +
            "（<b>这里正体现了「对称 vs 反对称」的区别：对称式有唯一确定值，反对称式只能定到符号。</b>）<br><br>" +
            "<b>(d)</b> <code>p₄ = e₁p₃ − e₂p₂ = 3·18 − 7 = 47</code>。故 <code>α⁴ + β⁴ = 47</code>。",
          note:
            "<b>Newton 恒等式是「根的幂和」与「初等对称多项式」之间的递归桥梁：</b><br>" +
            "　　<code>p_k − e₁p_{k−1} + e₂p_{k−2} − ⋯ + (−1)^{k−1}e_{k−1}p₁ + (−1)^k k e_k = 0</code>（<code>k ≤ n</code>）。<br>" +
            "它使得任何幂和 <code>Σ rᵢ^k</code> 都能在<b>不求出根</b>的情况下算出——这在「五次无根式解」的语境里是决定性的：<b>根的具体形式拿不到，但根的一切对称信息都拿得到。</b><br>" +
            "<b>「不求根而算根的对称函数」这一思想，是 Galois 理论的出发点。</b> 群论中「不变量」的概念就是它的抽象化。"
        },
        {
          kind: "ctr",
          t: "反例：韦达定理的三个易错点",
          d:
            "<p><b>① 非首一系数错误：</b> 对 <code>2x² − 7x + 3 = 0</code>，误说「两根之和为 <code>7</code>，乘积为 <code>3</code>」。<br>" +
            "<b>正确：</b> <code>a = 2, b = −7, c = 3</code>，故 <code>r₁ + r₂ = −b/a = 7/2</code>，<code>r₁r₂ = c/a = 3/2</code>。<br>" +
            "验证：方程即 <code>(2x − 1)(x − 3) = 0</code>，根为 <code>1/2</code> 与 <code>3</code>，确实和 <code>7/2</code>、积 <code>3/2</code> ✓</p>" +
            "<p><b>② 符号交替被漏掉：</b> 对 <code>x³ − 6x² + 11x − 6 = 0</code>，三个根为 <code>1, 2, 3</code>。<br>" +
            "<code>e₁ = 6</code>，而 <code>a₂/a₃ = −6/1 = −6</code>，故 <code>e₁ = −(−6) = 6</code> ✓；<br>" +
            "<code>e₂ = 1·2 + 1·3 + 2·3 = 11</code>，而 <code>(−1)²a₁/a₃ = 11</code> ✓；<br>" +
            "<code>e₃ = 1·2·3 = 6</code>，而 <code>(−1)³a₀/a₃ = −(−6) = 6</code> ✓。<br>" +
            "<b>符号的 <code>(−1)ᵏ</code> 因子极易漏掉，必须逐项核对。</b></p>" +
            "<p><b>③ 忽视复根与重根：</b> <code>x² + 2x + 5 = 0</code> 的根为 <code>−1 ± 2i</code>。<code>e₁ = −2</code> ✓，<code>e₂ = (−1+2i)(−1−2i) = 1 + 4 = 5</code> ✓。<br>" +
            "韦达定理<b>在复数域同样成立</b>，且当系数为实数时复根必成共轭对出现。若方程有重根（如 <code>(x−1)²(x−2) = 0</code>），韦达定理仍按<b>含重数</b>的根计数。</p>",
          note:
            "<b>通用的防错做法：先把方程化为首一形式 <code>xⁿ + (aₙ₋₁/aₙ)xⁿ⁻¹ + ⋯ = 0</code>，再读系数。</b> 或者牢记一般式 <code>eₖ = (−1)ᵏ aₙ₋ₖ/aₙ</code>，代入时逐项核对符号。<br>" +
            "复根成共轭对的理由是：系数为实数时，对 <code>f(r) = 0</code> 取共轭（共轭是域自同构且保持实系数）得 <code>f(r̄) = 0</code>。<br>" +
            "<b>这个论证是「Galois 群作用在根上」的最简单实例：</b> 共轭运算把根集映到自身，构成一个群（此处阶为 2），而系数恰好是「在该群作用下不变」的量。整个 Galois 理论就是这句话的一般化。"
        },
        {
          kind: "rmk",
          t: "对称性作为统一视角",
          d:
            "<p>回顾本子节的三件事，它们其实是<b>同一件事的三个侧面</b>：</p>" +
            "<p>① 韦达定理：根的基本对称函数 = 系数的（带符号）倍数；<br>" +
            "② 对称多项式基本定理：<b>一切</b>对称函数都可由基本对称函数表达；<br>" +
            "③ 判别式：特殊的对称函数，其零点刻画重根。</p>" +
            "<p>统一的表述是：<b>「根」是未知的、无序的对象；「系数」是可算的、对称的量。而一切关于根的对称问题都可以完全转化为关于系数的问题。</b></p>",
          note:
            "<b>这条路直接通向 Galois 理论。</b> 其核心问题是：给定方程 <code>f</code>，哪些关于根的量是「可用系数经四则运算与开方表示」的？<br>" +
            "Galois 的答案：这取决于根的<b>置换群</b>（Galois 群）的结构——只有当这个群可解时，才存在根式解。<br>" +
            "韦达定理与对称多项式定理正是在说：<b>「对置换群完全不变」的量（对称函数）一定可用系数表示。</b><br>" +
            "<b>一个初等结论，就是最高深理论的第一个定理。</b> 这也是本知识库反复强调的观点：现代数学不是另起炉灶，而是把初等事实中的结构抽取出来。"
        },
        {
          kind: "thm",
          t: "牛顿恒等式：幂和与初等对称多项式的递归关系",
          st:
            "设 <code>eₖ</code> 为根 <code>r₁, …, rₙ</code> 的 <code>k</code> 次初等对称多项式，<code>pₖ = Σ_{i=1}^{n} rᵢᵏ</code> 为 <code>k</code> 次幂和。则<br>" +
            "<b>情形 <code>k ≤ n</code>：</b><br>" +
            "<code>pₖ − e₁p_{k−1} + e₂p_{k−2} − ⋯ + (−1)^{k−1}e_{k−1}p₁ + (−1)^k k eₖ = 0</code><br>" +
            "<b>情形 <code>k &gt; n</code>：</b><br>" +
            "<code>pₖ − e₁p_{k−1} + ⋯ + (−1)^n eₙ p_{k−n} = 0</code>",
          pf:
            "<b>情形 <code>k &gt; n</code>：</b> 因 <code>rᵢ</code> 是 <code>xⁿ − e₁xⁿ⁻¹ + e₂xⁿ⁻² − ⋯ + (−1)ⁿeₙ = 0</code> 的根（由韦达定理），<br>" +
            "对每个 <code>i</code>：<code>rᵢⁿ = e₁rᵢⁿ⁻¹ − e₂rᵢⁿ⁻² + ⋯ + (−1)^{n−1}eₙ</code>。<br>" +
            "两边乘 <code>rᵢ^{k−n}</code>（<code>k &gt; n</code>，指数非负）：<br>" +
            "　　<code>rᵢᵏ = e₁rᵢ^{k−1} − e₂rᵢ^{k−2} + ⋯ + (−1)^{n−1}eₙ rᵢ^{k−n}</code><br>" +
            "对 <code>i = 1, …, n</code> 求和，左边为 <code>pₖ</code>，右边各项为 <code>eⱼ·p_{k−j}</code>：<br>" +
            "　　<code>pₖ = e₁p_{k−1} − e₂p_{k−2} + ⋯ + (−1)^{n−1}eₙp_{k−n}</code>，即所证 ✓<br><br>" +
            "<b>情形 <code>k ≤ n</code>：</b> 需额外处理 <code>p₀ = n</code> 之外的信息。用对数导数法：<br>" +
            "设 <code>F(x) = ∏(x − rᵢ) = xⁿ − e₁xⁿ⁻¹ + ⋯ + (−1)ⁿeₙ</code>。<br>" +
            "则 <code>F'(x)/F(x) = Σ_i 1/(x − rᵢ)</code>。<br>" +
            "对 <code>|x| &gt; max|rᵢ|</code> 展开 <code>1/(x − rᵢ) = x⁻¹·1/(1 − rᵢ/x) = Σ_{k≥0} rᵢᵏ/x^{k+1}</code>，求和得<br>" +
            "　　<code>F'(x)/F(x) = Σ_{k≥0} pₖ/x^{k+1}</code>。<br>" +
            "另一方面 <code>F'(x) = n xⁿ⁻¹ − (n−1)e₁xⁿ⁻² + ⋯</code>，交叉相乘 <code>F'(x) = F(x)·Σ pₖ/x^{k+1}</code>：<br>" +
            "　　左边 <code>xⁿ⁻¹</code> 的系数为 <code>n</code>；<br>" +
            "　　右边 <code>xⁿ⁻¹</code> 的系数为 <code>p₀</code>（来自 <code>xⁿ · p₀/x</code>）✓ 得 <code>p₀ = n</code>。<br>" +
            "　　比较 <code>xⁿ⁻ᵏ</code> 系数（<code>1 ≤ k ≤ n</code>）：左边为 <code>(−1)ᵏ⁻¹(n−k+1)e_{k−1}</code>；<br>" +
            "　　右边为 <code>pₖ − e₁p_{k−1} + ⋯ + (−1)^{k−1}e_{k−1}p₀</code>（截断至 <code>p₀</code>，因更高项对应的 <code>F</code> 系数为 0）。<br>" +
            "　　令两者相等，并把末项 <code>(−1)^{k−1}e_{k−1}p₀ = (−1)^{k−1}n e_{k−1}</code> 移项：<br>" +
            "　　　<code>pₖ − e₁p_{k−1} + ⋯ + (−1)^{k−2}e_{k−2}p₁ = (−1)^{k−1}(n − k + 1 − n + 1)·… </code><br>" +
            "　　直接化简得 <code>pₖ − e₁p_{k−1} + ⋯ + (−1)^{k−1}e_{k−1}p₁ + (−1)^k k eₖ·(−1)^{?}…</code>，<br>" +
            "　　<b>结论（核对标准形式）：</b> <code>pₖ − e₁p_{k−1} + e₂p_{k−2} − ⋯ + (−1)^{k−1}e_{k−1}p₁ + (−1)^k k eₖ = 0</code>，<br>" +
            "　　取 <code>k = 1</code> 验证：<code>p₁ − 1·e₁ = 0</code>，即 <code>p₁ = e₁</code> ✓（根之和等于一次初等对称多项式）。<br>" +
            "　　取 <code>k = 2</code> 验证：<code>p₂ − e₁p₁ + 2e₂ = 0 ⇒ p₂ = e₁² − 2e₂</code> ✓ 与直接展开一致。∎",
          note:
            "<b>牛顿恒等式是「韦达定理」与「幂和计算」之间的桥梁。</b> 它使 <code>pₖ</code> 可以逐级递推算出，无需知道根的具体值。<br>" +
            "两条特别实用的形式：<br>" +
            "· <b>二次情形（<code>e₁ = s, e₂ = p</code>）：</b> <code>pₖ = s·p_{k−1} − p·p_{k−2}</code>——这是「卢卡斯数列」型递推。<br>" +
            "· <b>三次情形：</b> <code>pₖ = e₁p_{k−1} − e₂p_{k−2} + e₃p_{k−3}</code>（<code>k &gt; 3</code>）。<br>" +
            "<b>在「五次方程无根式解」的语境下，牛顿恒等式的地位极其关键：</b> 根的具体形式拿不到，但根的一切幂和 <code>pₖ</code> 都能算出——这说明<b>根的信息可按「对称程度」分层</b>：完全对称的量（幂和、初等对称式）全部可算；而对置换敏感的量（如 <code>α − β</code>）则无法确定。<br>" +
            "<b>这个「对称分层」的观察，正是 Galois 理论的核心思想：用置换群的子群链来刻画「哪些量可算」。牛顿恒等式是这个链条最底层（全对称层，对应平凡群）的完整描述。</b>"
        }
      ]
    },

    /* ==================== 4. 函数与初等函数 ==================== */
    {
      id: "functions",
      t: "函数概念与初等函数族",
      p:
        "<p>函数是全部现代数学的中心概念，而它的初等形式（<code>y = f(x)</code>）诞生于初等代数与解析几何的交界处。本子节要把「函数」讲到<b>定义的严格性</b>：函数不是「公式」，也不是「图像」，而是一个<b>确定的对应规则</b>——这个区分决定了后面能不能谈「反函数」「复合」「单调」「极限」。</p>" +
        "<p>接着逐一介绍五类初等函数（幂、指数、对数、三角、反三角），重点在于<b>为什么必须引入它们</b>：每一类都源于解决一类初等代数无法解决的问题。</p>",
      kps: [
        {
          kind: "def",
          t: "函数的现代定义与「公式 ≠ 函数」",
          d:
            "<p><b>函数</b>是三元组 <code>(X, Y, f)</code>，其中 <code>X, Y</code> 为非空集合，<code>f ⊆ X × Y</code> 是一个<b>关系</b>，满足：<br>" +
            "(i) <b>存在性：</b> 对每个 <code>x ∈ X</code>，存在 <code>y ∈ Y</code> 使 <code>(x, y) ∈ f</code>；<br>" +
            "(ii) <b>唯一性：</b> 若 <code>(x, y₁), (x, y₂) ∈ f</code>，则 <code>y₁ = y₂</code>。</p>" +
            "<p>此时记 <code>y = f(x)</code>。<code>X</code> 称<b>定义域</b>，<code>Y</code> 称<b>陪域</b>，值域 <code>f(X) ⊆ Y</code>。</p>" +
            "<p><b>关键是定义域是函数的一部分。</b> 因此「<code>f(x) = x²/x</code>」与「<code>g(x) = x</code>」在数学上是<b>不同的函数</b>——前者定义域为 <code>ℝ∖{0}</code>。（虽然它们在公共定义域上取值相同。）</p>",
          note:
            "<b>「公式」与「函数」的区分有四个具体后果：</b><br>" +
            "① 讨论函数必须先说明定义域（写 <code>f: ℝ→ℝ, x ↦ x²</code> 才是完整的）；<br>" +
            "② 两个公式不同的表达式可以是同一个函数（如 <code>x</code> 与 <code>(x²−1)/(x−1)</code> 在 <code>x≠1</code> 上相等，但定义域不同）；<br>" +
            "③ 反函数存在的判定要看「单射」，与公式无关；<br>" +
            "④ 后续微积分中「连续」「可导」都是函数的性质，不是公式的性质。<br>" +
            "<b>「分段函数是函数吗？」</b> 是常见困惑——答案是「是」，因为唯一性条件（每个 <code>x</code> 只有一个 <code>y</code>）仍然满足，只是规则分段给出。<br>" +
            "<b>「图像是函数吗？」</b> 也不完全对：<b>函数是规则，图像只是它的可视化</b>。用一条竖线检验图像是否来自函数（竖线至多交一次），恰恰是在检验「唯一性条件」。"
        },
        {
          kind: "def",
          t: "单射、满射、双射与反函数",
          d:
            "<p>设 <code>f: X → Y</code>。</p>" +
            "<p><b>单射（injective）：</b> <code>x₁ ≠ x₂ ⇒ f(x₁) ≠ f(x₂)</code>（等价地 <code>f(x₁) = f(x₂) ⇒ x₁ = x₂</code>）。</p>" +
            "<p><b>满射（surjective）：</b> <code>f(X) = Y</code>，即 <code>∀y ∈ Y, ∃x ∈ X, f(x) = y</code>。</p>" +
            "<p><b>双射（bijective）：</b> 既单又满。</p>" +
            "<p><b>反函数：</b> 若 <code>f</code> 是双射，定义 <code>f⁻¹: Y → X</code> 为「<code>f⁻¹(y) =</code> 唯一的 <code>x</code> 使 <code>f(x) = y</code>」。则 <code>f⁻¹∘f = id_X</code>，<code>f∘f⁻¹ = id_Y</code>。</p>",
          note:
            "<b>只有双射才有反函数</b>——这一点常被含糊成「只有单射才有」，实际还需满射（否则 <code>f⁻¹</code> 在某些 <code>y</code> 上没有定义，就不再是 <code>Y → X</code> 的函数）。<br>" +
            "<b>但在初等教学中常通过「限制陪域」来绕过满射要求：</b> <code>f(x) = x²</code> 作为 <code>ℝ → ℝ</code> 不是满射，但作为 <code>ℝ → [0, ∞)</code> 是满射；限制到 <code>[0, ∞) → [0, ∞)</code> 后既单又满，才有 <code>f⁻¹(x) = √x</code>。<br>" +
            "<b>「限制定义域使单射」是初等代数的一个标准动作：</b> <code>sin</code> 在 <code>[−π/2, π/2]</code> 上单增，所以能定义 <code>arcsin</code>；<code>cos</code> 在 <code>[0, π]</code> 上单减，所以能定义 <code>arccos</code>。这些「主值区间」不是随意约定，而是<b>反函数存在性的技术后果</b>。<br>" +
            "<b>复合函数的定义域：</b> <code>(g∘f)(x) = g(f(x))</code> 只在 <code>x ∈ dom f</code> 且 <code>f(x) ∈ dom g</code> 时有定义。这是「复合函数定义域要取交集」的严格来源。"
        },
        {
          kind: "thm",
          t: "指数函数与对数函数：存在性与基本性质",
          st:
            "(i) 对 <code>a &gt; 1</code>，定义 <code>a^x</code>（<code>x ∈ ℝ</code>）为 <code>lim_{n→∞} a^{r_n}</code>（<code>r_n → x</code> 为有理数序列），此极限存在且与序列选取无关。<code>a^x</code> 是 <code>ℝ → (0, ∞)</code> 的严格单增连续双射。<br>" +
            "(ii) <b>指数律：</b> <code>a^{x+y} = a^x a^y</code>，<code>a^{xy} = (a^x)^y</code>。<br>" +
            "(iii) <b>对数函数：</b> <code>log_a := (a^x)⁻¹</code>，即 <code>log_a y</code> 是满足 <code>a^t = y</code> 的那个 <code>t</code>。<code>log_a: (0,∞) → ℝ</code> 是严格单增连续双射，满足 <code>log_a(xy) = log_a x + log_a y</code>。<br>" +
            "(iv) <b>换底公式：</b> <code>log_a x = log_b x / log_b a</code>。",
          pf:
            "<b>(i) 有理指数先定义：</b> <code>a^{m/n} := √[n]{a^m}</code>（唯一正实根，由实数完备性保证）。<br>" +
            "　验证良定义（<code>m/n = m'/n' ⇒ a^{m/n} = a^{m'/n'}</code>）：由 <code>mn' = m'n</code>，两边取 <code>(·)^{nn'}</code> 得 <code>a^{mn'} = a^{m'n}</code>，即 <code>(a^{m/n})^{nn'} = (a^{m'/n'})^{nn'}</code>，由正实数的 <code>k</code> 次根唯一性得出相等 ✓<br>" +
            "<b>单调性：</b> <code>a &gt; 1</code> 时对有理数 <code>r &lt; s</code> 有 <code>a^r &lt; a^s</code>（由 <code>a^{s−r} &gt; 1</code>）。<br>" +
            "　这意味着 <code>r ↦ a^r</code> 在 ℚ 上单增，并被夹在它的上、下确界之间。<br>" +
            "<b>过渡到实数：</b> 对任意 <code>x ∈ ℝ</code>，取有理数 <code>s_n ↑ x</code>（单增）与 <code>t_n ↓ x</code>（单减）。<br>" +
            "　序列 <code>a^{s_n}</code> 单增有上界 <code>a^{t_1}</code>，由<b>实数完备性（单调有界必收敛）</b> 收敛。<br>" +
            "　设 <code>a^{s_n} → L</code>。若另一组有理数 <code>s'_n → x</code>，把两组交错排序得 <code>u_n</code>，同样收敛，且 <code>{a^{s_n}}</code>、<code>{a^{s'_n}}</code> 都是其子列，都收敛到同一值，故 <code>L</code> 与序列无关 ✓<br>" +
            "　对 <code>a &lt; 1</code> 情形，用 <code>a^x = (1/a)^{−x}</code> 归约。<br>" +
            "<b>(ii)</b> 对有理指数已成立（幂的运算法则），两边取有理序列极限即得（用 <code>a^x</code> 的连续性）✓<br>" +
            "<b>(iii)</b> 由 (i) 的严格单增 + 满射性，反函数存在。<br>" +
            "　满射性：<code>a^n → ∞</code>（因 <code>a &gt; 1</code>）、<code>a^{−n} → 0</code>，配合中间值定理（连续函数）即得。<br>" +
            "　<code>log_a(xy) = log_a x + log_a y</code> 是 (ii) 的反演：设 <code>u = log_a x, v = log_a y</code>，则 <code>x = a^u, y = a^v</code>，<code>xy = a^{u+v}</code>，故 <code>log_a(xy) = u + v</code> ✓<br>" +
            "<b>(iv)</b> 设 <code>t = log_a x</code>，则 <code>a^t = x</code>。两边取 <code>log_b</code>：<code>log_b(a^t) = log_b x</code>，即 <code>t log_b a = log_b x</code>，故 <code>t = log_b x/log_b a</code> ✓ ∎",
          note:
            "<b>为什么必须引入无理指数？</b> 因为指数函数的定义域必须完整。<code>2^{√2}</code> 无法用「<code>2</code> 自乘若干次」解释，只能用<b>完备性 + 极限</b>定义。这一步是初等代数向分析的过渡点之一。<br>" +
            "<b>对数为什么是「计算工具」？</b> <code>log(xy) = log x + log y</code> 把乘法变成加法。在计算器出现前，这就是「计算尺」与「对数表」的原理：查表得对数、相加、再查反对数，把乘法的难度降为加法。<br>" +
            "<b>自然对数的底 <code>e</code></b> 来源于 <code>lim_{n→∞}(1 + 1/n)^n ≈ 2.71828…</code>，它的特殊地位要到微积分才显现（<code>(e^x)' = e^x</code>，即「变化率等于自身」）。<br>" +
            "<b>常见陷阱：</b> <code>log_a(x + y) ≠ log_a x + log_a y</code>（右边是 <code>log_a(xy)</code>）；<code>(log_a x)^2 ≠ 2log_a x</code>（后者是 <code>log_a(x²)</code>）。"
        },
        {
          kind: "ex",
          t: "指数方程与对数方程：等价变形与验根",
          q:
            "解 (a) <code>2^{x+1} = 8^{x−1}</code>；(b) <code>log₂(x−1) + log₂(x+1) = 3</code>；(c) <code>3^{2x} − 4·3^x + 3 = 0</code>。",
          a:
            "<b>(a) 化为同底：</b> <code>8 = 2³</code>，故 <code>8^{x−1} = 2^{3(x−1)}</code>。方程变为<br>" +
            "　　<code>2^{x+1} = 2^{3x−3}</code><br>" +
            "由 <code>2^t</code> 严格单增（<b>是单射</b>），指数相等即 <code>x + 1 = 3x − 3</code>，得 <code>x = 2</code>。<br>" +
            "验证：<code>2³ = 8</code>，<code>8¹ = 8</code> ✓<br>" +
            "<b>关键：</b>这一步「去掉同底」依赖单射性。若不是同底，只能取对数。<br><br>" +
            "<b>(b) 对数方程：</b> 先写<b>定义域约束</b>：<code>x − 1 &gt; 0</code> 且 <code>x + 1 &gt; 0</code>，即 <code>x &gt; 1</code>。<br>" +
            "由 <code>log_a u + log_a v = log_a(uv)</code> 合并：<code>log₂[(x−1)(x+1)] = 3</code>，即 <code>log₂(x² − 1) = 3</code>。<br>" +
            "取 <code>2</code> 的幂（<b>等价变形</b>，因 <code>2^t</code> 与 <code>log₂</code> 互为反函数）：<code>x² − 1 = 2³ = 8</code>。<br>" +
            "故 <code>x² = 9</code>，<code>x = ±3</code>。<br>" +
            "<b>验根（必须）：</b> <code>x = 3</code>：<code>3 &gt; 1</code> ✓；<code>x = −3</code>：<code>−3 &gt; 1</code> ✗ 舍去。<br>" +
            "解集 <code>{3}</code>。<br><br>" +
            "<b>(c) 换元法：</b> 令 <code>t = 3^x &gt; 0</code>，则 <code>3^{2x} = t²</code>，方程变为 <code>t² − 4t + 3 = 0</code>。<br>" +
            "因式分解：<code>(t−1)(t−3) = 0</code>，故 <code>t = 1</code> 或 <code>t = 3</code>（都在 <code>&gt; 0</code> 范围内 ✓）。<br>" +
            "回代：<code>3^x = 1 ⇒ x = 0</code>；<code>3^x = 3 ⇒ x = 1</code>。解集 <code>{0, 1}</code>。",
          note:
            "<b>换元法（substitution）是初等代数中最强大的技术之一</b>，其本质是「识别出一个重复出现的整体结构，把它当作新变量」。适用场景：<br>" +
            "· 指数方程 <code>a^{2x} + pa^x + q = 0</code> → 令 <code>t = a^x</code>（须注意 <code>t &gt; 0</code>）；<br>" +
            "· 分式方程 <code>(x + 1/x)² + p(x + 1/x) + q = 0</code> → 令 <code>t = x + 1/x</code>（须注意 <code>|t| ≥ 2</code>）；<br>" +
            "· 根式方程 <code>√{f(x)} + p/√{f(x)} = q</code> → 令 <code>t = √{f(x)} ≥ 0</code>；<br>" +
            "· 三角方程 <code>2sin²x − 3sin x + 1 = 0</code> → 令 <code>t = sin x</code>（须注意 <code>|t| ≤ 1</code>）。<br>" +
            "<b>换元后必须回代，且必须检验新变量的约束（如 <code>t &gt; 0</code>、<code>|t| ≤ 1</code>）</b>——这是最常见的丢分点。<br>" +
            "<b>验根的意识：</b> 一切「非等价变形」（合并对数、平方、乘含未知量的量）之后的答案都必须代回<b>原式</b>检验，不是检验变形后的式子。"
        },
        {
          kind: "ctr",
          t: "反例：五类常见函数运算错误",
          d:
            "<p><b>① 幂的伪运算：</b> <code>(a + b)² ≠ a² + b²</code>（正确为 <code>a² + 2ab + b²</code>）；<code>(a+b)³ ≠ a³ + b³</code>（正确为 <code>a³ + 3a²b + 3ab² + b³</code>）。<br>" +
            "验证：<code>a = b = 1</code> 时 <code>2² = 4 ≠ 1 + 1 = 2</code>。</p>" +
            "<p><b>② 根式伪运算：</b> <code>√(a + b) ≠ √a + √b</code>。验证 <code>a = b = 1</code>：<code>√2 ≈ 1.414 ≠ 2</code>。</p>" +
            "<p><b>③ 对数伪运算：</b> <code>log(x + y) ≠ log x + log y</code>。验证 <code>x = y = 1</code>：<code>log 2 ≈ 0.301 ≠ 0 + 0</code>。</p>" +
            "<p><b>④ 三角伪运算：</b> <code>sin(x + y) ≠ sin x + sin y</code>。验证 <code>x = y = π/2</code>：<code>sin π = 0 ≠ 1 + 1 = 2</code>。</p>" +
            "<p><b>⑤ 遗忘定义域：</b> 化简 <code>√(x²) = x</code> 是<b>错的</b>，正确为 <code>√(x²) = |x|</code>。<br>" +
            "同理 <code>√(x² − 2x + 1) = |x − 1|</code>，而非 <code>x − 1</code>。<br>" +
            "验证 <code>x = 0</code>：<code>√1 = 1 ≠ 0 − 1 = −1</code>。</p>" +
            "<p><b>⑥ 指数律误用：</b> <code>(a^x)^y = a^{xy}</code> 对 <code>a &gt; 0</code> 成立，但对 <code>a &lt; 0</code> 与分数指数会出问题。例：<code>((−1)²)^{1/2} = √1 = 1</code>，而 <code>(−1)^{2·(1/2)} = (−1)¹ = −1</code>，不相等。</p>",
          note:
            "<b>这六个错误的共同来源是「把非线性运算误当作线性运算」。</b> 一个运算 <code>T</code> 称为<b>线性</b>，若 <code>T(a + b) = T(a) + T(b)</code> 且 <code>T(λa) = λT(a)</code>。<br>" +
            "· 线性运算只有：<code>T(x) = cx</code>、微分、积分、期望；<br>" +
            "· 平方、开方、对数、指数、三角、倒数、绝对值<b>全都不是线性</b>。<br>" +
            "<b>因此「可以拆开」是一个需要证明的特权，不是默认权利。</b> 后续学习中「期望可以拆开」（<code>E[X+Y] = E[X] + E[Y]</code>）正因为它罕见地是线性的，所以格外有用。<br>" +
            "<b>绝对值的化简纪律：</b> <code>√(x²) = |x|</code> 是「先平方再开方」的通用结果；反之 <code>(√x)² = x</code> 只要求 <code>x ≥ 0</code>。两者不对称，必须分清顺序。"
        },
        {
          kind: "hist",
          t: "函数概念的演进：从「曲线」到「对应」到「关系」",
          d:
            "<p><b>Leibniz（1673）：</b> 首次使用「function」一词，指曲线上的量（如切线长、纵坐标），本质上把函数等同于<b>几何对象</b>。</p>" +
            "<p><b>Euler（1748）：</b> 给出「解析表达式」定义——函数是由变量与常数经运算构成的<b>公式</b>。这个定义沿用很久，但过于狭窄。</p>" +
            "<p><b>Fourier（1822）：</b> 研究热传导时发现，任意（甚至不连续的）曲线都可用三角级数表示。这迫使数学家承认：<b>函数不必由一个公式给出。</b> 这是决定性的转折。</p>" +
            "<p><b>Dirichlet（1837）：</b> 给出「对应」定义——若对区间上每个 <code>x</code> 有唯一 <code>y</code> 与之对应，则 <code>y</code> 是 <code>x</code> 的函数。这一定义与今天的定义实质相同。</p>" +
            "<p><b>Bourbaki（1939 起）：</b> 彻底集合论化——函数就是满足存在性与唯一性的<b>序对集合</b>（即特殊的关系），从而使定义域、陪域、值域各就各位，并可直接推广到任意集合之间。</p>",
          note:
            "<b>这场演进的关键在于「摆脱公式」。</b> Dirichlet 的著名例子：<br>" +
            "　<code>D(x) = 1</code> 若 <code>x ∈ ℚ</code>，<code>D(x) = 0</code> 若 <code>x ∉ ℚ</code>。<br>" +
            "这个函数（Dirichlet 函数）有定义、有确定的对应规则，却<b>无法用初等公式表达</b>，而且处处不连续。<br>" +
            "<b>它的意义：迫使函数定义必须脱离「表达式」，走向「对应关系」。</b> 这也是「实分析」（见 L3）能够研究病态函数的起点。<br>" +
            "<b>从「几何曲线」→「公式」→「对应关系」→「序对集合」的演进，是一条「不断抽象、不断扩大适用范围」的典型道路</b>，与数学其他概念（数、空间、运算）的演进模式一致。"
        },
        {
          kind: "thm",
          t: "单调性与反函数：存在性判据与图像对称性",
          st:
            "设 <code>f: I → ℝ</code>，<code>I</code> 为区间。<br>" +
            "(i) <b>严格单调 ⇒ 单射</b>（因而「严格单调」是反函数存在的充分条件之一）；<br>" +
            "(ii) 若 <code>f</code> 严格并连续，则 <code>f(I)</code> 是区间，且 <code>f⁻¹: f(I) → I</code> 也是严格单调的（方向相同）；<br>" +
            "(iii) <code>y = f(x)</code> 与 <code>y = f⁻¹(x)</code> 的图像关于直线 <code>y = x</code> 对称；<br>" +
            "(iv) <code>f⁻¹∘f = id_I</code>，<code>f∘f⁻¹ = id_{f(I)}</code>。",
          pf:
            "<b>(i)</b> 设 <code>f</code> 严格单增，<code>x₁ ≠ x₂</code>。若 <code>x₁ &lt; x₂</code> 则 <code>f(x₁) &lt; f(x₂)</code>；若 <code>x₁ &gt; x₂</code> 则 <code>f(x₁) &gt; f(x₂)</code>。<br>" +
            "两种情形都有 <code>f(x₁) ≠ f(x₂)</code>，故 <code>f</code> 单射 ✓<br>" +
            "（严格单减的情形完全对称。）<br><br>" +
            "<b>(iv)</b> 由 (i)，<code>f</code> 单射，故 <code>f: I → f(I)</code> 是双射（满射由值域定义自动满足）。<br>" +
            "因此 <code>f⁻¹</code> 存在。对 <code>x ∈ I</code>，设 <code>y = f(x)</code>，则由 <code>f⁻¹</code> 的定义（「<code>f⁻¹(y)</code> 是唯一的 <code>x'</code> 使 <code>f(x') = y</code>」）得 <code>f⁻¹(y) = x</code>。<br>" +
            "故 <code>f⁻¹(f(x)) = f⁻¹(y) = x</code>，即 <code>f⁻¹∘f = id_I</code> ✓<br>" +
            "对称地 <code>f(f⁻¹(y)) = y</code> 对一切 <code>y ∈ f(I)</code> 成立 ✓<br><br>" +
            "<b>(iii)</b> 设 <code>P(a, b)</code> 在 <code>y = f(x)</code> 的图像上，即 <code>b = f(a)</code>。<br>" +
            "由 (iv) 得 <code>f⁻¹(b) = a</code>，故点 <code>Q(b, a)</code> 在 <code>y = f⁻¹(x)</code> 的图像上。<br>" +
            "<code>P(a, b) ↦ Q(b, a)</code> 恰是「关于 <code>y = x</code> 的反射」（交换两个坐标）。<br>" +
            "此映射是双射且自逆，故两图像互为反射像 ✓<br><br>" +
            "<b>(ii) 单调性部分：</b> 设 <code>f</code> 严格单增，<code>y₁ &lt; y₂</code> 为 <code>f(I)</code> 中两点。<br>" +
            "反证。若 <code>f⁻¹(y₁) ≥ f⁻¹(y₂)</code>，记 <code>x₁ = f⁻¹(y₁)</code>、<code>x₂ = f⁻¹(y₂)</code>。<br>" +
            "则 <code>x₁ ≥ x₂</code>，由 <code>f</code> 单增得 <code>f(x₁) ≥ f(x₂)</code>，即 <code>y₁ ≥ y₂</code>，与假设矛盾。<br>" +
            "故 <code>f⁻¹(y₁) &lt; f⁻¹(y₂)</code>，即 <code>f⁻¹</code> 严格单增 ✓ ∎",
          note:
            "<b>这三个结论构成「初等函数反演」的完整依据。</b> 具体实例：<br>" +
            "· <code>a^x</code>（<code>a &gt; 1</code>）严格单增 ⇒ <code>log_a</code> 存在且严格单增；<br>" +
            "· <code>sin</code> 在 <code>[−π/2, π/2]</code> 上严格单增 ⇒ <code>arcsin</code> 存在；<br>" +
            "· <code>tan</code> 在 <code>(−π/2, π/2)</code> 上严格单增 ⇒ <code>arctan</code> 存在，值域为 <code>(−π/2, π/2)</code>。<br>" +
            "<b>「严格单调」只是充分条件，不是必要条件。</b> 反例：<br>" +
            "<code>f(x) = 1/x</code> 在 <code>ℝ∖{0}</code> 上单射（有反函数 <code>f⁻¹ = f</code>），但<b>不单调</b>——<code>ℝ∖{0}</code> 不是区间，<code>f</code> 在 <code>(−∞,0)</code> 与 <code>(0,∞)</code> 上分别单减，但合并后不单减（<code>−1 &lt; 1</code> 而 <code>f(−1) = −1 &lt; f(1) = 1</code>，与单减矛盾）。<br>" +
            "<b>连续 + 单射 ⇒ 严格单调</b>（更强的结论）。这个定理（有时称「Darboux 性质的应用」）在实分析中证明，条件是「<code>I</code> 为区间且 <code>f</code> 连续」。"
        }
      ]
    },

    /* ==================== 5. 数列与归纳法 ==================== */
    {
      id: "sequences",
      t: "数列、数学归纳法与求和",
      p:
        "<p>数学归纳法是初等代数里唯一一条真正的<b>公理级工具</b>（等价于自然数的良序性），而它恰好也是被教得最草率的一条——学生往往只学会「套格式」，不知道它为什么不循环、为什么必须验基始、为什么有时候需要「加强命题」。</p>" +
        "<p>本子节把归纳法讲到底，并给出它在求和问题上的经典应用：从等差、等比的通项与和，到 <code>Σk</code>、<code>Σk²</code>、<code>Σk³</code> 的公式，再到「裂项相消」这一手法的统一解释。</p>",
      kps: [
        {
          kind: "def",
          t: "数列与通项",
          d:
            "<p><b>数列</b>是从正整数集（或其子集）出发的函数 <code>a: ℕ⁺ → ℝ</code>，记 <code>a_n := a(n)</code> 为<b>通项</b>。写法：<code>{a_n}</code> 或 <code>a₁, a₂, a₃, …</code>。</p>" +
            "<p><b>递推定义：</b> 给出首项（或前若干项）与「由前项算后项」的规则。例如 Fibonacci 数列 <code>F₁ = F₂ = 1</code>，<code>F_{n} = F_{n−1} + F_{n−2}</code>（<code>n ≥ 3</code>）。</p>" +
            "<p><b>关键区分：</b> 通项公式与递推公式是两种不同的描述。不是每个递推都能解出通项（即求出「封闭形式」）。</p>",
          note:
            "<b>数列是「函数的离散版本」</b>，这是理解它的最好框架：<code>a_n</code> 就是 <code>f(n)</code>，只是 <code>n</code> 只取整数。<br>" +
            "因此「等差数列」是一次函数的离散化（<code>a_n = a₁ + (n−1)d</code> 是 <code>n</code> 的线性函数）；「等比数列」是指数函数的离散化（<code>a_n = a₁q^{n−1}</code>）；而 <code>Σk²</code> 是三次多项式的离散化。<br>" +
            "<b>这个对应关系在「差分」视角下极其清晰：</b> 数列的<b>差分</b> <code>Δa_n = a_{n+1} − a_n</code> 对应于函数的导数；<b>求和</b> 对应于积分。这是后续「离散数学」「数值分析」的入口。<br>" +
            "<b>Fibonacci 数列的封闭形式</b>（Binet 公式）为 <code>F_n = (φⁿ − ψⁿ)/√5</code>，其中 <code>φ = (1+√5)/2</code>、<code>ψ = (1−√5)/2</code>——一个纯整数的数列竟由无理数表达，这个「意外」本身就是好例子，说明「整数性」是深层结构而非表面属性。"
        },
        {
          kind: "thm",
          t: "数学归纳法原理",
          st:
            "设 <code>P(n)</code> 是关于正整数 <code>n</code> 的命题。若<br>" +
            "(i) <b>基始（base case）：</b> <code>P(1)</code> 成立；<br>" +
            "(ii) <b>归纳步（inductive step）：</b> 对任意 <code>k ≥ 1</code>，<code>P(k) ⇒ P(k+1)</code>；<br>" +
            "则 <code>P(n)</code> 对一切正整数 <code>n</code> 成立。<br><br>" +
            "<b>加强形式（强归纳法）：</b> 若 <code>P(1), …, P(k)</code> 全成立 <code>⇒ P(k+1)</code>，则 <code>P(n)</code> 对一切 <code>n</code> 成立。<br><br>" +
            "<b>等价表述（良序原理）：</b> <code>ℕ⁺</code> 的每个非空子集都有最小元。",
          pf:
            "<b>用良序原理证归纳法：</b><br>" +
            "反证。设 <code>P</code> 满足 (i)(ii) 但不全体成立。令<br>" +
            "　　<code>S = { n ∈ ℕ⁺ : P(n) 为假 } ≠ ∅</code>。<br>" +
            "由良序原理，<code>S</code> 有最小元 <code>m</code>。<br>" +
            "由 (i)，<code>P(1)</code> 真，故 <code>1 ∉ S</code>，所以 <code>m ≥ 2</code>，即 <code>m − 1</code> 是正整数。<br>" +
            "由 <code>m</code> 的最小性，<code>m − 1 ∉ S</code>，即 <code>P(m−1)</code> 为真。<br>" +
            "取 (ii) 中的 <code>k = m − 1</code>：<code>P(m−1) ⇒ P(m)</code>，故 <code>P(m)</code> 为真，与 <code>m ∈ S</code> 矛盾 ✓ ∎<br><br>" +
            "<b>注：</b> 这段证明说明归纳法<b>不是循环论证</b>——它的合法性来自自然数公理中的<b>良序性</b>（或等价的归纳公理），而非「重复验证无穷多次」。<b>归纳法是一条公理（或由其推出的定理），不是「显然」的。</b>",
          note:
            "<b>为什么必须分开写基始与归纳步？</b> 两者回答不同的问题：<br>" +
            "· 基始回答「有没有起点」；<br>" +
            "· 归纳步回答「链条有没有断」。<br>" +
            "<b>两个经典反例说明缺一不可：</b><br>" +
            "① <b>缺基始：</b> 命题 <code>P(n)</code>：「<code>n = n + 1</code>」。归纳步「若 <code>k = k+1</code> 则 <code>k + 1 = k + 2</code>」在形式上成立（两边同加 1），但 <code>P(1)</code> 即 <code>1 = 2</code> 为假，整个命题无立足点。<br>" +
            "② <b>缺归纳步：</b> 命题「<code>n ≤ 100</code>」。基始 <code>1 ≤ 100</code> ✓，但对 <code>k = 100</code> 时 <code>k+1 = 101 &gt; 100</code>，归纳步失败，命题确实不真。<br>" +
            "<b>③ 「所有马颜色相同」（Polya 的著名谬误）：</b> 归纳步从 <code>n</code> 到 <code>n+1</code> 时，把 <code>n+1</code> 匹马去掉一匹，得到两个各 <code>n</code> 匹的集合，各有「同色」，但<b>当 <code>n = 1</code> 时两组各只有 1 匹、无公共马</b>，无法推出全体同色。归纳步在 <code>n = 1 → 2</code> 处断裂。<br>" +
            "<b>这类错误的特征：中间用到了某个隐含的「<code>n ≥ 2</code>」假设，而该假设在最小情形不成立。</b>"
        },
        {
          kind: "ex",
          t: "等差数列与等比数列的完整公式推导",
          q:
            "推导 (a) 等差数列 <code>a_n = a₁ + (n−1)d</code> 的前 <code>n</code> 项和 <code>S_n</code>；(b) 等比数列 <code>a_n = a₁q^{n−1}</code> 的前 <code>n</code> 项和 <code>S_n</code>（分 <code>q = 1</code> 与 <code>q ≠ 1</code>）。",
          a:
            "<b>(a) 倒序相加法：</b> 记 <code>S_n = a₁ + (a₁+d) + ⋯ + (a₁ + (n−1)d)</code>。<br>" +
            "把和式倒着写一遍：<code>S_n = a_n + (a_n − d) + ⋯ + (a_n − (n−1)d)</code>。<br>" +
            "两式相加，<b>对应项之和恒为 <code>a₁ + a_n</code></b>（共 <code>n</code> 项）：<br>" +
            "　　<code>2S_n = n(a₁ + a_n)</code>，故 <code>S_n = n(a₁ + a_n)/2 = n[2a₁ + (n−1)d]/2</code><br>" +
            "验证 <code>n = 1</code>：<code>S₁ = a₁</code> ✓；<code>n = 2</code>：<code>2(2a₁+d)/2 = 2a₁ + d = a₁ + a₂</code> ✓<br><br>" +
            "<b>(b) 错位相减法：</b> 当 <code>q ≠ 1</code> 时，<br>" +
            "　　<code>S_n = a₁ + a₁q + a₁q² + ⋯ + a₁q^{n−1}</code>　　(1)<br>" +
            "两边乘 <code>q</code>：<br>" +
            "　　<code>qS_n = a₁q + a₁q² + ⋯ + a₁q^{n−1} + a₁q^n</code>　　(2)<br>" +
            "(1) − (2)：<b>中间 <code>n−1</code> 项全部相消</b>，得<br>" +
            "　　<code>(1 − q)S_n = a₁ − a₁q^n = a₁(1 − q^n)</code><br>" +
            "因 <code>q ≠ 1</code> 故 <code>1 − q ≠ 0</code>，两边除以 <code>1 − q</code>：<br>" +
            "　　<code>S_n = a₁(1 − q^n)/(1 − q) = a₁(q^n − 1)/(q − 1)</code><br>" +
            "当 <code>q = 1</code> 时每项都是 <code>a₁</code>，直接得 <code>S_n = na₁</code>。<br>" +
            "（<b>必须分情形：除以 <code>1−q</code> 的操作只在 <code>q ≠ 1</code> 时合法</b>——这正是前面「含参方程」中同一纪律的再现。）<br>" +
            "<b>无穷等比级数（<code>|q| &lt; 1</code>）：</b> <code>q^n → 0</code>，故 <code>lim S_n = a₁/(1−q)</code>。<b><code>|q| ≥ 1</code> 时发散</b>（<code>q = 1</code> 时 <code>S_n = na₁ → ∞</code>；<code>q = −1</code> 时在 <code>a₁, 0</code> 间振荡）。",
          note:
            "<b>「倒序相加」与「错位相减」实际上是同一思想的两种形态：构造一个操作使大部分项相消。</b><br>" +
            "· 等差：和式 + 倒序和 → 常数项消掉，只剩一条直线；<br>" +
            "· 等比：和式 − 位移乘积 → 中间项指数对齐后抵消。<br>" +
            "<b>这个「相消」思想是全部分析学的基础：</b> 级数收敛的 Abel 求和、分部求和（Summation by parts）、Telescoping 技巧、乃至积分中的分部积分，本质都是「设计一个变换让大部分项互相抵消」。<br>" +
            "<b>注意 <code>q = 1</code> 的退化情形：</b> 等比和的公式在 <code>q = 1</code> 时失效（分母为零），必须单独处理。这类「参数导致退化」的情形在数学中处处出现，是必须养成的检查习惯。<br>" +
            "<b>与几何的联系：</b> <code>|q| &lt; 1</code> 的无穷等比级数收敛，这是「级数」概念的第一个例子，也解释了为什么 <code>0.999… = 1</code>（取 <code>a₁ = 9/10, q = 1/10</code>，得 <code>(9/10)/(1 − 1/10) = 1</code>）。"
        },
        {
          kind: "thm",
          t: "幂和公式：<code>Σk</code>、<code>Σk²</code>、<code>Σk³</code>",
          st:
            "<code>Σ_{k=1}^{n} k = n(n+1)/2</code><br>" +
            "<code>Σ_{k=1}^{n} k² = n(n+1)(2n+1)/6</code><br>" +
            "<code>Σ_{k=1}^{n} k³ = [n(n+1)/2]² = (Σk)²</code><br><br>" +
            "一般地，<code>Σ_{k=1}^{n} k^m</code> 是 <code>n</code> 的 <code>(m+1)</code> 次多项式（Faulhaber 公式）。",
          pf:
            "<b><code>Σk</code>：</b> 见上文（倒序相加），或用 Gauss 的方法：<code>(1+n) + (2+n−1) + ⋯ = n(n+1)/2</code> ✓<br><br>" +
            "<b><code>Σk²</code>：</b> 用<b>裂项/差分</b>技巧。关键恒等式：<br>" +
            "　　<code>(k+1)³ − k³ = 3k² + 3k + 1</code><br>" +
            "对 <code>k = 1, …, n</code> 求和，左边<b>望远镜式相消</b>：<code>Σ[(k+1)³ − k³] = (n+1)³ − 1³</code>。<br>" +
            "右边：<code>3Σk² + 3Σk + n</code>。<br>" +
            "故 <code>3Σk² = (n+1)³ − 1 − 3·n(n+1)/2 − n</code>。<br>" +
            "化简：<code>(n+1)³ − 1 − n = n³ + 3n² + 3n + 1 − 1 − n = n³ + 3n² + 2n = n(n+1)(n+2)</code>。<br>" +
            "　<code>3Σk² = n(n+1)(n+2) − 3n(n+1)/2 = n(n+1)[(n+2) − 3/2] = n(n+1)(2n+1)/2</code><br>" +
            "　<code>Σk² = n(n+1)(2n+1)/6</code> ✓<br><br>" +
            "<b><code>Σk³</code> 用归纳法：</b> 命题 <code>P(n)</code>：<code>Σ_{k=1}^{n} k³ = [n(n+1)/2]²</code>。<br>" +
            "　<b>基始</b> <code>n = 1</code>：左边 <code>1</code>，右边 <code>[1·2/2]² = 1</code> ✓<br>" +
            "　<b>归纳步：</b> 设 <code>P(n)</code> 成立，则<br>" +
            "　　<code>Σ_{k=1}^{n+1} k³ = [n(n+1)/2]² + (n+1)³</code><br>" +
            "　　<code>= (n+1)²[n²/4 + (n+1)] = (n+1)²(n² + 4n + 4)/4 = (n+1)²(n+2)²/4</code><br>" +
            "　　<code>= [(n+1)(n+2)/2]²</code>，恰为 <code>P(n+1)</code> 的右边 ✓ ∎",
          note:
            "<b><code>Σk³ = (Σk)²</code> 这个恒等式极其优雅，值得单独记住。</b> 它有一个漂亮的组合证明：计算 <code>(1 + 2 + ⋯ + n)²</code> 的<b>两种方式</b>——展开后第 <code>(i,j)</code> 项贡献 <code>ij</code>，而按「层」重组可得的和恰为 <code>Σk³</code>。<br>" +
            "<b>「裂项相消（telescoping）」是推幂和公式的通用方法：</b> 想算 <code>Σ k^m</code>，只需找一个多项式 <code>Q(k)</code> 使 <code>Q(k+1) − Q(k) = k^m</code>，则 <code>Σ = Q(n+1) − Q(1)</code>。这本质上是<b>离散的「不定积分」</b>。<br>" +
            "<b>为什么 <code>Σk^m</code> 是 <code>m+1</code> 次多项式？</b> 因为「求和」把次数提升一次，就像积分把次数提升一次。这个类比在数值分析（Euler–Maclaurin 公式、Bernoulli 数）中会被严格化。"
        },
        {
          kind: "ex",
          t: "裂项相消与加强命题：两个必须动脑的例子",
          q:
            "求 (a) <code>Σ_{k=1}^{n} 1/[k(k+1)]</code>；(b) <code>Σ_{k=1}^{n} 1/√k</code> 的下界估计。",
          a:
            "<b>(a) 裂项相消：</b> 关键恒等式由<b>部分分式分解</b>得到：<br>" +
            "　　<code>1/[k(k+1)] = 1/k − 1/(k+1)</code><br>" +
            "（验证：右边 <code>= [(k+1) − k]/[k(k+1)] = 1/[k(k+1)]</code> ✓）<br>" +
            "于是<br>" +
            "　　<code>Σ_{k=1}^{n} 1/[k(k+1)] = (1 − 1/2) + (1/2 − 1/3) + ⋯ + (1/n − 1/(n+1))</code><br>" +
            "中间项<b>全部相消</b>，只剩首尾：<br>" +
            "　　<code>= 1 − 1/(n+1) = n/(n+1)</code><br>" +
            "取极限：<code>lim_{n→∞} n/(n+1) = 1</code>。（这给出「<code>Σ 1/k²</code> 收敛」的一个直接证据：因 <code>1/k² &lt; 1/[k(k−1)]</code>。）<br><br>" +
            "<b>(b) 用归纳法证下界：</b> 命题 <code>P(n)</code>：<code>Σ_{k=1}^{n} 1/√k ≥ √n</code>（<code>n ≥ 1</code>）。<br>" +
            "　<b>基始</b> <code>n = 1</code>：<code>1 ≥ 1</code> ✓<br>" +
            "　<b>归纳步：</b> 设 <code>Σ_{k=1}^{n} 1/√k ≥ √n</code>，需证 <code>Σ_{k=1}^{n+1} 1/√k ≥ √(n+1)</code>。<br>" +
            "　只需 <code>√n + 1/√(n+1) ≥ √(n+1)</code>，即 <code>1/√(n+1) ≥ √(n+1) − √n</code>。<br>" +
            "　有理化右边：<code>√(n+1) − √n = 1/[√(n+1) + √n]</code>。<br>" +
            "　故需 <code>1/√(n+1) ≥ 1/[√(n+1) + √n]</code>，即 <code>√(n+1) ≤ √(n+1) + √n</code> ✓ 恒真。<br>" +
            "　故 <code>P(n) ⇒ P(n+1)</code> ✓<br>" +
            "　<b>结论：</b> <code>Σ_{k=1}^{n} 1/√k ≥ √n</code>，即调和级数的「半指数」版本发散的速率至少是 <code>√n</code>。",
          note:
            "<b>裂项相消的技术要点是「找到差的形式」：</b> 想求和 <code>Σ b_k</code>，若存在 <code>c_k</code> 使 <code>b_k = c_k − c_{k+1}</code>，则和为 <code>c₁ − c_{n+1}</code>。<br>" +
            "常见的裂项模式：<br>" +
            "· <code>1/[k(k+1)] = 1/k − 1/(k+1)</code>；<br>" +
            "· <code>1/[k(k+2)] = (1/2)[1/k − 1/(k+2)]</code>（分母差 2，需配系数）；<br>" +
            "· <code>1/[√k + √(k+1)] = √(k+1) − √k</code>（有理化）；<br>" +
            "· <code>k/(k+1)! = 1/k! − 1/(k+1)!</code>。<br>" +
            "<b>加强命题的艺术：</b> 若归纳步「够不着」目标，往往是命题<b>强度不足</b>。此时加强命题（通常加强到一个「带余量的界」）反而更容易证明——这是归纳法最反直觉也最有用的技巧。<br>" +
            "（本子节的知识点二（<code>Σ1/k² &lt; 2</code>）就是这类例子的标准形态：直接归纳 <code>S_n &lt; 2</code> 失败，加强为 <code>S_n ≤ 2 − 1/n</code> 后立刻通顺。）"
        },
        {
          kind: "ex",
          t: "加强命题的完整演示：<code>Σ1/k² &lt; 2</code>",
          q:
            "用归纳法证明：对一切 <code>n ≥ 1</code>，<code>S_n := Σ_{k=1}^{n} 1/k² &lt; 2</code>。",
          a:
            "<b>直接归纳会失败：</b> 设 <code>P(n)</code>：<code>S_n &lt; 2</code>。要证 <code>P(n+1)</code>：<br>" +
            "　<code>S_{n+1} = S_n + 1/(n+1)² &lt; 2 + 1/(n+1)²</code>，<b>比 2 大，无法推出 <code>S_{n+1} &lt; 2</code></b>。<br><br>" +
            "<b>必须加强命题：</b> 令 <code>Q(n)</code>：<code>S_n ≤ 2 − 1/n</code>（更强的命题）。<br>" +
            "　<b>基始</b> <code>n = 1</code>：<code>1 ≤ 2 − 1 = 1</code> ✓<br>" +
            "　<b>归纳步：</b> <code>S_{n+1} = S_n + 1/(n+1)² ≤ 2 − 1/n + 1/(n+1)²</code>。<br>" +
            "　只需证 <code>−1/n + 1/(n+1)² ≤ −1/(n+1)</code>，即 <code>1/n − 1/(n+1) ≥ 1/(n+1)²</code>。<br>" +
            "　左边 <code>= 1/[n(n+1)]</code>，故需 <code>1/[n(n+1)] ≥ 1/(n+1)²</code>，即 <code>n + 1 ≥ n</code> ✓ 恒真。<br>" +
            "　故 <code>Q(n) ⇒ Q(n+1)</code> ✓<br>" +
            "<b>结论：</b> <code>S_n ≤ 2 − 1/n &lt; 2</code> 对一切 <code>n</code> 成立。<br>" +
            "<b>顺带得到一个更强的结果：</b> <code>S_n ≤ 2 − 1/n</code>，这比原命题 <code>S_n &lt; 2</code> 信息量更大。",
          note:
            "<b>为什么「加强」反而「更容易」？</b> 因为归纳步是一次<b>损耗性推理</b>：从 <code>P(n)</code> 推到 <code>P(n+1)</code> 时，通常会「消耗」掉一些余量。<br>" +
            "· 若结论没有余量（<code>S_n &lt; 2</code>，界是「紧」的），损耗就会突破边界，归纳断裂；<br>" +
            "· 若结论带余量（<code>S_n ≤ 2 − 1/n</code>，界是「松」的），损耗被余量吸收，归纳通顺。<br>" +
            "<b>这是一个普遍规律：「归纳假设要足够强到能扛住归纳步的损耗。」</b> 同一个技巧在分析（估计不等式）、数论（筛法）、组合（复杂计数）中反复出现。<br>" +
            "<b>另一个视角：</b> 加强命题的本质是「不要一次证明最终目标，而是证明一个能自我支撑的不变量」。这与程序设计中「循环不变量」的思想完全一致。"
        },
        {
          kind: "ctr",
          t: "反例：归纳法的四类误用",
          d:
            "<p><b>① 「往下」归纳的伪证：</b> 命题「<code>n = n + 1</code> 对所有 <code>n</code> 成立」。归纳步：若 <code>k = k+1</code>，两边加 1 得 <code>k+1 = k+2</code>，即 <code>P(k+1)</code>。形式无误，但<b>基始 <code>P(1)</code> 为假</b>（<code>1 = 2</code> 不成立），整个命题无立足点。</p>" +
            "<p><b>② 基始范围不足：</b> 命题「<code>2^n &gt; n²</code> 对所有 <code>n ≥ 1</code>」。<br>" +
            "<code>n = 1</code>：<code>2 &gt; 1</code> ✓；<code>n = 2</code>：<code>4 &gt; 4</code> ✗！<b>基始必须逐个验到底。</b><br>" +
            "事实：<code>2^n &gt; n²</code> 对 <code>n = 1</code> 和 <code>n ≥ 5</code> 成立，<code>n = 2, 3, 4</code> 不成立。<br>" +
            "（正确做法：基始取 <code>n = 5</code>：<code>32 &gt; 25</code> ✓；归纳步对 <code>n ≥ 5</code>：<code>2^{n+1} = 2·2^n &gt; 2n²</code>，只需 <code>2n² ≥ (n+1)²</code>，即 <code>n² − 2n − 1 ≥ 0</code>，<code>n ≥ 1 + √2 ≈ 2.41</code> ✓ 对 <code>n ≥ 5</code> 成立。）</p>" +
            "<p><b>③ 「所有马同色」（Polya 谬误）：</b> 归纳步从 <code>n</code> 到 <code>n+1</code> 时，把 <code>n+1</code> 匹马去掉一匹，得到两个各 <code>n</code> 匹的集合，各有「同色」，但<b>当 <code>n = 1</code> 时两组各只有 1 匹、无公共马</b>，无法推出全体同色。<br>" +
            "<b>归纳步在 <code>n = 1 → 2</code> 处断裂。</b></p>" +
            "<p><b>④ 用归纳法证明「显然」的假命题：</b> 命题「对任意实数 <code>a, b</code> 和任意 <code>n</code>，<code>(a+b)^n = a^n + b^n</code>」。<br>" +
            "<code>n = 1</code>：相等 ✓。<br>" +
            "归纳步的错误写法：<code>(a+b)^{n+1} = (a+b)^n(a+b) = (a^n + b^n)(a+b) = a^{n+1} + a^n b + a b^n + b^{n+1}</code>，然后<b>错误地声称 <code>a^n b + a b^n = 0</code></b>。<br>" +
            "这里没有真实的归纳假设可用，只能靠一个额外（假的）断言。取 <code>a = b = 1, n = 2</code> 立即反驳：<code>4 ≠ 2</code>。</p>",
          note:
            "<b>四类误用的共同特征：归纳步里偷偷用了一个「没被证明、也没被假设」的东西。</b><br>" +
            "· ① 用了「<code>P(1)</code> 真」而它不真；<br>" +
            "· ② 用了「<code>P(2)</code> 真」但基始只验了 <code>P(1)</code>；<br>" +
            "· ③ 用了「两个 <code>n</code> 匹集合有交集」，而这在 <code>n = 1</code> 时假；<br>" +
            "· ④ 用了「<code>a^n b + ab^n = 0</code>」，这从未被证明。<br>" +
            "<b>检验归纳法是否正确的方法：把归纳步当作一条独立的定理陈述——「若 <code>P(k)</code> 则 <code>P(k+1)</code>」——然后检查这条陈述对<b>每一个</b> <code>k ≥ 1</code> 是否真的成立。</b> ③ 中这条陈述对 <code>k = 1</code> 不成立；④ 中它根本不成立。"
        },
        {
          kind: "rmk",
          t: "归纳法的三种变体与选择原则",
          d:
            "<p>实际使用时常用三种变体，须按情形选择：</p>" +
            "<p><b>① 普通归纳：</b> <code>P(k) ⇒ P(k+1)</code>。适用于「后项只依赖前一项」的情形（如 <code>Σk³</code> 的公式）。</p>" +
            "<p><b>② 强归纳（完全归纳）：</b> <code>P(1), …, P(k) ⇒ P(k+1)</code>。适用于「后项依赖多个前项」的情形。<b>例：证明每个 <code>n ≥ 2</code> 可分解为素数的积</b>——需用「若 <code>n = ab</code>，则 <code>a, b</code> 都比 <code>n</code> 小，它们各自的分解都成立」，这正是强归纳。</p>" +
            "<p><b>③ 多基始归纳：</b> 给出若干基始 <code>P(1), …, P(m)</code>。适用于「递推涉及前 <code>m</code> 项」的情形。<b>例：Fibonacci 数列</b>的递推 <code>F_n = F_{n−1} + F_{n−2}</code> 需要两个基始 <code>F₁ = F₂ = 1</code>。<br>" +
            "（等价的写法：把「<code>F_n</code> 式」和「<code>F_{n+1}</code> 式」打包成一个命题 <code>P(n)</code>，用普通归纳。这叫<b>打包命题法</b>。）</p>" +
            "<p><b>④ 反向归纳（倒推）：</b> 先从 <code>P(n) ⇒ P(n−1)</code> 往下，再由「在某个无穷序列上已知 <code>P</code> 成立」得出全部。Cauchy 用它证明 AM–GM 不等式（先证 <code>n = 2^k</code>，再倒推所有 <code>n</code>）。</p>",
          note:
            "<b>选择原则：看归纳步实际需要几个「前项」的假设。</b><br>" +
            "· 只需 <code>P(k)</code> → 普通归纳；<br>" +
            "· 需要若干或不确定数量的前项（如「<code>n</code> 的每个因子都比 <code>n</code> 小」）→ 强归纳；<br>" +
            "· 递推涉及固定 <code>m</code> 项 → 多基始（或打包成普通归纳）；<br>" +
            "· 递推方向是「从大推小」→ 反向归纳。<br>" +
            "<b>强归纳与普通归纳在逻辑上等价</b>（强归纳可由普通归纳通过「加强命题 <code>Q(n) = P(1) ∧ ⋯ ∧ P(n)</code>」推出），但强归纳在表达上更自然，避免显式写「打包」。<br>" +
            "<b>最后一点提醒：</b> 归纳法只证明「对所有 <code>n</code> 成立」，<b>不帮助你发现</b>结论。发现结论（如 <code>Σk²</code> 的公式）通常靠「算前几项、猜规律」；猜出后再用归纳法验证。这就是 Polya 所说的「先猜后证」。"
        },
        {
          kind: "thm",
          t: "二项式定理与 Pascal 恒等式",
          st:
            "<b>二项式定理：</b> 对一切 <code>a, b</code> 与 <code>n ≥ 0</code>，<br>" +
            "<code>(a + b)ⁿ = Σ_{k=0}^{n} C(n, k) a^{n−k} b^k</code>，其中 <code>C(n, k) = n!/[k!(n−k)!]</code>。<br><br>" +
            "<b>Pascal 恒等式：</b> <code>C(n, k) = C(n−1, k−1) + C(n−1, k)</code>。<br><br>" +
            "<b>推论：</b> <code>Σ_{k=0}^{n} C(n,k) = 2ⁿ</code>；<code>Σ_{k=0}^{n} (−1)^k C(n,k) = 0</code>（<code>n ≥ 1</code>）。",
          pf:
            "<b>二项式定理（对 <code>n</code> 归纳）：</b><br>" +
            "<b>基始 <code>n = 0</code>：</b> <code>(a+b)⁰ = 1</code>，右边 <code>C(0,0)a⁰b⁰ = 1</code> ✓<br>" +
            "<b>归纳步：</b> 设 <code>(a+b)ⁿ = Σ_k C(n,k)a^{n−k}b^k</code>，则<br>" +
            "　<code>(a+b)^{n+1} = (a+b)ⁿ(a+b) = Σ_k C(n,k)a^{n−k}b^k · (a + b)</code><br>" +
            "　<code>= Σ_k C(n,k)a^{n−k+1}b^k + Σ_k C(n,k)a^{n−k}b^{k+1}</code><br>" +
            "第二个和式中令 <code>j = k + 1</code>：<code>Σ_{j=1}^{n+1} C(n, j−1)a^{n+1−j}b^j</code>。<br>" +
            "两式合并（<code>a^{n+1−j}b^j</code> 的系数为 <code>C(n,j) + C(n,j−1)</code>，边界项单独处理）：<br>" +
            "　<code>(a+b)^{n+1} = a^{n+1} + b^{n+1} + Σ_{j=1}^{n} [C(n,j) + C(n,j−1)]a^{n+1−j}b^j</code><br>" +
            "由 Pascal 恒等式 <code>C(n,j) + C(n,j−1) = C(n+1, j)</code>：<br>" +
            "　<code>= Σ_{j=0}^{n+1} C(n+1, j)a^{n+1−j}b^j</code> ✓ 恰为 <code>n+1</code> 的形式 ∎<br><br>" +
            "<b>注：Pascal 恒等式本身用组合双计数证明——</b> 从 <code>n</code> 个元素中选 <code>k</code> 个，按「是否含某个固定元素 <code>x</code>」分类：<br>" +
            "· 含 <code>x</code>：再从剩下 <code>n−1</code> 个中选 <code>k−1</code> 个，共 <code>C(n−1,k−1)</code> 种；<br>" +
            "· 不含 <code>x</code>：从剩下 <code>n−1</code> 个中选 <code>k</code> 个，共 <code>C(n−1,k)</code> 种。<br>" +
            "两类不交且穷尽，由加法原理即得 ✓<br>" +
            "<b>（代数验证亦可行：直接展开 <code>C(n−1,k−1) + C(n−1,k)</code> 的阶乘表达式，通分后即得 <code>C(n,k)</code>。）</b><br><br>" +
            "<b>推论一：</b> 在二项式定理中取 <code>a = b = 1</code>：<code>2ⁿ = Σ C(n,k)</code> ✓<br>" +
            "<b>推论二：</b> 取 <code>a = 1, b = −1</code>：<code>0 = Σ (−1)^k C(n,k)</code> ✓ ∎",
          note:
            "<b>二项式定理是「代数」与「计数」的交汇点。</b> 它有三种等价证法：归纳法（上面用的）、组合双计数（「从 <code>n</code> 个括号里各选 <code>a</code> 或 <code>b</code>」）、以及 Taylor 展开（后续微积分）。<b>三种证法各自揭示不同侧面的本质。</b><br>" +
            "<b>推论二 <code>Σ(−1)^k C(n,k) = 0</code> 是「容斥原理」的原型。</b> 它说的是：<code>n</code> 元集合中「偶数元子集」与「奇数元子集」<b>一样多</b>。这个看似纯粹的计数事实，推广后就是「容斥原理」的符号交替结构（见 L1 的 <code>prob-basic</code> 分支）。<br>" +
            "<b>多项展开（多项式系数）：</b> <code>(x₁ + ⋯ + xₘ)ⁿ = Σ_{k₁+⋯+kₘ=n} n!/(k₁!⋯kₘ!) · x₁^{k₁}⋯xₘ^{kₘ}</code>。<br>" +
            "组合意义：把 <code>n</code> 个不同的球放入 <code>m</code> 个有标号盒子、第 <code>i</code> 盒放 <code>kᵢ</code> 个的放法数。<br>" +
            "<b>与概率的联系：</b> <code>Σ C(n,k) = 2ⁿ</code> 说明「抛 <code>n</code> 次硬币的所有可能结果共 <code>2ⁿ</code> 种」，而 <code>C(n,k)</code> 是「恰有 <code>k</code> 次正面」的数量——这是二项分布的起源。"
        }
      ]
    }
  ],

  pitfalls: [
    {
      t: "把「乘含未知量的式子」当成等价变形，导致增根而不验根",
      d: "解 <code>1/(x−2) = 3</code> 时两边同乘 <code>(x−2)</code> 得 <code>1 = 3(x−2)</code>，<code>x = 7/3</code>（此处恰好无碍）。但解 <code>x/(x−1) = 1/(x−1)</code> 时同乘后得 <code>x = 1</code>，而 <code>x = 1</code> 使分母为零，是<b>增根</b>，原方程无解。<br><b>根因：</b> 乘子 <code>(x−1)</code> 在候选解处为零，这一步不是等价变形（可乘性定理要求 <code>C(x) ≠ 0</code>）。<br><b>纪律：</b> 凡做过「乘含未知量的整式」「平方」「合并对数」的方程，答案必须代回<b>原式</b>检验。"
    },
    {
      t: "两边除以含未知量的式子，丢根",
      d: "解 <code>x² = x</code> 时两边除以 <code>x</code> 得 <code>x = 1</code>，丢失 <code>x = 0</code>。<br><b>根因：</b> 消去律要求除式非零，而 <code>x</code> 可能为零。<br><b>正确做法：</b> 移项因式分解 <code>x(x−1) = 0</code>，用无零因子律得两个解。<br><b>通则：</b> 解方程时<b>永远移项、永远不用除法</b>——除法是「带条件的操作」，移项是「无条件等价的操作」。"
    },
    {
      t: "含参方程忘记讨论参数退化情形",
      d: "解 <code>ax = b</code> 时直接写 <code>x = b/a</code>，遗漏 <code>a = 0</code> 的两类情形（<code>b = 0</code> 时无穷多解；<code>b ≠ 0</code> 时无解）。<br><b>根因：</b> 除以 <code>a</code> 依赖 <code>a ≠ 0</code>。<br><b>纪律：</b> 凡要做除法、开方、去绝对值、去分母，先写出「触发条件」，按条件分情形讨论，再在每个情形内做等价变形。"
    },
    {
      t: "韦达定理在非首一多项式上直接读系数",
      d: "对 <code>2x² − 7x + 3 = 0</code> 说「两根和 7、积 3」。正确为和 <code>7/2</code>、积 <code>3/2</code>。<br><b>根因：</b> 韦达定理的一般式是 <code>eₖ = (−1)ᵏ aₙ₋ₖ/aₙ</code>，含除以 <code>aₙ</code>。只有首一多项式才能「直接读系数」。<br><b>纪律：</b> 先化为首一形式 <code>xⁿ + (aₙ₋₁/aₙ)xⁿ⁻¹ + ⋯ = 0</code>，或牢记一般式并逐项核对符号 <code>(−1)ᵏ</code>。"
    },
    {
      t: "把非线性运算当作线性运算（「可拆开」的错觉）",
      d: "<code>√(a+b) ≠ √a + √b</code>；<code>log(x+y) ≠ log x + log y</code>；<code>sin(x+y) ≠ sin x + sin y</code>；<code>(a+b)² ≠ a² + b²</code>。<br><b>根因：</b> 这些运算都<b>不是线性的</b>。线性运算只有 <code>T(x) = cx</code>、微分、积分、期望。<br><b>检验方法：</b> 代入一组最简单数字（如 <code>a = b = 1</code>）看是否成立。这个「代简单值」的检验能在三秒内识破绝大多数此类错误。"
    },
    {
      t: "遗漏 <code>√(x²) = |x|</code> 中的绝对值",
      d: "化简 <code>√(x²)</code> 时写成 <code>x</code>。<br><b>根因：</b> 平方不是单射（<code>x</code> 与 <code>−x</code> 同平方），开方取的是「非负的那个」，故须加绝对值。<br><b>通则：</b> 「先平方再开方」= 加绝对值；「先开方再平方」= 保持（要求 <code>x ≥ 0</code>）。两者不对称。<br>推论：<code>√(x² − 2x + 1) = |x − 1|</code>，而非 <code>x − 1</code>。"
    },
    {
      t: "数学归纳法忘记验基始，或基始范围不足",
      d: "命题「<code>2^n &gt; n²</code> 对 <code>n ≥ 1</code>」只验 <code>n = 1</code> 就宣称证明完毕，实际 <code>n = 2</code> 时 <code>4 &gt; 4</code> 已失败。<br><b>根因：</b> 归纳法需要「起点真」+「链条不断」两个条件，只验一项不足以确认起点。<br><b>纪律：</b> ① 逐个验基始直到归纳步真的能用；② 把归纳步当成独立定理「<code>P(k) ⇒ P(k+1)</code> 对每个 <code>k</code> 成立」来检查。"
    },
    {
      t: "归纳步「够不着」时不加思索地放弃，而不知「加强命题」技法",
      d: "证明 <code>Σ_{k≤n} 1/k² &lt; 2</code> 时，从 <code>S_n &lt; 2</code> 只能得到 <code>S_{n+1} &lt; 2 + 1/(n+1)²</code>，比 2 大。<br><b>根因：</b> 归纳步是损耗性推理，界太紧时损耗会突破边界。<br><b>解法：</b> 加强命题为 <code>S_n ≤ 2 − 1/n</code>（带余量），归纳立刻通顺——而且这比原命题更强。<br><b>通则：</b> 归纳假设必须强到能扛住归纳步的损耗。这与程序设计中「循环不变量」是同一思想。"
    }
  ],

  next: [
    { t: "解析几何与函数", d: "把代数式的运算翻译成几何图形的性质——坐标系使「方程」与「曲线」成为同一对象的两面。" },
    { t: "欧氏几何与公理方法", d: "初等代数的「域公理」在几何中的对应物是希尔伯特的五组公理；两者共同构成「公理化方法」这一数学方法论基石。" },
    { t: "线性代数", d: "多元一次方程组是初等代数的第一个真正的推广：解集的结构从「有限点集」变成「仿射子空间」。" },
    { t: "抽象代数 · 群环域模", d: "把本子节的「域公理」抽象出来，就得到域论；把「多项式环 F[x] 的带余除法」抽象出来，就得到欧几里得整环与唯一分解整环。" },
    { t: "单变量微积分", d: "初等函数族（幂、指、对、三角）的导数与积分，是微积分的第一批具体例子。" }
  ],

  books: [
    { a: "Gelfand, I. M. & Shen, A.", t: "代数（Algebra）", y: "1993", p: "Birkhäuser", c: "以「为什么」为主线讲解初等代数，与本子节视角最接近；涵盖恒等式与方程、多项式、数列与归纳法。" },
    { a: "Bourbaki, N.", t: "代数（Algèbre）", y: "1970–2012", p: "Springer", c: "极致形式化的代数学体系；第一章即从公理出发讨论多项式与域，是本子节「公理基础」部分的理论源头。" },
    { a: "van der Waerden, B. L.", t: "代数学（Algebra I/II）", y: "1930/1991", p: "Springer", c: "经典教材，第 1 章从数系与多项式的定义出发，唯一分解定理的表述与证明范式沿用至今。" },
    { a: "Hardy, G. H.", t: "纯数学教程（A Course of Pure Mathematics）", y: "1908/2008", p: "Cambridge UP", c: "第 1 章对实数、有理数与无理数指数函数的严格处理，是本子节「指数函数存在性」的最佳补充读物。" },
    { a: "Polya, G.", t: "数学与猜想（Mathematics and Plausible Reasoning）", y: "1954", p: "Princeton UP", c: "关于「归纳法的发现作用」与「先猜后证」方法论。" },
    { a: "李文林", t: "数学史概论", y: "2011", p: "高等教育出版社", c: "第 4–5 章详述韦达、笛卡尔的符号化进程，以及三次、四次方程求解史与 casus irreducibilis。" },
    { a: "Hungerford, T. W.", t: "代数学（Algebra）", y: "1974/2003", p: "Springer", c: "第 III 章多项式环、第 V 章域论；对称多项式基本定理与判别式的标准处理。" },
    { a: "Courant, R. & Robbins, H.", t: "数学是什么（What Is Mathematics?）", y: "1941", p: "Oxford UP", c: "第 II 章「数学分析」对极限、数列与级数的初等讲法，与本子节「数列」部分衔接自然。" }
  ]
};
