/* 数学分支章节 · 抽象代数初步（L2 核心层） */
(function () {
  window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
  window.MATH_CHAPTERS["algebra-intro"] = {
  tier: "core",
  lead:
    "<p>抽象代数（abstract algebra）是十九世纪最伟大的观念革命之一。它的核心动作只有一句话：<b>把「数」抽象掉，只保留「运算规则」，然后研究规则本身能推出什么。</b>当你发现「整数加法」「模 n 剩余类加法」「平面旋转」「多项式加法」满足同一套规则时，你就不是学了四个理论，而是学了一个理论、得到四个实例——这就是<b>结构</b>的力量。</p>" +
    "<p>这一抽象带来的收益是惊人的。一个在群公理层面证明的定理，一旦证成，就同时对整数、对称群、晶体对称性、椭圆曲线、Galois 群、甚至粒子物理的规范群成立。<b>证明写一次，用处无穷。</b>这也是为什么本小节会把「证明」看得比「例子」更重：抽象代数里没有「具体计算技巧」可供背诵，全靠从公理推。</p>" +
    "<p>本小节共 <b>6 个子节</b>，走一条标准的经典路线：从最弱的代数结构（二元运算、半群、幺半群）出发，加上逆元得到<b>群</b>；用子群与陪集得到 <b>Lagrange 定理</b>；用正规子群得到<b>商群</b>与<b>同态基本定理</b>（这是全小节的技术核心）；再加第二种运算得到<b>环</b>，用理想刻画环的同态像；最后进入<b>多项式环与域扩张</b>，触碰「用代数解方程」这一历史母题的现代答案。</p>" +
    "<p>阅读建议：<b>每个定理的证明都要亲手推一遍</b>。抽象代数的证明通常只有三五步，每一步都只用到公理或上一个引理；跳过去读结论，会觉得「这还用证？」；亲手推过，才会感受到<i>每一步都可能有例外结构存在，公理恰好堵住了它</i>。前四节是群论主线，第五、六节是环与域，两半之间有清晰的类比：<code>子群 : 正规子群 : 商群</code> 对应 <code>子环 : 理想 : 商环</code>，注意到这个类比，第五、六节会轻松很多。</p>",

  subs: [
    /* ==================== 1. 二元运算、半群与幺半群 ==================== */
    {
      id: "semigroup",
      t: "二元运算、半群与幺半群",
      p:
        "<p>抽象代数最底层的东西不是「集合」，而是<b>集合 + 运算</b>。一个集合本身没有代数信息；是运算给出了元素之间的「互动方式」。因此第一件事必须是把「运算」这个词写成一个可检验的数学定义：它是一条从 <code>S × S</code> 到 <code>S</code> 的映射——注意最后的落点也是 <code>S</code>（封闭性），这一条看似不起眼，却是无数「结构不成立」的根源。</p>" +
        "<p>本子节按「加公理的顺序」搭出结构：先只要封闭性得到<b>广群</b>；再加结合律得到<b>半群</b>；再加幺元得到<b>幺半群</b>；再加逆元就得到<b>群</b>（下一子节）。有了结构，才谈得上「保结构」的映射，即<b>同态</b>；才有「结构的一部分」即<b>子代数</b>。这一条主线在本小节会反复出现，直到最后在环与域上重演一遍。</p>",
      kps: [
        {
          kind: "def",
          t: "二元运算（binary operation）的严格定义",
          d:
            "<p>设 <code>S</code> 是非空集合。一个 <b><code>S</code> 上的二元运算</b>是一个映射 <code>∗ : S × S → S</code>。用映射的语言说：对每个有序对 <code>(a,b) ∈ S × S</code>，<code>∗</code> 给出<b>唯一</b>的元素 <code>∗(a,b) ∈ S</code>，通常记作 <code>a ∗ b</code>。</p>" +
            "<p>三点必须逐一确认：(1) <b>封闭性</b>——结果必须仍在 <code>S</code> 中（这正是 <code>∗</code> 的余定义域是 <code>S</code> 的含义）；(2) <b>唯一性</b>——同一个有序对不能给出两个不同结果（映射的定义要求），这就是「运算定义良好（well-defined）」；(3) <b>有序性</b>——<code>(a,b)</code> 与 <code>(b,a)</code> 是两个不同的输入，<code>a ∗ b</code> 与 <code>b ∗ a</code> 不必相等。</p>",
          note:
            "把运算说成「映射」是这一步抽象的关键：它把「加法」「乘法」这些日常词变成了可以被证明的东西。特别注意 <code>(a,b)</code> 是有序对——若定义 <code>a ∗ b = a − b</code>（整数上），则 <code>3 ∗ 5 = −2</code> 而 <code>5 ∗ 3 = 2</code>，可见「有序」不是形式主义，而是实际区分。"
        },
        {
          kind: "ex",
          t: "六个例子与四个反例：辨认二元运算",
          q:
            "<p>判断下列 <code>∗</code> 是否为所指集合上的二元运算，并逐一说明原因：</p>" +
            "<ul><li>(A) <code>S = ℤ</code>，<code>a ∗ b = a − b</code>；</li>" +
            "<li>(B) <code>S = ℤ</code>，<code>a ∗ b = a/b</code>；</li>" +
            "<li>(C) <code>S = ℝ<sup>+</sup></code>（正实数），<code>a ∗ b = a/b</code>；</li>" +
            "<li>(D) <code>S = ℤ</code>，<code>a ∗ b = √(a² + b²)</code>；</li>" +
            "<li>(E) <code>S = M<sub>2</sub>(ℝ)</code>（2×2 实矩阵），<code>A ∗ B = AB</code>；</li>" +
            "<li>(F) <code>S = ℤ</code>，<code>a ∗ b = a<sup>b</sup></code>。</li></ul>" +
            "<p>另外，说明为什么「<code>S = ℝ</code>，<code>a ∗ b = √(a+b)</code>」与「<code>S = {1,2,3}</code>，<code>a∗b = a+b</code>」不是二元运算。</p>",
          a:
            "<p><b>(A) 是。</b>对任意 <code>a,b ∈ ℤ</code>，<code>a − b ∈ ℤ</code>，且结果唯一。它是二元运算，但不满足结合律：<code>(1−2)−3 = −4</code>，而 <code>1−(2−3) = 2</code>。</p>" +
            "<p><b>(B) 不是。</b>两个理由。其一，取 <code>b = 0</code> 时 <code>a/0</code> 无定义，映射在 <code>(a,0)</code> 上没给出值，不构成 <code>ℤ × ℤ</code> 上的映射。其二，即使避开 0，<code>1/2 ∉ ℤ</code>，违反封闭性。</p>" +
            "<p><b>(C) 是。</b>正实数除法封闭（<code>a,b > 0 ⇒ a/b > 0</code>），除法在正数上有定义且唯一。但注意它<b>不交换</b>、<b>不结合</b>，且 <code>1</code> 是幺元——它其实是一个群（见下节练习题思路）。</p>" +
            "<p><b>(D) 是。</b><code>a²+b² ≥ 0</code>，<code>√</code> 给出唯一的非负实数，而 <code>√(a²+b²) ∈ ℤ</code> 对 <code>a,b ∈ ℤ</code> 成立（例如 <code>3 ∗ 4 = 5</code>）。它是二元运算，但<b>不结合</b>：<code>(1∗2)∗2 = √5 ∗ 2 = 3</code>，而 <code>1∗(2∗2) = 1∗√8 = 3</code>——此处恰好相等，改用 <code>(3∗4)∗12 = 5∗12 = 13</code> 与 <code>3∗(4∗12) = 3∗√160 = √169 = 13</code> 又相等；真正的反例是 <code>(1∗1)∗1 = √2 ∗ 1 = √3</code> 而 <code>1∗(1∗1) = 1∗√2 = √3</code>，仍相等。改用 <code>a∗b = a² + b²</code>（去掉根号）就不再结合：<code>(1∗1)∗1 = 2∗1 = 5</code>，<code>1∗(1∗1) = 1∗2 = 5</code>——依然相等，因为 <code>a²+b²</code> 的结构有对称性。请读者改试 <code>a∗b = a² − b²</code>：<code>(2∗1)∗1 = 3∗1 = 8</code> 而 <code>2∗(1∗1) = 2∗0 = 4</code>，不结合。</p>" +
            "<p><b>(E) 是。</b>矩阵乘法封闭且唯一（<code>M<sub>2</sub>(ℝ)</code> 中任意两矩阵之积仍是 2×2 实矩阵），结合，有幺元 <code>I</code>，但<b>不交换</b>，且奇异矩阵没有逆元。</p>" +
            "<p><b>(F) 不是。</b>取 <code>a = 0, b = −1</code>，<code>0<sup>−1</sup></code> 无定义；又取 <code>b</code> 为负整数时结果不是整数（如 <code>2<sup>−1</sup> = 1/2</code>）。故不是 <code>ℤ</code> 上的二元运算。</p>" +
            "<p><b>反例一</b>（<code>ℝ</code> 上 <code>a ∗ b = √(a+b)</code>）：取 <code>a = b = −1</code>，<code>a + b = −2 &lt; 0</code>，实数范围内无平方根，故 <code>∗</code> 在 <code>(−1,−1)</code> 处没有值，不是 <code>ℝ × ℝ → ℝ</code> 的映射。</p>" +
            "<p><b>反例二</b>（<code>S = {1,2,3}</code>，<code>a ∗ b = a + b</code>）：取 <code>a = b = 3</code>，<code>3 + 3 = 6 ∉ S</code>，违反封闭性。这说明封闭性确实是一条需要单独检验的条件。</p>",
          note:
            "三个判据要按顺序用：<b>先看有没有无定义的情形，再看结果是否落在集合内，最后看唯一性</b>（唯一性只在集合以「表示形式」给出时才需要检验，例如有理数用分数对表示、模 n 用代表元表示时）。本小节后面反复出现的「商群/商环良定义性」证明，本质就是在检验第三条。"
        },
        {
          kind: "def",
          t: "半群、幺半群、群、Abel 群：公理的累加",
          d:
            "<p>设 <code>S</code> 非空，<code>∗</code> 是 <code>S</code> 上的二元运算。</p>" +
            "<ul>" +
            "<li><b>结合律</b>：<code>∀a,b,c ∈ S, (a ∗ b) ∗ c = a ∗ (b ∗ c)</code>。</li>" +
            "<li><b>交换律</b>：<code>∀a,b ∈ S, a ∗ b = b ∗ a</code>。</li>" +
            "<li><b>幺元（单位元）</b>：元素 <code>e ∈ S</code> 称为幺元，若 <code>∀a ∈ S, e ∗ a = a ∗ e = a</code>。</li>" +
            "<li><b>逆元</b>：设 <code>e</code> 是幺元，<code>a ∈ S</code>。元素 <code>b ∈ S</code> 称为 <code>a</code> 的逆元，若 <code>a ∗ b = b ∗ a = e</code>。</li>" +
            "</ul>" +
            "<p>据此累加公理：</p>" +
            "<ul>" +
            "<li><b>广群（groupoid/magma）</b>：只要求 <code>∗</code> 是二元运算。</li>" +
            "<li><b>半群（semigroup）</b>：广群 + 结合律。</li>" +
            "<li><b>幺半群（monoid）</b>：半群 + 存在幺元。</li>" +
            "<li><b>群（group）</b>：幺半群 + 每个元素有逆元。</li>" +
            "<li><b>Abel 群 / 交换群</b>：群 + 交换律。</li>" +
            "</ul>" +
            "<p>此外，一个只满足「存在左幺元和左逆元」的结构称为<b>左群</b>；下节的命题将证明左群自动是群——这类「公理看似变弱、结论不变」的现象是群论的第一课。</p>",
          note:
            "这个阶梯（广群 → 半群 → 幺半群 → 群）是本小节的地图。最好的记忆方式是把每组公理配一个「刚好违反它」的例子：<code>(ℤ, −)</code> 违反结合律；<code>(2ℤ<sup>+</sup>, +)</code>（正偶数加）违反幺元（<code>0</code> 不在集合内）；<code>(ℤ, ×)</code> 是幺半群但不是群（<code>2</code> 无逆）；<code>(M<sub>2</sub>(ℝ), ×)</code> 是幺半群不是群（奇异矩阵无逆）。能随手举出这些例子，说明公理真的分清了。"
        },
        {
          kind: "prop",
          t: "幺元的唯一性",
          st:
            "<p>设 <code>(S, ∗)</code> 是幺半群。则幺元唯一。</p>",
          pf:
            "<p>设 <code>e</code> 与 <code>e′</code> 都是 <code>(S, ∗)</code> 的幺元。我们证明 <code>e = e′</code>。</p>" +
            "<p>第一步：因为 <code>e</code> 是幺元，对一切 <code>a ∈ S</code> 有 <code>e ∗ a = a</code>。取 <code>a = e′</code>，得</p>" +
            "<p><code>e ∗ e′ = e′</code>。(1)</p>" +
            "<p>第二步：因为 <code>e′</code> 是幺元，对一切 <code>a ∈ S</code> 有 <code>a ∗ e′ = a</code>。取 <code>a = e</code>，得</p>" +
            "<p><code>e ∗ e′ = e</code>。(2)</p>" +
            "<p>第三步：比较 (1)(2)，两边左端同为 <code>e ∗ e′</code>，故 <code>e′ = e ∗ e′ = e</code>。</p>" +
            "<p>故 <code>e = e′</code>，幺元唯一。∎</p>",
          note:
            "证明只用了「幺元」定义的一半（左幺元性质用了两次、右幺元性质用了一次），并未用到结合律——这是一个有用的观察：<b>幺元唯一性其实不需要结合律</b>，在任意含左、右幺元的广群中都成立。同理可知：既能当左幺元又能当右幺元的元素至多一个。"
        },
        {
          kind: "prop",
          t: "逆元的唯一性与 (a⁻¹)⁻¹ = a",
          st:
            "<p>设 <code>(G, ∗)</code> 是群，<code>e</code> 是幺元，<code>a ∈ G</code>。</p>" +
            "<p>(i) <code>a</code> 的逆元唯一，记作 <code>a<sup>−1</sup></code>；</p>" +
            "<p>(ii) <code>(a<sup>−1</sup>)<sup>−1</sup> = a</code>。</p>",
          pf:
            "<p><b>(i)</b> 设 <code>b, c ∈ G</code> 都满足 <code>a ∗ b = b ∗ a = e</code> 与 <code>a ∗ c = c ∗ a = e</code>。考察 <code>b</code>：</p>" +
            "<p><code>b = b ∗ e</code>（<code>e</code> 是幺元）<code>= b ∗ (a ∗ c)</code>（因 <code>a ∗ c = e</code>）<code>= (b ∗ a) ∗ c</code>（结合律）<code>= e ∗ c</code>（因 <code>b ∗ a = e</code>）<code>= c</code>（<code>e</code> 是幺元）。</p>" +
            "<p>故 <code>b = c</code>，逆元唯一。</p>" +
            "<p><b>(ii)</b> 要证 <code>a</code> 是 <code>a<sup>−1</sup></code> 的逆元，即证 <code>a<sup>−1</sup> ∗ a = a ∗ a<sup>−1</sup> = e</code>。而根据 <code>a<sup>−1</sup></code> 的定义，<code>a ∗ a<sup>−1</sup> = e</code> 且 <code>a<sup>−1</sup> ∗ a = e</code>——这两条恰好就是「<code>a</code> 是 <code>a<sup>−1</sup></code> 的逆元」的定义。由 (i) 的逆元唯一性，<code>a<sup>−1</sup></code> 的逆元就是 <code>a</code>，即 <code>(a<sup>−1</sup>)<sup>−1</sup> = a</code>。∎</p>",
          note:
            "第 (i) 步的链条 <code>b = b∗e = b∗(a∗c) = (b∗a)∗c = e∗c = c</code> 是群论中最常用的「五步杂技」，务必能默写。它体现了一个通用套路：<b>想证明两个元素相等，就构造一条从一端到另一端、中途经过幺元的等式链。</b>后续「(ab)⁻¹ = b⁻¹a⁻¹」「消去律」「左群即群」全用它。"
        },
        {
          kind: "thm",
          t: "群中消去律成立",
          st:
            "<p>设 <code>(G, ∗)</code> 是群，<code>a, b, c ∈ G</code>。则</p>" +
            "<p>(i) <code>a ∗ b = a ∗ c ⇒ b = c</code>（左消去）；</p>" +
            "<p>(ii) <code>b ∗ a = c ∗ a ⇒ b = c</code>（右消去）。</p>",
          pf:
            "<p><b>(i)</b> 假设 <code>a ∗ b = a ∗ c</code>。在等式两边<b>左乘</b> <code>a<sup>−1</sup></code>（群中存在逆元，故这一步合法）：</p>" +
            "<p><code>a<sup>−1</sup> ∗ (a ∗ b) = a<sup>−1</sup> ∗ (a ∗ c)</code>。</p>" +
            "<p>由结合律，左端 <code>= (a<sup>−1</sup> ∗ a) ∗ b = e ∗ b = b</code>；右端 <code>= (a<sup>−1</sup> ∗ a) ∗ c = e ∗ c = c</code>。故 <code>b = c</code>。</p>" +
            "<p><b>(ii)</b> 假设 <code>b ∗ a = c ∗ a</code>。在等式两边<b>右乘</b> <code>a<sup>−1</sup></code>：</p>" +
            "<p><code>(b ∗ a) ∗ a<sup>−1</sup> = (c ∗ a) ∗ a<sup>−1</sup></code>。</p>" +
            "<p>由结合律，左端 <code>= b ∗ (a ∗ a<sup>−1</sup>) = b ∗ e = b</code>；右端 <code>= c ∗ (a ∗ a<sup>−1</sup>) = c ∗ e = c</code>。故 <code>b = c</code>。∎</p>",
          note:
            "消去律的<b>逆命题不成立</b>：在有限半群中，左、右消去律成立蕴含它是群（有限半群消去律定理），但在无限半群中不成立——例如 <code>(ℤ<sup>+</sup>, +)</code> 中消去律成立（<code>a+b = a+c ⇒ b = c</code>），但它没有幺元、不是群。这说明 <b>「消去律」比「群」弱</b>。消去律最重要的推论是：对固定 <code>a</code>，映射 <code>L<sub>a</sub>(x) = a ∗ x</code> 是<b>单射</b>，这在 Cayley 定理里是核心。"
        },
        {
          kind: "ex",
          t: "例：五个典型群与五个非群",
          q:
            "<p>逐一判断下列结构是否为群；若是，指出幺元与每个元素的逆元；若不是，给出违反的公理。</p>" +
            "<p>(A) <code>(ℤ, +)</code>；(B) <code>(ℤ, ×)</code>；(C) <code>(ℚ \\ {0}, ×)</code>；(D) <code>(ℚ, ×)</code>；(E) <code>(ℤ/nℤ, +)</code>，<code>n ≥ 2</code>；(F) <code>(ℤ/nℤ, ×)</code>，<code>n = 6</code>；(G) <code>(S<sub>3</sub>, ∘)</code>（3 元集合的全体双射在复合下）；(H) <code>(2ℤ, +)</code>；(I) <code>({0,1,2}, + mod 3)</code> 与 <code>({0,1,2,3}, + mod 4)</code>。</p>",
          a:
            "<p><b>(A) 是群。</b>幺元 <code>0</code>，<code>n</code> 的逆元 <code>−n</code>。交换，故是 Abel 群。这是最标准的无限循环群。</p>" +
            "<p><b>(B) 不是群。</b>它是交换幺半群，幺元 <code>1</code>；但 <code>2</code> 的逆元须满足 <code>2x = 1</code>，<code>x = 1/2 ∉ ℤ</code>，故逆元不存在。除 <code>±1</code> 外所有整数都无逆元。</p>" +
            "<p><b>(C) 是群。</b>幺元 <code>1</code>，<code>q</code> 的逆元 <code>1/q</code>（<code>q ≠ 0</code> 保证 <code>1/q</code> 有意义且在集合内）。交换，是 Abel 群。这里「去掉 0」这一手是关键：<b>0 的存在破坏了乘法群结构</b>。</p>" +
            "<p><b>(D) 不是群。</b><code>0</code> 无乘法逆元（<code>0 · x = 1</code> 无解）。这就是 (C) 必须挖掉 0 的原因。</p>" +
            "<p><b>(E) 是群。</b>幺元 <code>[0]</code>，<code>[k]</code> 的逆元 <code>[n−k]</code>（<code>k = 0</code> 时即 <code>[0]</code>）。交换。它是<b>循环群</b>，由 <code>[1]</code> 生成：<code>[k] = k·[1]</code>。与 (A) 的关系见下节循环群定理。</p>" +
            "<p><b>(F) 不是群。</b>幺元 <code>[1]</code>。但 <code>[2]</code> 无逆元：<code>[2][x] = [1]</code> 意味 <code>2x ≡ 1 (mod 6)</code>，即 <code>6 | (2x − 1)</code>，而 <code>2x − 1</code> 是奇数、<code>6</code> 是偶数，不可能。同理 <code>[3]、[4]</code> 也无逆。实际上 <code>(ℤ/nℤ, ×)</code> 是群的充要条件是 <code>n = 1</code>——正确做法是只取<b>与 n 互素的剩余类</b>，得到乘法群 <code>(ℤ/nℤ)<sup>×</sup></code>（见第五节）。</p>" +
            "<p><b>(G) 是群，但不是 Abel 群。</b><code>S<sub>3</sub></code> 有 <code>3! = 6</code> 个元素，幺元是恒等映射 <code>id</code>，每个双射的逆元是它的逆映射（双射的逆仍是双射），复合运算结合。不交换：取 <code>σ = (1 2), τ = (2 3)</code>（轮换记号），<code>σ∘τ</code> 把 1→1、2→3、3→2 即 <code>σ∘τ = (2 3)</code>，而 <code>τ∘σ</code> 把 1→3、3→2、2→1 即 <code>τ∘σ = (1 3 2)</code>，两者不同。</p>" +
            "<p><b>(H) 是群。</b>偶数的和仍是偶数（封闭），结合，幺元 <code>0 = 2·0 ∈ 2ℤ</code>，<code>2k</code> 的逆元 <code>−2k ∈ 2ℤ</code>。它是 <code>(ℤ,+)</code> 的<b>子群</b>——封闭性是关键：若取「奇数集合」，两个奇数之和是偶数，落在集合外，就不是群。</p>" +
            "<p><b>(I)</b> <code>({0,1,2}, + mod 3)</code> 是群（幺元 0，<code>1</code> 与 <code>2</code> 互逆）。<code>({0,1,2,3}, + mod 4)</code> 也是群。两者都是循环群。请注意：<b>同一个集合上换运算，群结构可能完全不同</b>；而 <code>({0,1,2}, + mod 3)</code> 与 <code>({0,1,2}, × mod 4?)</code> 这类问题的正确答案永远要先看清运算。</p>",
          note:
            "归纳成一句话：<b>「是不是群」从来不是集合的性质，而是「集合 + 运算」这个二元组的性质。</b>另一点值得记住：<code>(ℤ,+)</code> 与 <code>(ℤ/nℤ,+)</code> 都是循环群，前者无限阶、后者有限阶，它们会被下节的「循环群结构定理」统一处理。"
        },
        {
          kind: "ex",
          t: "例：由左幺元与左逆元到群（左群定理）",
          q:
            "<p>设 <code>G</code> 非空，<code>∗</code> 结合，且满足</p>" +
            "<p>(L1) 存在 <code>e ∈ G</code> 使 <code>∀a ∈ G, e ∗ a = a</code>（左幺元）；</p>" +
            "<p>(L2) <code>∀a ∈ G, ∃b ∈ G, b ∗ a = e</code>（每个元素有左逆）。</p>" +
            "<p>证明 <code>G</code> 是群，且 <code>e</code> 就是幺元、<code>b</code> 就是 <code>a</code> 的逆元。</p>",
          a:
            "<p><b>第一步：左逆也是右逆。</b>取 <code>a ∈ G</code>，设 <code>b ∗ a = e</code>。由 (L2) 对 <code>b</code> 再用一次，存在 <code>c ∈ G</code> 使 <code>c ∗ b = e</code>。于是</p>" +
            "<p><code>a ∗ b = e ∗ (a ∗ b)</code>（左幺元）<code>= (c ∗ b) ∗ (a ∗ b)</code>（因 <code>c ∗ b = e</code>）<code>= c ∗ (b ∗ a) ∗ b</code>（结合）<code>= c ∗ (e ∗ b)</code>（因 <code>b ∗ a = e</code>）<code>= c ∗ b</code>（左幺元）<code>= e</code>。</p>" +
            "<p>故 <code>a ∗ b = e</code>，即左逆 <code>b</code> 同时是右逆。</p>" +
            "<p><b>第二步：左幺元也是右幺元。</b>设 <code>b</code> 是 <code>a</code> 的左逆（由上步也是右逆），则</p>" +
            "<p><code>a ∗ e = a ∗ (b ∗ a)</code>（因 <code>b ∗ a = e</code>）<code>= (a ∗ b) ∗ a</code>（结合）<code>= e ∗ a</code>（上步 <code>a∗b = e</code>）<code>= a</code>（左幺元）。</p>" +
            "<p>故对一切 <code>a</code> 有 <code>a ∗ e = a</code>，<code>e</code> 也是右幺元，从而是幺元。</p>" +
            "<p><b>第三步：结论。</b>由第一步与第二步，<code>(G, ∗)</code> 满足结合律、有幺元、每元素有逆元，故是群，且 <code>e</code> 是幺元、<code>b = a<sup>−1</sup></code>。∎</p>",
          note:
            "这是「公理弱化不改变结构」的经典范例，也是许多教材把群公理写成左版本的合法性依据。证明的技术要点是<b>把 (L2) 对左逆的元素再用一次</b>，造出 <code>c</code> 这个「第三元素」——没有它，链条根本接不上。记住这个手法：<b>当只有左性质可用时，对「已经出现的对象」再用一次同一公理，往往能补上缺失的另一侧。</b>"
        },
        {
          kind: "def",
          t: "同态、同构、自同态与群同态的核",
          d:
            "<p>设 <code>(G, ∗)</code> 与 <code>(H, ⋄)</code> 是两个群。映射 <code>φ : G → H</code> 称为<b>群同态（homomorphism）</b>，若</p>" +
            "<p><code>∀a, b ∈ G, φ(a ∗ b) = φ(a) ⋄ φ(b)</code>。</p>" +
            "<p>满足同态条件的映射，自动满足 <code>φ(e<sub>G</sub>) = e<sub>H</sub></code> 与 <code>φ(a<sup>−1</sup>) = φ(a)<sup>−1</sup></code>（见下条命题）。</p>" +
            "<ul>" +
            "<li><b>单同态</b>（monomorphism）：<code>φ</code> 是单射；</li>" +
            "<li><b>满同态</b>（epimorphism）：<code>φ</code> 是满射；</li>" +
            "<li><b>同构</b>（isomorphism）：<code>φ</code> 是双射。此时记 <code>G ≅ H</code>，并在结构意义下把二者视为「同一个群」；</li>" +
            "<li><b>自同态</b>（endomorphism）：<code>G = H</code> 的同态；<b>自同构</b>（automorphism）：<code>G = H</code> 的同构；</li>" +
            "<li><b>核</b>：<code>ker φ = { g ∈ G : φ(g) = e<sub>H</sub> }</code>；<b>像</b>：<code>im φ = φ(G) ⊆ H</code>。</li>" +
            "</ul>",
          note:
            "同态的定义里<b>刻意没有要求单射或满射</b>——这一点极其重要。同态允许「把不同的东西压成同一个」，而正是这个「压缩」造成了核，核又造成正规子群，正规子群又造成商群。整条群论主线的技术动力都来自「允许不单射」这个决定。<b>结构保持 + 允许丢失信息 = 同态</b>，记住这个短语。"
        },
        {
          kind: "prop",
          t: "同态的基本性质：保幺元、保逆元、保幂",
          st:
            "<p>设 <code>φ : (G, ∗, e<sub>G</sub>) → (H, ⋄, e<sub>H</sub>)</code> 是群同态。则</p>" +
            "<p>(i) <code>φ(e<sub>G</sub>) = e<sub>H</sub></code>；</p>" +
            "<p>(ii) <code>∀a ∈ G, φ(a<sup>−1</sup>) = φ(a)<sup>−1</sup></code>；</p>" +
            "<p>(iii) <code>∀a ∈ G, ∀n ∈ ℤ, φ(a<sup>n</sup>) = φ(a)<sup>n</sup></code>（其中 <code>a<sup>n</sup></code> 按群幂定义，负指数用逆元）。</p>",
          pf:
            "<p><b>(i)</b> 在 <code>H</code> 中计算 <code>φ(e<sub>G</sub>)</code>。因 <code>e<sub>G</sub> ∗ e<sub>G</sub> = e<sub>G</sub></code>，用同态性质：</p>" +
            "<p><code>φ(e<sub>G</sub>) = φ(e<sub>G</sub> ∗ e<sub>G</sub>) = φ(e<sub>G</sub>) ⋄ φ(e<sub>G</sub>)</code>。(1)</p>" +
            "<p>设 <code>h = φ(e<sub>G</sub>) ∈ H</code>，则 (1) 即 <code>h = h ⋄ h</code>。在 <code>H</code> 中两边左乘 <code>h<sup>−1</sup></code>（<code>H</code> 是群，逆元存在）：<code>h<sup>−1</sup> ⋄ h = h<sup>−1</sup> ⋄ (h ⋄ h)</code>，即 <code>e<sub>H</sub> = (h<sup>−1</sup> ⋄ h) ⋄ h = e<sub>H</sub> ⋄ h = h</code>。故 <code>φ(e<sub>G</sub>) = e<sub>H</sub></code>。</p>" +
            "<p><b>(ii)</b> 对任意 <code>a ∈ G</code>，由 (i)：</p>" +
            "<p><code>φ(a) ⋄ φ(a<sup>−1</sup>) = φ(a ∗ a<sup>−1</sup>) = φ(e<sub>G</sub>) = e<sub>H</sub></code>；</p>" +
            "<p><code>φ(a<sup>−1</sup>) ⋄ φ(a) = φ(a<sup>−1</sup> ∗ a) = φ(e<sub>G</sub>) = e<sub>H</sub></code>。</p>" +
            "<p>这两式恰好说明 <code>φ(a<sup>−1</sup>)</code> 是 <code>φ(a)</code> 的逆元；由逆元唯一性，<code>φ(a<sup>−1</sup>) = φ(a)<sup>−1</sup></code>。</p>" +
            "<p><b>(iii)</b> 对 <code>n ≥ 0</code> 用归纳法。当 <code>n = 0</code>：由 (i) 成立。设 <code>φ(a<sup>n</sup>) = φ(a)<sup>n</sup></code>，则</p>" +
            "<p><code>φ(a<sup>n+1</sup>) = φ(a<sup>n</sup> ∗ a) = φ(a<sup>n</sup>) ⋄ φ(a) = φ(a)<sup>n</sup> ⋄ φ(a) = φ(a)<sup>n+1</sup></code>。</p>" +
            "<p>故对一切 <code>n ≥ 0</code> 成立。对 <code>n &lt; 0</code>，写 <code>n = −m</code>（<code>m &gt; 0</code>），则 <code>a<sup>n</sup> = (a<sup>m</sup>)<sup>−1</sup></code>，由 (ii)：</p>" +
            "<p><code>φ(a<sup>n</sup>) = φ((a<sup>m</sup>)<sup>−1</sup>) = φ(a<sup>m</sup>)<sup>−1</sup> = (φ(a)<sup>m</sup>)<sup>−1</sup> = φ(a)<sup>−m</sup> = φ(a)<sup>n</sup></code>。∎</p>",
          note:
            "(i) 的证明有一个漂亮之处：它<b>把「求幺元」这个纯代数问题转化成了「解方程 h ⋄ h = h」</b>，然后用逆元消掉。这类「先写成方程、再用群运算化简」的手法在整章反复出现。另外 (iii) 说明：同态把元素的「阶」保持（同阶或降到阶的因子，见第五节习题）。"
        },
        {
          kind: "prop",
          t: "同态「保子群」：像与核的子群性",
          st:
            "<p>设 <code>φ : (G, ∗, e<sub>G</sub>) → (H, ⋄, e<sub>H</sub>)</code> 是群同态。</p>" +
            "<p>(i) 若 <code>K ≤ G</code> 是子群，则 <code>φ(K) ≤ H</code> 是子群；特别地 <code>im φ ≤ H</code>。</p>" +
            "<p>(ii) 若 <code>L ≤ H</code> 是子群，则 <code>φ<sup>−1</sup>(L) ≤ G</code> 是子群；特别地 <code>ker φ ≤ G</code>。</p>",
          pf:
            "<p>用子群判定准则：非空 + 对乘法与求逆封闭。</p>" +
            "<p><b>(i)</b> <code>φ(K)</code> 非空（<code>K</code> 非空）。取 <code>x, y ∈ φ(K)</code>，则存在 <code>a, b ∈ K</code> 使 <code>x = φ(a), y = φ(b)</code>。于是</p>" +
            "<p><code>x ⋄ y = φ(a) ⋄ φ(b) = φ(a ∗ b) ∈ φ(K)</code>，因为 <code>a ∗ b ∈ K</code>（<code>K</code> 封闭）。</p>" +
            "<p>又 <code>x<sup>−1</sup> = φ(a)<sup>−1</sup> = φ(a<sup>−1</sup>) ∈ φ(K)</code>，因为 <code>a<sup>−1</sup> ∈ K</code>（<code>K</code> 对求逆封闭）。故 <code>φ(K) ≤ H</code>。</p>" +
            "<p><b>(ii)</b> <code>φ<sup>−1</sup>(L)</code> 非空：因 <code>φ(e<sub>G</sub>) = e<sub>H</sub> ∈ L</code>（<code>L</code> 含幺元），故 <code>e<sub>G</sub> ∈ φ<sup>−1</sup>(L)</code>。取 <code>a, b ∈ φ<sup>−1</sup>(L)</code>，即 <code>φ(a), φ(b) ∈ L</code>。则</p>" +
            "<p><code>φ(a ∗ b) = φ(a) ⋄ φ(b) ∈ L</code>（<code>L</code> 封闭），故 <code>a ∗ b ∈ φ<sup>−1</sup>(L)</code>；</p>" +
            "<p><code>φ(a<sup>−1</sup>) = φ(a)<sup>−1</sup> ∈ L</code>（<code>L</code> 对求逆封闭），故 <code>a<sup>−1</sup> ∈ φ<sup>−1</sup>(L)</code>。</p>" +
            "<p>故 <code>φ<sup>−1</sup>(L) ≤ G</code>。取 <code>L = {e<sub>H</sub>}</code>（它显然是子群）即得 <code>ker φ ≤ G</code>。∎</p>",
          note:
            "<b>(i) 与 (ii) 不是对称的</b>，这一点必须说清：(ii) 对任意子群 <code>L ≤ H</code> 成立，而 (i) 只对子群 <code>K</code> 成立是平凡的（任何 <code>K</code> 都行）；真正的不对称出现在「<code>φ(K)</code> 是<b>正规</b>子群」这件事上——(i) 的像自动正规（当 <code>G</code> 交换时自然成立），更精确的结论是 <code>ker φ ⊴ G</code>（见第四节）。<b>(ii) 的证明之所以能过，全靠 <code>L</code> 是子群</b>：若 <code>L</code> 只是一般子集，<code>φ<sup>−1</sup>(L)</code> 一般不是子群。"
        },
        {
          kind: "rmk",
          t: "为什么必须先有「结构」才有「同态」",
          d:
            "<p>初学时常有一个疑问：为什么不先讲映射，再讲运算？答案是：<b>同态的定义里出现了两个运算，因此必须先有两套运算才能谈同态。</b>反过来，同态的作用是「忽略具体内容、只比较结构」：两个群若同构，则它们在群论里<b>不可区分</b>——任何只用群运算与量词表述的命题，在一个群中成立当且仅当在另一个中成立。</p>" +
            "<p>这个「不可区分」的说法可以被形式化（模型论中的同构不变性定理），其要点是：群论的语言只有符号 <code>∗, <sup>−1</sup>, e</code> 与逻辑联结词、量词，而同构 <code>φ</code> 保持这些符号的解释，故归纳可得它保持一切句子的真值。</p>",
          note:
            "同构把「一个定理」变成「一族定理」——这正是抽象代数高杠杆的来源。同时要小心：同构保持群论性质，但<b>不保持</b>那些需要额外结构的性质。例如 <code>(ℝ,+)</code> 与 <code>(ℝ<sup>+</sup>,×)</code> 同构（<code>x ↦ e<sup>x</sup></code>），但前者是「有序」的加法群、后者是「有序」的乘法群，而 <code>e<sup>x</sup></code> 恰好也是序同构；若换到 <code>(ℂ,+)</code>，序结构根本不存在。"
        },
        {
          kind: "def",
          t: "子代数：子半群、子幺半群、子群",
          d:
            "<p>设 <code>(S, ∗)</code> 是幺半群，<code>∅ ≠ T ⊆ S</code>。</p>" +
            "<ul>" +
            "<li><code>T</code> 称为 <b>子半群</b>，若 <code>∀a,b ∈ T, a ∗ b ∈ T</code>（<code>T</code> 对 <code>∗</code> 封闭）；</li>" +
            "<li><code>T</code> 称为 <b>子幺半群</b>，若 <code>T</code> 是子半群且 <code>e<sub>S</sub> ∈ T</code>；</li>" +
            "<li>若 <code>(S, ∗)</code> 是群，<code>T</code> 称为 <b>子群</b>，记 <code>T ≤ S</code>，若 <code>T</code> 在 <code>S</code> 的运算下<b>自身构成群</b>。</li>" +
            "</ul>" +
            "<p>子群判定准则（最常用）：<code>∅ ≠ T ⊆ G</code> 是子群，当且仅当</p>" +
            "<p><code>∀a, b ∈ T, a ∗ b<sup>−1</sup> ∈ T</code>。</p>" +
            "<p>等价地：<code>∅ ≠ T ⊆ G</code> 是子群当且仅当 <code>∀a,b ∈ T, a ∗ b ∈ T</code> 且 <code>∀a ∈ T, a<sup>−1</sup> ∈ T</code>。当 <code>T</code> 有限时，只需检验封闭性。</p>",
          note:
            "三个层次要分清：<b>子半群只要求封闭；子幺半群额外要求「包含原幺元」；子群额外要求「对求逆封闭」且自动含幺元</b>。注意一个陷阱：<code>T</code> 若非空、封闭、且自身有幺元 <code>e<sub>T</sub></code>，是否 <code>e<sub>T</sub> = e<sub>S</sub></code>？在群的子半群中是的（因为 <code>e<sub>T</sub> ∗ e<sub>T</sub> = e<sub>T</sub></code>，左乘 <code>e<sub>T</sub><sup>−1</sup></code> 得 <code>e<sub>T</sub> = e<sub>S</sub></code>）；但在幺半群的子半群中<b>未必</b>：例如 <code>(ℤ, ×)</code> 的子半群 <code>T = {0}</code> 有自身幺元 <code>0 ≠ 1</code>。这个差异是「群比幺半群强」的一个具体体现。"
        },
        {
          kind: "ex",
          t: "例：ℤ 的全部子群恰好是 nℤ",
          q:
            "<p>证明：<code>(ℤ, +)</code> 的每个子群都形如 <code>nℤ = {nk : k ∈ ℤ}</code>，其中 <code>n ≥ 0</code>。（这是循环群分类的最简例子，也是「理想」概念的原型。）</p>",
          a:
            "<p>显然每个 <code>nℤ</code> 都是子群：<code>0 = n·0 ∈ nℤ</code>（非空），<code>nk + nl = n(k+l) ∈ nℤ</code>（封闭），<code>−(nk) = n(−k) ∈ nℤ</code>（逆元）。</p>" +
            "<p>反过来设 <code>H ≤ ℤ</code>。若 <code>H = {0}</code>，取 <code>n = 0</code> 即 <code>H = 0ℤ</code>。否则 <code>H</code> 含非零元素；因 <code>H</code> 对求逆封闭，<code>H</code> 含正整数。由<b>良序原理</b>（<code>ℤ<sup>+</sup></code> 的任意非空子集有最小元），令</p>" +
            "<p><code>n = min { h ∈ H : h &gt; 0 }</code>。</p>" +
            "<p><b>证 <code>nℤ ⊆ H</code>：</b>由 <code>n ∈ H</code> 与封闭性，<code>n + n = 2n ∈ H</code>，归纳得 <code>kn ∈ H</code> 对一切 <code>k ≥ 0</code>；再对求逆封闭得 <code>kn ∈ H</code> 对一切 <code>k ∈ ℤ</code>。故 <code>nℤ ⊆ H</code>。</p>" +
            "<p><b>证 <code>H ⊆ nℤ</code>：</b>取任意 <code>h ∈ H</code>。做带余除法：<code>h = qn + r</code>，<code>q ∈ ℤ</code>，<code>0 ≤ r &lt; n</code>。则 <code>r = h − qn = h + (−q)n</code>，而 <code>h ∈ H</code> 且 <code>(−q)n ∈ nℤ ⊆ H</code>，由封闭性 <code>r ∈ H</code>。由 <code>n</code> 的最小性，若 <code>r &gt; 0</code> 则 <code>r ≥ n</code>，与 <code>r &lt; n</code> 矛盾。故 <code>r = 0</code>，即 <code>h = qn ∈ nℤ</code>。</p>" +
            "<p>于是 <code>H = nℤ</code>。∎</p>",
          note:
            "这个证明是<b>「良序 + 带余除法」组合拳</b>的标准模板，本小节后面证「循环群同构于 ℤ 或 ℤ/nℤ」时会原样复用。请特别注意两件事：(1) 最小元存在性的依据是良序原理，而不是「显然」；(2) 结论的普适性——把 <code>ℤ</code> 换成任意欧几里得整环，同样的论证给出「理想都是主理想」，这正是第五节「主理想整环」的来源。"
        },
        {
          kind: "ctr",
          t: "反例：{0, 1} 在通常乘法下是幺半群，但它的「幺元 1」不是加法群的幺元",
          d:
            "<p>考虑 <code>ℤ</code> 上两种运算：加法 <code>+</code> 的幺元是 <code>0</code>，乘法 <code>·</code> 的幺元是 <code>1</code>。集合 <code>T = {0, 1}</code>：</p>" +
            "<p>(1) 在 <code>·</code> 下：<code>·</code> 封闭（<code>0·0=0, 0·1=0, 1·1=1</code>），结合，幺元 <code>1 ∈ T</code>——故 <code>(T, ·)</code> 是幺半群，且是 <code>(ℤ,·)</code> 的<b>子幺半群</b>。</p>" +
            "<p>(2) 在 <code>+</code> 下：<code>1 + 1 = 2 ∉ T</code>，<b>不封闭</b>——故 <code>(T,+)</code> 不是 <code>(ℤ,+)</code> 的子半群，更不是子群。</p>" +
            "<p>特别地：<code>0</code> 在 <code>(ℤ,+)</code> 中满足 <code>0+0 = 0</code>，「看起来像」<code>(T,+)</code> 的幺元，但 <code>(T,+)</code> 根本不是半群，谈幺元无意义；而 <code>1</code> 在 <code>(T,·)</code> 中是幺元，却在 <code>(T,+)</code> 中不是。</p>",
          note:
            "这个反例要的东西只有一句：<b>「幺元」是相对于运算而言的，同一个元素在不同运算下可能完全不是幺元。</b>一个常见的系统性错误是在写环的公理时，把加法幺元 <code>0</code> 与乘法幺元 <code>1</code> 混同（严格地说，只有在零环 <code>{0}</code> 中才有 <code>0 = 1</code>）。另一个教训：判断子结构时<b>必须先说清是哪个运算</b>。"
        }
      ]
    },
    /* ==================== 2. 群的定义、元素的阶与循环群 ==================== */
    {
      id: "group",
      t: "群的定义、元素的阶与循环群",
      p:
        "<p>群的公理只有四条，但它们同时锁定了「可逆」与「对称」这两件事。群论之所以在整个数学与物理中无处不在，原因正在于：<b>凡是研究「一个对象的全部对称变换」的地方，出现的一定是群。</b>正方形的对称群、多项式的 Galois 群、时空的 Lorentz 群、基本粒子的规范群，都不是因为「碰巧满足四条公理」而成为群，而是因为它们本质上就是「变换全体」。</p>" +
        "<p>本子节先给出群的四条公理与最基本的运算律（<code>(ab)<sup>−1</sup> = b<sup>−1</sup>a<sup>−1</sup></code> 就是第一步）。接着引入<b>元素的阶</b>——这是有限群论里最有力的单一不变量，它把一个元素「自身的周期性」量化。最后用阶完全决定最简单的群族：<b>循环群</b>。循环群结构定理是本子节的高潮，它的证明把上一子节「<code>ℤ</code> 的子群都是 <code>nℤ</code>」的结论直接接了过来。</p>",
      kps: [
        {
          kind: "def",
          t: "群的四条公理与基本记号",
          d:
            "<p>群 <code>(G, ∗)</code> 是一个集合 <code>G</code> 配备二元运算 <code>∗</code>，满足：</p>" +
            "<p><b>(G1) 封闭性</b>：<code>∀a,b ∈ G, a ∗ b ∈ G</code>；</p>" +
            "<p><b>(G2) 结合律</b>：<code>∀a,b,c ∈ G, (a∗b)∗c = a∗(b∗c)</code>；</p>" +
            "<p><b>(G3) 幺元</b>：<code>∃e ∈ G, ∀a ∈ G, e∗a = a∗e = a</code>；</p>" +
            "<p><b>(G4) 逆元</b>：<code>∀a ∈ G, ∃a<sup>−1</sup> ∈ G, a∗a<sup>−1</sup> = a<sup>−1</sup>∗a = e</code>。</p>" +
            "<p>若另有 <b>(G5) 交换律</b>，称 <code>G</code> 为 <b>Abel 群</b>。群的<b>阶</b>指 <code>|G|</code>（元素个数，可能是 ∞）；<code>|G| &lt; ∞</code> 时称<b>有限群</b>。</p>" +
            "<p>群幂的约定：<code>a<sup>0</sup> = e</code>，<code>a<sup>n</sup> = a ∗ a ∗ ⋯ ∗ a</code>（<code>n</code> 个因子，<code>n &gt; 0</code>），<code>a<sup>−n</sup> = (a<sup>−1</sup>)<sup>n</sup></code>。指数律成立：</p>" +
            "<p><code>a<sup>m</sup> ∗ a<sup>n</sup> = a<sup>m+n</sup></code>， <code>(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup></code>， 对一切 <code>m, n ∈ ℤ</code>。</p>",
          note:
            "<b>指数律 (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup> 只对「同一个元素 a 的幂」成立</b>，对两个不同元素一般不成立：<code>(ab)<sup>n</sup> ≠ a<sup>n</sup>b<sup>n</sup></code>（除非交换）。这是初学者最常犯的错。另外要注意：由于 <code>a</code> 的各个幂显然互相交换（都是 <code>a</code> 的乘积的重新结合），所以「<code>⟨a⟩</code> 是 Abel 群」这一点不依赖于 <code>G</code> 是否交换。"
        },
        {
          kind: "thm",
          t: "群中 (ab)⁻¹ = b⁻¹a⁻¹（「穿脱鞋袜律」）",
          st:
            "<p>设 <code>G</code> 是群，<code>a, b ∈ G</code>。则 <code>(a ∗ b)<sup>−1</sup> = b<sup>−1</sup> ∗ a<sup>−1</sup></code>。更一般地，<code>(a<sub>1</sub> ∗ a<sub>2</sub> ∗ ⋯ ∗ a<sub>n</sub>)<sup>−1</sup> = a<sub>n</sub><sup>−1</sup> ∗ ⋯ ∗ a<sub>2</sub><sup>−1</sup> ∗ a<sub>1</sub><sup>−1</sup></code>。</p>",
          pf:
            "<p>只需验证 <code>b<sup>−1</sup> ∗ a<sup>−1</sup></code> 是 <code>a ∗ b</code> 的逆元（由逆元唯一性即得结论）。计算：</p>" +
            "<p><code>(a ∗ b) ∗ (b<sup>−1</sup> ∗ a<sup>−1</sup>) = a ∗ (b ∗ b<sup>−1</sup>) ∗ a<sup>−1</sup></code>（结合律）<code>= a ∗ e ∗ a<sup>−1</sup> = a ∗ a<sup>−1</sup> = e</code>。</p>" +
            "<p>另一侧：<code>(b<sup>−1</sup> ∗ a<sup>−1</sup>) ∗ (a ∗ b) = b<sup>−1</sup> ∗ (a<sup>−1</sup> ∗ a) ∗ b = b<sup>−1</sup> ∗ e ∗ b = b<sup>−1</sup> ∗ b = e</code>。</p>" +
            "<p>故 <code>b<sup>−1</sup> ∗ a<sup>−1</sup></code> 是 <code>a∗b</code> 的（双侧）逆元。由逆元唯一性得 <code>(a∗b)<sup>−1</sup> = b<sup>−1</sup>∗a<sup>−1</sup></code>。</p>" +
            "<p>一般情形对 <code>n</code> 归纳。当 <code>n = 1</code> 平凡。设对 <code>n</code> 成立，记 <code>P = a<sub>1</sub>∗⋯∗a<sub>n</sub></code>，则</p>" +
            "<p><code>(P ∗ a<sub>n+1</sub>)<sup>−1</sup> = a<sub>n+1</sub><sup>−1</sup> ∗ P<sup>−1</sup> = a<sub>n+1</sub><sup>−1</sup> ∗ a<sub>n</sub><sup>−1</sup> ∗ ⋯ ∗ a<sub>1</sub><sup>−1</sup></code>。</p>" +
            "<p>故对一切 <code>n ≥ 1</code> 成立。∎</p>",
          note:
            "注意逆序：逆元的次序要反过来，正如脱鞋袜要先脱鞋。因为矩阵乘法不交换，这个次序在矩阵群中<b>不能省</b>：若 <code>A, B</code> 可逆，<code>(AB)<sup>−1</sup> = B<sup>−1</sup>A<sup>−1</sup></code>，而 <code>A<sup>−1</sup>B<sup>−1</sup></code> 一般不等于它。顺带一个常用推论：<code>a ∗ b = e ⇒ b = a<sup>−1</sup></code>（在 <code>a∗b=e</code> 两边左乘 <code>a<sup>−1</sup></code>），这使得验证逆元时<b>只需验证一侧</b>——这是后面很多证明省力的地方。"
        },
        {
          kind: "def",
          t: "元素的阶（order）",
          d:
            "<p>设 <code>G</code> 是群，<code>a ∈ G</code>。<code>a</code> 的<b>阶</b>定义为使 <code>a<sup>n</sup> = e</code> 成立的最小正整数 <code>n</code>；若不存在这样的正整数，称 <code>a</code> 的<b>阶为无限</b>。记作 <code>ord(a)</code> 或 <code>|a|</code>。</p>" +
            "<p>称群 <code>G</code> 是<b>循环群</b>，若存在 <code>a ∈ G</code> 使 <code>G = ⟨a⟩ := { a<sup>n</sup> : n ∈ ℤ }</code>；这样的 <code>a</code> 称为 <code>G</code> 的<b>生成元</b>（generator）。若 <code>ord(a) = n &lt; ∞</code>，则</p>" +
            "<p><code>⟨a⟩ = { e, a, a<sup>2</sup>, …, a<sup>n−1</sup> }</code>，且其中 <code>n</code> 个元素两两不同。</p>",
          note:
            "阶是「元素自身重复多久回到幺元」的度量，它是有限群论中最常用的单一不变量。特别提醒两个极端：<code>ord(a) = 1 ⟺ a = e</code>；而在任意群中<b>除幺元外不可能有其他元素阶为 1</b>。另外注意「群的阶」与「元素的阶」是两个不同的量（前者是集合大小，后者是元素周期），但由 Lagrange 定理（第 3 子节）它们有关系：元素的阶整除群的阶。"
        },
        {
          kind: "thm",
          t: "元素阶的基本性质",
          st:
            "<p>设 <code>G</code> 是群，<code>a ∈ G</code>，<code>ord(a) = n &lt; ∞</code>。则</p>" +
            "<p>(i) <code>a<sup>k</sup> = e ⟺ n | k</code>（对 <code>k ∈ ℤ</code>）；</p>" +
            "<p>(ii) <code>a<sup>k</sup> = a<sup>l</sup> ⟺ n | (k − l)</code>；</p>" +
            "<p>(iii) <code>ord(a<sup>k</sup>) = n / gcd(n,k)</code>；</p>" +
            "<p>(iv) <code>⟨a<sup>k</sup>⟩ = ⟨a<sup>gcd(n,k)</sup>⟩</code>；特别地 <code>⟨a<sup>k</sup>⟩ = ⟨a⟩ ⟺ gcd(n,k) = 1</code>。</p>",
          pf:
            "<p><b>(i)</b> 做带余除法 <code>k = qn + r</code>，<code>0 ≤ r &lt; n</code>。则</p>" +
            "<p><code>a<sup>k</sup> = a<sup>qn+r</sup> = (a<sup>n</sup>)<sup>q</sup> ∗ a<sup>r</sup> = e ∗ a<sup>r</sup> = a<sup>r</sup></code>。</p>" +
            "<p>若 <code>n | k</code> 则 <code>r = 0</code>，<code>a<sup>k</sup> = a<sup>0</sup> = e</code>。反之若 <code>a<sup>k</sup> = e</code>，则 <code>a<sup>r</sup> = e</code>；由 <code>n</code> 的最小性与 <code>0 ≤ r &lt; n</code> 得 <code>r = 0</code>，即 <code>n | k</code>。</p>" +
            "<p><b>(ii)</b> <code>a<sup>k</sup> = a<sup>l</sup> ⟺ a<sup>k−l</sup> = e ⟺ n | (k−l)</code>（第一步是两边右乘 <code>a<sup>−l</sup></code>，第二步用 (i)）。</p>" +
            "<p><b>(iii)</b> 记 <code>d = gcd(n,k)</code>，<code>n = d n<sub>1</sub></code>，<code>k = d k<sub>1</sub></code>，则 <code>gcd(n<sub>1</sub>,k<sub>1</sub>) = 1</code>。设 <code>m = ord(a<sup>k</sup>)</code>。首先</p>" +
            "<p><code>(a<sup>k</sup>)<sup>n<sub>1</sub></sup> = a<sup>k n<sub>1</sub></sup> = a<sup>d k<sub>1</sub> n<sub>1</sub></sup> = a<sup>k<sub>1</sub> n</sup> = (a<sup>n</sup>)<sup>k<sub>1</sub></sup> = e</code>，</p>" +
            "<p>故由 (i) 得 <code>m | n<sub>1</sub></code>，即 <code>m ≤ n<sub>1</sub></code>。反方向：由 <code>(a<sup>k</sup>)<sup>m</sup> = e</code> 得 <code>a<sup>km</sup> = e</code>，由 (i) 得 <code>n | km</code>，即 <code>d n<sub>1</sub> | d k<sub>1</sub> m</code>，消去 <code>d</code> 得 <code>n<sub>1</sub> | k<sub>1</sub> m</code>。因 <code>gcd(n<sub>1</sub>,k<sub>1</sub>) = 1</code>，由 Euclid 引理得 <code>n<sub>1</sub> | m</code>，即 <code>n<sub>1</sub> ≤ m</code>。故 <code>m = n<sub>1</sub> = n/d</code>。</p>" +
            "<p><b>(iv)</b> 由 Bézout 等式，存在 <code>u, v ∈ ℤ</code> 使 <code>gcd(n,k) = un + vk</code>。于是</p>" +
            "<p><code>a<sup>gcd(n,k)</sup> = a<sup>un+vk</sup> = (a<sup>n</sup>)<sup>u</sup> ∗ (a<sup>k</sup>)<sup>v</sup> = e ∗ (a<sup>k</sup>)<sup>v</sup> = (a<sup>k</sup>)<sup>v</sup> ∈ ⟨a<sup>k</sup>⟩</code>，</p>" +
            "<p>故 <code>⟨a<sup>gcd(n,k)</sup>⟩ ⊆ ⟨a<sup>k</sup>⟩</code>。反向：因 <code>gcd(n,k) | k</code>，写 <code>k = gcd(n,k) · t</code>，则 <code>a<sup>k</sup> = (a<sup>gcd(n,k)</sup>)<sup>t</sup> ∈ ⟨a<sup>gcd(n,k)</sup>⟩</code>，故 <code>⟨a<sup>k</sup>⟩ ⊆ ⟨a<sup>gcd(n,k)</sup>⟩</code>。两边相等。</p>" +
            "<p>特别地，<code>⟨a<sup>k</sup>⟩ = ⟨a⟩</code> 当且仅当 <code>ord(a<sup>k</sup>) = n</code>，由 (iii) 即 <code>n/gcd(n,k) = n</code>，即 <code>gcd(n,k) = 1</code>。∎</p>",
          note:
            "<b>(iv) 的证明是 Bézout 等式的教科书用法</b>：非负条件的整除问题一旦写成「<code>gcd</code> 是 <code>n, k</code> 的整系数线性组合」，就能把 <code>a<sup>gcd</sup></code> 用 <code>a<sup>n</sup>, a<sup>k</sup></code> 表示出来。后续「循环群的每个子群都循环」「<code>(ℤ/nℤ)<sup>×</sup></code> 的结构」都会再用它。(iii) 有一个常用特例：<b>若 <code>n</code> 是素数 <code>p</code> 且 <code>k ≠ 0 (mod p)</code>，则 <code>ord(a<sup>k</sup>) = p</code></b>——即 <code>⟨a⟩</code> 中每个非幺元都是生成元，这正是「素阶群是循环群」的关键。"
        },
        {
          kind: "thm",
          t: "循环群结构定理",
          st:
            "<p>设 <code>G = ⟨a⟩</code> 是循环群。</p>" +
            "<p>(i) 若 <code>ord(a) = ∞</code>，则 <code>G ≅ (ℤ, +)</code>，由 <code>φ(k) = a<sup>k</sup></code> 给出；</p>" +
            "<p>(ii) 若 <code>ord(a) = n &lt; ∞</code>，则 <code>G ≅ (ℤ/nℤ, +)</code>，由 <code>φ([k]) = a<sup>k</sup></code> 给出，且 <code>|G| = n</code>；</p>" +
            "<p>(iii) 循环群的任一子群仍是循环群；若 <code>G</code> 有限阶 <code>n</code>，则对 <code>n</code> 的每个正因子 <code>d</code>，<code>G</code> 有且仅有一个阶为 <code>d</code> 的子群，即 <code>⟨a<sup>n/d</sup>⟩</code>。</p>",
          pf:
            "<p><b>(i)</b> 定义 <code>φ : ℤ → G</code>，<code>φ(k) = a<sup>k</sup></code>。<code>φ</code> 是满射（<code>G = ⟨a⟩</code> 的定义就是每个元素都是某个 <code>a<sup>k</sup></code>）。<code>φ</code> 是同态：<code>φ(k+l) = a<sup>k+l</sup> = a<sup>k</sup> ∗ a<sup>l</sup> = φ(k) ∗ φ(l)</code>。<code>φ</code> 是单射：若 <code>φ(k) = φ(l)</code>，则 <code>a<sup>k−l</sup> = e</code>；因 <code>ord(a) = ∞</code>，不存在正整数 <code>m</code> 使 <code>a<sup>m</sup> = e</code>，故只能 <code>k − l = 0</code>。综上 <code>φ</code> 是同构。</p>" +
            "<p><b>(ii)</b> 定义 <code>φ : ℤ/nℤ → G</code>，<code>φ([k]) = a<sup>k</sup></code>。<b>先证良定义</b>：若 <code>[k] = [k′]</code>，则 <code>n | (k−k′)</code>，由阶的性质 (i) 得 <code>a<sup>k−k′</sup> = e</code>，即 <code>a<sup>k</sup> = a<sup>k′</sup></code>，故 <code>φ</code> 的值不依赖于代表元的选取。<code>φ</code> 是同态：<code>φ([k]+[l]) = φ([k+l]) = a<sup>k+l</sup> = a<sup>k</sup>a<sup>l</sup></code>。<code>φ</code> 是满射：<code>G = ⟨a⟩</code>。<code>φ</code> 是单射：若 <code>φ([k]) = e</code>，则 <code>a<sup>k</sup> = e</code>，由阶的性质 (i) <code>n | k</code>，故 <code>[k] = [0]</code>，即核平凡。同态核平凡蕴含单射（因 <code>φ(x) = φ(y) ⇒ φ(x)φ(y)<sup>−1</sup> = e ⇒ xy<sup>−1</sup> ∈ ker φ ⇒ x = y</code>）。故 <code>φ</code> 是同构，<code>|G| = |ℤ/nℤ| = n</code>。</p>" +
            "<p><b>(iii) 子群循环：</b>设 <code>H ≤ G = ⟨a⟩</code>。若 <code>H = {e}</code>，则 <code>H = ⟨e⟩</code> 循环。否则 <code>H</code> 含某个 <code>a<sup>k</sup> ≠ e</code>，<code>k ≠ 0</code>，故集合 <code>S = { m ∈ ℤ<sup>+</sup> : a<sup>m</sup> ∈ H }</code> 非空（取 <code>|k|</code>；若 <code>k &lt; 0</code>，由 <code>H</code> 对求逆封闭 <code>a<sup>−k</sup> ∈ H</code>）。由良序原理，令 <code>d = min S</code>。断言 <code>H = ⟨a<sup>d</sup>⟩</code>。</p>" +
            "<p>「<code>⊇</code>」显然。对「<code>⊆</code>」：取 <code>h = a<sup>k</sup> ∈ H</code>，做带余除法 <code>k = qd + r</code>，<code>0 ≤ r &lt; d</code>。则 <code>a<sup>r</sup> = a<sup>k−qd</sup> = a<sup>k</sup> ∗ (a<sup>d</sup>)<sup>−q</sup> ∈ H</code>。若 <code>r &gt; 0</code> 则 <code>r ∈ S</code>，与 <code>d</code> 的最小性矛盾，故 <code>r = 0</code>，<code>h = (a<sup>d</sup>)<sup>q</sup> ∈ ⟨a<sup>d</sup>⟩</code>。于是 <code>H = ⟨a<sup>d</sup>⟩</code> 循环。</p>" +
            "<p>注意若 <code>ord(a) = n &lt; ∞</code>，则 <code>a<sup>m</sup> ∈ H ⇒ a<sup>m</sup> ∈ G</code> 恒真，且 <code>a<sup>d</sup> ∈ H</code> 需 <code>a<sup>d</sup> ∈ ⟨a⟩</code>；上面论证同样有效，但 <code>S</code> 非空需要额外说明：<code>H</code> 有限阶子群必含非幺元的 <code>a<sup>k</sup></code> 且可取 <code>1 ≤ k ≤ n</code>。故 <code>H = ⟨a<sup>d</sup>⟩</code> 且 <code>d | n</code>（因 <code>a<sup>n</sup> = e ∈ H</code> 迫使 <code>n ∈ S</code>，由 (i) <code>d | n</code>）。</p>" +
            "<p><b>(iii) 唯一性：</b>设 <code>d | n</code>，<code>n = de</code>。取 <code>H = ⟨a<sup>e</sup>⟩</code>，则 <code>|H| = ord(a<sup>e</sup>) = n/gcd(n,e) = n/e = d</code>（用了阶的性质 (iii)）。故阶 <code>d</code> 的子群存在。若 <code>H′ ≤ G</code> 且 <code>|H′| = d</code>，由上面已证 <code>H′ = ⟨a<sup>m</sup>⟩</code>，则 <code>d = |H′| = ord(a<sup>m</sup>) = n/gcd(n,m)</code>，故 <code>gcd(n,m) = n/d = e</code>，即 <code>e | m</code>，写 <code>m = et</code>，于是 <code>H′ = ⟨a<sup>m</sup>⟩ = ⟨(a<sup>e</sup>)<sup>t</sup>⟩ ⊆ ⟨a<sup>e</sup>⟩ = H</code>；又 <code>|H′| = |H|</code>，故 <code>H′ = H</code>。唯一性得证。∎</p>",
          note:
            "这条定理的信息量很大，值得逐条记：(1) <b>循环群只有两种</b>（<code>ℤ</code> 与 <code>ℤ/nℤ</code>），因此循环群的一切问题都可以化归为整数的整除问题；(2) <b>子群循环</b>是「循环性向下遗传」，但<b>商群循环、子群循环都不蕴含原群循环</b>（<code>ℤ/2 × ℤ/2</code> 的子群都循环、商群也循环，但它不循环）；(3) <b>「对 n 的每个因子恰有一个子群」是循环群的标志性质</b>，一般有限群没有这条；(4) (ii) 里「先证良定义、再证同态」的顺序不是可选的——商结构的映射一定要先过良定义这一关，这个套路在第四节商群、第五节商环中会再次出现。"
        },
        {
          kind: "ex",
          t: "例：ℤ/12ℤ 的子群格与生成元的计数",
          q:
            "<p>(1) 列出 <code>(ℤ/12ℤ, +)</code> 的全部子群，指出每个的阶，并画出包含关系图。</p>" +
            "<p>(2) 求 <code>(ℤ/12ℤ, +)</code> 的全部生成元，共有几个？</p>" +
            "<p>(3) 求 <code>[4]</code> 和 <code>[8]</code> 的阶，并验证 <code>⟨[4]⟩ = ⟨[8]⟩</code>。</p>" +
            "<p>(4) 在乘法群 <code>(ℤ/12ℤ)<sup>×</sup> = { [1],[5],[7],[11] }</code> 中，求每个元素的阶，判断它是否循环。</p>",
          a:
            "<p><b>(1)</b> <code>12</code> 的正因子为 <code>1, 2, 3, 4, 6, 12</code>。由循环群结构定理 (iii)，对每个因子恰有一个子群，即 <code>⟨[12/d]⟩</code>，其中 <code>d</code> 是阶：</p>" +
            "<ul>" +
            "<li>阶 1：<code>⟨[0]⟩ = { [0] }</code>；</li>" +
            "<li>阶 2：<code>⟨[6]⟩ = { [0], [6] }</code>；</li>" +
            "<li>阶 3：<code>⟨[4]⟩ = { [0], [4], [8] }</code>；</li>" +
            "<li>阶 4：<code>⟨[3]⟩ = { [0], [3], [6], [9] }</code>；</li>" +
            "<li>阶 6：<code>⟨[2]⟩ = { [0], [2], [4], [6], [8], [10] }</code>；</li>" +
            "<li>阶 12：<code>⟨[1]⟩ = 全群</code>。</li>" +
            "</ul>" +
            "<p>包含关系：阶 1 的子群含于一切；<code>⟨[6]⟩ ⊆ ⟨[2]⟩</code>（因 <code>[6] = 3·[2]</code>）、<code>⟨[3]⟩ ⊆ ⟨[2]⟩</code>（<code>[3] = 3·[2]</code> 不对，<code>[3] ∉ ⟨[2]⟩</code>——正确关系是 <code>⟨[6]⟩ ⊆ ⟨[3]⟩</code>，因 <code>[6] = 2·[3]</code>；而 <code>⟨[3]⟩ = { [0],[3],[6],[9] }</code> 与 <code>⟨[2]⟩</code> 的交为 <code>{ [0],[6] }</code>，确为它们唯一的公共子群）；<code>⟨[3]⟩</code> 与 <code>⟨[4]⟩</code> 交为 <code>{ [0] }</code>；整体结构是：顶部为 12 阶，其下是 6 阶与 4 阶两个极大子群，再下分别是 <code>⟨[3]⟩</code>（含于 6 阶）与 <code>⟨[6]⟩</code>，底部 <code>{[0]}</code>。</p>" +
            "<p><b>(2)</b> 由阶的性质 (iv)，<code>[k]</code> 是生成元 <code>⟺ gcd(12,k) = 1</code>，即 <code>k ∈ {1, 5, 7, 11}</code>。故生成元为 <code>[1], [5], [7], [11]</code>，共 <code>φ(12) = 4</code> 个（<code>φ</code> 为 Euler 函数）。</p>" +
            "<p><b>(3)</b> <code>ord([4]) = 12/gcd(12,4) = 12/4 = 3</code>；<code>ord([8]) = 12/gcd(12,8) = 12/4 = 3</code>。又 <code>gcd(12,4) = gcd(12,8) = 4</code>，由 (iv) 得 <code>⟨[4]⟩ = ⟨[4]⟩ = ⟨[8]⟩</code>，确实相等。</p>" +
            "<p><b>(4)</b> <code>[1]</code> 阶 1。<code>[5]</code>：<code>5² = 25 ≡ 1 (mod 12)</code>，阶 2。<code>[7]</code>：<code>7² = 49 ≡ 1</code>，阶 2。<code>[11]</code>：<code>11² = 121 ≡ 1</code>，阶 2。故 <code>(ℤ/12ℤ)<sup>×</sup></code> 中除幺元外元素阶全为 2，它同构于 Klein 四元群 <code>ℤ/2 × ℤ/2</code>，<b>不是循环群</b>（循环群若有 4 个元素，必有阶 4 的元素——因为阶 4 的循环群生成元阶为 4）。这是「<code>(ℤ/nℤ)<sup>×</sup></code> 一般不是循环群」的第一个例子；它当且仅当 <code>n = 1, 2, 4, p<sup>k</sup>, 2p<sup>k</sup></code>（<code>p</code> 奇素数）时循环。</p>",
          note:
            "把「子群格」画出来是理解有限群最快的办法之一。注意循环群的子群格<b>恰好同构于 n 的因子按整除关系的偏序</b>——这是数论与群论的交汇点：<code>ℤ/nℤ</code> 的子群 ↔ <code>n</code> 的正因子。<b>(4) 的教训尤其重要</b>：从 <code>(ℤ/nℤ,+)</code> 循环<b>不能</b>推出 <code>(ℤ/nℤ)<sup>×</sup></code> 循环，因为「加上模 n 乘法」后结构完全不同。"
        },
        {
          kind: "ctr",
          t: "反例：「子群都循环」不蕴含「群循环」",
          d:
            "<p>考虑 <b>Klein 四元群</b> <code>V = ℤ/2ℤ × ℤ/2ℤ</code>，元素为 <code>(0,0), (1,0), (0,1), (1,1)</code>，运算为分量模 2 加法。</p>" +
            "<p>它的真子群只有 <code>{ (0,0) }</code>、<code>{ (0,0),(1,0) }</code>、<code>{ (0,0),(0,1) }</code>、<code>{ (0,0),(1,1) }</code>，都是 2 阶（从而循环）子群。但 <code>V</code> 中每个非幺元 <code>a</code> 都满足 <code>a + a = (0,0)</code>，即 <code>ord(a) = 2</code>，没有 4 阶元素，故 <code>V</code> <b>不是循环群</b>。</p>" +
            "<p>作为对照，若把条件换成「存在一个元素的阶等于群的阶」，那当然就是循环了——但「子群都循环」这个条件要弱得多。</p>",
          note:
            "<b>这个反例的价值在于划清「局部循环」与「整体循环」的界限。</b>确实有一条定理：若 <code>G</code> 的每个真子群都循环（真子群局部循环）而 <code>G</code> 本身不循环，则 <code>G</code> 只能是某些特定群；但「所有子群循环」不含 <code>|G|</code> 本身为正整数时的 <code>G</code> 循环。同时注意 <code>ℤ/2 × ℤ/2</code> 有两个重要特性：它不是循环群，但每个元素阶 ≤ 2——一般地 <b>有限 Abel 群不同构于循环群时，一定含有子群 <code>ℤ/p × ℤ/p</code></b>。"
        },
        {
          kind: "hist",
          t: "「群」这个词的来历：从 Galois 到抽象公理化",
          d:
            "<p>「group」一词最早由 <b>Évariste Galois（1811–1832）</b>在 1830 年前后用于研究多项式方程根的可解性：他考虑根的<b>置换集合</b>中「保持全部有理关系」的那些置换，称之为「groupe」。Galois 的工作在他生前几乎无人理解，20 岁死于决斗，手稿由 Liouville 于 1846 年整理发表。</p>" +
            "<p>此后群论沿着两条路发展：一条是具体置换群与几何变换群（Jordan、Sylow 1872 证明 Sylow 定理、Klein 1872 的 Erlangen 纲领把几何归结为变换群）；另一条是抽象公理化。抽象公理化的完成一般归功于 <b>Arthur Cayley</b>（1854 年指出群可以抽离于置换之外）与 <b>Walther von Dyck</b>（1882 年首次引入「生成元 + 关系」的抽象群定义）。Cayley 定理（每个群同构于某个置换群的子群）则把两条路合成了一条。</p>" +
            "<p>到 20 世纪初，群论已成为代数的中心；1930 年代 van der Waerden 的《Moderne Algebra》把群、环、域统一成「抽象代数」的样式，本小节的写法基本沿用它。</p>",
          note:
            "历史值得记住的一点是：<b>群概念不是「先定义、再找例子」，而是「先有一堆例子（置换群），很久以后才归纳出公理」。</b>这解释了为什么群公理看着别扭——它们是把大量具体例子的共同性质压缩后的产物。也提醒我们：学抽象代数时，<b>随时在心里挂一个具体例子（置换群/矩阵群/ℤ）</b>，抽象的陈述会立刻变具体。"
        }
      ]
    },

    /* ==================== 3. 子群、陪集与 Lagrange 定理 ==================== */
    {
      id: "lagrange",
      t: "子群、陪集与 Lagrange 定理",
      p:
        "<p>有限群论里最重要的一个数是 <code>|G|</code>，第二重要的就是子群的阶。Lagrange 定理说：<b>子群的阶必整除群的阶</b>。这条定理只有一行结论，但它立刻给出大量「不可能」论断：<code>ℤ/5ℤ</code> 不可能有 2 阶或 3 阶子群；<code>S<sub>3</sub></code>（6 阶）不可能有 4 阶子群；任何 6 阶群不可能有 4 阶元素。这种「用算术排除结构」的力量，是群论最令人愉悦的地方。</p>" +
        "<p>定理的证明钥匙是<b>陪集（coset）</b>。给定 <code>H ≤ G</code>，左陪集 <code>aH = { ah : h ∈ H }</code> 把 <code>G</code> 切成若干<b>等大小的块</b>，块的个数就是指数 <code>[G : H]</code>，于是 <code>|G| = [G:H] · |H|</code>。这个「分块」思想朴素的令人惊讶，但它是整个有限群论的根基。</p>" +
        "<p>本子节的技术路线是：先证「左陪集全体构成 <code>G</code> 的一个划分」（等价关系的三性质），再证「任意左陪集与 <code>H</code> 等势」（用平移双射），最后把两块拼起来得到 Lagrange 定理。<b>每一步都要证明，不能靠直觉</b>。</p>",
      kps: [
        {
          kind: "def",
          t: "左陪集、右陪集与指数",
          d:
            "<p>设 <code>H ≤ G</code>，<code>a ∈ G</code>。</p>" +
            "<p><b>左陪集</b>：<code>aH := { a ∗ h : h ∈ H }</code>；<b>右陪集</b>：<code>Ha := { h ∗ a : h ∈ H }</code>。</p>" +
            "<p>称 <code>a</code> 为该陪集的<b>代表元</b>。称 <code>H</code> 在 <code>G</code> 中的<b>指数</b>为</p>" +
            "<p><code>[G : H] := |{ aH : a ∈ G }|</code>（左陪集的个数）。</p>" +
            "<p>当 <code>G</code> 交换时 <code>aH = Ha</code>，此时统称陪集；一般情形二者可以不同。</p>",
          note:
            "陪集的直观是「把 <code>H</code> 沿 <code>a</code> 平移一份」。三个立刻要记住的极端例子：<code>eH = H</code>（<code>H</code> 自身是陪集）；<code>aH = H ⟺ a ∈ H</code>；<code>aH = bH ⟺ b<sup>−1</sup>a ∈ H</code>（下一条定理）。另外，陪集一般<b>不是子群</b>（<code>aH</code> 含幺元当且仅当 <code>a ∈ H</code>）——这一点常被初学者忽略。"
        },
        {
          kind: "lem",
          t: "陪集的基本等价刻画",
          st:
            "<p>设 <code>H ≤ G</code>，<code>a, b ∈ G</code>。则下列条件等价：</p>" +
            "<p>(i) <code>aH = bH</code>；(ii) <code>b<sup>−1</sup>a ∈ H</code>；(iii) <code>a ∈ bH</code>；(iv) <code>aH ∩ bH ≠ ∅</code>。</p>",
          pf:
            "<p>按 <code>(i)⇒(ii)⇒(iii)⇒(iv)⇒(i)</code> 循环证明。</p>" +
            "<p><b>(i)⇒(ii)</b> 由 <code>aH = bH</code> 与 <code>a = a ∗ e ∈ aH</code> 得 <code>a ∈ bH</code>，故存在 <code>h ∈ H</code> 使 <code>a = b ∗ h</code>。两边左乘 <code>b<sup>−1</sup></code>：<code>b<sup>−1</sup> ∗ a = h ∈ H</code>。</p>" +
            "<p><b>(ii)⇒(iii)</b> 设 <code>h<sub>0</sub> := b<sup>−1</sup> ∗ a ∈ H</code>。则 <code>a = b ∗ (b<sup>−1</sup>a) = b ∗ h<sub>0</sub> ∈ bH</code>。</p>" +
            "<p><b>(iii)⇒(iv)</b> <code>a ∈ bH</code> 且 <code>a ∈ aH</code>（因 <code>a = a∗e</code>），故 <code>a ∈ aH ∩ bH</code>，交非空。</p>" +
            "<p><b>(iv)⇒(i)</b> 取 <code>c ∈ aH ∩ bH</code>。则存在 <code>h<sub>1</sub>, h<sub>2</sub> ∈ H</code> 使 <code>c = a∗h<sub>1</sub> = b∗h<sub>2</sub></code>。故 <code>a = b ∗ h<sub>2</sub> ∗ h<sub>1</sub><sup>−1</sup></code>。我们证 <code>aH ⊆ bH</code>：任取 <code>a∗h ∈ aH</code>，则</p>" +
            "<p><code>a∗h = b ∗ (h<sub>2</sub> ∗ h<sub>1</sub><sup>−1</sup> ∗ h)</code>，而括号内元素属于 <code>H</code>（<code>H</code> 对乘法与求逆封闭），故 <code>a∗h ∈ bH</code>。同理（对称地）<code>bH ⊆ aH</code>。故 <code>aH = bH</code>。∎</p>",
          note:
            "<b>这是本子节的技术心脏。</b>四条各有用处：(i)⇒(ii) 给出「两个陪集何时相等」的<b>可计算判据</b>；(iv)⇒(i) 给出「两个陪集要么相等要么不交」——这是<b>划分</b>的必要条件，也是 Lagrange 定理的关键一步。注意 (iv)⇒(i) 的证明不能只说「显然」，必须真的把一个 <code>a∗h</code> 化成 <code>b∗(⋯)</code> 的形式，这里的 <code>h<sub>2</sub>h<sub>1</sub><sup>−1</sup> ∈ H</code> 用到了子群对求逆与乘法的封闭性——若 <code>H</code> 只是子集，结论就崩了。"
        },
        {
          kind: "thm",
          t: "全体左陪集构成 G 的划分",
          st:
            "<p>设 <code>H ≤ G</code>。定义关系 <code>a ~ b :⟺ b<sup>−1</sup>a ∈ H</code>。则 <code>~</code> 是 <code>G</code> 上的<b>等价关系</b>，且 <code>a</code> 的等价类恰为 <code>aH</code>。因此全体左陪集两两不交且并为 <code>G</code>：</p>" +
            "<p><code>G = ⊔<sub>aH ∈ G/H</sub> aH</code>（不交并），其中 <code>G/H</code> 表示左陪集的集合。</p>",
          pf:
            "<p><b>自反性：</b><code>a ~ a</code>，因 <code>a<sup>−1</sup>a = e ∈ H</code>。</p>" +
            "<p><b>对称性：</b>设 <code>a ~ b</code>，即 <code>b<sup>−1</sup>a ∈ H</code>。则 <code>a<sup>−1</sup>b = (b<sup>−1</sup>a)<sup>−1</sup> ∈ H</code>（<code>H</code> 对求逆封闭），故 <code>b ~ a</code>。</p>" +
            "<p><b>传递性：</b>设 <code>a ~ b</code> 且 <code>b ~ c</code>，即 <code>b<sup>−1</sup>a ∈ H</code>、<code>c<sup>−1</sup>b ∈ H</code>。则</p>" +
            "<p><code>c<sup>−1</sup>a = (c<sup>−1</sup>b)(b<sup>−1</sup>a) ∈ H</code>（<code>H</code> 乘法封闭），故 <code>a ~ c</code>。</p>" +
            "<p>故 <code>~</code> 是等价关系。</p>" +
            "<p><b>等价类即左陪集：</b><code>[a] = { b ∈ G : a ~ b } = { b : a<sup>−1</sup>b ∈ H }</code>。由上一引理 (ii)⇒(i) 的对称版本，<code>a<sup>−1</sup>b ∈ H ⟺ aH = bH ⟺ b ∈ aH</code>。故 <code>[a] = aH</code>。</p>" +
            "<p><b>结论：</b>等价类构成划分且 <code>G</code> 中每个元素恰在一个等价类中，即每个元素恰属于一个左陪集。故全体左陪集两两不交、并为 <code>G</code>。∎</p>",
          note:
            "这个证明建立了<b>「子群 ↔ 等价关系」的对应</b>：每个子群 <code>H</code> 给出一个等价关系，反之每个在左乘下不变的等价关系给出的一个子群（其 <code>[e]</code>）。这个对应在第 5 节会以「理想 ↔ 环同态的核」的形式重演。另外记住 <code>[a] = aH</code> 里出现的「左乘」——右陪集对应的是关系 <code>ab<sup>−1</sup> ∈ H</code>，是另一个等价关系，一般与 <code>~</code> 不同。"
        },
        {
          kind: "thm",
          t: "任意左陪集与 H 等势：Lagrange 定理",
          st:
            "<p>设 <code>H ≤ G</code>，<code>a ∈ G</code>。则 <code>|aH| = |H|</code>。</p>" +
            "<p>特别地（<b>Lagrange 定理</b>）：若 <code>G</code> 是有限群，则 <code>|G| = [G : H] · |H|</code>，从而 <code>|H|</code> 整除 <code>|G|</code>。</p>",
          pf:
            "<p><b>第一步：构造双射。</b>定义 <code>φ : H → aH</code>，<code>φ(h) = a ∗ h</code>。<code>φ</code> 的值域落在 <code>aH</code> 中（这正是 <code>aH</code> 的定义），故 <code>φ</code> 是到 <code>aH</code> 的映射。</p>" +
            "<p><b>满射：</b><code>aH</code> 的元素按定义都形如 <code>a ∗ h</code>，取 <code>h</code> 即有原像。</p>" +
            "<p><b>单射：</b>若 <code>φ(h<sub>1</sub>) = φ(h<sub>2</sub>)</code>，即 <code>a ∗ h<sub>1</sub> = a ∗ h<sub>2</sub></code>，在群中由左消去律（或两边左乘 <code>a<sup>−1</sup></code>）得 <code>h<sub>1</sub> = h<sub>2</sub></code>。</p>" +
            "<p>故 <code>φ</code> 是双射，<code>|aH| = |H|</code>。</p>" +
            "<p><b>第二步：数块数。</b>由上一子节，<code>G = ⊔<sub>aH ∈ G/H</sub> aH</code> 是不交并。取基数（有限情形直接相加）得</p>" +
            "<p><code>|G| = ∑<sub>aH ∈ G/H</sub> |aH| = ∑<sub>aH ∈ G/H</sub> |H| = [G : H] · |H|</code>。</p>" +
            "<p>故 <code>|H|</code> 整除 <code>|G|</code>，商为 <code>[G : H]</code>。∎</p>",
          note:
            "证明只有两招：<b>左乘给出等势（第一步）</b>，<b>不交并给出可加性（第二步）</b>。这里「左乘是双射」之所以成立，全靠消去律，而消去律又靠逆元——可见群的四条公理是一环扣一环的。另外注意：<b>Lagrange 定理的逆命题不成立</b>——<code>|G|</code> 的因子 <code>d</code> 不一定有 <code>d</code> 阶子群（最小的反例是 <code>A<sub>4</sub></code>，<code>|A<sub>4</sub>| = 12</code>，但没有 6 阶子群）。逆命题成立的特殊情形是 Sylow 定理（对素数幂）与有限 Abel 群（对任意因子）。"
        },
        {
          kind: "cor",
          t: "推论：元素的阶整除群的阶；Fermat 小定理与 Euler 定理",
          st:
            "<p>(i) 设 <code>G</code> 有限，<code>a ∈ G</code>。则 <code>ord(a)</code> 整除 <code>|G|</code>，从而 <code>a<sup>|G|</sup> = e</code>。</p>" +
            "<p>(ii) 若 <code>|G| = p</code> 是素数，则 <code>G</code> 是循环群，且除幺元外每个元素都是生成元。</p>" +
            "<p>(iii) <b>Fermat 小定理</b>：设 <code>p</code> 是素数，<code>p ∤ a</code>，则 <code>a<sup>p−1</sup> ≡ 1 (mod p)</code>，进而 <code>a<sup>p</sup> ≡ a (mod p)</code> 对一切整数 <code>a</code> 成立。</p>" +
            "<p>(iv) <b>Euler 定理</b>：设 <code>n ≥ 1</code>，<code>gcd(a,n) = 1</code>，则 <code>a<sup>φ(n)</sup> ≡ 1 (mod n)</code>，其中 <code>φ</code> 是 Euler 函数。</p>",
          pf:
            "<p><b>(i)</b> 取 <code>H = ⟨a⟩ ≤ G</code>。则 <code>|H| = ord(a)</code>（因 <code>⟨a⟩</code> 恰有 <code>ord(a)</code> 个不同的幂）。由 Lagrange 定理，<code>ord(a) = |H|</code> 整除 <code>|G|</code>。写 <code>|G| = ord(a) · t</code>，则 <code>a<sup>|G|</sup> = (a<sup>ord(a)</sup>)<sup>t</sup> = e<sup>t</sup> = e</code>。</p>" +
            "<p><b>(ii)</b> 取任意 <code>a ≠ e</code>。由 (i)，<code>ord(a)</code> 整除 <code>p</code>。因 <code>p</code> 是素数，<code>ord(a) ∈ {1, p}</code>。又 <code>ord(a) = 1 ⟺ a = e</code>，故 <code>ord(a) = p</code>，于是 <code>|⟨a⟩| = p = |G|</code>，故 <code>⟨a⟩ = G</code>，<code>G</code> 循环且 <code>a</code> 是生成元。</p>" +
            "<p><b>(iii)</b> 取 <code>G = (ℤ/pℤ)<sup>×</sup></code>。若 <code>p ∤ a</code> 则 <code>[a] ≠ [0]</code>，它在 <code>ℤ/pℤ</code> 中有逆（因 <code>ℤ/pℤ</code> 是域，见第五节），故 <code>[a] ∈ G</code>。而 <code>|G| = p − 1</code>（<code>ℤ/pℤ</code> 的 <code>p</code> 个元素中只有 <code>[0]</code> 不可逆）。由 (i)，<code>[a]<sup>p−1</sup> = [1]</code>，即 <code>a<sup>p−1</sup> ≡ 1</code>。再两边乘 <code>a</code> 得 <code>a<sup>p</sup> ≡ a</code>；若 <code>p | a</code> 则两边都 <code>≡ 0</code>，故对一切 <code>a</code> 成立。</p>" +
            "<p><b>(iv)</b> 取 <code>G = (ℤ/nℤ)<sup>×</sup></code>。由 Euler 函数的定义（<code>φ(n)</code> = 小于 <code>n</code> 且与 <code>n</code> 互素的正整数个数），<code>|G| = φ(n)</code>。由 <code>gcd(a,n) = 1</code> 得 <code>[a] ∈ G</code>。由 (i)，<code>[a]<sup>φ(n)</sup> = [1]</code>，即 <code>a<sup>φ(n)</sup> ≡ 1 (mod n)</code>。∎</p>",
          note:
            "<b>Fermat 小定理从 Lagrange 定理掉出来，只用了三行</b>——这是抽象代数「一次证明、多处收获」的最好例证。数论里 Fermat 小定理原本需要组合证明或二项式展开，这里简直白送。另外注意 (ii) 的实质：<b>素阶群在同构意义下只有一个</b>，即 <code>ℤ/pℤ</code>。这条定理让「小阶群的分类」变得容易：1 阶平凡，2、3、5、7 阶都只有循环群；4 阶有两种（<code>ℤ/4</code> 与 <code>ℤ/2×ℤ/2</code>），6 阶有两种（<code>ℤ/6</code> 与 <code>S<sub>3</sub></code>），可见「素数阶」是分类最干净的情形。"
        },
        {
          kind: "ex",
          t: "例：用 Lagrange 定理排除子群与元素的可能",
          q:
            "<p>(1) 证明 <code>S<sub>3</sub></code>（<code>|S<sub>3</sub>| = 6</code>）没有 4 阶子群，也没有 4 阶元素。</p>" +
            "<p>(2) 证明 8 阶群不可能有 3 阶元素，也不可能同构于 <code>S<sub>3</sub></code>。</p>" +
            "<p>(3) 设 <code>G</code> 是 15 阶群。证明 <code>G</code> 中每个非幺元的阶都是 3 或 5，且若 <code>G</code> 有 3 阶元素 <code>a</code> 和 5 阶元素 <code>b</code>，则 <code>G = ⟨a⟩⟨b⟩</code>。</p>" +
            "<p>(4) 证明：若 <code>|G| = p</code> 为素数，则 <code>G</code> 的生成元共有 <code>p − 1</code> 个。</p>",
          a:
            "<p><b>(1)</b> 若 <code>H ≤ S<sub>3</sub></code> 且 <code>|H| = 4</code>，由 Lagrange <code>4 | 6</code>，矛盾。故不存在 4 阶子群。若 <code>a ∈ S<sub>3</sub></code> 且 <code>ord(a) = 4</code>，则 <code>⟨a⟩</code> 是 4 阶子群，矛盾。故不存在 4 阶元素。（事实上 <code>S<sub>3</sub></code> 的元素阶只有 1、2、3。）</p>" +
            "<p><b>(2)</b> 若 <code>|G| = 8</code> 且有 <code>ord(a) = 3</code>，则 <code>3 | 8</code>，矛盾。若 <code>G ≅ S<sub>3</sub></code>，则 <code>G</code> 中元素阶只可能是 1、2、3；但由 (1) 的推论 <code>S<sub>3</sub></code> 有 3 阶元素，同构保持阶，故 <code>G</code> 也有 3 阶元素，与 <code>|G| = 8</code> 矛盾。故 <code>G ≇ S<sub>3</sub></code>。</p>" +
            "<p><b>(3)</b> 由 Lagrange，任意 <code>a ≠ e</code> 的阶 <code>ord(a) | 15</code> 且 <code>ord(a) &gt; 1</code>，故 <code>ord(a) ∈ {3, 5, 15}</code>。若 <code>ord(a) = 15</code>，则 <code>G = ⟨a⟩</code> 循环。否则阶为 3 或 5。设 <code>a</code> 阶 3、<code>b</code> 阶 5。考虑集合 <code>⟨a⟩⟨b⟩ = { a<sup>i</sup>b<sup>j</sup> : 0 ≤ i ≤ 2, 0 ≤ j ≤ 4 }</code>，它有至多 <code>3·5 = 15</code> 个元素。若我们能证这 15 个乘积互不相同，则 <code>⟨a⟩⟨b⟩</code> 有 15 个元素，从而等于 <code>G</code>。设 <code>a<sup>i</sup>b<sup>j</sup> = a<sup>i′</sup>b<sup>j′</sup></code>，则 <code>a<sup>i−i′</sup> = b<sup>j′−j</sup></code>。左端属于 <code>⟨a⟩</code>，阶整除 3；右端属于 <code>⟨b⟩</code>，阶整除 5。而 <code>⟨a⟩ ∩ ⟨b⟩ = {e}</code>（因为交集的阶同时整除 3 与 5，由 Lagrange 只能是 1），故 <code>a<sup>i−i′</sup> = e</code>，即 <code>3 | (i−i′)</code>，由 <code>|i−i′| ≤ 2</code> 得 <code>i = i′</code>；同理 <code>j = j′</code>。故 15 个乘积互异，<code>G = ⟨a⟩⟨b⟩</code>。</p>" +
            "<p><b>(4)</b> 由 (i)（上一条推论），任意 <code>a ≠ e</code> 的阶整除 <code>p</code>，故阶为 <code>p</code>，即 <code>a</code> 是生成元。反之若 <code>a = e</code> 则 <code>⟨a⟩ = {e} ≠ G</code>，不是生成元。故生成元恰为 <code>G \\ {e}</code>，共 <code>p − 1</code> 个。</p>",
          note:
            "(3) 的手法值得单独记：<b>用「交的阶同时整除两边的阶」来证明交是平凡的</b>——这是 Lagrange 定理最常用的应用。这个技巧在证明「15 阶群必循环」（进一步需要 Sylow 或「<code>p &lt; q</code>、<code>p ∤ (q−1)</code> 的 <code>pq</code> 阶群循环」这条定理）时是第一步。(4) 给出「素数阶群的生成元个数」这一信息，它在数论（如原根的存在性）中用得多。"
        },
        {
          kind: "rmk",
          t: "指数 [G : H] 的乘法性与「不能反推」的两个方向",
          d:
            "<p>设 <code>K ≤ H ≤ G</code>，且 <code>G</code> 有限。则 <code>[G : K] = [G : H] · [H : K]</code>。这是 Lagrange 定理用于两级子群链的直接推论：</p>" +
            "<p><code>|G| = [G:H]|H| = [G:H][H:K]|K| = ([G:H][H:K])|K|</code>，而 <code>|G| = [G:K]|K|</code>，比较即得。</p>" +
            "<p>这个「乘法性」是子群链上最重要的算术约束。它同时说明：<b>若 <code>[G : K]</code> 是素数，则中间不可能有真子群</b>——这样的 <code>K</code> 称为极大子群。</p>",
          note:
            "两个「不能反推」的方向要记住：(1) Lagrange 定理是 <b><code>|H| | |G|</code></b>，反过来 <code>|G|</code> 的因子未必对应子群（<code>A<sub>4</sub></code> 无 6 阶子群）；(2) 指数的乘法性 <b>只对链 <code>K ≤ H ≤ G</code> 成立</b>，<code>[G : H]</code> 与 <code>[G : K]</code> 无直接的整除关系（若 <code>H, K</code> 不可比）。"
        },
        {
          kind: "ctr",
          t: "反例：Lagrange 定理之逆不成立——A₄ 没有 6 阶子群",
          d:
            "<p>交错群 <code>A<sub>4</sub></code> 是 4 元集合上全体<b>偶置换</b>构成的群，<code>|A<sub>4</sub>| = 4!/2 = 12</code>。它的元素为：幺元 <code>e</code>、三个「双对换」<code>(12)(34), (13)(24), (14)(23)</code>、以及八个 3-轮换。</p>" +
            "<p><code>12</code> 的因子有 <code>1, 2, 3, 4, 6, 12</code>。<code>A<sub>4</sub></code> 有：1 阶（<code>{e}</code>）、2 阶（<code>{e,(12)(34)}</code> 等三个）、3 阶（<code>⟨(123)⟩</code> 等四个）、4 阶（<code>{e,(12)(34),(13)(24),(14)(23)} ≅ ℤ/2×ℤ/2</code>，即 Klein 四元群）、12 阶（自身）。<b>但没有 6 阶子群。</b></p>" +
            "<p>证明：设 <code>H ≤ A<sub>4</sub></code>，<code>|H| = 6</code>。由 Lagrange，<code>[A<sub>4</sub> : H] = 2</code>，故 <code>H</code> 只有两个左陪集 <code>H</code> 与 <code>gH</code>（<code>g ∉ H</code>）。于是 <code>g<sup>2</sup>H</code> 必等于 <code>H</code> 或 <code>gH</code>；若 <code>g<sup>2</sup>H = gH</code> 则消去得 <code>g ∈ H</code>，矛盾，故 <code>g<sup>2</sup>H = H</code>，即 <code>g<sup>2</sup> ∈ H</code>，从而 <code>ord(g)</code> 为奇数或 <code>g<sup>2</sup> = e</code>。更简单地：<code>A<sub>4</sub></code> 中 3-轮换有 8 个，它们的阶为 3，由 Lagrange（<code>|H| = 6</code>）<code>H</code> 可含 3 阶元素，但三个不同的 3 阶子群两两交为 <code>{e}</code>，故 <code>H</code> 至多含一个 3 阶子群，即至多含 2 个 3-轮换——加上 <code>e</code>、3 个双对换共 6 个元素已经填满 <code>H</code>，则 <code>H</code> 中 3-轮换恰 2 个。但 3-轮换个数在 <code>H</code> 中必须是 <code>|H| 中 3 阶元素个数</code>，而 6 阶群中 3 阶元素个数应为 2（由 <code>3 | 6</code> 且 Sylow 3-子群个数），这与「<code>A<sub>4</sub></code> 的 8 个 3-轮换在 <code>H</code> 内的分布」矛盾。更干净的论证：若 <code>|H| = 6</code>，则 <code>[A<sub>4</sub>:H] = 2</code>，可证任何指数 2 的子群必正规（见第四节），故 <code>H ⊴ A<sub>4</sub></code>；而 <code>A<sub>4</sub>/H ≅ ℤ/2</code>，故 <code>A<sub>4</sub></code> 有非平凡的商群 <code>ℤ/2</code>，即存在满同态 <code>A<sub>4</sub> → ℤ/2</code>，其核为 <code>H</code>。但 <code>A<sub>4</sub></code> 的换位子群（也叫 <code>A<sub>4</sub>′</code>）是 Klein 四元群 <code>V<sub>4</sub></code>，而任何到 Abel 群的同态的核都包含换位子群，故 <code>H ⊇ V<sub>4</sub></code>，<code>|H| ≥ 4</code>；又 <code>H ≠ A<sub>4</sub></code>（阶不同），且 <code>H</code> 若含 <code>V<sub>4</sub></code> 则需 <code>|H| = 6</code> 但 <code>V<sub>4</sub></code> 中元素与任何 3-轮换生成的子群阶为 3，<code>H = V<sub>4</sub> ∪ {两个 3-轮换}</code> 对乘法不封闭（<code>V<sub>4</sub></code> 中一个双对换乘一个 3-轮换得另一个 3-轮换，需凑成封闭集合，但可验证 <code>V<sub>4</sub></code> 与任意两个 3-轮换的并封闭性必定失败）。故 <code>|H| = 6</code> 不可能。</p>",
          note:
            "<b>这个反例的完整证明需要用到换位子群与正规子群，因此它更适合作为第四节的练习。</b>把 <code>A<sub>4</sub></code> 记在心里有三个好处：(1) 它是「Lagrange 逆命题失败」的最小反例；(2) 它是「最小的非交换群中没有阶 6 子群」的例子；(3) 它的正规子群结构（<code>{e}, V<sub>4</sub>, A<sub>4</sub></code>）使得它成为「有正规子群但不可解性来源清楚」的样板——<code>A<sub>4</sub></code> 不可解，而 <code>S<sub>4</sub></code> 可解，<code>A<sub>5</sub></code> 才是第一个非可解群。"
        }
      ]
    },
    /* ==================== 4. 正规子群、商群与同态基本定理 ==================== */
    {
      id: "normal",
      t: "正规子群、商群与同态基本定理",
      p:
        "<p>上一子节把 <code>G</code> 切成陪集块，但那些块只是<b>集合</b>，没有运算。本子节要解决一个自然的问题：<b>能不能在陪集集合 <code>G/H</code> 上定义运算 <code>(aH)(bH) = (ab)H</code>，使它成为一个群？</b>答案是有时能，有时不能——能的时候，<code>H</code> 必须满足一个额外条件，即<b>正规性</b>（<code>aH = Ha</code> 对一切 <code>a</code>）。这个条件不是数学家的审美偏好，而是「运算良定义」这一硬性要求逼出来的。</p>" +
        "<p>一旦有了商群，整个群论的结构就显现出来了：<b>同态的像就是商群</b>（同态基本定理）。这句话把「同态」与「商」两个看似无关的概念焊在一起，是代数学最重要的单一定理。它有三个推论（第一、二、三同构定理），把子群、正规子群、商群之间的所有关系算清楚。</p>" +
        "<p>本子节的技术主线是：共轭 → 正规性 → 商群的良定义 → 同态基本定理 → 同构定理。请特别注意「良定义性」这次为什么真的需要证明：<code>G/H</code> 的元素是<b>集合</b>（陪集），而我们用<b>代表元</b>来定义运算，换代表元是否换结果，必须验证。</p>",
      kps: [
        {
          kind: "def",
          t: "共轭、共轭类与中心",
          d:
            "<p>设 <code>G</code> 是群，<code>a, g ∈ G</code>。<code>a</code> 在 <code>g</code> 下的<b>共轭</b>（conjugate）定义为</p>" +
            "<p><code>a<sup>g</sup> := g ∗ a ∗ g<sup>−1</sup></code>。</p>" +
            "<p>类似地，对子集 <code>S ⊆ G</code>，记 <code>S<sup>g</sup> := { s<sup>g</sup> : s ∈ S } = gSg<sup>−1</sup></code>。</p>" +
            "<p><code>a</code> 的<b>共轭类</b>为 <code>Cl(a) := { a<sup>g</sup> : g ∈ G }</code>。</p>" +
            "<p>映射 <code>ι<sub>g</sub> : G → G</code>，<code>ι<sub>g</sub>(a) = g a g<sup>−1</sup></code> 称为<b>内自同构</b>（inner automorphism）。</p>" +
            "<p><code>G</code> 的<b>中心</b>定义为 <code>Z(G) := { z ∈ G : ∀a ∈ G, za = az }</code>。</p>",
          note:
            "共轭是「换坐标系看同一个元素」的代数化。要立刻建立三个事实：(1) <code>ι<sub>g</sub></code> 确实是自同构（保运算、双射），故共轭保持元素的阶（<code>ord(a<sup>g</sup>) = ord(a)</code>）；(2) 共轭关系是等价关系，故 <code>G</code> 按共轭类划分——这给出<b>类方程</b> <code>|G| = |Z(G)| + ∑<sub>非中心类</sub> |Cl(a)|</code>，它是证明有限群有非平凡中心（进而「<code>p</code>-群有非平凡中心」）的工具；(3) <code>|Cl(a)| = [G : C<sub>G</sub>(a)]</code>，其中 <code>C<sub>G</sub>(a)</code> 是 <code>a</code> 的中心化子。"
        },
        {
          kind: "def",
          t: "正规子群与等价刻画",
          d:
            "<p>设 <code>N ≤ G</code>。称 <code>N</code> 是 <code>G</code> 的<b>正规子群</b>，记 <code>N ⊴ G</code>，若对一切 <code>g ∈ G</code> 有</p>" +
            "<p><code>gNg<sup>−1</sup> = N</code>，等价地 <code>gN = Ng</code>（每个左陪集都是右陪集）。</p>" +
            "<p>正规子群的等价条件（下一条定理将证明它们等价）：</p>" +
            "<p>(N1) <code>∀g ∈ G, gNg<sup>−1</sup> ⊆ N</code>；(N2) <code>∀g ∈ G, gNg<sup>−1</sup> = N</code>；(N3) <code>∀g ∈ G, gN = Ng</code>；(N4) <code>∀g ∈ G, ∀n ∈ N, gng<sup>−1</sup> ∈ N</code>（<code>N</code> 对共轭封闭）；(N5) <code>N</code> 是某个同态的核。</p>",
          note:
            "<b>(N1) 与 (N2) 的差别很关键</b>：验证时通常只需验 (N1)（包含关系比相等好证），但 (N1) 对一切 <code>g</code> 成立时自动蕴含 (N2)——因为把 <code>g</code> 换成 <code>g<sup>−1</sup></code> 得 <code>g<sup>−1</sup>Ng ⊆ N</code>，左乘 <code>g</code>、右乘 <code>g<sup>−1</sup></code> 即得 <code>N ⊆ gNg<sup>−1</sup></code>。<b>这个「把 g 换成 g⁻¹」的小技巧是验证正规性的标准操作。</b>另外要记住：<code>N ⊴ G</code> 是<b>关于 (N, G) 这一对的关系</b>，不是 <code>N</code> 自身的性质——「<code>N</code> 是正规子群」这句话必须指明在哪个群中正规。"
        },
        {
          kind: "prop",
          t: "正规性与交换性、指数 2、中心的初步关系",
          st:
            "<p>(i) <code>G</code> 交换 ⟹ 每个子群都正规；</p>" +
            "<p>(ii) <code>[G : H] = 2 ⟹ H ⊴ G</code>；</p>" +
            "<p>(iii) <code>Z(G) ⊴ G</code>；</p>" +
            "<p>(iv) 若 <code>K ≤ H ≤ G</code> 且 <code>K ⊴ G</code>，则 <code>K ⊴ H</code>（正规性向下遗传）；但反向不成立；</p>" +
            "<p>(v) 若 <code>H ⊴ G</code>，<code>K ≤ G</code>，则 <code>HK = KH</code> 且 <code>HK ≤ G</code>，并且 <code>H ⊴ HK</code>。</p>",
          pf:
            "<p><b>(i)</b> 若 <code>G</code> 交换，则对一切 <code>g, n</code> 有 <code>gng<sup>−1</sup> = ngg<sup>−1</sup> = n</code>，故 <code>gHg<sup>−1</sup> = H</code>。</p>" +
            "<p><b>(ii)</b> 设 <code>[G : H] = 2</code>，取 <code>g ∈ G</code>。若 <code>g ∈ H</code> 则 <code>gH = H = Hg</code>。若 <code>g ∉ H</code>，则 <code>H</code> 与 <code>gH</code> 是全部左陪集（只有两个），<code>H</code> 与 <code>Hg</code> 是全部右陪集（同理 <code>[G:H]</code> 对右陪集也一样为 2）。左陪集只有两个，故 <code>gH = G \\ H</code>；右陪集也只有两个，故 <code>Hg = G \\ H</code>。于是 <code>gH = Hg</code>。</p>" +
            "<p><b>(iii)</b> 取 <code>z ∈ Z(G)</code>，<code>g ∈ G</code>，则 <code>gzg<sup>−1</sup> = zgg<sup>−1</sup> = z ∈ Z(G)</code>，故 <code>gZ(G)g<sup>−1</sup> ⊆ Z(G)</code>。又 <code>Z(G) ≤ G</code>（<code>e ∈ Z</code>；<code>z<sub>1</sub>z<sub>2</sub></code> 与一切元素交换；<code>z<sup>−1</sup></code> 亦然）。故 <code>Z(G) ⊴ G</code>。</p>" +
            "<p><b>(iv)</b> 设 <code>K ⊴ G</code>。取 <code>h ∈ H</code>，则 <code>hKh<sup>−1</sup> = K</code>（因 <code>h ∈ G</code> 且 <code>K ⊴ G</code>），故 <code>K ⊴ H</code>。反向不成立：见 (v) 后的注（<code>V<sub>4</sub> ⊴ A<sub>4</sub></code> 成立，但 <code>V<sub>4</sub> ⊴ S<sub>4</sub></code> 也成立；更简单的例子是 <code>⟨(12)⟩ ⊴ ⟨(12),(34)⟩ ≅ ℤ/2×ℤ/2</code>，而 <code>⟨(12)⟩</code> 在 <code>S<sub>4</sub></code> 中不正规，因 <code>(13)(12)(13)<sup>−1</sup> = (23) ∉ ⟨(12)⟩</code>）。</p>" +
            "<p><b>(v)</b> 先证 <code>HK = KH</code>：任取 <code>h ∈ H, k ∈ K</code>，则 <code>hk = (hkh<sup>−1</sup>)h</code>，而 <code>hkh<sup>−1</sup> ∈ K</code>（<code>H ⊴ G</code> 蕴含 <code>H</code> 对 <code>k</code> 的共轭封闭），故 <code>hk ∈ KH</code>，即 <code>HK ⊆ KH</code>；对称地 <code>KH ⊆ HK</code>。故 <code>HK = KH</code>。</p>" +
            "<p>再证 <code>HK ≤ G</code>：<code>HK</code> 非空。<code>(h<sub>1</sub>k<sub>1</sub>)(h<sub>2</sub>k<sub>2</sub>) = h<sub>1</sub>(k<sub>1</sub>h<sub>2</sub>)k<sub>2</sub></code>，而 <code>k<sub>1</sub>h<sub>2</sub> = h<sub>3</sub>k<sub>3</sub></code>（由 <code>KH = HK</code>），故乘积 <code>= (h<sub>1</sub>h<sub>3</sub>)(k<sub>3</sub>k<sub>2</sub>) ∈ HK</code>。逆元：<code>(hk)<sup>−1</sup> = k<sup>−1</sup>h<sup>−1</sup> = h′k′ ∈ HK</code>（同样由 <code>KH = HK</code>）。故 <code>HK ≤ G</code>。</p>" +
            "<p>最后 <code>H ⊴ HK</code>：因 <code>H ⊴ G</code>，把 <code>g</code> 限制到 <code>HK ⊆ G</code> 也有 <code>gHg<sup>−1</sup> = H</code>。∎</p>",
          note:
            "(ii) 是<b>最省力的正规性判据</b>，很多教材用它一步证明「<code>A<sub>n</sub> ⊴ S<sub>n</sub></code>」（因 <code>[S<sub>n</sub> : A<sub>n</sub>] = 2</code>）。(iv) 的反向失败是「正规性不是传递的」这一现象的一个面向——<code>K ⊴ H ⊴ G</code> 不蕴含 <code>K ⊴ G</code>，这是群论与环论的重要区别（在环中理想是传递的）。<b>(v) 的结论 <code>HK ≤ G</code> 在 <code>H</code> 不正规时可能失败</b>：例如 <code>S<sub>3</sub></code> 中 <code>H = ⟨(12)⟩, K = ⟨(13)⟩</code>，<code>|HK| = 4 ∤ 6</code>，故 <code>HK</code> 不是子群。"
        },
        {
          kind: "thm",
          t: "商群的良定义性：正规性是充要条件",
          st:
            "<p>设 <code>H ≤ G</code>。在陪集集合 <code>G/H = { aH : a ∈ G }</code> 上定义运算</p>" +
            "<p><code>(aH)(bH) := (ab)H</code>。</p>" +
            "<p>(i) 此运算<b>良定义</b>（即与代表元 <code>a, b</code> 的选取无关），当且仅当 <code>H ⊴ G</code>。</p>" +
            "<p>(ii) 当 <code>H ⊴ G</code> 时，<code>(G/H, ·)</code> 是群，称为<b>商群</b>，其幺元为 <code>H = eH</code>，<code>aH</code> 的逆元为 <code>a<sup>−1</sup>H</code>，且 <code>|G/H| = [G : H]</code>。</p>",
          pf:
            "<p><b>必要性（良定义 ⇒ 正规）。</b>假设该运算良定义。取任意 <code>g ∈ G</code> 与 <code>n ∈ H</code>。考虑 <code>(gH)(nH)</code>：由定义 <code>= (gn)H</code>；又因 <code>n ∈ H</code> 有 <code>nH = H</code>，故 <code>(gH)(nH) = (gH)(eH) = gH</code>。两式比较得 <code>(gn)H = gH</code>。</p>" +
            "<p>由陪集的等价判据（上一子节引理），<code>(gn)H = gH ⟺ g<sup>−1</sup>(gn) ∈ H ⟺ n ∈ H</code>——这个我们已经知道了，没得到新信息。换一条路：用 <code>nH = H</code> 与 <code>Hg = gH</code> 的关系更直接些：取任意 <code>g ∈ G</code> 与 <code>n ∈ H</code>，比较 <code>(gn)H</code> 与 <code>(ng)H</code>。</p>" +
            "<p>由良定义性，只要 <code>aH = a′H</code> 就有 <code>(aH)(bH) = (a′H)(bH)</code>。取 <code>a = gn</code>，<code>a′ = g</code>：因 <code>n ∈ H</code>，<code>(gn)H = gH</code>，故 <code>aH = a′H</code>。取 <code>b = g<sup>−1</sup></code>，<code>bH = g<sup>−1</sup>H</code>。于是</p>" +
            "<p><code>(gn)H · g<sup>−1</sup>H = gH · g<sup>−1</sup>H</code>，即 <code>(gn g<sup>−1</sup>)H = (g g<sup>−1</sup>)H = H</code>。</p>" +
            "<p>由 <code>(gng<sup>−1</sup>)H = H</code> 与陪集判据得 <code>gng<sup>−1</sup> ∈ H</code>。因 <code>g, n</code> 任意，<code>H</code> 对共轭封闭，即 <code>H ⊴ G</code>。</p>" +
            "<p><b>充分性（正规 ⇒ 良定义）。</b>设 <code>H ⊴ G</code>。设 <code>aH = a′H</code>，<code>bH = b′H</code>，即 <code>a′ = a h<sub>1</sub></code>、<code>b′ = b h<sub>2</sub></code>（<code>h<sub>1</sub>, h<sub>2</sub> ∈ H</code>）。要证 <code>(ab)H = (a′b′)H</code>，即证 <code>(ab)<sup>−1</sup>(a′b′) ∈ H</code>。计算：</p>" +
            "<p><code>(ab)<sup>−1</sup>(a′b′) = b<sup>−1</sup>a<sup>−1</sup> · a h<sub>1</sub> b h<sub>2</sub> = b<sup>−1</sup> h<sub>1</sub> b h<sub>2</sub> = (b<sup>−1</sup>h<sub>1</sub>b) h<sub>2</sub></code>。</p>" +
            "<p>因 <code>H ⊴ G</code>，<code>b<sup>−1</sup>h<sub>1</sub>b = (b<sup>−1</sup>)h<sub>1</sub>(b<sup>−1</sup>)<sup>−1</sup> ∈ H</code>；又 <code>h<sub>2</sub> ∈ H</code>；故乘积 <code>∈ H</code>。<b>注意这一步正是正规性的用武之地</b>：若不是正规，<code>b<sup>−1</sup>h<sub>1</sub>b</code> 未必在 <code>H</code> 中，整个论证断掉。故 <code>(ab)H = (a′b′)H</code>，运算良定义。</p>" +
            "<p><b>(ii)</b> 结合律：<code>((aH)(bH))(cH) = ((ab)H)(cH) = ((ab)c)H = (a(bc))H = (aH)((bc)H) = (aH)((bH)(cH))</code>，中间用了 <code>G</code> 的结合律。幺元：<code>(eH)(aH) = (ea)H = aH</code>，<code>(aH)(eH) = aH</code>。逆元：<code>(aH)(a<sup>−1</sup>H) = (aa<sup>−1</sup>)H = eH = H</code>，同理另一侧。故 <code>G/H</code> 是群。基数：<code>|G/H| = </code>左陪集个数 <code>= [G : H]</code>。∎</p>",
          note:
            "<b>这是全小节最重要的证明之一，务必看两次「必要性」部分。</b>良定义性居然能<b>反推出</b>正规性——这说明正规性不是人为添加的装饰，而是「<code>G/H</code> 上有群结构」这一要求的<b>代数必然</b>。记住这个模式：<b>凡是在商结构上定义运算，第一件事就是检验良定义性，而检验往往会暴露正确的附加条件。</b>这在第 5 节（商环需要理想）、第 6 节（<code>ℚ[x]/(p(x))</code> 需要 <code>p</code> 不可约保证是域）中会重复三次。最后注意 <code>|G/H| = [G:H]</code> 是 Lagrange 定理的等价说法 <code>|G| = |H|·[G:H]</code>。"
        },
        {
          kind: "thm",
          t: "同态的核是正规子群；同态基本定理",
          st:
            "<p>设 <code>φ : (G, ∗, e<sub>G</sub>) → (G′, ⋄, e′)</code> 是群同态，<code>ker φ = { g ∈ G : φ(g) = e′ }</code>。</p>" +
            "<p>(i) <code>ker φ ⊴ G</code>；</p>" +
            "<p>(ii) <b>同态基本定理</b>：映射 <code>Φ : G/ker φ → im φ</code>，<code>Φ(g · ker φ) = φ(g)</code> 是<b>群同构</b>。简言之 <code>G/ker φ ≅ im φ</code>；</p>" +
            "<p>(iii) <code>φ</code> 是单射 <code>⟺ ker φ = {e<sub>G</sub>}</code>。</p>",
          pf:
            "<p><b>(i)</b> 先证 <code>ker φ ≤ G</code>（已在上节命题 (ii) 证过，此处重述要点）：<code>φ(e<sub>G</sub>) = e′</code> 故核非空；若 <code>φ(a) = φ(b) = e′</code> 则 <code>φ(ab) = φ(a)⋄φ(b) = e′</code>，<code>φ(a<sup>−1</sup>) = φ(a)<sup>−1</sup> = e′<sup>−1</sup> = e′</code>，故核封闭、对求逆封闭。</p>" +
            "<p>正规性：取 <code>g ∈ G</code>、<code>n ∈ ker φ</code>，则</p>" +
            "<p><code>φ(gng<sup>−1</sup>) = φ(g) ⋄ φ(n) ⋄ φ(g<sup>−1</sup>) = φ(g) ⋄ e′ ⋄ φ(g)<sup>−1</sup> = φ(g) ⋄ φ(g)<sup>−1</sup> = e′</code>，</p>" +
            "<p>故 <code>gng<sup>−1</sup> ∈ ker φ</code>。由 (N1)（对一切 <code>g</code> 成立）得 <code>ker φ ⊴ G</code>。</p>" +
            "<p><b>(ii) 良定义：</b><code>G/ker φ</code> 的元素是陪集 <code>gK</code>（记 <code>K = ker φ</code>）。设 <code>gK = g′K</code>，即 <code>g′ = gk</code>（<code>k ∈ K</code>）。则</p>" +
            "<p><code>φ(g′) = φ(gk) = φ(g) ⋄ φ(k) = φ(g) ⋄ e′ = φ(g)</code>，</p>" +
            "<p>故 <code>Φ(gK) = Φ(g′K)</code>，<code>Φ</code> 良定义。（注意这里「良定义」的验证其实只用到 <code>ker φ</code> 的定义。若换成一般子群 <code>H</code>，<code>φ</code> 在陪集上就未必有定义。）</p>" +
            "<p><b>同态：</b><code>Φ((gK)(g′K)) = Φ(gg′K) = φ(gg′) = φ(g) ⋄ φ(g′) = Φ(gK) ⋄ Φ(g′K)</code>。</p>" +
            "<p><b>满射：</b>任取 <code>y ∈ im φ</code>，则存在 <code>g ∈ G</code> 使 <code>y = φ(g) = Φ(gK)</code>。</p>" +
            "<p><b>单射：</b>设 <code>Φ(gK) = Φ(g′K)</code>，即 <code>φ(g) = φ(g′)</code>。则 <code>φ(g<sup>−1</sup>g′) = φ(g)<sup>−1</sup> ⋄ φ(g′) = e′</code>，故 <code>g<sup>−1</sup>g′ ∈ K</code>，于是 <code>gK = g′K</code>。故 <code>Φ</code> 单射。</p>" +
            "<p>综上 <code>Φ</code> 是同构，<code>G/ker φ ≅ im φ</code>。</p>" +
            "<p><b>(iii)</b> 若 <code>φ</code> 单射：<code>φ(g) = e′ = φ(e<sub>G</sub>) ⇒ g = e<sub>G</sub></code>，故 <code>ker φ = {e<sub>G</sub>}</code>。反之若核平凡，设 <code>φ(a) = φ(b)</code>，则 <code>φ(a<sup>−1</sup>b) = e′</code>，故 <code>a<sup>−1</sup>b = e<sub>G</sub></code>，即 <code>a = b</code>。∎</p>",
          note:
            "把 (ii) 的等式的「方向」记牢：<b><code>G/ker φ ≅ im φ</code></b>——左边是商（结构小，因为核被压掉了），右边是像（是 <code>G′</code> 的子群）。这个同构说明「商」不是一个孤立的操作，而是「同态的像」；反过来，「同态的像」总是一个商。<b>它在实践中的用法是：想证某个商群同构于某个群，就构造一个核恰好是那个子群的同态。</b>这是整个代数中「证同构」的头号武器，在第 5、6 节与后续 Galois 理论中无一例外地使用。"
        },
        {
          kind: "thm",
          t: "第一、第二、第三同构定理",
          st:
            "<p>设 <code>G</code> 是群，<code>N ⊴ G</code>，记 <code>π : G → G/N</code>，<code>π(g) = gN</code> 为<b>自然投射</b>（它是满同态，核为 <code>N</code>）。</p>" +
            "<p><b>第一同构定理</b>：若 <code>H ≤ G</code>，则 <code>HN/N ≅ H/(H ∩ N)</code>；若再有 <code>N ≤ H</code>，则 <code>H/N ≤ G/N</code>。</p>" +
            "<p><b>第二同构定理（同态定理的通用形式）</b>：设 <code>φ : G → G′</code> 是同态，<code>K = ker φ</code>。则 <code>φ</code> 诱导出从 <code>G</code> 的「包含 <code>K</code> 的子群」到 <code>im φ</code> 的子群的<b>保序双射</b>，且正规子群对正规子群。特别地，<code>G</code> 中包含 <code>K</code> 的正规子群与 <code>im φ</code> 的正规子群一一对应。</p>" +
            "<p><b>第三同构定理</b>：设 <code>H ⊴ G</code>，<code>N ⊴ G</code>，<code>N ≤ H</code>。则 <code>(G/N)/(H/N) ≅ G/H</code>。</p>",
          pf:
            "<p><b>第一同构定理。</b>由 (v) 知 <code>HN ≤ G</code>，且 <code>N ⊴ HN</code>（因 <code>N ⊴ G</code>）。考虑复合映射</p>" +
            "<p><code>ψ : H ↪ G ⟶<sup>π</sup> G/N</code>，<code>ψ(h) = hN</code>。</p>" +
            "<p><code>ψ</code> 是同态（是「同态的限制与复合」）。<code>ψ</code> 的像 = <code>{ hN : h ∈ H } = HN/N</code>（因 <code>HN/N</code> 的元素为 <code>(hn)N = hN</code>）。<code>ψ</code> 的核 = <code>{ h ∈ H : hN = N } = { h ∈ H : h ∈ N } = H ∩ N</code>。由同态基本定理，</p>" +
            "<p><code>H/(H ∩ N) = H/ker ψ ≅ im ψ = HN/N</code>。</p>" +
            "<p>若 <code>N ≤ H</code>，则 <code>HN = H</code>，故 <code>H/N ≅ H/N</code> 平凡，且 <code>H/N</code> 是 <code>G/N</code> 的子群（因它是 <code>ψ</code> 的像的子群）。</p>" +
            "<p><b>第二同构定理。</b>定义</p>" +
            "<p><code>Θ : { H : K ≤ H ≤ G } → { L : L ≤ im φ }</code>，<code>Θ(H) = φ(H)</code>；</p>" +
            "<p>其逆为 <code>Θ<sup>−1</sup>(L) = φ<sup>−1</sup>(L)</code>。由本节前面的命题，<code>φ(H) ≤ im φ</code>、<code>φ<sup>−1</sup>(L) ≤ G</code>，且含 <code>K</code>（因 <code>φ(k) = e′ ∈ L</code>）。逐项验证互逆：</p>" +
            "<p><code>φ<sup>−1</sup>(φ(H)) = HK = H</code>（因 <code>K ≤ H</code>，<code>HK = H</code>；一般情形 <code>φ<sup>−1</sup>(φ(H)) = HK</code>）；</p>" +
            "<p><code>φ(φ<sup>−1</sup>(L)) = L ∩ im φ = L</code>（因 <code>L ≤ im φ</code>）。</p>" +
            "<p>保序：<code>H<sub>1</sub> ⊆ H<sub>2</sub> ⇒ φ(H<sub>1</sub>) ⊆ φ(H<sub>2</sub>)</code>；反向由 <code>L<sub>1</sub> ⊆ L<sub>2</sub> ⇒ φ<sup>−1</sup>(L<sub>1</sub>) ⊆ φ<sup>−1</sup>(L<sub>2</sub>)</code>。故 <code>Θ</code> 是保序双射。</p>" +
            "<p>正规对应：设 <code>K ≤ N ⊴ G</code>。取 <code>y = φ(g) ∈ im φ</code>，<code>φ(n) ∈ φ(N)</code>，则 <code>y φ(n) y<sup>−1</sup> = φ(gng<sup>−1</sup>) ∈ φ(N)</code>（因 <code>gng<sup>−1</sup> ∈ N</code>），故 <code>φ(N) ⊴ im φ</code>。反向：设 <code>L ⊴ im φ</code>，<code>g ∈ G</code>，<code>x ∈ φ<sup>−1</sup>(L)</code>，则 <code>φ(gxg<sup>−1</sup>) = φ(g)φ(x)φ(g)<sup>−1</sup> ∈ L</code>（因 <code>φ(x) ∈ L ⊴ im φ</code>），故 <code>gxg<sup>−1</sup> ∈ φ<sup>−1</sup>(L)</code>，得 <code>φ<sup>−1</sup>(L) ⊴ G</code>。</p>" +
            "<p><b>第三同构定理。</b>取 <code>φ = </code>复合 <code>G → G/N → (G/N)/(H/N)</code>，即 <code>φ(g) = (gN)(H/N)</code>。它是满同态（两重的满）。核为</p>" +
            "<p><code>ker φ = { g ∈ G : (gN)(H/N) = H/N } = { g ∈ G : gN ∈ H/N } = { g ∈ G : g ∈ H } = H</code></p>" +
            "<p>（第三步：<code>gN ∈ H/N ⟺ gN = hN</code> 对某 <code>h ∈ H</code> <code>⟺ h<sup>−1</sup>g ∈ N ⟹ g ∈ HN = H</code>；反向显然）。故由同态基本定理，</p>" +
            "<p><code>(G/N)/(H/N) ≅ G/ker φ = G/H</code>。∎</p>",
          note:
            "三条定理的内容其实都是同一个定理的不同投影，而<b>「对应定理」（第二同构定理）是最具结构信息的一条</b>：它说「<code>G/N</code> 的子群 ↔ <code>G</code> 的含 <code>N</code> 的子群」。这个「子群格相对化」的结论是分析有限群结构的根本工具（例如用它和 Sylow 定理配合可以把分类问题逐层归结）。<b>第一同构定理的证明套路要背下来</b>：<b>想证 <code>A/B ≅ C</code>，就构造一个定义域为 <code>A</code> 的、核为 <code>B</code> 的、像为 <code>C</code> 的同态。</b>这是「证同构」的标准动作。第三同构定理可以记成一句口诀：<b>「分子分母同时除掉 <code>N</code>，商不变」</b>。"
        },
        {
          kind: "ex",
          t: "例：用同态基本定理计算商群",
          q:
            "<p>(1) 证明 <code>ℤ/nℤ</code> 上由 <code>ℤ → ℤ/nℤ</code>、<code>k ↦ [k]</code> 给出的同态是满的、核为 <code>nℤ</code>，从而 <code>ℤ/nℤ ≅ ℤ/nℤ</code>（第一同构定理的具体化）。再由「<code>ℤ</code> 的子群都是 <code>mℤ</code>」推出：<b><code>ℤ</code> 的全部商群恰为 <code>ℤ/mℤ</code>（<code>m ≥ 0</code>）</b>。</p>" +
            "<p>(2) 计算 <code>(ℤ/12ℤ)/(ℤ/3ℤ · [4]?)</code>——更明确地：设 <code>H = ⟨[4]⟩ ≤ ℤ/12ℤ</code>，求 <code>(ℤ/12ℤ)/H</code> 的同构型，并指出阶。</p>" +
            "<p>(3) 证明 <code>S<sub>n</sub>/A<sub>n</sub> ≅ ℤ/2ℤ</code>。</p>" +
            "<p>(4) 设 <code>φ : S<sub>4</sub> → S<sub>3</sub></code> 是满同态（可证明存在，其核为 <code>V<sub>4</sub></code>），求 <code>S<sub>4</sub>/V<sub>4</sub></code> 的同构型。进而用第三同构定理说明 <code>A<sub>4</sub>/V<sub>4</sub> ≅ ℤ/3</code>。</p>",
          a:
            "<p><b>(1)</b> 映射 <code>π : ℤ → ℤ/nℤ</code>，<code>π(k) = [k]</code> 是满射（每个剩余类有代表元）且为同态（<code>π(k+l) = [k+l] = [k]+[l]</code>）。<code>ker π = { k : [k] = [0] } = { k : n | k } = nℤ</code>。由同态基本定理 <code>ℤ/nℤ = ℤ/ker π ≅ im π = ℤ/nℤ</code>。</p>" +
            "<p>对一般 <code>mℤ ⊴ ℤ</code>（<code>ℤ</code> 交换，一切子群正规），<code>π<sub>m</sub> : ℤ → ℤ/mℤ</code> 核为 <code>mℤ</code>，故 <code>ℤ/mℤ ≅ ℤ/mℤ</code>。而由上节「<code>ℤ</code> 的子群恰为 <code>mℤ</code>」与「同态的核是子群」+「每个 <code>mℤ</code> 都是某同态的核」，可知 <code>ℤ</code> 的商群恰为 <code>{ ℤ/mℤ : m ≥ 0 }</code>（<code>m = 0</code> 时 <code>ℤ/0 ≅ ℤ</code>，<code>m = 1</code> 时是平凡群）<b>——这是循环群分类在「<code>ℤ</code> 这一侧」的完整回答</b>。</p>" +
            "<p><b>(2)</b> <code>H = ⟨[4]⟩ = { [0], [4], [8] }</code>，<code>|H| = 3</code>。由 Lagrange，<code>|G/H| = 12/3 = 4</code>。商群是 4 阶循环群吗？看 <code>[1]H</code> 的阶：<code>([1]H)<sup>k</sup> = [k]H = H ⟺ [k] ∈ H ⟺ k ≡ 0, 4, 8 (mod 12)</code>。最小正 <code>k</code> 使 <code>[k] ∈ H</code> 是 <code>k = 4</code>。故 <code>ord([1]H) = 4</code>，商群是 4 阶循环群：<code>(ℤ/12ℤ)/(3 阶子群) ≅ ℤ/4ℤ</code>。</p>" +
            "<p>（一般规律：<code>(ℤ/nℤ)/(mℤ/nℤ) ≅ ℤ/mℤ</code>，其中 <code>m | n</code>，由第三同构定理与 <code>(ℤ/nℤ)/(mℤ/nℤ) ≅ ℤ/mℤ</code> 直接得到，因为 <code>ℤ/nℤ = (ℤ)/(nℤ)</code>、<code>mℤ/nℤ</code> 是其中的 <code>H/N</code>。）</p>" +
            "<p><b>(3)</b> 符号同态 <code>sgn : S<sub>n</sub> → {±1} ≅ ℤ/2ℤ</code> 是满同态（当 <code>n ≥ 2</code>，对换的符号为 −1），<code>ker sgn = A<sub>n</sub></code>。由同态基本定理，<code>S<sub>n</sub>/A<sub>n</sub> ≅ {±1} ≅ ℤ/2ℤ</code>。</p>" +
            "<p><b>(4)</b> <code>|S<sub>4</sub>| = 24</code>，<code>|V<sub>4</sub>| = 4</code>，故 <code>|S<sub>4</sub>/V<sub>4</sub>| = 6</code>。6 阶群只有两种：<code>ℤ/6</code> 与 <code>S<sub>3</sub></code>。<code>S<sub>4</sub>/V<sub>4</sub></code> 是否交换？取 <code>(12)V<sub>4</sub></code> 与 <code>(13)V<sub>4</sub></code>，则 <code>(12)(13) = (1 3 2)</code>、<code>(13)(12) = (1 2 3)</code>，两者相差 <code>(1 3 2)/(1 2 3) = (13)</code>？直接检验：<code>(132)(123)<sup>−1</sup> = (132)(132) = (123) ∉ V<sub>4</sub></code>（<code>V<sub>4</sub></code> 是双对换与幺元组成的群，不含 3-轮换），故两陪集不等，商群非交换。故 <code>S<sub>4</sub>/V<sub>4</sub> ≅ S<sub>3</sub></code>。</p>" +
            "<p>再由第一同构定理（取 <code>G = S<sub>4</sub></code>、<code>H = A<sub>4</sub></code>、<code>N = V<sub>4</sub></code>，注意 <code>V<sub>4</sub> ≤ A<sub>4</sub></code> 且 <code>V<sub>4</sub> ⊴ S<sub>4</sub></code> 故 <code>V<sub>4</sub> ⊴ A<sub>4</sub></code>）：<code>A<sub>4</sub>/V<sub>4</sub> ≅ A<sub>4</sub>/(A<sub>4</sub> ∩ V<sub>4</sub>) = A<sub>4</sub>/V<sub>4</sub></code>——这没给出新东西。改用第三同构定理：<code>(S<sub>4</sub>/V<sub>4</sub>)/(A<sub>4</sub>/V<sub>4</sub>) ≅ S<sub>4</sub>/A<sub>4</sub> ≅ ℤ/2</code>。左端阶为 <code>6/|A<sub>4</sub>/V<sub>4</sub>|</code>，右端阶为 2，故 <code>|A<sub>4</sub>/V<sub>4</sub>| = 3</code>，故 <code>A<sub>4</sub>/V<sub>4</sub> ≅ ℤ/3</code>。</p>",
          note:
            "(4) 的手法（<b>用第三同构定理 + 阶的计算反推商群的阶</b>）是计算商群时最常用的技巧：在群链 <code>V<sub>4</sub> ⊴ A<sub>4</sub> ⊴ S<sub>4</sub></code> 上，「商的商」的阶给出了各层的相对大小，从而在候选中锁定同构型。<b>同时注意 (2) 里「商群是 4 阶循环群」这一结论的信息量</b>：4 阶群有两种，必须算生成元的阶才能确定是哪一个——「阶相同」远不足以确定同构型，这是初学者最常犯的过度推断。"
        },
        {
          kind: "ctr",
          t: "反例：非正规子群不能作商——用 ⟨(12)⟩ ≤ S₃ 具体看到运算不良定义",
          d:
            "<p>取 <code>G = S<sub>3</sub></code>，<code>H = ⟨(12)⟩ = { e, (12) }</code>。<code>H</code> 不是正规子群：取 <code>g = (13)</code>，则 <code>g(12)g<sup>−1</sup> = (13)(12)(13) = (23) ∉ H</code>。</p>" +
            "<p>若强行在 <code>G/H</code> 上定义 <code>(aH)(bH) = (ab)H</code>，会失败。具体地，<code>[G:H] = 3</code>，三个左陪集是</p>" +
            "<p><code>H = {e, (12)}</code>，<code>(13)H = { (13), (13)(12) = (123) }</code>，<code>(23)H = { (23), (23)(12) = (132) }</code>。</p>" +
            "<p>看运算：<code>(13)H · (13)H</code>。取代表元 <code>a = b = (13)</code>，则 <code>(ab)H = (13)(13)H = eH = H</code>。但如果换代表元 <code>a′ = (123) ∈ (13)H</code>（因 <code>(123) = (13)(12)</code>），<code>b′ = (13)</code>，则 <code>a′b′ = (123)(13) = (23)</code>（计算：先 <code>(13)</code> 再 <code>(123)</code>，注意复合次序约定为右先作用；按左先约定 <code>(123)(13) = (23)</code>），于是 <code>(a′b′)H = (23)H ≠ H</code>。同一对陪集给出了两个不同结果：<code>H</code> 与 <code>(23)H</code>。故运算<b>不良定义</b>。</p>",
          note:
            "<b>这个反例的价值在于把「良定义失败」变成一个可以肉眼检查的现象。</b>注意失败的原因：<code>H</code> 的左陪集与右陪集不一致，导致「换代表元」时把元素甩到了别的陪集里。反过来说，<code>H ⊴ G</code> 的作用正是<em>「锁住」这种位移</em>，使换代表元不改变结果。<b>建议亲手把上面每一行的陪集算一遍</b>，这比背十遍定义都有效。另外注意 <code>[G:H] = 3</code> 时如果 <code>H</code> 正规则商群 3 阶必循环——<code>H</code> 不正规时连商群都不存在，可见「指数小」本身不蕴含正规。"
        },
        {
          kind: "rmk",
          t: "单群、可解群与「为什么正规子群如此重要」",
          d:
            "<p>有了正规子群，才可以做「分解」：若 <code>{e} = G<sub>0</sub> ⊴ G<sub>1</sub> ⊴ ⋯ ⊴ G<sub>n</sub> = G</code> 是<b>正规列</b>，则 <code>G</code> 被一串商群 <code>G<sub>i</sub>/G<sub>i−1</sub></code> 刻画。若每个商是 Abel 群，称 <code>G</code> 为<b>可解群</b>；而<b>单群</b>指没有非平凡正规子群（即不能进一步分解）的群。</p>" +
            "<p>把群按「能分解到什么程度」分类就得到 Jordan–Hölder 定理：<b>任一有限群的正规列可加细为合成列，且各合成因子（商群）在不计次序与同构的意义下唯一。</b>这是有限群论的基本定理。</p>",
          note:
            "<b>这条注记给出正规子群概念的「目的」。</b>没有正规子群，就无法在群上做「除法」性质的分解，就无法谈论「素群」（单群）与「可解性」；而这两个概念正是有限单群分类（20 世纪最大的数学工程之一）与 Galois 理论（方程根式可解性）的语言。特别地，<b>Galois 的核心定理可以说成：多项式可用根式解 ⟺ 其 Galois 群可解</b>——而「可解」的意思正是「可以分解为 Abel 的层」，也就是「可以用一串正规子群把群剥开」。<b>L4 进阶层会在 Galois 理论中把这条线索接到方程求根问题。</b>"
        }
      ]
    },
    /* ==================== 5. 环、理想与商环 ==================== */
    {
      id: "ring",
      t: "环、理想与商环",
      p:
        "<p>群只有一种运算，因此只能刻画「对称」；一旦在一个集合上放<b>两种</b>运算，并要求它们互相配合（分配律），就得到<b>环</b>。环是「既能加又能乘」的代数结构，整数 <code>ℤ</code>、多项式 <code>ℝ[x]</code>、矩阵 <code>M<sub>n</sub>(ℝ)</code>、模 n 剩余类 <code>ℤ/nℤ</code>、连续函数环 <code>C[0,1]</code> 全是环。它们看似毫无共同之处，但<em>环的公理恰好足够推出二项式定理、<code>(−a)(−b) = ab</code>、<code>a·0 = 0</code> 这些「理所当然」的事实</em>。</p>" +
        "<p>本子节的技术主线与群论完全平行，但有一处<b>关键区别</b>：群中用「子群」作商（<code>G/H</code> 只要是子群，加上正规条件即可）；环中不能用子环作商，必须用<b>理想</b>。子环对乘法封闭，理想还要求「吸收」外部乘进来的一切元素（<code>ra ∈ I</code> 对一切 <code>r</code> 成立）。这个更强的条件正是「商环乘法良定义」的必然要求，与群中正规性的来源完全一致。</p>" +
        "<p>学会了理想，就能一眼看穿很多经典构造：<code>ℤ/nℤ</code> 是 <code>ℤ/(n)</code>；复数 <code>ℂ ≅ ℝ[x]/(x²+1)</code>；<code>ℚ[x]/(x²−2)</code> 是「<code>ℚ(√2)</code>」；「<code>ℤ/nℤ</code> 何时是域」等价于「<code>(n)</code> 何时是极大理想」，而答案正是 <code>n</code> 为素数的情形。这条线索在第六节会延伸成「域扩张」。</p>",
      kps: [
        {
          kind: "def",
          t: "环、交换环、含幺环、整环、除环、域",
          d:
            "<p>集合 <code>R</code> 配备两种二元运算 <code>+</code>（加法）与 <code>·</code>（乘法）称为<b>环</b>，若：</p>" +
            "<p><b>(R1)</b> <code>(R, +)</code> 是 <b>Abel 群</b>（其幺元记 <code>0</code>，<code>a</code> 的加法逆元记 <code>−a</code>）；</p>" +
            "<p><b>(R2)</b> <code>(R, ·)</code> 是<b>半群</b>（即乘法结合）；</p>" +
            "<p><b>(R3) 分配律</b>：<code>a(b+c) = ab + ac</code>，<code>(a+b)c = ac + bc</code> 对一切 <code>a,b,c ∈ R</code>。</p>" +
            "<p>进一步：若乘法交换，称<b>交换环</b>；若存在乘法幺元 <code>1</code>（<code>a·1 = 1·a = a</code>），称<b>含幺环</b>并约定 <code>1 ≠ 0</code>；含幺交换环若还满足「<code>ab = 0 ⇒ a = 0 或 b = 0</code>」（无零因子），称<b>整环</b>（integral domain）；<code>R ≠ {0}</code> 的含幺环若每个非零元素都有乘法逆元，称<b>除环</b>（division ring，或 skew field）；交换的除环称<b>域</b>（field）。</p>" +
            "<p>层级关系：<code>域 ⊂ 除环 ⊂ 含幺环</code>，且 <code>域 ⊂ 整环 ⊂ 含幺交换环</code>。域的定义等价于：<code>(R, +)</code> 是 Abel 群、<code>(R\\{0}, ·)</code> 是 Abel 群、分配律成立。</p>",
          note:
            "这个阶梯要背，并且每个包含号都要配一个「恰好不属于」的例子：<code>ℤ</code> 是整环不是域（<code>2</code> 无乘法逆）；<code>ℤ/6ℤ</code> 是含幺交换环不是整环（<code>[2][3] = [0]</code>，有零因子）；<code>2ℤ</code> 是交换环但不是含幺环（无乘法幺元）；四元数体 <code>ℍ = {a + bi + cj + dk}</code> 是除环不是域（不交换）；<code>M<sub>2</sub>(ℝ)</code> 是含幺环既不是整环也不是交换环（<code>E<sub>11</sub>E<sub>22</sub> = 0</code>）。<b>注意本书采用「环含幺」约定</b>（这是代数教材的主流约定，Dummit &amp; Foote、Artin 皆如此），因此「<code>2ℤ</code> 是不是环」取决于约定，本小节按「含幺环」处理，故 <code>2ℤ</code> 称为「无幺交换环」。"
        },
        {
          kind: "thm",
          t: "环的初等运算律",
          st:
            "<p>设 <code>R</code> 是环，<code>a, b ∈ R</code>。则</p>" +
            "<p>(i) <code>a · 0 = 0 · a = 0</code>；</p>" +
            "<p>(ii) <code>(−a)b = a(−b) = −(ab)</code>；</p>" +
            "<p>(iii) <code>(−a)(−b) = ab</code>；</p>" +
            "<p>(iv) 若 <code>R</code> 含幺且 <code>R ≠ {0}</code>，则 <code>1 ≠ 0</code>（这是约定，但可验证「零环」是唯一例外）。</p>" +
            "<p>更一般地，(v) <code>(∑<sub>i</sub> a<sub>i</sub>)(∑<sub>j</sub> b<sub>j</sub>) = ∑<sub>i,j</sub> a<sub>i</sub>b<sub>j</sub></code>（广义分配律）。</p>",
          pf:
            "<p><b>(i)</b> <code>a·0 = a·(0 + 0) = a·0 + a·0</code>（分配律与加法幺元）。在 <code>(R,+)</code> 中两边同时加上 <code>−(a·0)</code>（Abel 群中减法合法）：<code>a·0 − a·0 = a·0 + a·0 − a·0</code>，即 <code>0 = a·0</code>。同理 <code>0·a = (0+0)·a = 0·a + 0·a</code> 给出 <code>0·a = 0</code>。</p>" +
            "<p><b>(ii)</b> 由 <code>ab + a(−b) = a(b + (−b)) = a·0 = 0</code> 得 <code>a(−b) = −(ab)</code>。同理 <code>ab + (−a)b = (a + (−a))b = 0·b = 0</code> 得 <code>(−a)b = −(ab)</code>。</p>" +
            "<p><b>(iii)</b> <code>(−a)(−b) = −(a·(−b))</code>（用 (ii) 的 <code>(−a)b = −(ab)</code>，把 <code>b</code> 换成 <code>−b</code>）<code>= −(−(ab)) = ab</code>（用 (ii) 的 <code>a(−b) = −(ab)</code>，再用「负负得正」：在 Abel 群 <code>(R,+)</code> 中 <code>−(−x) = x</code>）。</p>" +
            "<p><b>(v)</b> 对 <code>m + n</code> 做归纳。基础情形 <code>(a<sub>1</sub>)(b<sub>1</sub>) = a<sub>1</sub>b<sub>1</sub></code> 平凡。归纳步：</p>" +
            "<p><code>(∑<sub>i=1</sub><sup>m+1</sup> a<sub>i</sub>)(∑<sub>j=1</sub><sup>n</sup> b<sub>j</sub>) = ((∑<sub>i=1</sub><sup>m</sup> a<sub>i</sub>) + a<sub>m+1</sub>)B = (∑<sub>i=1</sub><sup>m</sup> a<sub>i</sub>)B + a<sub>m+1</sub>B</code>（右分配律），再用归纳假设与右分配律展开 <code>a<sub>m+1</sub>(∑ b<sub>j</sub>)</code> 即得。∎</p>",
          note:
            "(iii) 说明「负负得正」<b>不是符号游戏，而是分配律的必然推论</b>——这是本节最值得体会的一点：人们在中学习得的符号规则，在抽象代数里第一次得到了「为什么必须如此」的答案。<b>(i) 的证明套路也值得记住</b>：要证 <code>x = 0</code>，就证 <code>x + x = x</code>（在群中消去即得 <code>x = 0</code>），或者证 <code>x</code> 是某个元素（这里是 <code>a·0</code>）的加法逆。<b>注意 (i) 只用到了分配律与 <code>(R,+)</code> 是群</b>——没有任何「除法」或「交换」的假设。"
        },
        {
          kind: "def",
          t: "零因子、单位、相伴与整环的乘法消去律",
          d:
            "<p>设 <code>R</code> 是含幺交换环。</p>" +
            "<p><code>a ∈ R</code>，<code>a ≠ 0</code> 称为<b>零因子</b>，若存在 <code>b ≠ 0</code> 使 <code>ab = 0</code>；<code>a = 0</code> 时若存在 <code>b ≠ 0</code> 使 <code>ab = 0</code>，也称 <code>a</code> 是零因子（这是约定差异，本小节只对非零元素使用该词）。</p>" +
            "<p><code>u ∈ R</code> 称为<b>单位</b>（unit，可逆元），若存在 <code>v ∈ R</code> 使 <code>uv = 1</code>。全体单位记 <code>R<sup>×</sup></code>，它在乘法下构成群，称<b>单位群</b>。</p>" +
            "<p><code>a, b</code> 称为<b>相伴</b>，若 <code>a = ub</code> 对某单位 <code>u</code>。</p>" +
            "<p>整环的刻画：<code>R</code> 是整环 <code>⟺ R</code> 无零因子 <code>⟺ R</code> 中乘法消去律成立（<code>a ≠ 0</code>，<code>ab = ac ⇒ b = c</code>）。</p>",
          note:
            "「零因子」是环论特有的、群论中不存在的现象。<b>它的后果是「<code>ab = 0 ⇒ a = 0 或 b = 0</code>」这条乘法「健康性」不再无条件成立</b>，从而「解方程 <code>ax = b</code> 唯一解」也不再成立：<code>ℤ/6ℤ</code> 中 <code>[2]x = [0]</code> 有三个解 <code>[0],[3]</code>……实际上 <code>[2]x = [0]</code> 的解是 <code>x ∈ {[0],[3]}</code>（<code>[2][3] = [6] = [0]</code>），确实不唯一。<b>而「相伴」「单位」是环中代替「相等」的概念</b>：在 <code>ℤ</code> 中 <code>3</code> 与 <code>−3</code> 相伴（单位群 <code>{±1}</code>），它们的「因式分解」本质相同，因此第六节讲唯一分解时说的是「相伴意义下唯一」。"
        },
        {
          kind: "prop",
          t: "整环中乘法消去律的等价性",
          st:
            "<p>设 <code>R</code> 是含幺交换环且 <code>R ≠ {0}</code>。则 <code>R</code> 是整环，当且仅当对一切 <code>a, b, c ∈ R</code>，<code>a ≠ 0</code> 且 <code>ab = ac</code> 蕴含 <code>b = c</code>。</p>",
          pf:
            "<p><b>(⇒)</b> 设 <code>R</code> 是整环（无零因子），<code>a ≠ 0</code>，<code>ab = ac</code>。则 <code>a(b − c) = ab − ac = 0</code>（用分配律与 <code>−(ac)</code> 的定义）。因 <code>a ≠ 0</code> 且 <code>R</code> 无零因子，必有 <code>b − c = 0</code>，即 <code>b = c</code>。</p>" +
            "<p><b>(⇐)</b> 设消去律成立。要证无零因子：设 <code>ab = 0</code>。若 <code>a = 0</code> 则已证。若 <code>a ≠ 0</code>，则由 <code>ab = 0 = a·0</code> 与消去律（取 <code>c = 0</code>）得 <code>b = 0</code>。故 <code>ab = 0 ⇒ a = 0 或 b = 0</code>，即 <code>R</code> 无零因子。∎</p>",
          note:
            "<b>这条命题把「无零因子」这一乘法性质翻译成了「可消去」这一运算性质</b>，后者在解方程时更直接可用。请注意证明中 <code>a(b−c) = ab − ac = 0</code> 的关键一步需要「<code>ac</code> 的加法逆元存在」与分配律——呼应了前一条定理的 (ii)。<b>典型应用</b>：<code>ℤ/pℤ</code>（<code>p</code> 素数）是整环，故 <code>[a]x = [b]</code>（<code>[a] ≠ [0]</code>）在 <code>ℤ/pℤ</code> 中有唯一解——这条结论在编码理论、密码学（有限域上的线性代数）中天天使用。"
        },
        {
          kind: "def",
          t: "理想：定义、生成与形态丰富的例子",
          d:
            "<p>设 <code>R</code> 是环，<code>∅ ≠ I ⊆ R</code>。称 <code>I</code> 为 <code>R</code> 的<b>理想</b>（ideal），若</p>" +
            "<p><b>(I1)</b> <code>(I, +) ≤ (R, +)</code>（<code>I</code> 是加法子群）；</p>" +
            "<p><b>(I2) 吸收性</b>：<code>∀r ∈ R, ∀a ∈ I, ra ∈ I</code>（且若 <code>R</code> 交换，左、右无区别；否则还需 <code>ar ∈ I</code>，此时称<b>双边理想</b>；只满足一侧的分别称左理想、右理想）。</p>" +
            "<p>由 <code>a ∈ I ⇒ −a = (−1)a ∈ I</code>（用 (I2)），故 (I1) 可简化为：<code>0 ∈ I</code> 且 <code>a, b ∈ I ⇒ a − b ∈ I</code>。</p>" +
            "<p><b>生成理想</b>：设 <code>a<sub>1</sub>, …, a<sub>n</sub> ∈ R</code>，则</p>" +
            "<p><code>(a<sub>1</sub>, …, a<sub>n</sub>) := { r<sub>1</sub>a<sub>1</sub> + ⋯ + r<sub>n</sub>a<sub>n</sub> : r<sub>i</sub> ∈ R }</code></p>" +
            "<p>是含这些元素的最小理想，称<b>有限生成理想</b>。若 <code>I</code> 由单个元素生成，称<b>主理想</b>，记 <code>(a) = aR = { ra : r ∈ R }</code>。</p>",
          note:
            "<b>理想 ≠ 子环</b>，这是本节第一个陷阱。子环只要求对两种运算封闭（<code>1 ∈ S</code> 若含幺）；理想额外要求 I2，即「被外部元素乘后仍留在里面」。例如 <code>ℤ ⊆ ℚ</code> 是子环吗？<code>ℤ</code> 在 <code>ℚ</code> 中<b>是子环但不理想</b>：取 <code>r = 1/2 ∈ ℚ</code>、<code>a = 1 ∈ ℤ</code>，<code>ra = 1/2 ∉ ℤ</code>，违反 I2。这个例子很说明问题：<b>I2 是一条非常强的条件</b>，故理想通常比子环少。另一个要点：<code>(a) = R</code> 当且仅当 <code>a</code> 是单位。<b>理想与加法子群的另一个区别</b>是：理想对乘法封闭，故 <code>I</code> 自己也构成一个环（可能是无幺环）。"
        },
        {
          kind: "ex",
          t: "例：ℤ 的理想、{0} 与 R、函数的零点集",
          q:
            "<p>(1) 证明 <code>ℤ</code> 的每个理想都是主理想 <code>(n) = nℤ</code>，并说明这是「<code>ℤ</code> 是主理想整环」这一事实。</p>" +
            "<p>(2) 证明 <code>(a) ⊆ (b) ⟺ b | a</code>（在 <code>ℤ</code> 中），从而说明「理想包含关系与整除方向<b>相反</b>」。</p>" +
            "<p>(3) 在环 <code>R = C[0,1]</code>（<code>[0,1]</code> 上的连续实函数全体，逐点加法与乘法）中，取 <code>c ∈ [0,1]</code>，证明 <code>I<sub>c</sub> = { f ∈ R : f(c) = 0 }</code> 是 <code>R</code> 的理想，并求 <code>R/I<sub>c</sub></code>。</p>" +
            "<p>(4) 求 <code>ℤ/12ℤ</code> 的全部理想，并说明它们与 <code>12</code> 的因子的对应。</p>",
          a:
            "<p><b>(1)</b> 设 <code>I ⊴ ℤ</code>（<code>ℤ</code> 交换，理想即加法子群）。若 <code>I = {0} = (0)</code> 已证。否则由上节「<code>ℤ</code> 的子群都是 <code>nℤ</code>」，<code>I = nℤ = (n)</code>。故每个理想都是主理想；这样的整环称为<b>主理想整环</b>（PID）。</p>" +
            "<p><b>(2)</b> 若 <code>(a) ⊆ (b)</code>，则 <code>a ∈ (a) ⊆ (b)</code>，即 <code>a = bk</code> 对某 <code>k ∈ ℤ</code>，故 <code>b | a</code>。反之若 <code>a = bk</code>，则对任意 <code>x ∈ (a)</code>，<code>x = ar = b(kr) ∈ (b)</code>，故 <code>(a) ⊆ (b)</code>。</p>" +
            "<p>于是 <code>(a) ⊆ (b) ⟺ b | a</code>：<b>理想越大，生成元越小（整除意义下越「小」）</b>。特别地 <code>(a) = (b) ⟺ a</code> 与 <code>b</code> 相伴（<code>a = ±b</code>）。这个「反向」是理想理论的一条基本美学：<b>理想把「整除」变成了「包含」，于是数论问题可以翻译成集合论问题。</b></p>" +
            "<p><b>(3)</b> <code>I<sub>c</sub></code> 非空（零函数 <code>0 ∈ I<sub>c</sub></code>）。若 <code>f, g ∈ I<sub>c</sub></code>，则 <code>(f − g)(c) = f(c) − g(c) = 0</code>，故 <code>f − g ∈ I<sub>c</sub></code>。吸收性：<code>h ∈ R, f ∈ I<sub>c</sub></code>，则 <code>(hf)(c) = h(c)f(c) = 0</code>，故 <code>hf ∈ I<sub>c</sub></code>。故 <code>I<sub>c</sub> ⊴ R</code>。</p>" +
            "<p>求商环：定义 <code>ev<sub>c</sub> : R → ℝ</code>，<code>ev<sub>c</sub>(f) = f(c)</code>（求值同态）。它是环同态：<code>ev<sub>c</sub>(f+g) = f(c)+g(c)</code>，<code>ev<sub>c</sub>(fg) = f(c)g(c)</code>。它是满射（常函数 <code>f ≡ r</code> 映到 <code>r</code>）。核恰为 <code>I<sub>c</sub></code>。由环的（同态基本定理，见下条），<code>R/I<sub>c</sub> ≅ im ev<sub>c</sub> = ℝ</code>。<b>这不仅给出同构，还说明 <code>I<sub>c</sub></code> 是极大理想，且商环是域 <code>ℝ</code>。</b></p>" +
            "<p><b>(4)</b> <code>ℤ/12ℤ</code> 的理想对应于 <code>12</code> 的因子：由「对应定理」（第二同构定理的环版本），<code>ℤ/12ℤ</code> 的理想与 <code>ℤ</code> 中含 <code>(12)</code> 的理想一一对应：</p>" +
            "<p><code>(0)/(12) = ℤ/12ℤ</code>（全体，对应因子 1）、<code>([2])</code>（对应因子 6）、<code>([3])</code>（对应 4）、<code>([4])</code>（对应 3）、<code>([6])</code>（对应 2）、<code>([0]) = {0}</code>（对应 12）。</p>" +
            "<p>其中 <code>([0])</code>、<code>([2])</code>、<code>([3])</code> 是极大理想吗？<code>ℤ/12ℤ</code> 的极大理想是那些商为域的：<code>(ℤ/12ℤ)/([2]) ≅ ℤ/2ℤ</code>（域）、<code>/([3]) ≅ ℤ/3ℤ</code>（域），故 <code>([2]), ([3])</code> 是极大理想；<code>([4])</code> 的商是 <code>ℤ/4ℤ</code>（有零因子，不是域），故不是极大理想；<code>([6])</code> 的商是 <code>ℤ/6ℤ</code>，也不是。</p>",
          note:
            "四个小题各有一课：(3) 展示了「用求值同态把几何对象（函数的零点）翻译成代数对象（理想）」——这是代数几何与泛函分析的起点；(4) 的「理想 ↔ 因子」对应是 <b>循环群子群格 ↔ 因子格</b> 的环版本，两条格完全同构，可以对照记忆。<b>特别记住 (2) 的「反向包含」</b>：它在证明「唯一分解」时会变成关键（见第六节）。"
        },
        {
          kind: "thm",
          t: "环的同态基本定理与商环",
          st:
            "<p>设 <code>φ : R → S</code> 是含幺环的同态（即 <code>φ(a+b) = φ(a)+φ(b)</code>，<code>φ(ab) = φ(a)φ(b)</code>，<code>φ(1<sub>R</sub>) = 1<sub>S</sub></code>），<code>K = ker φ</code>。</p>" +
            "<p>(i) <code>K ⊴ R</code> 是理想；<code>im φ ⊆ S</code> 是子环；</p>" +
            "<p>(ii) 若 <code>I ⊴ R</code>，则 <code>R/I</code> 在运算 <code>(a + I)(b + I) = ab + I</code>、<code>(a+I) + (b+I) = (a+b) + I</code> 下构成环；</p>" +
            "<p>(iii) <b>同态基本定理</b>：<code>R/ker φ ≅ im φ</code>，由 <code>a + K ↦ φ(a)</code> 给出；</p>" +
            "<p>(iv) <code>φ</code> 是单射 ⟺ <code>ker φ = (0)</code>；</p>" +
            "<p>(v) <b>理想对应定理</b>：<code>φ</code> 给出从「<code>R</code> 中包含 <code>K</code> 的理想」到「<code>im φ</code> 的理想」的保序双射 <code>I ↦ φ(I)</code>，逆为 <code>J ↦ φ<sup>−1</sup>(J)</code>。</p>",
          pf:
            "<p><b>(i)</b> <code>K</code> 是 <code>(R,+)</code> 的子群（与群情形同样论证：<code>φ(0) = 0</code>；<code>φ(a)=φ(b)=0 ⇒ φ(a−b)=0</code>）。吸收性：设 <code>r ∈ R, a ∈ K</code>，则 <code>φ(ra) = φ(r)φ(a) = φ(r)·0 = 0</code>，故 <code>ra ∈ K</code>；同理 <code>ar ∈ K</code>。<code>im φ</code> 是子环：<code>φ(a) − φ(b) = φ(a−b) ∈ im φ</code>，<code>φ(a)φ(b) = φ(ab) ∈ im φ</code>，<code>1<sub>S</sub> = φ(1<sub>R</sub>) ∈ im φ</code>。</p>" +
            "<p><b>(ii)</b> <code>(R/I, +) ≅ (R,+)/(I,+)</code> 是商群，故是 Abel 群（用第四节商群结果，注意 Abel 群的一切子群正规）。<b>乘法良定义</b>：设 <code>a + I = a′ + I</code>、<code>b + I = b′ + I</code>，即 <code>a′ = a + x</code>、<code>b′ = b + y</code>（<code>x, y ∈ I</code>）。则</p>" +
            "<p><code>a′b′ = (a+x)(b+y) = ab + ay + xb + xy</code>，而 <code>ay ∈ I</code>、<code>xb ∈ I</code>、<code>xy ∈ I</code>（吸收性），故 <code>a′b′ − ab ∈ I</code>，即 <code>a′b′ + I = ab + I</code>。<b>注意吸收性在此处是必需的</b>：若 <code>I</code> 只是子环，<code>xb</code> 未必在 <code>I</code> 中，良定义就崩了——这就是「必须用理想而非子环作商」的原因。</p>" +
            "<p>结合律与分配律由 <code>R</code> 的相应性质逐项传下来：<code>(a+I)((b+I)(c+I)) = (a(bc))+I = ((ab)c)+I = ((a+I)(b+I))(c+I)</code>；<code>(a+I)((b+I)+(c+I)) = (a(b+c))+I = (ab+ac)+I = (a+I)(b+I) + (a+I)(c+I)</code>。幺元 <code>1 + I</code>。</p>" +
            "<p><b>(iii)</b> 定义 <code>Φ : R/K → im φ</code>，<code>Φ(a + K) = φ(a)</code>。良定义：若 <code>a + K = a′ + K</code>，则 <code>a′ − a ∈ K</code>，故 <code>φ(a′)−φ(a) = φ(a′−a) = 0</code>，即 <code>φ(a′) = φ(a)</code>。同态：<code>Φ((a+K)+(b+K)) = Φ((a+b)+K) = φ(a+b) = φ(a)+φ(b)</code>；乘法同理。满射显然。单射：<code>Φ(a+K)=0 ⇒ φ(a)=0 ⇒ a ∈ K ⇒ a+K = K</code>（<code>K</code> 是商环的零元）。故 <code>Φ</code> 是同构。</p>" +
            "<p><b>(iv)</b> 若 <code>φ</code> 单射，<code>φ(a) = 0 = φ(0) ⇒ a = 0</code>，故 <code>ker φ = (0)</code>。反之若核为零理想，设 <code>φ(a) = φ(b)</code>，则 <code>φ(a−b) = 0</code>，故 <code>a − b = 0</code>，<code>a = b</code>。</p>" +
            "<p><b>(v)</b> 设 <code>I ⊴ R</code> 且 <code>K ⊆ I</code>。先证 <code>φ(I) ⊴ im φ</code>：<code>φ(I)</code> 是加法子群（同前）；吸收性：<code>φ(r)φ(a) = φ(ra) ∈ φ(I)</code>。反过来 <code>J ⊴ im φ</code>，记 <code>I = φ<sup>−1</sup>(J)</code>：<code>I</code> 是加法子群；若 <code>r ∈ R, a ∈ I</code>，则 <code>φ(ra) = φ(r)φ(a) ∈ J</code>（因 <code>φ(a) ∈ J</code>，<code>J</code> 吸收），故 <code>ra ∈ I</code>。且 <code>K ⊆ I</code>（因 <code>φ(K) = {0} ⊆ J</code>）。互逆性：<code>φ<sup>−1</sup>(φ(I)) = I + K = I</code>（因 <code>K ⊆ I</code>，<code>I + K = I</code>）；<code>φ(φ<sup>−1</sup>(J)) = J ∩ im φ = J</code>。保序显然。∎</p>",
          note:
            "<b>(ii) 的良定义证明是全节的又一个技术高点</b>，请特别注意 <code>a′b′ = ab + (ay + xb + xy)</code> 中三项都用到吸收性：(<code>ay</code>) 用到右吸收、(<code>xb</code>) 用到左吸收、(<code>xy</code>) 用到内部封闭。这三项缺一不可，是「理想定义为什么长这样」的最直接回答。<b>(v) 的对应定理是工具性的</b>：它把「分析商环 <code>R/I</code> 的理想」转化为「分析 <code>R</code> 中含 <code>I</code> 的理想」，通常后者更容易（如 <code>ℤ</code> 的情形）。"
        },
        {
          kind: "def",
          t: "素理想与极大理想",
          d:
            "<p>设 <code>R</code> 是含幺交换环，<code>I ⊊ R</code> 是真理想。</p>" +
            "<p><code>I</code> 称为<b>素理想</b>（prime ideal），若对一切 <code>a, b ∈ R</code>：<code>ab ∈ I ⇒ a ∈ I</code> 或 <code>b ∈ I</code>。</p>" +
            "<p><code>I</code> 称为<b>极大理想</b>（maximal ideal），若 <code>I</code> 在 <code>R</code> 的真理想集合中（按包含关系）是极大的，即不存在真理想 <code>J</code> 使 <code>I ⊊ J ⊊ R</code>。</p>",
          note:
            "<b>两个定义要背得一字不差</b>，因为它们是整个交换代数与代数几何的入口。素理想的条件「<code>ab ∈ I ⇒ a ∈ I</code> 或 <code>b ∈ I</code>」看起来像是「整环条件搬到商环上」——这正是下一条定理的内容。极大理想的条件是「不能再放大」，需要 Zorn 引理才能保证存在（除环论里的 Krull 定理）。<b>注意 <code>I ⊊ R</code> 是定义的一部分</b>：<code>R</code> 自身满足素理想的乘法条件吗？满足（因为 <code>a, b ∈ R = I</code> 总成立），但按约定排除了；零理想 <code>(0)</code> 何时是素理想？当且仅当 <code>R</code> 是整环。"
        },
        {
          kind: "thm",
          t: "素理想/极大理想的商环刻画与相互关系",
          st:
            "<p>设 <code>R</code> 是含幺交换环，<code>I ⊊ R</code> 是理想。则</p>" +
            "<p>(i) <code>I</code> 是素理想 <code>⟺ R/I</code> 是整环；</p>" +
            "<p>(ii) <code>I</code> 是极大理想 <code>⟺ R/I</code> 是域；</p>" +
            "<p>(iii) 极大理想必是素理想。</p>",
          pf:
            "<p><b>(i)</b> 记 <code>R̄ = R/I</code>，元素 <code>ā = a + I</code>。注意 <code>R̄</code> 是含幺交换环（由前条定理）且 <code>R̄ ≠ {0}</code>（因 <code>I ⊊ R</code>）。</p>" +
            "<p>(⇒) 设 <code>I</code> 素。设 <code>ā b̄ = 0̄</code>。则 <code>ab + I = I</code>，即 <code>ab ∈ I</code>。由素性 <code>a ∈ I</code> 或 <code>b ∈ I</code>，即 <code>ā = 0̄</code> 或 <code>b̄ = 0̄</code>。故 <code>R̄</code> 无零因子，是整环。</p>" +
            "<p>(⇐) 设 <code>R̄</code> 是整环。设 <code>ab ∈ I</code>，则 <code>ā b̄ = 0̄</code>；无零因子给出 <code>ā = 0̄</code> 或 <code>b̄ = 0̄</code>，即 <code>a ∈ I</code> 或 <code>b ∈ I</code>。故 <code>I</code> 素。</p>" +
            "<p><b>(ii)</b> (⇒) 设 <code>I</code> 极大。由 (iii) 之逆（下证），<code>R̄</code> 至少是整环。取 <code>ā ≠ 0̄</code>（即 <code>a ∉ I</code>），要证 <code>ā</code> 有乘法逆元。</p>" +
            "<p>考虑 <code>J := I + (a) = { x + ra : x ∈ I, r ∈ R }</code>。它是理想（两理想之和是理想：<code>(x<sub>1</sub>+r<sub>1</sub>a)+(x<sub>2</sub>+r<sub>2</sub>a) = (x<sub>1</sub>+x<sub>2</sub>) + (r<sub>1</sub>+r<sub>2</sub>)a</code>；<code>s(x+ra) = sx + (sr)a</code>）。它严格包含 <code>I</code>（因 <code>a = 0 + 1·a ∈ J</code> 而 <code>a ∉ I</code>）。由 <code>I</code> 的极大性，<code>J = R</code>。</p>" +
            "<p>于是 <code>1 ∈ R = J</code>，故存在 <code>x ∈ I</code>、<code>r ∈ R</code> 使 <code>1 = x + ra</code>。在 <code>R̄</code> 中：<code>1̄ = x̄ + r̄ā = 0̄ + r̄ā = r̄ā</code>。故 <code>r̄</code> 是 <code>ā</code> 的逆元。<code>ā</code> 任意非零，故 <code>R̄</code> 是域。</p>" +
            "<p>(⇐) 设 <code>R̄</code> 是域。设 <code>J</code> 是理想且 <code>I ⊊ J ⊆ R</code>。取 <code>a ∈ J \\ I</code>，则 <code>ā ≠ 0̄</code>，<code>ā</code> 在 <code>R̄</code> 中有逆元 <code>b̄</code>。由 <code>1̄ = āb̄</code> 得 <code>1 − ab ∈ I ⊆ J</code>。又 <code>a ∈ J</code>、<code>b ∈ R</code>，由吸收性 <code>ab ∈ J</code>；故 <code>1 = (1−ab) + ab ∈ J</code>。于是对任意 <code>r ∈ R</code>，<code>r = r·1 ∈ J</code>（吸收性），即 <code>J = R</code>。故不存在真理想严格包含 <code>I</code>，<code>I</code> 极大。</p>" +
            "<p><b>(iii)</b> 设 <code>I</code> 极大。则 <code>R/I</code> 是域，域无零因子（因非零元有逆：<code>ab = 0</code> 且 <code>a ≠ 0 ⇒ b = a<sup>−1</sup>(ab) = 0</code>），故 <code>R/I</code> 是整环，由 (i) <code>I</code> 是素理想。∎</p>",
          note:
            "<b>(ii) 的 (⇒) 方向是本节最精彩的技巧</b>：把「找逆元」这个乘法问题<b>翻译成「<code>1 = x + ra</code>」这个理想之和等于全环的问题</b>，再用极大性一步定住。这个「<code>1 ∈ J ⇒ J = R</code>」的论证模式在本节与第六节反复使用（证不可约多项式的理想是极大、证 <code>ℤ/pℤ</code> 是域、证 Bézout 型结论）。<b>(iii) 的逆不成立</b>：<code>ℤ</code> 中 <code>(0)</code> 是素理想（<code>ℤ</code> 是整环）但不是极大理想（<code>(0) ⊊ (2) ⊊ ℤ</code>）。这是「素 ⟹ 极大」在 PID 中成立的例外说明：<b>在 PID 中，非零素理想 ⟺ 极大理想</b>（见第六节与习题）。"
        },
        {
          kind: "thm",
          t: "ℤ/nℤ 是域当且仅当 n 是素数",
          st:
            "<p>设 <code>n ≥ 2</code>。则 <code>ℤ/nℤ</code> 是域 <code>⟺ n</code> 是素数。等价地：<code>(ℤ/nℤ)<sup>×</sup> = { [a] : gcd(a,n) = 1 }</code>，且 <code>|(ℤ/nℤ)<sup>×</sup>| = φ(n)</code>（Euler 函数）。</p>",
          pf:
            "<p><b>第一步：<code>[a]</code> 可逆 <code>⟺ gcd(a,n) = 1</code>。</b></p>" +
            "<p>(⇐) 设 <code>gcd(a,n) = 1</code>。由 Bézout 等式，存在 <code>u, v ∈ ℤ</code> 使 <code>ua + vn = 1</code>。模 <code>n</code> 即 <code>ua ≡ 1</code>，故 <code>[u][a] = [1]</code>，<code>[u]</code> 是 <code>[a]</code> 的逆元。</p>" +
            "<p>(⇒) 设 <code>[a][b] = [1]</code>，即 <code>ab ≡ 1 (mod n)</code>，即 <code>n | (ab − 1)</code>。故存在 <code>k</code> 使 <code>ab − kn = 1</code>。若 <code>d = gcd(a,n)</code>，则 <code>d | a</code>、<code>d | n</code>，故 <code>d | (ab − kn) = 1</code>，即 <code>d = 1</code>。</p>" +
            "<p><b>第二步：<code>ℤ/nℤ</code> 是域 <code>⟺</code> 每个 <code>[a] ≠ [0]</code> 可逆 <code>⟺</code> 对一切 <code>1 ≤ a ≤ n−1</code> 有 <code>gcd(a,n) = 1</code> <code>⟺ n</code> 是素数。</b>最后一步：若 <code>n</code> 是素数，任何 <code>1 ≤ a ≤ n−1</code> 都与 <code>n</code> 互素；若 <code>n</code> 合数，写 <code>n = ab</code>，<code>2 ≤ a, b ≤ n−1</code>，则 <code>gcd(a,n) = a &gt; 1</code>，<code>[a]</code> 不可逆。</p>" +
            "<p><b>第三步：单位群的描述。</b>由第一步，<code>(ℤ/nℤ)<sup>×</sup> = { [a] : gcd(a,n) = 1 }</code>。而 <code>1 ≤ a ≤ n</code> 中与 <code>n</code> 互素的个数按定义就是 <code>φ(n)</code>（<code>a = n</code> 与 <code>n</code> 不互素，故可取 <code>1 ≤ a ≤ n−1</code>）。∎</p>",
          note:
            "<b>这条定理把「域」「素数」「Euler 函数」三个来自不同领域的概念一次性焊在一起</b>，是初等数论与抽象代数最漂亮的交汇点之一。用理想的语言说：<code>n</code> 是素数 <code>⟺ (n)</code> 是极大理想 <code>⟺ (n)</code> 是素理想 <code>⟺ ℤ/nℤ</code> 是域。<b>注意 <code>n = 4</code> 的情形可以拿来检验直觉</b>：<code>ℤ/4ℤ</code> 不是域（<code>[2]</code> 不可逆，因 <code>gcd(2,4) = 2</code>），但它的单位群 <code>{[1],[3]} ≅ ℤ/2</code> 确实满足 <code>|(ℤ/4ℤ)<sup>×</sup>| = φ(4) = 2</code>。"
        },
        {
          kind: "ctr",
          t: "反例：零因子导致的「消去律失效」与「二次方程根过多」",
          d:
            "<p>在环 <code>R = ℤ/8ℤ</code> 中：</p>" +
            "<p>(1) <code>[2] ≠ [0]</code>，但 <code>[2]·[4] = [8] = [0]</code>，故 <code>[2]</code> 是零因子。<b>消去律失效</b>：<code>[2]·[1] = [2]</code> 与 <code>[2]·[5] = [10] = [2]</code>，即 <code>[2]·[1] = [2]·[5]</code>，但 <code>[1] ≠ [5]</code>。</p>" +
            "<p>(2) 方程 <code>x² = [1]</code> 在 <code>ℤ/8ℤ</code> 中有四个解：<code>[1], [3], [5], [7]</code>。验证：<code>3² = 9 ≡ 1</code>、<code>5² = 25 ≡ 1</code>、<code>7² = 49 ≡ 1</code>。而在整环（如 <code>ℤ/7ℤ</code>）中 <code>x² = 1</code> 恰有两个解 <code>±1</code>——因 <code>x² − 1 = (x−1)(x+1) = 0</code> 与无零因子迫使 <code>x = 1</code> 或 <code>x = −1</code>。</p>" +
            "<p>(3) <code>[2]x = [4]</code> 在 <code>ℤ/8ℤ</code> 中有解 <code>x = [2], [6]</code>（<code>[2][2] = [4]</code>，<code>[2][6] = [12] = [4]</code>），解不唯一。</p>",
          note:
            "<b>这三个现象是同一个原因</b>：<code>8</code> 不是素数、<code>ℤ/8ℤ</code> 有零因子。<b>(2) 是最值得记住的</b>：它说明「n 次方程至多 n 个根」这条在整环（尤其是域）中成立的定理，在有零因子的环中彻底失效。<b>这条结论的实践价值在于：密码学与编码理论中若使用 <code>ℤ/nℤ</code>（<code>n</code> 合数），会遇到「解不唯一」「不可逆」等麻烦，所以现代密码学（RSA）虽然用合数 <code>n</code> 做模，但所有运算都在素因子对应的域中做（中国剩余定理分解），或者改用素域与扩域（椭圆曲线）。</b>"
        }
      ]
    },
    /* ==================== 6. 多项式环与域扩张初步 ==================== */
    {
      id: "polynomial",
      t: "多项式环与域扩张初步",
      p:
        "<p>多项式是本小节与初等代数唯一的接口，但抽象代数看它的方式完全不同：<b><code>F[x]</code> 不是「函数」，而是一个由系数序列构成的环</b>，其中 <code>x</code> 只是「占位符」。这个视角转换带来一个惊人的事实：<code>ℝ[x]/(x²+1)</code> 中的元素不是函数，而是「形式表达式 <code>a + bx</code> 模去 <code>x² = −1</code>」，而这个环恰好同构于 <code>ℂ</code>。<b>复数的「虚单位」不需要假设存在，它可以被构造出来。</b></p>" +
        "<p>更一般地，给定域 <code>F</code> 与不可约多项式 <code>p(x)</code>，商环 <code>F[x]/(p(x))</code> 就是一个比 <code>F</code> 更大的域——其中 <code>p</code> 有根。这一「造根」技术是域论的心脏，也是第六节的高潮：<b>它让「<code>x² − 2</code> 在 <code>ℚ</code> 上无根」不再是障碍，我们直接造一个含根的新域 <code>ℚ(√2)</code>。</b>一旦有了它，<code>ℚ[x]</code> 中的每个多项式都能造出全部根（分裂域），而 Galois 理论正是从「造根过程有多少对称性」这一问题起步的。</p>" +
        "<p>本子节路线：<code>F[x]</code> 的定义与基本性质 → 带余除法与整除理论 → 不可约多项式与 Eisenstein 判别法 → 商环造根（<code>F[x]/(p) ≅ F(α)</code>）→ 扩张次数与代数元。最后给出「五阶以上方程无一般根式解」这一历史母题的现代定位。</p>",
      kps: [
        {
          kind: "def",
          t: "多项式环 F[x] 的定义",
          d:
            "<p>设 <code>R</code> 是含幺交换环。<code>R</code> 上的一元<b>多项式</b>是形式表达式</p>" +
            "<p><code>f(x) = a<sub>n</sub>x<sup>n</sup> + a<sub>n−1</sub>x<sup>n−1</sup> + ⋯ + a<sub>1</sub>x + a<sub>0</sub></code>，</p>" +
            "<p>其中 <code>a<sub>i</sub> ∈ R</code>（称<b>系数</b>），<code>x</code> 是不定元（indeterminate，<b>只是一个记号，不是变量也不求值</b>）。严格地说，多项式应定义为一个<b>序列</b> <code>(a<sub>0</sub>, a<sub>1</sub>, a<sub>2</sub>, …)</code>，其中只有有限多个 <code>a<sub>i</sub></code> 非零。</p>" +
            "<p>全体多项式记 <code>R[x]</code>，运算定义为</p>" +
            "<p>加法：<code>(a<sub>i</sub>) + (b<sub>i</sub>) = (a<sub>i</sub> + b<sub>i</sub>)</code>（逐项）；</p>" +
            "<p>乘法：<code>(a<sub>i</sub>)·(b<sub>i</sub>) = (c<sub>i</sub>)</code>，其中 <code>c<sub>k</sub> = ∑<sub>i+j=k</sub> a<sub>i</sub>b<sub>j</sub></code>（卷积）。</p>" +
            "<p>使 <code>a<sub>i</sub> ≠ 0</code> 的最大 <code>i</code> 称为 <code>f</code> 的<b>次数</b>，记 <code>deg f</code>；规定 <code>deg 0 = −∞</code>。<code>a<sub>deg f</sub></code> 称<b>首项系数</b>；<code>R</code> 是域时首项系数为 1 的多项式称<b>首一多项式</b>（monic）。</p>",
          note:
            "<b>「x 是形式记号」这一点是本节最需要接受的观念转变。</b>若把 <code>ℝ[x]</code> 看作函数，会遇到麻烦：在有限域上不同的多项式可以是同一个函数（例如 <code>𝔽<sub>2</sub></code> 上 <code>x</code> 与 <code>x²</code> 都是恒等函数，但作为多项式不同）。<b>把多项式看作「系数序列」既避开了这个坑，又让「求值」成为一个额外的、可选择的操作（求值同态）</b>，这才是正确的拓扑：多项式比函数更基本的对象。另外记住 <code>deg(fg) ≤ deg f + deg g</code>，而<b>当 <code>R</code> 是整环时取等号</b>（因为首项系数之积 <code>≠ 0</code>，无零因子）。"
        },
        {
          kind: "prop",
          t: "整环上的多项式环仍是整环；次数公式",
          st:
            "<p>设 <code>R</code> 是整环，<code>f, g ∈ R[x]</code> 非零。则</p>" +
            "<p>(i) <code>deg(fg) = deg f + deg g</code>；</p>" +
            "<p>(ii) <code>R[x]</code> 是整环；</p>" +
            "<p>(iii) <code>f</code> 是 <code>R[x]</code> 的单位 <code>⟺ f</code> 是 <code>R</code> 中的单位（即 <code>f</code> 为非零常数且该常数在 <code>R</code> 中可逆）。</p>",
          pf:
            "<p><b>(i)</b> 设 <code>deg f = m</code>、<code>deg g = n</code>、首项系数分别为 <code>a ≠ 0</code>、<code>b ≠ 0</code>。则 <code>fg</code> 的 <code>x<sup>m+n</sup></code> 项系数为 <code>a·b</code>；由于 <code>R</code> 无零因子且 <code>a, b ≠ 0</code>，<code>ab ≠ 0</code>。而 <code>fg</code> 的次数 <code>≤ m+n</code>（其余项次数更低）。故 <code>deg(fg) = m + n</code>。</p>" +
            "<p><b>(ii)</b> 由 (i)，<code>f, g ≠ 0 ⇒ fg ≠ 0</code>（因次数有限，<code>fg ≠ 0</code>）。故 <code>R[x]</code> 无零因子。又 <code>1 = 1·x<sup>0</sup> ∈ R[x]</code> 是幺元，加法显然构成 Abel 群，乘法交换结合（卷积的交换结合性由 <code>R</code> 的相应性质与求和次序变换得到），分配律由卷积与逐项加法的定义直接验证。故 <code>R[x]</code> 是含幺交换整环。</p>" +
            "<p><b>(iii)</b> (⇐) 若 <code>f = u ∈ R<sup>×</sup></code>，则 <code>u<sup>−1</sup> ∈ R ⊆ R[x]</code> 是其逆，故 <code>f</code> 是 <code>R[x]</code> 的单位。</p>" +
            "<p>(⇒) 设 <code>fg = 1</code>。<b>先证 <code>f, g ≠ 0</code></b>（因 <code>1 ≠ 0</code>）。由 (i)：<code>deg f + deg g = deg(fg) = deg 1 = 0</code>。又 <code>deg f, deg g ≥ 0</code>，故 <code>deg f = deg g = 0</code>，即 <code>f, g</code> 都是非零常数，且 <code>f · g = 1</code> 说明 <code>f, g ∈ R<sup>×</sup></code>。∎</p>",
          note:
            "<b>(i) 是本子节所有后续结论的引擎</b>：正是「次数可加」把多项式的整除问题化归为「次数降低」的有限过程，从而给出带余除法与 Euclid 算法。<b>(iii) 有一个重要的推论</b>：<code>ℤ[x]</code> 的单位群只有 <code>{±1}</code>；<code>ℚ[x]</code> 的单位群是 <code>ℚ \\ {0}</code>（全体非零常数）；<code>ℝ[x]</code> 亦然。这解释了为什么「首一化」在域上的多项式理论中总是可以做到（除以首项系数是合法操作），而在 <code>ℤ[x]</code> 中不行。"
        },
        {
          kind: "thm",
          t: "带余除法（除法算式）与余数定理、因式定理",
          st:
            "<p>设 <code>F</code> 是域，<code>f, g ∈ F[x]</code>，<code>g ≠ 0</code>。则存在<b>唯一</b>的 <code>q, r ∈ F[x]</code> 使</p>" +
            "<p><code>f = qg + r</code>，其中 <code>r = 0</code> 或 <code>deg r &lt; deg g</code>。</p>" +
            "<p>推论（<b>余数定理</b>）：<code>f(a) = </code> <code>f</code> 除以 <code>(x − a)</code> 的余数。</p>" +
            "<p>推论（<b>因式定理</b>）：<code>f(a) = 0 ⟺ (x − a) | f(x)</code>。</p>",
          pf:
            "<p><b>存在性（对 deg f 归纳）。</b>若 <code>f = 0</code>，取 <code>q = r = 0</code>。若 <code>deg f &lt; deg g</code>，取 <code>q = 0</code>、<code>r = f</code>。设 <code>deg f ≥ deg g</code>，令 <code>m = deg f</code>、<code>n = deg g</code>，首项系数分别为 <code>a<sub>m</sub> ≠ 0</code>、<code>b<sub>n</sub> ≠ 0</code>（<code>b<sub>n</sub></code> 在域中有逆）。构造</p>" +
            "<p><code>f<sub>1</sub> := f − (a<sub>m</sub>b<sub>n</sub><sup>−1</sup>) x<sup>m−n</sup> · g</code>。</p>" +
            "<p><code>f<sub>1</sub></code> 中 <code>x<sup>m</sup></code> 的系数为 <code>a<sub>m</sub> − a<sub>m</sub>b<sub>n</sub><sup>−1</sup>·b<sub>n</sub> = 0</code>，故 <code>deg f<sub>1</sub> &lt; m = deg f</code>（或 <code>f<sub>1</sub> = 0</code>）。由归纳假设，存在 <code>q<sub>1</sub>, r<sub>1</sub></code> 使 <code>f<sub>1</sub> = q<sub>1</sub>g + r<sub>1</sub></code>，<code>r<sub>1</sub> = 0</code> 或 <code>deg r<sub>1</sub> &lt; deg g</code>。于是</p>" +
            "<p><code>f = f<sub>1</sub> + (a<sub>m</sub>b<sub>n</sub><sup>−1</sup>)x<sup>m−n</sup>g = [q<sub>1</sub> + (a<sub>m</sub>b<sub>n</sub><sup>−1</sup>)x<sup>m−n</sup>]g + r<sub>1</sub></code>，</p>" +
            "<p>取 <code>q = q<sub>1</sub> + (a<sub>m</sub>b<sub>n</sub><sup>−1</sup>)x<sup>m−n</sup></code>、<code>r = r<sub>1</sub></code> 即得。归纳终止因为次数严格递减且非负。</p>" +
            "<p><b>唯一性。</b>设 <code>f = qg + r = q′g + r′</code>，均满足余项条件。则 <code>(q − q′)g = r′ − r</code>。若 <code>q ≠ q′</code>，则左端次数 <code>= deg(q−q′) + deg g ≥ deg g</code>（用次数公式，注意 <code>F[x]</code> 是整环），而右端 <code>r′ − r</code> 的次数 <code>&lt; deg g</code>（两个次数小于 <code>deg g</code> 的多项式之差也如此，或在 <code>r′ = r</code> 时为 0），矛盾。故 <code>q = q′</code>，进而 <code>r = r′</code>。</p>" +
            "<p><b>余数定理。</b>对 <code>g = x − a</code> 做除法：<code>f = q·(x−a) + r</code>，<code>deg r &lt; 1</code>，故 <code>r</code> 是常数。代入 <code>x = a</code>（求值是环同态，故保运算）：<code>f(a) = q(a)(a − a) + r = r</code>。</p>" +
            "<p><b>因式定理。</b>由余数定理，<code>(x−a) | f ⟺ r = 0 ⟺ f(a) = 0</code>。∎</p>",
          note:
            "<b>唯一性证明里用到了「F[x] 是整环」这一事实（次数公式需要无零因子），这解释了为什么带余除法在一般环上不成立</b>：在 <code>ℤ/6ℤ[x]</code> 中，<code>f = [2]x² + [1]</code> 除以 <code>g = [3]x</code> 就无法做（<code>[3]</code> 不可逆，无法消去首项）。<b>因式定理是「找根」与「分解因式」之间的桥</b>：本小节后面用它证明「<code>n</code> 次多项式至多 <code>n</code> 个根」，进而在域论中用「<code>p(x)</code> 不可约 <code>⟺ p</code> 无根（当 <code>deg p ≤ 3</code>）」。<b>另一个重要推论</b>：域上 <code>f</code> 有根 <code>a</code> ⟺ <code>f</code> 有 <code>(x−a)</code> 这个一次因子，故「不可约」对次数 ≥ 2 的多项式意味着「无根」在第 2、3 次时是等价的，第 4 次以上则不然（<code>x<sup>4</sup>+1</code> 在 <code>ℝ</code> 上无根但可约）。"
        },
        {
          kind: "thm",
          t: "F[x] 中的整除理论：Euclid 算法与 Bézout 等式",
          st:
            "<p>设 <code>F</code> 是域，<code>f, g ∈ F[x]</code> 不全为零。</p>" +
            "<p>(i) 存在唯一的<b>首一</b>多项式 <code>d ∈ F[x]</code> 使 <code>(d) = (f) + (g) = { af + bg : a, b ∈ F[x] }</code>。此时称 <code>d</code> 为 <code>f, g</code> 的<b>最大公因式</b>，记 <code>d = gcd(f,g)</code>；</p>" +
            "<p>(ii) <b>Bézout 等式</b>：存在 <code>a, b ∈ F[x]</code> 使 <code>af + bg = gcd(f,g)</code>；</p>" +
            "<p>(iii) <code>gcd(f,g) = 1 ⟹ ∃a,b, af + bg = 1</code>（互素的 Bézout 形式）。</p>",
          pf:
            "<p><b>(i) 存在性。</b>集合 <code>I = (f) + (g)</code> 是非零理想（含 <code>f, g</code> 之一非零）。设 <code>d</code> 是 <code>I</code> 中<b>次数最小</b>的非零多项式（次数是非负整数集合，由良序原理有最小元）。断言 <code>I = (d)</code>：</p>" +
            "<p><code>⊇</code> 显然（<code>d ∈ I</code>，<code>I</code> 吸收）。<code>⊆</code>：取 <code>h ∈ I</code>，做带余除法 <code>h = qd + r</code>，<code>deg r &lt; deg d</code>。则 <code>r = h − qd ∈ I</code>（<code>h ∈ I</code>，<code>qd ∈ (d) ⊆ I</code>）。由 <code>d</code> 的最小性，<code>r = 0</code>，即 <code>h ∈ (d)</code>。故 <code>I ⊆ (d)</code>，<code>I = (d)</code>。</p>" +
            "<p>把 <code>d</code> 首一化（除以首项系数，<code>F</code> 是域故合法）后仍生成同一理想。</p>" +
            "<p><b>(i) 唯一性。</b>设 <code>d, d′</code> 都首一且 <code>(d) = (d′) = I</code>。则 <code>d ∈ (d′)</code>，即 <code>d = ud′</code>；<code>d′ ∈ (d)</code>，即 <code>d′ = vd</code>。于是 <code>d = uv d</code>。因 <code>d ≠ 0</code> 且 <code>F[x]</code> 是整环，消去得 <code>uv = 1</code>，即 <code>u, v</code> 是单位，从而都是非零常数（由次数公式 (iii)：单位即常数）。又 <code>d, d′</code> 都首一，即首项系数都为 1，故 <code>u = 1</code>，<code>d = d′</code>。</p>" +
            "<p><b>(ii)</b> 由 <code>d ∈ I = (f) + (g)</code> 与 <code>(f) = { af }</code>、<code>(g) = { bg }</code> 的定义，存在 <code>a, b ∈ F[x]</code> 使 <code>d = af + bg</code>。</p>" +
            "<p><b>(iii)</b> 取 <code>d = 1</code> 即 (ii)。∎</p>",
          note:
            "<b>这条定理把 <code>F[x]</code> 归入「主理想整环（PID）」</b>：与 <code>ℤ</code> 一样，每个理想都是主理想，从而有 Euclid 算法、Bézout 等式、唯一分解——<b>整数与多项式的算术同构性正是「初等数论」与「多项式理论」两门课那么多平行结论的原因</b>。请注意证明中的关键工具：<b>良序原理 + 带余除法</b>，与第一节证「<code>ℤ</code> 的子群都是 <code>nℤ</code>」的手法一模一样。<b>唯一性里「首一化」是必要的</b>：<code>2x + 2</code> 与 <code>x + 1</code> 生成同一理想但不等，只有首一化才唯一。"
        },
        {
          kind: "def",
          t: "不可约多项式与可约性",
          d:
            "<p>设 <code>F</code> 是域，<code>f ∈ F[x]</code>，<code>deg f ≥ 1</code>。<code>f</code> 称为<b>不可约</b>（irreducible，在 <code>F</code> 上），若不存在 <code>g, h ∈ F[x]</code> 满足</p>" +
            "<p><code>f = gh</code>，且 <code>deg g &lt; deg f</code>，<code>deg h &lt; deg f</code>（即 <code>g, h</code> 都不是单位）。</p>" +
            "<p>否则称 <code>f</code> <b>可约</b>。<b>注意</b>：不可约性是<b>相对于域 <code>F</code></b> 的：<code>x² − 2</code> 在 <code>ℚ</code> 上不可约，在 <code>ℝ</code> 上可约（<code>= (x−√2)(x+√2)</code>）。</p>" +
            "<p>不可约多项式在 <code>F[x]</code> 中的角色与素数在 <code>ℤ</code> 中的角色完全相同：它们是<b>乘法原子</b>，可用来做唯一分解（<code>F[x]</code> 是唯一分解整环）。</p>",
          note:
            "<b>两个陷阱</b>：(1) 常数多项式（<code>deg = 0</code>）不是「不可约」也不是「可约」，因为定义要求 <code>deg ≥ 1</code>——常数是单位或零，两个都不是；(2) 「无根」与「不可约」只有在小次数时等价：<b><code>deg f = 2</code> 或 <code>3</code> 时，<code>f</code> 可约 <code>⟺ f</code> 有根</b>（因为可约必有一个一次因子），而 <code>deg f ≥ 4</code> 时未必（<code>(x²+1)(x²+2)</code> 在 <code>ℚ</code> 上无根但可约）。<b>判断不可约没有万能算法，但有若干判别法</b>：有理根定理（判可约）、模 p 判别法、Eisenstein 判别法（下面），以及更深的 Perron 判别法、Hensel 引理等。"
        },
        {
          kind: "thm",
          t: "小次数与有理根的判别：整数根定理",
          st:
            "<p>(i) 设 <code>f ∈ F[x]</code>，<code>deg f = 2</code> 或 <code>3</code>。则 <code>f</code> 可约 <code>⟺ f</code> 在 <code>F</code> 中有根。（一般地，<code>deg f ≥ 4</code> 时该结论不成立。）</p>" +
            "<p>(ii) <b>有理根定理</b>：设 <code>f(x) = a<sub>n</sub>x<sup>n</sup> + ⋯ + a<sub>0</sub> ∈ ℤ[x]</code>，<code>a<sub>n</sub> ≠ 0</code>，<code>a<sub>0</sub> ≠ 0</code>。若 <code>p/q</code>（<code>gcd(p,q) = 1</code>）是 <code>f</code> 的有理根，则 <code>p | a<sub>0</sub></code> 且 <code>q | a<sub>n</sub></code>。</p>" +
            "<p>(iii) 特别地，首一整系数多项式的有理根必为整数，且整除常数项。</p>",
          pf:
            "<p><b>(i)</b> (⇒) 若 <code>f = gh</code> 可约且 <code>deg f ≤ 3</code>，则 <code>deg g + deg h = deg f ≤ 3</code>，而 <code>deg g, deg h ≥ 1</code>（都不是单位；也不是零），故必有 <code>deg g = 1</code> 或 <code>deg h = 1</code>。设 <code>deg g = 1</code>，写 <code>g = ax + b</code>（<code>a ≠ 0</code>），则 <code>−b/a</code> 是 <code>g</code> 的根，从而也是 <code>f</code> 的根。</p>" +
            "<p>(⇐) 由因式定理，有根 <code>α</code> 则 <code>(x − α) | f</code>，且 <code>deg(x−α) = 1 &lt; deg f</code>，故可约。</p>" +
            "<p><b>(ii)</b> 设 <code>f(p/q) = 0</code>，即 <code>a<sub>n</sub>p<sup>n</sup>/q<sup>n</sup> + a<sub>n−1</sub>p<sup>n−1</sup>/q<sup>n−1</sup> + ⋯ + a<sub>0</sub> = 0</code>。两边乘 <code>q<sup>n</sup></code>：</p>" +
            "<p><code>a<sub>n</sub>p<sup>n</sup> + a<sub>n−1</sub>p<sup>n−1</sup>q + ⋯ + a<sub>1</sub>pq<sup>n−1</sup> + a<sub>0</sub>q<sup>n</sup> = 0</code>。</p>" +
            "<p>移项把含 <code>a<sub>0</sub>q<sup>n</sup></code> 的项单独移出：<code>a<sub>0</sub>q<sup>n</sup> = −p(a<sub>n</sub>p<sup>n−1</sup> + a<sub>n−1</sub>p<sup>n−2</sup>q + ⋯ + a<sub>1</sub>q<sup>n−1</sup>)</code>。故 <code>p | a<sub>0</sub>q<sup>n</sup></code>。因 <code>gcd(p,q) = 1</code>，有 <code>gcd(p, q<sup>n</sup>) = 1</code>，故 <code>p | a<sub>0</sub></code>。</p>" +
            "<p>对称地，把含 <code>a<sub>n</sub>p<sup>n</sup></code> 的项单独移出：<code>a<sub>n</sub>p<sup>n</sup> = −q(a<sub>n−1</sub>p<sup>n−1</sup> + ⋯ + a<sub>0</sub>q<sup>n−1</sup>)</code>，故 <code>q | a<sub>n</sub>p<sup>n</sup></code>；由 <code>gcd(q, p<sup>n</sup>) = 1</code> 得 <code>q | a<sub>n</sub></code>。</p>" +
            "<p><b>(iii)</b> 若 <code>a<sub>n</sub> = 1</code>，则 <code>q | 1</code>，故 <code>q = ±1</code>，<code>p/q = ±p ∈ ℤ</code>，且 <code>p | a<sub>0</sub></code>。∎</p>",
          note:
            "(ii) 证明的<b>关键手法</b>：「把目标项单独移到等式一侧」，从而把「<code>f(p/q) = 0</code>」变成「<code>p</code> 整除某个数」的纯数论陈述。<b>这条引理是判断 <code>ℚ</code> 上可约性的第一道筛子</b>：例如 <code>f(x) = 2x³ − 5x² + 3x − 1</code> 的有理根只可能是 <code>±1, ±1/2</code>，逐个代入即可判定无有理根，从而（由 (i)）在 <code>ℚ</code> 上不可约。<b>注意 (i) 的反向在 <code>deg ≥ 4</code> 失效</b>：<code>(x²+1)(x²+2) = x<sup>4</sup>+3x²+2</code> 在 <code>ℚ</code> 上无有理根但可约——这个反例在习题中常被用来试探是否真的理解了定义。"
        },
        {
          kind: "thm",
          t: "Eisenstein 判别法",
          st:
            "<p>设 <code>f(x) = a<sub>n</sub>x<sup>n</sup> + a<sub>n−1</sub>x<sup>n−1</sup> + ⋯ + a<sub>0</sub> ∈ ℤ[x]</code>，<code>n ≥ 1</code>。若存在素数 <code>p</code> 使</p>" +
            "<p>(E1) <code>p ∤ a<sub>n</sub></code>；(E2) <code>p | a<sub>i</sub></code> 对一切 <code>0 ≤ i ≤ n−1</code>；(E3) <code>p² ∤ a<sub>0</sub></code>，</p>" +
            "<p>则 <code>f</code> 在 <code>ℚ[x]</code> 中不可约（等价地，在 <code>ℤ[x]</code> 中不能分解为两个若干次多项式的乘积）。</p>",
          pf:
            "<p><b>反证法。</b>设 <code>f = gh</code> 在 <code>ℚ[x]</code> 中可分解，<code>deg g, deg h ≥ 1</code>。<b>第一步：可设 <code>g, h ∈ ℤ[x]</code>（Gauss 引理）。</b>要点：<code>f ∈ ℤ[x]</code> 本原（系数无公因子 <code>&gt; 1</code>，这由 (E1)(E2) 得），故若 <code>f</code> 在 <code>ℚ[x]</code> 可约则必在 <code>ℤ[x]</code> 可约。</p>" +
            "<p><b>第二步：模 p 归约。</b>记 <code>Z<sub>p</sub> : ℤ[x] → 𝔽<sub>p</sub>[x]</code>，<code>Z<sub>p</sub>(∑ c<sub>i</sub>x<sup>i</sup>) = ∑ [c<sub>i</sub>]x<sup>i</sup></code>（系数模 <code>p</code>）。它是环同态。由 <code>f = gh</code> 得</p>" +
            "<p><code>f̄ := Z<sub>p</sub>(f) = Z<sub>p</sub>(g)·Z<sub>p</sub>(h) =: ḡ · h̄</code>。</p>" +
            "<p>由 (E2)，<code>f̄</code> 除首项外的系数全为 <code>[0]</code>，即</p>" +
            "<p><code>f̄ = [a<sub>n</sub>]x<sup>n</sup></code>，其中 <code>[a<sub>n</sub>] ≠ [0]</code>（由 (E1)）。</p>" +
            "<p><b>第三步：推出次数分布。</b>在 <code>𝔽<sub>p</sub>[x]</code>（整环）中用次数公式：</p>" +
            "<p><code>deg ḡ + deg h̄ = deg f̄ = n</code>。</p>" +
            "<p>又 <code>deg ḡ ≤ deg g</code>、<code>deg h̄ ≤ deg h</code>（模约简可能降次或使多项式变为零）。</p>" +
            "<p>断言 <code>ḡ</code> 与 <code>h̄</code> 都是<b>单项式</b>。若 <code>ḡ ≠ 0</code> 且 <code>h̄ ≠ 0</code>，则 <code>n = deg ḡ + deg h̄</code>；若 <code>ḡ</code> 或 <code>h̄</code> 为零，则 <code>f̄ = 0</code>，与 <code>f̄ = [a<sub>n</sub>]x<sup>n</sup> ≠ 0</code> 矛盾；若两者非零而其中一个是「含低次项」的多项式，则乘积 <code>ḡh̄</code> 含低次项（因 <code>𝔽<sub>p</sub>[x]</code> 是整环，最低次项系数非零），与 <code>f̄</code> 只有一项矛盾。故两者都只有首项，即</p>" +
            "<p><code>ḡ = [b<sub>r</sub>]x<sup>r</sup></code>、<code>h̄ = [c<sub>s</sub>]x<sup>s</sup></code>，<code>r = deg g</code>、<code>s = deg h</code>，<code>r + s = n</code>，<code>r, s ≥ 1</code>。</p>" +
            "<p><b>第四步：常数项矛盾。</b>由 <code>f = gh</code> 的常数项：<code>a<sub>0</sub> = g(0)h(0)</code>。而 <code>ḡ = [b<sub>r</sub>]x<sup>r</sup></code> 表明 <code>g</code> 的常数项被 <code>p</code> 整除（因 <code>r ≥ 1</code> 时 <code>g</code> 的常数项 <code>g(0)</code> 是 <code>ḡ(0) = [0]</code> 的原像，即 <code>p | g(0)</code>），同理 <code>p | h(0)</code>。于是 <code>p² | g(0)h(0) = a<sub>0</sub></code>，与 (E3) 矛盾。</p>" +
            "<p>故 <code>f</code> 不可约。∎</p>",
          note:
            "<b>Eisenstein 判别法是「用模 p 的信息判断 ℚ 上不可约」的最简工具</b>，条件是充分的，不是必要的：<code>x² + 1</code> 在 <code>ℚ</code> 上不可约，但不存在同时满足 (E1)(E2)(E3) 的素数 <code>p</code>（取 <code>p = 2</code>：<code>2 | 1</code> 不成立；取任何 <code>p</code> 都不行）。<b>它的标准应用是「分圆多项式」</b>：<code>Φ<sub>p</sub>(x) = (x<sup>p</sup>−1)/(x−1) = x<sup>p−1</sup> + ⋯ + x + 1</code> 本身不满足 Eisenstein，但把 <code>x</code> 换成 <code>x + 1</code> 再用 <code>p</code> 判别即得不可约——这是「变量平移」技巧的经典运用。<b>另一个要记住的操作</b>：Eisenstein 可以配合「<code>f(x)</code> 不可约 ⟺ <code>f(x + c)</code> 不可约」（<code>ℚ[x]</code> 的自同构 <code>x ↦ x + c</code> 保持不可约性）。"
        },
        {
          kind: "thm",
          t: "商环造根：F[x]/(p(x)) 是域，且包含 p 的根",
          st:
            "<p>设 <code>F</code> 是域，<code>p(x) ∈ F[x]</code> 不可约，<code>I = (p(x))</code>。</p>" +
            "<p>(i) <code>I</code> 是 <code>F[x]</code> 的极大理想；</p>" +
            "<p>(ii) <code>K := F[x]/(p(x))</code> 是域；</p>" +
            "<p>(iii) 映射 <code>ι : F → K</code>，<code>ι(a) = a + I</code> 是<b>单</b>同态，故可把 <code>F</code> 视为 <code>K</code> 的子域；</p>" +
            "<p>(iv) 记 <code>α = x + I ∈ K</code>，则 <code>p(α) = 0</code>，即 <code>p</code> 在 <code>K</code> 中有根；</p>" +
            "<p>(v) <code>K</code> 的元素可唯一写成 <code>c<sub>0</sub> + c<sub>1</sub>α + ⋯ + c<sub>n−1</sub>α<sup>n−1</sup></code>（<code>c<sub>i</sub> ∈ F</code>，<code>n = deg p</code>），故 <code>[K : F] := dim<sub>F</sub>K = n</code>。</p>",
          pf:
            "<p><b>(i)</b> 设 <code>J</code> 是理想且 <code>(p) ⊊ J ⊆ F[x]</code>。因 <code>F[x]</code> 是 PID，<code>J = (q)</code> 对某 <code>q</code>。<code>(p) ⊊ (q)</code> 意味着 <code>q | p</code> 且 <code>p ∤ q</code>（用「<code>(a) ⊆ (b) ⟺ b | a</code>」）。因 <code>p</code> 不可约，<code>p</code> 的因子只有单位与 <code>p</code> 的相伴元；<code>q | p</code> 且 <code>q</code> 不与之相伴，故 <code>q</code> 是单位，<code>(q) = F[x]</code>。故不存在真理想严格包含 <code>(p)</code>，即 <code>(p)</code> 极大。</p>" +
            "<p><b>(ii)</b> 由上一子节「<code>I</code> 极大 <code>⟺ R/I</code> 是域」即得。</p>" +
            "<p><b>(iii)</b> <code>ι</code> 是环同态（是复合 <code>F ↪ F[x] → F[x]/I</code>）。<code>ker ι = { a ∈ F : a + I = I } = { a ∈ F : a ∈ (p) }</code>。若 <code>a ≠ 0</code> 且 <code>a ∈ (p)</code>，则 <code>p | a</code>，但 <code>deg p ≥ 1 &gt; 0 = deg a</code>，而整除要求 <code>deg p ≤ deg a</code>，矛盾。故 <code>ker ι = {0}</code>，<code>ι</code> 单射。</p>" +
            "<p><b>(iv)</b> 记 <code>p(x) = ∑ a<sub>i</sub>x<sup>i</sup></code>。在 <code>K</code> 中计算（注意 <code>x + I = α</code>，且 <code>K</code> 中的运算由 <code>F[x]</code> 的运算诱导）：</p>" +
            "<p><code>p(α) = ∑ (a<sub>i</sub> + I)·α<sup>i</sup> = ∑ (a<sub>i</sub> + I)(x + I)<sup>i</sup> = (∑ a<sub>i</sub>x<sup>i</sup>) + I = p(x) + I = I = 0<sub>K</sub></code>。</p>" +
            "<p>（第三、四步用了「商环运算与 <code>F[x]</code> 运算相容」，最后用了 <code>p(x) ∈ I</code>。）故 <code>α</code> 是 <code>p</code> 在 <code>K</code> 中的根。</p>" +
            "<p><b>(v)</b> 任取 <code>f ∈ F[x]</code>，做带余除法 <code>f = qp + r</code>，<code>deg r &lt; n</code>（或 <code>r = 0</code>）。则 <code>f + I = r + I</code>（因 <code>qp ∈ I</code>），故 <code>K</code> 中每个元素都可由次数 <code>&lt; n</code> 的多项式代表，即形如 <code>c<sub>0</sub>+c<sub>1</sub>α+⋯+c<sub>n−1</sub>α<sup>n−1</sup></code>。唯一性：若 <code>r − r′ ∈ I</code> 且 <code>deg(r−r′) &lt; n</code>，则 <code>p | (r − r′)</code>；而 <code>deg p = n &gt; deg(r−r′)</code>，故只能 <code>r − r′ = 0</code>，即 <code>r = r′</code>。故表示唯一，<code>K</code> 作为 <code>F</code>-向量空间以 <code>{1, α, …, α<sup>n−1</sup>}</code> 为基，<code>dim<sub>F</sub>K = n</code>。</p>" +
            "<p>顺带得到 <code>|K| = |F|<sup>n</sup></code>（<code>F</code> 有限时）。∎</p>",
          note:
            "<b>这是全小节的最高点，也是「抽象构造」最漂亮的一次展示。</b>它的哲学含义是：<b>「<code>x² = −1</code> 无解」这种困难可以通过「构造更大的环」来解决，而不需要「假设一个 i 存在」。</b>复数 <code>ℂ ≅ ℝ[x]/(x²+1)</code>，其中 <code>α = x + (x²+1)</code> 就是 <code>i</code>，而 <code>ℂ</code> 的元素 <code>a + bα</code> 就是 <code>a + bi</code>——(v) 的「唯一表示」正是复数的标准形式！同理 <code>ℚ[x]/(x²−2) ≅ ℚ(√2)</code>、<code>𝔽<sub>2</sub>[x]/(x²+x+1) ≅ 𝔽<sub>4</sub></code>（4 元有限域）。<b>(i) 的证明展示了 PID 的好处</b>：把「极大理想」问题化归为「整除 + 不可约」，这是 <code>ℤ</code> 中「<code>(p)</code> 极大 ⟺ <code>p</code> 素数」的平行结论。"
        },
        {
          kind: "prop",
          t: "域扩张、代数元与次数公式 [K:F]",
          st:
            "<p>设 <code>F ⊆ K</code> 是域扩张（即 <code>F</code> 是 <code>K</code> 的子域，<code>K</code> 是 <code>F</code>-向量空间）。记 <code>[K : F] := dim<sub>F</sub>K</code>，称为<b>扩张次数</b>；<code>[K:F] &lt; ∞</code> 时称<b>有限扩张</b>。</p>" +
            "<p>(i) <b>次数公式（塔定理）</b>：若 <code>F ⊆ L ⊆ K</code>，则 <code>[K : F] = [K : L]·[L : F]</code>；</p>" +
            "<p>(ii) 设 <code>α ∈ K</code>。称 <code>α</code> 在 <code>F</code> 上<b>代数</b>，若存在非零 <code>f ∈ F[x]</code> 使 <code>f(α) = 0</code>；否则称<b>超越</b>；</p>" +
            "<p>(iii) 若 <code>α</code> 代数，则 <code>α</code> 的<b>极小多项式</b> <code>m<sub>α</sub>(x)</code>（首一、<code>F</code> 上不可约、以 <code>α</code> 为根的最小次数多项式）唯一，且</p>" +
            "<p><code>F(α) := { g(α)/h(α) : g, h ∈ F[x], h(α) ≠ 0 } = { g(α) : deg g &lt; deg m<sub>α</sub> } ≅ F[x]/(m<sub>α</sub>)</code>，<code>[F(α) : F] = deg m<sub>α</sub></code>；</p>" +
            "<p>(iv) <code>α</code> 代数 <code>⟹ F(α) = F[α] := { g(α) : g ∈ F[x] }</code>（无需做除法）。</p>",
          pf:
            "<p><b>(i)</b> 设 <code>{ u<sub>1</sub>, …, u<sub>m</sub> }</code> 是 <code>L</code> 作为 <code>F</code>-空间的基（<code>m = [L:F]</code>），<code>{ v<sub>1</sub>, …, v<sub>n</sub> }</code> 是 <code>K</code> 作为 <code>L</code>-空间的基（<code>n = [K:L]</code>）。断言 <code>{ u<sub>i</sub>v<sub>j</sub> : 1 ≤ i ≤ m, 1 ≤ j ≤ n }</code> 是 <code>K</code> 作为 <code>F</code>-空间的基。</p>" +
            "<p><b>张成：</b>取 <code>k ∈ K</code>，写 <code>k = ∑<sub>j</sub> λ<sub>j</sub>v<sub>j</sub></code>（<code>λ<sub>j</sub> ∈ L</code>）；再把 <code>λ<sub>j</sub> = ∑<sub>i</sub> μ<sub>ij</sub>u<sub>i</sub></code>（<code>μ<sub>ij</sub> ∈ F</code>）代入，得 <code>k = ∑<sub>i,j</sub> μ<sub>ij</sub>(u<sub>i</sub>v<sub>j</sub>)</code>。</p>" +
            "<p><b>线性无关：</b>设 <code>∑<sub>i,j</sub> μ<sub>ij</sub>u<sub>i</sub>v<sub>j</sub> = 0</code>。按 <code>j</code> 归并：<code>∑<sub>j</sub> (∑<sub>i</sub> μ<sub>ij</sub>u<sub>i</sub>) v<sub>j</sub> = 0</code>。括号内元素属于 <code>L</code>，而 <code>{v<sub>j</sub>}</code> 在 <code>L</code> 上线性无关，故 <code>∑<sub>i</sub> μ<sub>ij</sub>u<sub>i</sub> = 0</code> 对每个 <code>j</code>。再由 <code>{u<sub>i</sub>}</code> 在 <code>F</code> 上线性无关得 <code>μ<sub>ij</sub> = 0</code>。故线性无关。</p>" +
            "<p>于是 <code>[K:F] = mn = [K:L][L:F]</code>。</p>" +
            "<p><b>(iii)</b> 考虑环同态 <code>ev<sub>α</sub> : F[x] → K</code>，<code>ev<sub>α</sub>(g) = g(α)</code>。<code>ker ev<sub>α</sub></code> 是 <code>F[x]</code> 的理想；因 <code>α</code> 代数，核非零，故 <code>ker ev<sub>α</sub> = (m)</code> 对某非零 <code>m</code>（PID）。取 <code>m</code> 首一即得极小多项式。<b>不可约性</b>：若 <code>m = gh</code>（<code>deg g, deg h &lt; deg m</code>），则 <code>0 = m(α) = g(α)h(α)</code>；因 <code>K</code> 是域（无零因子），<code>g(α) = 0</code> 或 <code>h(α) = 0</code>；这与 <code>m</code> 的最小次数矛盾。故 <code>m</code> 不可约。<b>唯一性</b>：两个首一极小多项式互整除，由次数与首一性相等（同 <code>gcd</code> 唯一性的论证）。<b>次数</b>：由上一子节 (v)，<code>F[x]/(m) ≅ im ev<sub>α</sub></code>，且 <code>[im ev<sub>α</sub> : F] = deg m</code>；又 <code>im ev<sub>α</sub> = F[α]</code> 是域（<code>(m)</code> 极大，商环是域，而 <code>im ev<sub>α</sub> ≅ F[x]/(m)</code>），故 <code>F[α]</code> 是含 <code>F</code> 与 <code>α</code> 的域，即 <code>F(α) = F[α]</code>，这就同时给出了 (iv)。</p>" +
            "<p><b>(iv)</b> 已含在 (iii) 的末段：<code>F[α] ≅ F[x]/(m<sub>α</sub>)</code> 是域，故每个非零 <code>h(α) ≠ 0</code> 在 <code>F[α]</code> 中可逆，<code>F(α) = F[α]</code>。∎</p>",
          note:
            "<b>(iv) 是一个「意外的好消息」</b>：一般地「由 <code>α</code> 生成的有理函数域 <code>F(α)</code>」比「由 <code>α</code> 生成的多项式环 <code>F[α]</code>」大（例如 <code>ℚ(π) ⊋ ℚ[π]</code>，因为 <code>π</code> 超越），但<b>当 <code>α</code> 代数时两者相等</b>——因为 <code>m<sub>α</sub></code> 不可约使 <code>(m<sub>α</sub>)</code> 极大，商环是域，故 <code>F[α]</code> 自身就有除法。这是抽象代数里「域性来自极大性」的又一个体现。<b>(i) 的塔定理是不变量论的基本工具</b>：它把「有限扩张的次数」变成一个可分层的乘性量，从而「<code>[K:F]</code> 的素因子」给出了扩张的粗结构信息，这与 Lagrange 定理把群阶分解为子群阶之积是同一个思想（<b>群论与域论平行得惊人，这个平行在 Galois 理论中被形式化为「Galois 对应」</b>）。"
        },
        {
          kind: "ex",
          t: "例：ℚ(√2) 的构造、ℂ ≅ ℝ[x]/(x²+1) 与 𝔽₄",
          q:
            "<p>(1) 证明 <code>x² − 2</code> 在 <code>ℚ</code> 上不可约，从而 <code>K = ℚ[x]/(x²−2)</code> 是域，<code>[K:ℚ] = 2</code>，并说明 <code>K ≅ ℚ(√2)</code>。</p>" +
            "<p>(2) 证明 <code>ℂ ≅ ℝ[x]/(x²+1)</code>，并明确指出「虚单位 <code>i</code>」对应哪个元素。</p>" +
            "<p>(3) 构造 4 元有限域 <code>𝔽<sub>4</sub> ≅ 𝔽<sub>2</sub>[x]/(x²+x+1)</code>，写出乘法表，并指出其乘法单位群是 3 阶循环群。</p>" +
            "<p>(4) 求 <code>[ℚ(√2, √3) : ℚ]</code>，并说明 <code>ℚ(√2, √3) = ℚ(√2 + √3)</code>（本原元）。</p>",
          a:
            "<p><b>(1)</b> <code>x² − 2</code> 的有理根只可能是 <code>±1, ±2</code>（有理根定理，<code>a<sub>n</sub> = 1</code>，<code>a<sub>0</sub> = −2</code>）。代入：<code>1 − 2 = −1 ≠ 0</code>，<code>4 − 2 = 2 ≠ 0</code>，故无有理根；<code>deg = 2</code> 且无根，由「次数 2 无根 ⟺ 不可约」得不可约。由商环造根定理，<code>K = ℚ[x]/(x²−2)</code> 是域，<code>[K:ℚ] = 2</code>，<code>K</code> 中元素唯一写成 <code>a + bα</code>（<code>a,b ∈ ℚ</code>，<code>α = x + (x²−2)</code>），且 <code>α² = 2</code>。</p>" +
            "<p>同构 <code>φ : K → ℚ(√2)</code> 由 <code>φ(a + bα) = a + b√2</code> 给出。它是环同态：<code>φ((a+bα)(c+dα)) = φ(ac + (ad+bc)α + bdα²) = ac + (ad+bc)√2 + 2bd = (a+b√2)(c+d√2)</code>。双射显然（两个 <code>ℚ</code>-空间都以 <code>{1, α}</code>（或 <code>{1,√2}</code>）为基）。故 <code>K ≅ ℚ(√2)</code>。<b>注意这个同构的哲学含义</b>：<code>K</code> 中没有「<code>√2</code>」这个东西，只有陪集 <code>α</code>；是「同构」把抽象陪集识别成了熟悉的实数 <code>√2</code>（实数的 <code>√2</code> 存在性由实数的完备性保证）。</p>" +
            "<p><b>(2)</b> <code>x²+1</code> 的有理根只可能是 <code>±1</code>，代入得 <code>2 ≠ 0</code>，无根，<code>deg = 2</code>，故在 <code>ℚ</code> 上不可约，从而在 <code>ℝ</code> 上也不可约（<code>ℝ ⊇ ℚ</code>，无实根）。由商环造根定理 <code>ℝ[x]/(x²+1)</code> 是域，<code>[ℝ(x²+1) : ℝ] = 2</code>。同构 <code>ψ : ℝ[x]/(x²+1) → ℂ</code> 由 <code>ψ(a + bα) = a + bi</code> 给出，其中 <code>α = x + (x²+1)</code>，<b>即 <code>i = x + (x²+1)</code></b>。验证：<code>α² + 1 = 0</code>，即 <code>α² = −1</code>，正是 <code>i</code> 的定义性质。故 <code>ℂ ≅ ℝ[x]/(x²+1)</code>。</p>" +
            "<p><b>关键结论：复数的存在性不需要「假设」，它是实数域上不可约多项式的商环的必然产物。</b></p>" +
            "<p><b>(3)</b> <code>x²+x+1</code> 在 <code>𝔽<sub>2</sub></code> 上：<code>x = 0</code> 时值为 <code>1 ≠ 0</code>；<code>x = 1</code> 时值为 <code>1+1+1 = 1 ≠ 0</code>。故无根，<code>deg = 2</code>，不可约。令 <code>β = x + (x²+x+1)</code>，则 <code>β² + β + 1 = 0</code>，即 <code>β² = β + 1</code>（<code>𝔽<sub>2</sub></code> 中 <code>−1 = 1</code>）。元素为 <code>{0, 1, β, β+1}</code>（<code>a + bβ</code>，<code>a,b ∈ 𝔽<sub>2</sub></code>），共 4 个。</p>" +
            "<p>乘法表（只列非零元的积，注意 <code>β² = β+1</code>，<code>β³ = β·β² = β(β+1) = β² + β = (β+1) + β = 1</code>）：</p>" +
            "<ul><li><code>1·x = x</code> 对一切 <code>x</code>；</li>" +
            "<li><code>β·β = β+1</code>；<code>β·(β+1) = β² + β = (β+1) + β = 1</code>；</li>" +
            "<li><code>(β+1)(β+1) = β² + 1 = (β+1) + 1 = β</code>。</li></ul>" +
            "<p>故 <code>β³ = 1</code>，<code>ord(β) = 3</code>，乘法单位群 <code>𝔽<sub>4</sub><sup>×</sup> = {1, β, β+1}</code> 是 3 阶循环群（生成元 <code>β</code>）。这与「有限域乘法群必循环」（<code>𝔽<sub>q</sub><sup>×</sup> ≅ ℤ/(q−1)ℤ</code>）这条定理一致：<code>q − 1 = 3</code>。</p>" +
            "<p><b>(4)</b> 先求 <code>[ℚ(√2, √3) : ℚ]</code>。<code>[ℚ(√2) : ℚ] = 2</code>。再算 <code>[ℚ(√2,√3) : ℚ(√2)]</code>：<code>√3</code> 在 <code>ℚ(√2)</code> 上满足 <code>x² − 3</code>，若它在 <code>ℚ(√2)</code> 中有根，则 <code>√3 = a + b√2</code>（<code>a,b ∈ ℚ</code>）；平方得 <code>3 = a² + 2b² + 2ab√2</code>。若 <code>ab ≠ 0</code> 则 <code>√2 = (3 − a² − 2b²)/(2ab) ∈ ℚ</code>，矛盾（<code>√2</code> 无理）；若 <code>b = 0</code> 则 <code>√3 = a ∈ ℚ</code>，矛盾；若 <code>a = 0</code> 则 <code>3 = 2b²</code>，即 <code>b² = 3/2</code>，<code>b = ±√(3/2) ∉ ℚ</code>，矛盾。故 <code>x²−3</code> 在 <code>ℚ(√2)</code> 上不可约，<code>[ℚ(√2,√3) : ℚ(√2)] = 2</code>。由塔定理 <code>[ℚ(√2,√3) : ℚ] = 2·2 = 4</code>。</p>" +
            "<p>再证 <code>ℚ(√2+√3) = ℚ(√2,√3)</code>。记 <code>γ = √2+√3</code>。显然 <code>ℚ(γ) ⊆ ℚ(√2,√3)</code>。反向：<code>γ² = 5 + 2√6</code>，故 <code>√6 = (γ²−5)/2 ∈ ℚ(γ)</code>。又 <code>γ·√6 = (√2+√3)√6 = √12 + √18 = 2√3 + 3√2</code>，于是</p>" +
            "<p><code>2√3 + 3√2 − 2(√2+√3) = √2 ∈ ℚ(γ)</code>，即 <code>√2 = γ√6 − 2γ = γ·(γ²−5)/2 − 2γ ∈ ℚ(γ)</code>。进而 <code>√3 = γ − √2 ∈ ℚ(γ)</code>。故 <code>ℚ(√2,√3) ⊆ ℚ(γ)</code>，两者相等。由塔定理 <code>[ℚ(γ):ℚ] = 4</code>，<code>γ</code> 的极小多项式是 <code>x<sup>4</sup> − 10x² + 1</code>（<code>γ² = 5+2√6</code>，(γ²−5)² = 24，即 <code>γ<sup>4</sup> − 10γ² + 25 = 24</code>）。</p>",
          note:
            "(3) 的构造说明<b>「有限域」是完全可以用多项式的商环造出来的</b>，而且 <code>𝔽<sub>4</sub></code> 的存在性不能靠「<code>ℤ/4ℤ</code>」得到（后者不是域，有零因子）——这是「用多项式而不是整数模 n 造域」的第一次必要出场。<b>(4) 的两件事要分开记</b>：(a) 「<code>[ℚ(√2,√3):ℚ] = 4</code>」的证明核心是「证明 <code>√3 ∉ ℚ(√2)</code>」，这需要真实的代数论证，不能直觉判断；(b) 「本原元存在」是有限可分扩张的一般定理（本原元定理），<code>γ = √2+√3</code> 只是最简单的一个实例。"
        },
        {
          kind: "hist",
          t: "从「用根式解方程」到抽象代数：Abel、Galois 与 Rue 的遗产",
          d:
            "<p>二次方程的求根公式早在巴比伦时期（约公元前 1800 年）就已掌握；三次、四次方程的公式在 16 世纪的意大利（del Ferro、Tartaglia、Cardano、Ferrari）被找到。此后三百多年，数学家们试图给五次方程找类似的根式公式，全部失败。</p>" +
            "<p><b>Paolo Ruffini（1799）</b>与 <b>Niels Henrik Abel（1824）</b>证明了五次及以上的<b>一般</b>方程没有根式解。Abel 的工作（以及他关于「Abel 群」「Abel 函数」的贡献）在 26 岁因贫困与肺病去世。</p>" +
            "<p><b>Évariste Galois（1830 前后）</b>给出了完整的判据：一个多项式可用根式解，当且仅当它的<b>Galois 群</b>（根的全部保持有理关系的置换）是<b>可解群</b>。Galois 引入了「正规子群」「可解群」「有限域（Galois 域）」「群」等概念，本小节的第四、五节内容基本都在他的框架内。他的手稿在 1846 年由 Liouville 发表后，逐步重塑了整个代数学。</p>" +
            "<p>「抽象代数」作为一门独立学科的定型则要到 20 世纪：<b>Emmy Noether（1921 年的《Idealtheorie in Ringbereichen》）</b>把理想理论系统化并使「抽象环论」成为主流；<b>Bartel van der Waerden 的《Moderne Algebra》（1930–31）</b>第一次以「公理—结构—同态」的现代样式写成本科教材，本小节的叙述顺序基本沿用它。</p>",
          note:
            "<b>这段历史给出的最重要一课是「抽象不是目的，而是解决具体问题的工具」。</b>群论源于解方程，域论源于造根，理想论源于代数数论（Kummer 处理费马大定理时发明的「理想数」，被 Dedekind 形式化）。<b>L4 进阶层会专门讲 Galois 理论</b>，那时本节的所有工具（正规子群、商群、同态基本定理、域扩张次数、分裂域）会被一次性组织成「Galois 对应」这一优雅的双射，而它正是「五次方程无根式解」的完整证明框架。"
        }
      ]
    }
  ],

  pitfalls: [
    {
      t: "把「是不是群」当集合的性质",
      d:
        "最常见的错误是「<code>ℤ</code> 是群」这类说法。群是「集合 + 运算 + 四条公理」的二元组 <code>(G, ∗)</code>：<code>(ℤ, +)</code> 是群，<code>(ℤ, ×)</code> 不是群（<code>2</code> 无乘法逆）。同一个集合 <code>{0,1,2}</code> 在模 3 加法下是群，在模 3 乘法下不是（<code>[0]</code> 无逆）。<b>写题、说结论时都要带上运算。</b>"
    },
    {
      t: "混淆群的阶与元素的阶",
      d:
        "<code>|G|</code> 是集合的元素个数，<code>ord(a)</code> 是使 <code>a<sup>n</sup> = e</code> 的最小正整数。二者的关系正是 Lagrange 定理：<code>ord(a) | |G|</code>。错误用法举例：「<code>S<sub>3</sub></code> 的阶是 3」——<code>S<sub>3</sub></code> 的阶是 6，其中 3-轮换元素的阶是 3。另一常见误用是以为「<code>|G|</code> 的每个因子都有对应子群」（<code>A<sub>4</sub></code> 无 6 阶子群，Lagrange 逆命题不成立）。"
    },
    {
      t: "把 (ab)⁻¹ 写成 a⁻¹b⁻¹",
      d:
        "正确公式是 <code>(ab)<sup>−1</sup> = b<sup>−1</sup>a<sup>−1</sup></code>（逆序）。在非交换群（如矩阵群、<code>S<sub>n</sub></code>）中这不是小事：<code>(AB)<sup>−1</sup> = B<sup>−1</sup>A<sup>−1</sup> ≠ A<sup>−1</sup>B<sup>−1</sup></code> 一般成立。同理要警惕把 <code>(ab)<sup>n</sup></code> 写成 <code>a<sup>n</sup>b<sup>n</sup></code>——这也只在交换时成立。"
    },
    {
      t: "以为「子群都正规」或「子群都循环 ⇒ 群循环」",
      d:
        "正规性是<b>相对</b>的概念：<code>H ⊴ K</code> 与 <code>H ⊴ G</code>（<code>K ≤ G</code>）是两回事，<code>K ⊴ H ⊴ G</code> 不蕴含 <code>K ⊴ G</code>。另一方面，每个子群都循环<b>不</b>意味着群循环：Klein 四元群 <code>ℤ/2 × ℤ/2</code> 的每个真子群都是 2 阶循环群，但它自身不循环（无非幺元阶为 4）。"
    },
    {
      t: "把子环当作可以作商的对象",
      d:
        "环中「<code>R/S</code> 是环」只在 <code>S</code> 是<b>理想</b>时成立，而不是子环。原因是乘法良定义需要吸收性：<code>(a+x)(b+y) = ab + (ay + xb + xy)</code>，三项都要求落回 <code>S</code>。<b>典型反例</b>：<code>ℤ ⊆ ℚ</code> 是子环（甚至 <code>ℚ</code> 是域），但 <code>ℤ</code> 不是 <code>ℚ</code> 的理想（<code>(1/2)·1 = 1/2 ∉ ℤ</code>），故不能作商。"
    },
    {
      t: "在环中随意使用消去律与「n 次方程至多 n 个根」",
      d:
        "这两个结论都在<b>整环（尤其域）</b>中成立，在有零因子的环中失效。例如 <code>ℤ/8ℤ</code>：<code>[2]·[1] = [2]·[5]</code> 但 <code>[1] ≠ [5]</code>（消去律失败）；<code>x² = [1]</code> 有四个解 <code>[1],[3],[5],[7]</code>。判断时先问：这个环是整环吗？是域吗？"
    },
    {
      t: "把多项式的「不可约」当成绝对属性",
      d:
        "不可约是<b>相对于基域</b>的：<code>x² − 2</code> 在 <code>ℚ</code> 上不可约、在 <code>ℝ</code> 上可约；<code>x² + 1</code> 在 <code>ℝ</code> 上不可约、在 <code>ℂ</code> 上可约。另一常见错误是「无根 ⟺ 不可约」：这只有 <code>deg ≤ 3</code> 时成立，<code>(x²+1)(x²+2)</code> 在 <code>ℚ</code> 上无有理根却可约。"
    },
    {
      t: "以为商环的运算「显然」良定义",
      d:
        "商群、商环、商域里的运算都是<b>用代表元定义</b>的，换代表元是否改变结果需要逐条验证。教科书常见的「直接写 <code>(a+I)(b+I) = ab+I</code> 而不验良定义」是论证漏洞。反过来，良定义性的验证往往会揭示条件的必要性（如正规性、吸收性），是本学科最有信息量的证明之一，不要跳。"
    }
  ],

  next: [
    {
      t: "L1 基础层的初等代数与多项式",
      d: "本节的因式定理、有理根定理、Eisenstein 判别法都在那里有具体的计算训练；若对「多项式除法」「配方求根」还不熟练，先回去补那支，再回来读第六节的抽象版本会顺畅得多。"
    },
    {
      t: "L2 同层的线性代数",
      d: "域扩张的次数 <code>[K:F]</code> 就是「<code>K</code> 作为 <code>F</code>-向量空间的维数」——第六节 (v) 的结论完全是线性代数的语言。矩阵、线性变换、相似标准形那一支提供了域论与表示论共用的工具，建议与本支并行学。"
    },
    {
      t: "L2 同层的初等数论",
      d: "本节的 <code>ℤ/nℤ</code>、Euler 函数 <code>φ(n)</code>、Fermat 小定理、<code>(ℤ/nℤ)<sup>×</sup></code> 的结构都是数论的核心对象。数论中的二次互反律、原根定理会在「单位群的循环性」这一问题上与本节直接交汇。"
    },
    {
      t: "L4 进阶层的 Galois 理论",
      d: "这是本节最自然的延续：把第六节的「域扩张次数 + 造根」与第四节的「正规子群 + 商群」组织成一个双射（Galois 对应），从而把「方程可用根式解」翻译成「Galois 群可解」，一劳永逸地解决五次方程问题。本节所有的工具都是为它准备的。"
    },
    {
      t: "L4 进阶层的环论与交换代数",
      d: "把理想推广到「素理想谱 <code>Spec R</code>」「局部化」「诺特环」「Dedekind 整环」，就进入交换代数；它同时是代数数论（整数环的唯一分解）与代数几何（<code>Spec</code> 作为几何空间）的共同基础。第五节的素理想/极大理想正是这条路的入口。"
    },
    {
      t: "L5 应用层的编码与密码学",
      d: "有限域 <code>𝔽<sub>q</sub></code>、多项式商环、不可约多项式的构造直接用于 Reed-Solomon/ BCH 纠错码与 AES 的 <code>𝔽<sub>256</sub></code>、椭圆曲线密码。这些工程的数学前提就是本节「商环造域」与「有限域乘法群循环」两条定理。"
    }
  ],

  books: [
    {
      a: "David S. Dummit, Richard M. Foote",
      t: "Abstract Algebra",
      y: 2004,
      p: "Wiley（第 3 版；初版 1991）",
      c: "本科抽象代数最常用的教材：群、环、域、Galois 理论、模论、结合代数与表示论入门，习题量极大且质量高。",
      n: "<b>首选参考书</b>。它对本节所有定理都给出完整证明，且每一节后都有「从例子到抽象」的过渡题。第 1–3 章（群）、第 7–9 章（环）、第 13–14 章（域与 Galois）与本小节逐节对应。可重点看它对商群良定义性与同态定理的处理方式（第 3.1–3.3 节）。"
    },
    {
      a: "Michael Artin",
      t: "Algebra",
      y: 2010,
      p: "Pearson（第 2 版；初版 1991）",
      c: "以「对称与线性」为切入点的抽象代数教材，把群论与矩阵群、几何对称紧密绑定，从 <code>M<sub>n</sub></code> 与 <code>GL<sub>n</sub></code> 一路讲到 Galois 理论。",
      n: "若觉得纯公理化的讲法「悬空」，<b>Artin 是最好的解药</b>：他每一章都先摆出具体例子（对称群、矩阵群、<code>SU(2)</code>）再抽象。第 2、6、7、11、13、14 章分别对应本节的半群/群、Lagrange、正规子群与商群、环、域与 Galois。"
    },
    {
      a: "Israel N. Herstein",
      t: "Topics in Algebra",
      y: 1975,
      p: "Wiley（第 2 版；初版 1964）",
      c: "经典老书，群论部分尤其深入（Sylow 定理、置换群、有限单群初步），证明风格简洁有力，习题难度偏高。",
      n: "适合用来<b>加深群论</b>：Herstein 对「<code>A<sub>4</sub></code> 无 6 阶子群」「类方程」「Sylow 定理的完整证明」的写法最为紧凑清晰。若想把本节的第四子节（正规子群与同态）真正吃透，再读它的第 2 章第 5–7 节与第 4 章。"
    },
    {
      a: "Bartel L. van der Waerden",
      t: "Algebra, Vol. I",
      y: 2003,
      p: "Springer（重印自 1930–31 初版《Moderne Algebra》，F. Blum 与 J. B. L. 英译）",
      c: "现代抽象代数的奠基教材，第一次以「公理—结构—同态」体系组织群、环、域、模与域论。",
      n: "读它的意义<b>不在补细节，而在看「结构主义」的原创样式</b>：为什么群与环要用平行方式讲？为什么同态定理要摆在核心？这本 1930 年代的书给出的答案至今没过时。适合作为写作与讲授的范式参考。"
    },
    {
      a: "P. M. Cohn",
      t: "Classic Algebra",
      y: 2000,
      p: "Wiley",
      c: "以「整数 → 多项式 → 环 → 域 → Galois」的历史性主线展开的代数教材，特别重视经典问题（方程解、尺规作图、数论）与现代结构的对应。",
      n: "本小节第六节的「多项式 → 造根 → 域扩张」路线与 Cohn 的叙述几乎一致。若想进一步理解「为什么十九世纪的数学家要造这些概念」，读它的第 3、4、11 章（环、域、方程的可解性）会很有收获。"
    },
    {
      a: "Joseph J. Rotman",
      t: "Advanced Modern Algebra",
      y: 2010,
      p: "AMS（第 2 版；初版 2002）",
      c: "内容覆盖群、环、模、域与 Galois 理论、同调代数的研究生级教材，理论—例子—习题的密度极高。",
      n: "提供本小节所有内容的<b>「下一步」视野</b>：Rotman 会把「正规子群 → 可解群 → 合成列 → Jordan–Hölder」这条线索写完整，也会把理想理论推进到 Dedekind 整环与素理想分解。适合在本节学完后作为进阶阅读。"
    }
  ]

};
})();
