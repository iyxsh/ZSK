/* 数学分支章节 · 离散数学与图论（L2 核心层） */
(function () {
  window.MATH_CHAPTERS = window.MATH_CHAPTERS || {};
  window.MATH_CHAPTERS["discrete"] = {
  tier: "core",
  lead:
    "<p>离散数学（discrete mathematics）研究的是<b>可数、可分、一步步可操作</b>的数学对象：有限集合、关系、图、树、网络、整数的性质、可执行的算法。它与微积分这一「连续数学」的主线形成鲜明对照——微积分关心极限与连续性，离散数学关心<b>计数、存在性与构造</b>。这个区别不是趣味之别，而是用途之别：计算机只能处理有限步、离散符号的操作，因此计算机科学的全部理论基础都建在离散数学上。</p>" +
    "<p>它的第二个特征是<b>证明方法的高度集中</b>。归纳法、反证法、极端原理、构造性证明、计数论证（双计数、双射）、鸽巢原理——这些工具在离散数学里不是「偶尔用到的技巧」，而是<b>主力武器</b>。尤其是<b>归纳法</b>：从「为什么爬到第 n 级台阶一定能到顶」这样一个朴素问题出发，它能被严格地奠基在良序原理上，并推广为结构归纳法与递归定义，从而支撑起图论中几乎所有的树与连通性定理。</p>" +
    "<p>本小节共 <b>6 个子节</b>：前两节是「语言与工具」（集合、关系、函数、归纳法、良序原理），后四节是「对象与定理」（图与连通性、树与生成树、匹配与网络流、平面图与着色）。最后四节之间有明显的递进：<b>图 → 树（无环连通图）→ 匹配与流（图的优化问题）→ 平面图与着色（图的几何约束）</b>，每一层都在前一层的语言上加条件、加目标。</p>" +
    "<p>阅读建议：本小节的定理大多有<b>简短的完整证明</b>，但其中若干条（Cayley 公式、Hall 定理、最大流最小割、五色定理）的证明有真正的技巧，需要亲手推。特别注意贯穿全节的三个母题：<b>(1) 用双计数得到恒等式</b>（握手引理与它的一系列推论）；<b>(2) 用「取极大/极小元」把存在性问题变成构造问题</b>（Kruskal、增广路径、极小反例法）；<b>(3) 用归纳法把无穷命题化为有限步论证</b>（树的性质、Prüfer 编码、五色定理）。掌握这三招，本节的定理大部分可以自己重新证一遍。</p>",

  subs: [
    /* ==================== 1. 集合、关系与函数 ==================== */
    {
      id: "relations",
      t: "集合、关系与函数",
      p:
        "<p>集合论提供了离散数学的「词汇表」。本节不是讲集合论公理（那属于 L4 基础与逻辑的范畴），而是把三件工具打磨到可用：<b>集合运算的代数律</b>、<b>关系的性质与等价关系／偏序</b>、<b>函数的分类与基数</b>。这三件工具在本小节后面无处不用：图就是「二元关系的可视化」，而等价关系则是「把集合分类」这一动作的公理化。</p>" +
        "<p>本节的核心结果是<b>等价关系与划分的一一对应</b>。这条定理看着朴素，实际是一大批构造（商集、模运算、图的连通分量、同余类、陪集）的共同骨架。<b>把它彻底想清楚，后面遇到任何「按某种标准把对象分组」的场合都不会迷路。</b>其次是偏序与 Hasse 图：它是「层次结构」的数学模型，从整除关系到子集包含关系，从任务依赖到图的子树偏序，全都是偏序集。</p>",
      kps: [
        {
          kind: "def",
          t: "集合运算与幂集；集合恒等式",
          d:
            "<p>设 <code>A, B</code> 是集合（都含于某个全集 <code>U</code>）。</p>" +
            "<p><b>并</b> <code>A ∪ B = { x : x ∈ A 或 x ∈ B }</code>；<b>交</b> <code>A ∩ B = { x : x ∈ A 且 x ∈ B }</code>；</p>" +
            "<p><b>差</b> <code>A \\ B = { x : x ∈ A 且 x ∉ B }</code>；<b>补</b> <code>A<sup>c</sup> = U \\ A</code>；</p>" +
            "<p><b>对称差</b> <code>A △ B = (A \\ B) ∪ (B \\ A) = (A ∪ B) \\ (A ∩ B)</code>；</p>" +
            "<p><b>幂集</b> <code>𝓟(A) = { S : S ⊆ A }</code>；<b>笛卡尔积</b> <code>A × B = { (a,b) : a ∈ A, b ∈ B }</code>。</p>" +
            "<p>基本恒等式：<b>分配律</b> <code>A ∩ (B ∪ C) = (A∩B) ∪ (A∩C)</code>，<code>A ∪ (B ∩ C) = (A∪B) ∩ (A∪C)</code>；<b>De Morgan</b> <code>(A ∪ B)<sup>c</sup> = A<sup>c</sup> ∩ B<sup>c</sup></code>，<code>(A ∩ B)<sup>c</sup> = A<sup>c</sup> ∪ B<sup>c</sup></code>；<b>吸收律</b> <code>A ∪ (A ∩ B) = A</code>，<code>A ∩ (A ∪ B) = A</code>。</p>",
          note:
            "<b>对称差的代数性质值得单独记住</b>：<code>(𝓟(U), △)</code> 是 Abel 群（幺元 <code>∅</code>，每个元素自逆：<code>A △ A = ∅</code>），再配上 <code>∩</code> 就构成布尔环。这与「模 2 的向量空间」同构——把子集 <code>A ⊆ U</code> 对应到特征函数 <code>χ<sub>A</sub> : U → {0,1}</code>，则 <code>△</code> 对应模 2 加法、<code>∩</code> 对应乘法。这条观察是「集合代数 = 逻辑代数 = 布尔代数」的入口。"
        },
        {
          kind: "def",
          t: "二元关系及其四个性质",
          d:
            "<p>设 <code>A</code> 是集合。一个 <code>A</code> 上的<b>二元关系</b>是 <code>A × A</code> 的一个子集 <code>R</code>；记 <code>a R b ⟺ (a,b) ∈ R</code>。</p>" +
            "<p>关系 <code>R</code> 称为：</p>" +
            "<p><b>自反的</b>：<code>∀a ∈ A, a R a</code>；</p>" +
            "<p><b>对称的</b>：<code>∀a,b ∈ A, a R b ⇒ b R a</code>；</p>" +
            "<p><b>反对称的</b>：<code>∀a,b ∈ A, (a R b 且 b R a) ⇒ a = b</code>；</p>" +
            "<p><b>传递的</b>：<code>∀a,b,c ∈ A, (a R b 且 b R c) ⇒ a R c</code>。</p>" +
            "<p><b>等价关系</b> = 自反 + 对称 + 传递；<b>偏序关系</b>（记 <code>≼</code>）= 自反 + 反对称 + 传递。</p>",
          note:
            "<b>「反对称」与「非对称」是两个不同的性质</b>，这是最常见的混淆点。反对称说「互相可达则相等」（<code>≤</code> 满足）；非对称说「<code>a R b</code> 蕴含 <code>¬(b R a)</code>」（<code>&lt;</code> 满足）。<b>反对称比非对称弱</b>：<code>≤</code> 是反对称的但不是非对称的。<b>第二点</b>：四个性质互相独立，可以任意组合出 2<sup>4</sup> = 16 种关系类，每种都有自然例子——自反+对称+传递 = 等价关系；自反+反对称+传递 = 偏序；其余如「自反+对称但不传递」（<code>|a − b| ≤ 1</code>）也有意义。"
        },
        {
          kind: "thm",
          t: "等价关系与划分的一一对应",
          st:
            "<p>设 <code>A</code> 是非空集合。</p>" +
            "<p>(i) 若 <code>~</code> 是 <code>A</code> 上的等价关系，则全体等价类 <code>A/~ = { [a] : a ∈ A }</code> 构成 <code>A</code> 的一个<b>划分</b>（两两不交，并为 <code>A</code>）；</p>" +
            "<p>(ii) 反之，若 <code>𝒫 = { A<sub>i</sub> }<sub>i∈I</sub></code> 是 <code>A</code> 的一个划分（<code>A<sub>i</sub> ≠ ∅</code>，两两不交，<code>∪<sub>i</sub>A<sub>i</sub> = A</code>），定义 <code>a ~<sub>𝒫</sub> b ⟺ ∃i, a, b ∈ A<sub>i</sub></code>，则 <code>~<sub>𝒫</sub></code> 是等价关系；</p>" +
            "<p>(iii) 这两个构造互为逆：<code>~<sub>A/~</sub> = ~</code>（等价类划分给出的关系就是原关系），且 <code>A/~<sub>𝒫</sub> = 𝒫</code>。故 <b><code>A</code> 上的等价关系与 <code>A</code> 的划分之间存在一一对应</b>。</p>",
          pf:
            "<p><b>(i)</b> 设 <code>~</code> 是等价关系。</p>" +
            "<p>先证等价类的刻画：<code>b ∈ [a] ⟺ a ~ b</code>（由定义 <code>[a] = { b : a ~ b }</code>）。</p>" +
            "<p>观察一个关键事实 <code>(∗)</code>：<code>a ~ b ⟺ [a] = [b]</code>。</p>" +
            "<p>(⇒) 设 <code>a ~ b</code>。任取 <code>c ∈ [a]</code>，即 <code>a ~ c</code>。由对称性 <code>b ~ a</code>，再由 <code>b ~ a</code> 与 <code>a ~ c</code> 及传递性得 <code>b ~ c</code>，即 <code>c ∈ [b]</code>。故 <code>[a] ⊆ [b]</code>。对称地 <code>[b] ⊆ [a]</code>。故 <code>[a] = [b]</code>。</p>" +
            "<p>(⇐) 若 <code>[a] = [b]</code>，由自反性 <code>a ∈ [a] = [b]</code>，故 <code>b ~ a</code>，由对称性 <code>a ~ b</code>。</p>" +
            "<p><b>不交性</b>：设 <code>[a] ∩ [b] ≠ ∅</code>，取 <code>c</code> 属于该交，则 <code>a ~ c</code> 且 <code>b ~ c</code>。由对称性 <code>c ~ b</code>，再由 <code>a ~ c</code>、<code>c ~ b</code> 与传递性得 <code>a ~ b</code>，由 <code>(∗)</code> 得 <code>[a] = [b]</code>。故两等价类<b>或者相等、或者不交</b>，不存在部分重叠。</p>" +
            "<p><b>覆盖性</b>：对每个 <code>a ∈ A</code>，自反性给出 <code>a ∈ [a]</code>，故 <code>∪<sub>a</sub>[a] = A</code>。</p>" +
            "<p>综上 <code>A/~</code> 是划分。</p>" +
            "<p><b>(ii)</b> 设 <code>𝒫 = { A<sub>i</sub> }</code> 是划分。</p>" +
            "<p><b>自反</b>：<code>a ∈ A<sub>i</sub></code> 对某 <code>i</code>（覆盖性），故 <code>a ~<sub>𝒫</sub> a</code>。</p>" +
            "<p><b>对称</b>：<code>a ~<sub>𝒫</sub> b</code> 意味 <code>a, b ∈ A<sub>i</sub></code>，则 <code>b, a ∈ A<sub>i</sub></code>，故 <code>b ~<sub>𝒫</sub> a</code>。</p>" +
            "<p><b>传递</b>：设 <code>a, b ∈ A<sub>i</sub></code> 且 <code>b, c ∈ A<sub>j</sub></code>。则 <code>b ∈ A<sub>i</sub> ∩ A<sub>j</sub></code>；若 <code>i ≠ j</code> 则 <code>A<sub>i</sub> ∩ A<sub>j</sub> = ∅</code>，与含 <code>b</code> 矛盾；故 <code>i = j</code>，从而 <code>a, c ∈ A<sub>i</sub></code>，<code>a ~<sub>𝒫</sub> c</code>。</p>" +
            "<p>故 <code>~<sub>𝒫</sub></code> 是等价关系。</p>" +
            "<p><b>(iii)</b> 先做 <code>~<sub>𝒫</sub></code> 的等价类：<code>[a]<sub>~<sub>𝒫</sub></sub> = { b : ∃i, a, b ∈ A<sub>i</sub> } = A<sub>i<sub>0</sub></sub></code>，其中 <code>i<sub>0</sub></code> 是使 <code>a ∈ A<sub>i<sub>0</sub></sub></code> 的唯一指标（存在由覆盖性、唯一由不交性）。故等价类恰为划分块，<code>A/~<sub>𝒫</sub> = 𝒫</code>。</p>" +
            "<p>反之，设 <code>𝓟 := A/~</code>，考察 <code>~<sub>𝓟</sub></code>：<code>a ~<sub>𝓟</sub> b ⟺ ∃[c] ∈ 𝓟, a, b ∈ [c] ⟺ [a] = [b]</code>（因 <code>a, b</code> 同属某等价类当且仅当它们同属 <code>[a]</code>，即 <code>b ∈ [a]</code>，即 <code>a ~ b</code>）<code>⟺ a ~ b</code>（由 <code>(∗)</code>）。故 <code>~<sub>𝓟</sub> = ~</code>。∎</p>",
          note:
            "<b>这条定理是本小节最有复用价值的「骨架定理」</b>，请务必记住它的两个方向：<b>关系 → 划分</b>（取等价类）、<b>划分 → 关系</b>（同块即相关）。它的应用清单极长：整数模 <code>n</code> 同余给出 <code>ℤ/nℤ</code>；图的「连通」关系给出连通分量；矩阵的「相似」给出相似类；线性代数中「A 与 B 等价」给出秩相同的分类；群论中「左陪集」给出 <code>G/H</code>。注意证明里的关键小引理 <code>(∗)</code>（<code>a ~ b ⟺ [a] = [b]</code>）——它把「元素层面的关系」翻译成了「集合层面的相等」，是本证明的技术核心。"
        },
        {
          kind: "ex",
          t: "例：三个等价关系与它们诱导的划分",
          q:
            "<p>(1) 在 <code>ℤ</code> 上定义 <code>a ~ b ⟺ 3 | (a − b)</code>。验证它是等价关系，写出它的划分（模 3 的三个剩余类）。</p>" +
            "<p>(2) 在 <code>ℤ</code> 上定义 <code>a ~ b ⟺ a ≡ b (mod 6)</code>。说明模 3 的划分与模 6 的划分有什么关系（一个加细另一个）。</p>" +
            "<p>(3) 在平面 <code>ℝ²</code> 上定义 <code>(x<sub>1</sub>,y<sub>1</sub>) ~ (x<sub>2</sub>,y<sub>2</sub>) ⟺ x<sub>1</sub> = x<sub>2</sub></code>。验证等价关系并描述等价类。</p>" +
            "<p>(4) 在 <code>ℤ</code> 上定义 <code>a R b ⟺ |a − b| ≤ 1</code>。说明它为什么不是等价关系。</p>",
          a:
            "<p><b>(1)</b> 自反：<code>3 | (a−a) = 0</code>。<br/>对称：若 <code>3 | (a−b)</code>，则 <code>3 | −(a−b) = (b−a)</code>。<br/>传递：若 <code>3 | (a−b)</code> 且 <code>3 | (b−c)</code>，则 <code>3 | [(a−b)+(b−c)] = (a−c)</code>。</p>" +
            "<p>划分由 <code>a</code> 除以 3 的余数决定，共三类：</p>" +
            "<p><code>[0] = { …, −6, −3, 0, 3, 6, … }</code>，<code>[1] = { …, −5, −2, 1, 4, 7, … }</code>，<code>[2] = { …, −4, −1, 2, 5, 8, … }</code>。</p>" +
            "<p>三个类两两不交、并恰为 <code>ℤ</code>。这个划分的商集就是 <code>ℤ/3ℤ</code>。</p>" +
            "<p><b>(2)</b> 模 6 的划分有六个块 <code>[0],[1],[2],[3],[4],[5]</code>；模 3 的划分有三个块。<b>模 6 的划分是模 3 划分的加细</b>：<code>[0]<sub>6</sub> ∪ [3]<sub>6</sub> = [0]<sub>3</sub></code>，<code>[1]<sub>6</sub> ∪ [4]<sub>6</sub> = [1]<sub>3</sub></code>，<code>[2]<sub>6</sub> ∪ [5]<sub>6</sub> = [2]<sub>3</sub></code>。</p>" +
            "<p>一般规律：<b><code>a ≡ b (mod 6) ⇒ a ≡ b (mod 3)</code></b>（因 <code>3 | 6</code>），即模 6 关系蕴含模 3 关系。对应的划分加细关系可以写成「<code>~<sub>6</sub> ⊆ ~<sub>3</sub></code>（作为 <code>ℤ × ℤ</code> 的子集）当且仅当 <code>~<sub>3</sub></code> 的每个块都是 <code>~<sub>6</sub></code> 的若干块之并」。<b>这条「关系包含 ↔ 划分加细」的对应，是等价关系格与划分格同构的具体体现。</b></p>" +
            "<p><b>(3)</b> 自反：<code>x<sub>1</sub> = x<sub>1</sub></code>。对称：<code>x<sub>1</sub> = x<sub>2</sub> ⇒ x<sub>2</sub> = x<sub>1</sub></code>。传递：<code>x<sub>1</sub> = x<sub>2</sub></code> 且 <code>x<sub>2</sub> = x<sub>3</sub> ⇒ x<sub>1</sub> = x<sub>3</sub></code>。故是等价关系。</p>" +
            "<p>等价类：<code>[(a,b)] = { (x,y) ∈ ℝ² : x = a }</code>，即<b>竖直直线</b>。故划分就是「平面按竖直直线切成的所有直线」。商集与 <code>ℝ</code> 一一对应（每个 <code>a ∈ ℝ</code> 对应一条竖直线）。</p>" +
            "<p><b>(4)</b> 自反成立（<code>|a−a| = 0 ≤ 1</code>），对称成立（<code>|a−b| = |b−a|</code>），但<b>传递失败</b>：取 <code>a = 0, b = 1, c = 2</code>，则 <code>|0−1| = 1 ≤ 1</code>、<code>|1−2| = 1 ≤ 1</code>，但 <code>|0−2| = 2 &gt; 1</code>。</p>" +
            "<p>故 <code>R</code> 不是等价关系。<b>它也说明「不交性」为什么必须依赖传递性</b>：若把 <code>R</code> 当作等价关系强行取「类」，<code>[0]</code> 与 <code>[1]</code> 与 <code>[2]</code> 会互相部分重叠（<code>1 ∈ [0] ∩ [1]</code>，<code>2 ∈ [1] ∩ [2]</code>），划分的构建彻底失败。</p>",
          note:
            "(4) 是最有价值的一个反例：它精确地展示了<b>「对称 + 自反」远不足以得到等价关系</b>，传递性是「划分能形成」的实质条件。(1) 与 (2) 的加细关系提示了一条重要线索：<b>等价关系之间的蕴含关系恰好对应划分之间的加细关系</b>，这使得「所有等价关系」这个集合成为一个格（偏序集且任意两个元素有最小上界与最大下界），这个格与「所有划分」的格同构。(3) 是「商掉一个方向」的最简单例子，在射影几何与拓扑的构造中反复出现（如射影平面 = 把 <code>ℝ³ \\ {0}</code> 按过原点的直线分类）。"
        },
        {
          kind: "def",
          t: "偏序集与全序集；Hasse 图",
          d:
            "<p>集合 <code>P</code> 上的关系 <code>≼</code> 称为<b>偏序</b>，若它自反、反对称、传递；此时称 <code>(P, ≼)</code> 为<b>偏序集</b>（poset）。若还满足<b>可比性</b>（<code>∀a,b, a ≼ b 或 b ≼ a</code>），则称<b>全序</b>（或线序），<code>(P, ≼)</code> 称全序集。</p>" +
            "<p>设 <code>S ⊆ P</code>，<code>a ∈ P</code>。<code>a</code> 称为 <code>S</code> 的<b>上界</b>，若 <code>∀s ∈ S, s ≼ a</code>；若上界中存在最小者，称<b>最小上界</b>（上确界，记 <code>sup S</code> 或 <code>⋁S</code>）。下界与最大下界（下确界 <code>⋂</code>/<code>inf</code>）对称定义。</p>" +
            "<p><code>a ∈ S</code> 称为 <code>S</code> 的<b>极大元</b>，若不存在 <code>s ∈ S</code> 使 <code>a ≺ s</code>（<code>a ≼ s</code> 且 <code>a ≠ s</code>）。<b>最大元</b>指 <code>∀s ∈ S, s ≼ a</code>。</p>" +
            "<p><b>Hasse 图</b>：偏序集的图示，规则是：(1) 若 <code>a ≺ b</code> 且不存在 <code>c</code> 使 <code>a ≺ c ≺ b</code>（<code>b</code> 覆盖 <code>a</code>），则从 <code>a</code> 向 <code>b</code> 画一条线段，<code>b</code> 画在 <code>a</code> 上方；(2) 省略自反与传递可导出的边。</p>",
          note:
            "<b>四个「极值」概念必须分清</b>：最大元（唯一，若存在则必为极大元）、极大元（可以多个）、最小元、极小元。<b>最大元一定极大但反之不然</b>——在子集的包含偏序 <code>(𝓟({1,2,3}) \\ {∅}, ⊆)</code> 中，<code>{1,2}</code> 与 <code>{1,3}</code> 都是极大元但不是最大元（它们不可比）。<b>Hasse 图的画法是「省略冗余」的艺术</b>：不画自环（自反）、不画由传递导出的边、箭头默认向上。例如整除偏序 <code>(D<sub>12</sub>, |)</code>（12 的正因子按整除）的 Hasse 图是一个「<code>1</code> 在下、<code>12</code> 在上、中间有 <code>2,3,4,6</code> 的立体形」。"
        },
        {
          kind: "thm",
          t: "Zorn 引理及其与选择公理的等价性（陈述）",
          st:
            "<p><b>Zorn 引理</b>：设 <code>(P, ≼)</code> 是非空偏序集。若 <code>P</code> 中<b>每条链</b>（即每个全序子集）都有上界（在 <code>P</code> 中），则 <code>P</code> 有极大元。</p>" +
            "<p><b>选择公理（AC）</b>：设 <code>{ A<sub>i</sub> }<sub>i∈I</sub></code> 是一族非空集合（<code>I ≠ ∅</code>），则存在<b>选择函数</b> <code>f : I → ∪<sub>i</sub>A<sub>i</sub></code> 使 <code>∀i ∈ I, f(i) ∈ A<sub>i</sub></code>。</p>" +
            "<p><b>定理（等价性）</b>：在 ZF 公理系统下，下列命题互相等价：</p>" +
            "<p>(i) 选择公理 AC；</p>" +
            "<p>(ii) Zorn 引理；(iii) 良序原理（每个集合可被良序化）；（iv）Hausdorff 极大原理（每个链可扩张为极大链）。</p>",
          pf:
            "<p><b>此处只给出「AC ⇒ Zorn」的证明纲要（完整证明需超限递归，属于集合论公理化的范畴）；「Zorn ⇒ AC」与其余等价性同属标准结果，不在本小节的技术范围内展开。</b>读者应当知道这是一个<b>非构造性的存在性定理</b>，而不是可执行的算法。</p>" +
            "<p><b>AC ⇒ Zorn（纲要）</b>：设 <code>(P, ≼)</code> 满足「每条链有上界」但无极大元。对每个链 <code>C</code> 令 <code>A<sub>C</sub> = { x ∈ P : x 是 C 的严格上界 }</code>；「无极大元」保证沿任意链总能向上延伸：对每个链 <code>C</code>，<code>A<sub>C</sub></code> 非空或另有向下的处置（若 <code>C</code> 已有上界但非严格，则因无极大元可再取更大的元素）。由 AC 取选择函数，从空链出发超限递归地构造一条<b>严格上升的链</b> <code>x<sub>0</sub> ≺ x<sub>1</sub> ≺ x<sub>2</sub> ≺ ⋯</code>，递归延续到所有序数；但 <code>P</code> 的基数有限制（不能比全体序数还长），矛盾。故 <code>P</code> 必有极大元。∎</p>",
          note:
            "<b>本小节把 Zorn 引理作为「许可使用但不证明」的公理级工具</b>，因为它在后续（图论中的极大独立集、平面图嵌入、环论中的极大理想存在性、泛函分析中的 Hahn–Banach）中会反复出场，认识它的地位比证明它更重要。<b>三条实用要点</b>：(1) Zorn 引理只说「存在」，不给出「怎么找」——所以由它得到的结果是非构造性的；(2) <b>「链有上界」这一条件必须验证</b>，这是使用时最容易出错的地方（通常的验证办法是「链中元素的并仍是链的元素」）；(3) Zorn 引理与归纳法的分工是：<b>归纳法处理可数（甚至有限）的逐步构造，Zorn 引理处理「不知道有多少步」的构造</b>。"
        },
        {
          kind: "ex",
          t: "例：用 Zorn 引理证明每个向量空间有基",
          q:
            "<p>设 <code>V</code> 是域 <code>F</code> 上的向量空间（可以不有限维）。用 Zorn 引理证明 <code>V</code> 有一个基（即一个线性无关的极大子集）。</p>",
          a:
            "<p><b>第一步：定义偏序集。</b>令</p>" +
            "<p><code>P = { S ⊆ V : S 线性无关 }</code>，按包含关系 <code>⊆</code> 构成偏序集。<code>P</code> 非空（<code>∅</code> 线性无关——「空集线性无关」按约定成立，因为没有需要检验的线性组合）。</p>" +
            "<p><b>第二步：验证「每条链有上界」。</b>设 <code>𝒞 = { S<sub>i</sub> }<sub>i∈I</sub> ⊆ P</code> 是一条链（即对任意 <code>i, j</code>，<code>S<sub>i</sub> ⊆ S<sub>j</sub></code> 或 <code>S<sub>j</sub> ⊆ S<sub>i</sub></code>）。令</p>" +
            "<p><code>T = ∪<sub>i∈I</sub> S<sub>i</sub></code>。</p>" +
            "<p>显然 <code>T</code> 是 <code>𝒞</code> 中一切元素的上界（每个 <code>S<sub>i</sub> ⊆ T</code>），且 <code>T ⊆ V</code>。要证 <code>T ∈ P</code>，即 <code>T</code> 线性无关。</p>" +
            "<p>取 <code>T</code> 的任意有限子集 <code>{ v<sub>1</sub>, …, v<sub>n</sub> }</code>。对每个 <code>k</code> 取 <code>i<sub>k</sub></code> 使 <code>v<sub>k</sub> ∈ S<sub>i<sub>k</sub></sub></code>。<b>关键：因为 <code>𝒞</code> 是链，可用归纳法证明有限多个 <code>S<sub>i<sub>1</sub></sub>, …, S<sub>i<sub>n</sub></sub></code> 中必有一个包含其余所有</b>：对 <code>n</code> 归纳，<code>n = 1</code> 平凡；设前 <code>n−1</code> 个有一个最大者 <code>S<sub>i<sub>0</sub></sub></code>，则 <code>S<sub>i<sub>0</sub></sub></code> 与 <code>S<sub>i<sub>n</sub></sub></code> 可比，取较大者即可。</p>" +
            "<p>故存在 <code>m</code> 使 <code>v<sub>1</sub>, …, v<sub>n</sub> ∈ S<sub>i<sub>m</sub></sub></code>。<b>线性无关性是「有限性」性质</b>（一个线性组合只能含有限多个向量），而 <code>S<sub>i<sub>m</sub></sub></code> 线性无关，故 <code>{ v<sub>1</sub>, …, v<sub>n</sub> }</code> 线性无关。因 <code>T</code> 的任意有限子集线性无关，<code>T</code> 线性无关，<code>T ∈ P</code>。</p>" +
            "<p>故 <code>𝒞</code> 有上界 <code>T ∈ P</code>。</p>" +
            "<p><b>第三步：应用 Zorn 引理。</b>由 Zorn 引理，<code>P</code> 有极大元 <code>B</code>。</p>" +
            "<p><b>第四步：证明 <code>B</code> 是基。</b><code>B</code> 线性无关（因 <code>B ∈ P</code>）。要证 <code>B</code> 张成 <code>V</code>：若不然，存在 <code>v ∈ V</code> 不能由 <code>B</code> 线性表示，则 <code>B ∪ {v}</code> 线性无关（因若存在非平凡线性组合为零，则 <code>v</code> 的系数必非零——否则 <code>B</code> 内就有非平凡关系——从而 <code>v</code> 可由 <code>B</code> 表示，矛盾），故 <code>B ∪ {v} ∈ P</code> 且严格包含 <code>B</code>，与 <code>B</code> 的极大性矛盾。故 <code>B</code> 张成 <code>V</code>。</p>" +
            "<p>综上 <code>B</code> 是 <code>V</code> 的基。∎</p>",
          note:
            "<b>第二步的「链是有限可比较的」这一观察</b>是 Zorn 引理在代数中使用的标准套路，请务必掌握：<b>验证「链有上界」时，通常取并集，然后只需验证「该并集仍具有原性质」；而如果原性质是「有限性质」（线性无关、无矛盾、可数可加等），链条件就自动提供了「有限个元素落在同一块中」</b>——这一步往往要显式地写出来，不能含糊。「有限性质」的观念（Stone 表示定理中的「有限可满足性」）是 Zorn 引理应用的统一解释。"
        },
        {
          kind: "ctr",
          t: "反例：偏序中的「极大」不是「最大」",
          d:
            "<p>取 <code>A = { 1, 2, 3 }</code>，<code>P = 𝓟(A) \\ { ∅, A }</code>，偏序为 <code>⊆</code>。则</p>" +
            "<p><code>P = { {1}, {2}, {3}, {1,2}, {1,3}, {2,3} }</code>。</p>" +
            "<p><b>极大元</b>有 <code>{1,2}, {1,3}, {2,3}</code> 三个：例如 <code>{1,2}</code> 不能严格包含于 <code>P</code> 中任何元素（能包含它的只有 <code>A</code>，而 <code>A ∉ P</code>）。同理另两个。而 <code>{1}, {2}, {3}</code> 都是极小元。</p>" +
            "<p><b>没有最大元</b>：<code>{1,2}</code> 与 <code>{1,3}</code> 不可比（互不包含），故任何元素都无法「大于等于所有元素」。同理没有最小元。</p>" +
            "<p>对照：若取 <code>P′ = 𝓟(A)</code>（含 <code>A</code> 与 <code>∅</code>），则 <code>A</code> 是唯一最大元（也是唯一极大元），<code>∅</code> 是唯一最小元。</p>",
          note:
            "<b>这个反例的作用是防止把「极大」误当「最大」。</b>记忆口诀：<b>「最大」= 比所有人大；「极大」= 没人大过它。</b>在偏序中，最大元若存在必唯一（且是唯一极大元），但极大元可以有很多且互不可比。<b>Zorn 引理之所以只保证「极大元」而不是「最大元」，正是因为上界条件只约束链、不约束整个集合</b>——上面这个 <code>P</code> 里的链 <code>{1,2}</code>（单元素链）当然有上界（自己），故 Zorn 引理适用，结论是「有极大元」，与我们算出的三个极大元一致。"
        }
      ]
    },

    /* ==================== 2. 归纳法、良序原理与递归 ==================== */
    {
      id: "induction",
      t: "数学归纳法、良序原理与递归",
      p:
        "<p>归纳法（mathematical induction）是离散数学的第一号工具，但它的<b>基础</b>常被跳过。本节要把它彻底讲明白：<b>归纳法不是「从有限推广到无限」的直觉跳跃，而是一条可以被严格证明的定理，其根据是自然数的良序原理。</b>知道了这一点，「为什么可以从 <code>P(k)</code> 推出 <code>P(k+1)</code> 就能断言 <code>∀n P(n)</code>」这个疑问才有真正的答案。</p>" +
        "<p>本节的技术主线是三重等价：<b>（第一）归纳法 ⟺ 第二归纳法（强归纳法）⟺ 良序原理</b>。三者之中任取一个作公理，其余两个可证。这个等价性是离散数学最重要的「基础性定理」，也是后面所有归纳证明的合法性来源。</p>" +
        "<p>接着把归纳法从自然数推广到<b>结构归纳法</b>——对「按规则生成的对象的全体」做归纳。这使归纳法能被用在一类极重要的对象上：公式、树、字符串、程序、语法树的全体。最后是<b>递归定义</b>与「递归定义合法吗」这一问题，答案是「由归纳/良序原理保证唯一存在」——这与结构归纳法互为表里。</p>",
      kps: [
        {
          kind: "def",
          t: "良序原理、第一归纳法与第二归纳法",
          d:
            "<p><b>良序原理（WOP）</b>：<code>ℕ</code> 的每个非空子集都有最小元。（等价说法：<code>ℕ</code> 在通常序下是良序集。）</p>" +
            "<p><b>第一归纳法（弱归纳法）</b>：设 <code>P(n)</code> 是关于 <code>n ∈ ℕ</code> 的命题。若</p>" +
            "<p>(I1) <code>P(0)</code> 成立（基础情形）；</p>" +
            "<p>(I2) <code>∀k ∈ ℕ, P(k) ⇒ P(k+1)</code>（归纳步），</p>" +
            "<p>则 <code>∀n ∈ ℕ, P(n)</code>。</p>" +
            "<p><b>第二归纳法（强归纳法）</b>：若</p>" +
            "<p>(S1) <code>P(0)</code> 成立；(S2) <code>∀k, (P(0) ∧ P(1) ∧ ⋯ ∧ P(k)) ⇒ P(k+1)</code>，</p>" +
            "<p>则 <code>∀n, P(n)</code>。</p>",
          note:
            "<b>弱与强的区别只在归纳假设的「强度」</b>：弱归纳法假设 <code>P(k)</code> 单项，强归纳法假设 <code>P(0), …, P(k)</code> 全部。技术上强归纳法「更强」（能证更多命题），但两者<b>逻辑等价</b>（下一条定理）。实用建议：<b>凡是归纳步需要用到「更小的多个情形」的问题（如 GCD 的欧几里德算法、树的递归结构、分治算法的复杂度、整数因式分解），一律直接用强归纳法</b>，不要硬套弱归纳法绕弯路。<b>另一个易错点</b>：归纳的「起点」不一定是 0 或 1。若命题 <code>P(n)</code> 只对 <code>n ≥ 5</code> 有意义，可以从 <code>P(5)</code> 开始，结论为 <code>∀n ≥ 5, P(n)</code>。"
        },
        {
          kind: "thm",
          t: "三种原理的等价性：WOP ⟺ 弱归纳 ⟺ 强归纳",
          st:
            "<p>在 Peano 公理的其他公理（<code>0 ∈ ℕ</code>、后继映射的性质、<code>ℕ</code> 的序性质）之下，下列三条互相等价：</p>" +
            "<p>(a) 良序原理 WOP；(b) 第一归纳法；(c) 第二归纳法。</p>",
          pf:
            "<p><b>第一步：WOP ⇒ 强归纳。</b>设 <code>P</code> 满足 (S1)(S2)，但结论不真，即集合</p>" +
            "<p><code>S = { n ∈ ℕ : P(n) 不成立 }</code></p>" +
            "<p>非空。由 WOP，<code>S</code> 有最小元 <code>m</code>。<b>由 (S1)，<code>P(0)</code> 成立，故 <code>m ≠ 0</code></b>，即 <code>m ≥ 1</code>。于是 <code>0, 1, …, m−1 ∉ S</code>（因 <code>m</code> 是 <code>S</code> 的最小元），即 <code>P(0), P(1), …, P(m−1)</code> 全部成立。由 (S2)（取 <code>k = m − 1</code>）得 <code>P(m)</code> 成立，与 <code>m ∈ S</code> 矛盾。故 <code>S = ∅</code>，即 <code>∀n, P(n)</code>。</p>" +
            "<p><b>第二步：强归纳 ⇒ 弱归纳。</b>弱归纳法只在归纳步假设 <code>P(k)</code> 单项，比强归纳的假设弱，故「强归纳成立」立即蕴含「弱归纳成立」（若 <code>P</code> 满足 (I1)(I2)，则也满足 (S1)(S2)：因 (S2) 的假设包含 <code>P(k)</code>，而 (I2) 已给出由 <code>P(k)</code> 得 <code>P(k+1)</code>）。</p>" +
            "<p><b>第三步：弱归纳 ⇒ WOP。</b>设弱归纳法成立。设 <code>S ⊆ ℕ</code> 非空且<b>无最小元</b>。我们证明 <code>S = ∅</code>，矛盾，从而 WOP 成立。考察命题</p>" +
            "<p><code>P(n) : 「0, 1, …, n 都不属于 S」</code>。</p>" +
            "<p><b><code>P(0)</code> 成立</b>：若 <code>0 ∈ S</code>，则 <code>0</code> 是 <code>S</code> 的最小元（<code>0</code> 是最小的自然数），与 <code>S</code> 无最小元矛盾。故 <code>0 ∉ S</code>。</p>" +
            "<p><b>归纳步</b>：设 <code>P(k)</code> 成立，即 <code>0, …, k ∉ S</code>。若 <code>k + 1 ∈ S</code>，则 <code>k+1</code> 是 <code>S</code> 的最小元（因 <code>S</code> 中没有比 <code>k+1</code> 小的元素），矛盾。故 <code>k+1 ∉ S</code>，即 <code>P(k+1)</code> 成立。</p>" +
            "<p>由弱归纳法，<code>∀n, P(n)</code>，即 <code>ℕ</code> 中没有任何元素属于 <code>S</code>，<code>S = ∅</code>，与 <code>S</code> 非空矛盾。</p>" +
            "<p>故「<code>S</code> 非空」蕴含「<code>S</code> 有最小元」，即 WOP。∎</p>",
          note:
            "<b>三条路线形成了闭环</b>：WOP ⇒ 强归纳 ⇒ 弱归纳 ⇒ WOP。因此「三选一作公理」是等价的，教科书常以弱归纳法为公理（Peano 第五公理），也有教材直接用 WOP（离散数学教材常这样做，因为它更直观）。<b>第三步（弱归纳 ⇒ WOP）的证明技巧值得学</b>：为了证明「<code>S</code> 必有最小元」，我们假设它没有，然后用归纳法证明「所有自然数都不在 <code>S</code> 中」——这是一个典型的<b>把「存在性命题」转化为「全称命题的否定」</b>的手法，在反证法中极常见。"
        },
        {
          kind: "ex",
          t: "例：三个必须用强归纳法的证明",
          q:
            "<p>(1) 证明：每个整数 <code>n ≥ 2</code> 都可以写成素数的乘积。</p>" +
            "<p>(2) 证明（Euclid 算法正确性）：对任意正整数 <code>a, b</code>，<code>gcd(a, b)</code> 可由辗转相除在有限步内求出：<code>gcd(a,b) = gcd(b, a mod b)</code>，且 <code>gcd(a, 0) = a</code>。</p>" +
            "<p>(3) 证明：任一堆 <code>n ≥ 1</code> 块骨牌（多米诺），若每块都能被某个「L 形三格骨牌」覆盖，则……（本小题改为具体形式）证明：用 3 分硬币与 5 分硬币可以凑出任意 <code>n ≥ 8</code> 分钱。</p>",
          a:
            "<p><b>(1)</b> 用强归纳法。命题 <code>P(n)</code>：<code>n</code> 可写成素数之积。</p>" +
            "<p><b>基础情形</b>：<code>P(2)</code> 成立，因 <code>2</code> 本身是素数（表示为一个因子的乘积）。</p>" +
            "<p><b>归纳步</b>：设 <code>P(2), P(3), …, P(k)</code> 全部成立，考察 <code>n = k + 1</code>（<code>k + 1 ≥ 3</code>）。</p>" +
            "<p>情形一：<code>n</code> 是素数，则 <code>n</code> 自身即表示，<code>P(n)</code> 成立。</p>" +
            "<p>情形二：<code>n</code> 不是素数且 <code>n ≥ 2</code>，则 <code>n</code> 可写 <code>n = ab</code>，其中 <code>2 ≤ a, b ≤ n − 1</code>。于是 <code>a ≤ n − 1 = k</code>，<code>b ≤ k</code>，由归纳假设 <code>P(a)</code> 与 <code>P(b)</code> 成立，即 <code>a = p<sub>1</sub>⋯p<sub>r</sub></code>、<code>b = q<sub>1</sub>⋯q<sub>s</sub></code>（都是素数）。故 <code>n = p<sub>1</sub>⋯p<sub>r</sub>q<sub>1</sub>⋯q<sub>s</sub></code> 是素数之积，<code>P(n)</code> 成立。</p>" +
            "<p>由强归纳法，<code>∀n ≥ 2, P(n)</code>。∎</p>" +
            "<p><b>说明为什么弱归纳法不够</b>：归纳步需要同时用到 <code>P(a)</code> 与 <code>P(b)</code>，其中 <code>a, b</code> 是 <code>n</code> 的因子，可以远小于 <code>n</code>（如 <code>n = 6</code> 时 <code>a = 2, b = 3</code>，而 <code>P(2)</code> 与 <code>P(3)</code> 都要用），弱归纳法只给 <code>P(k)</code> 一项，无法覆盖。</p>" +
            "<p><b>(2)</b> 用强归纳法对 <code>a + b</code> 归纳，或直接对 <code>b</code> 归纳。</p>" +
            "<p>先说明<b>关键引理</b>：设 <code>a = qb + r</code>（<code>0 ≤ r &lt; b</code>），则 <code>gcd(a,b) = gcd(b,r)</code>。</p>" +
            "<p><i>引理证明</i>：设 <code>d = gcd(a,b)</code>，<code>d′ = gcd(b,r)</code>。因 <code>d | a</code> 且 <code>d | b</code>，故 <code>d | (a − qb) = r</code>，于是 <code>d</code> 是 <code>b</code> 与 <code>r</code> 的公因子，<code>d ≤ d′</code>（最大公因子的最大性）。反之 <code>d′ | b</code> 且 <code>d′ | r</code>，故 <code>d′ | (qb + r) = a</code>，于是 <code>d′</code> 是 <code>a, b</code> 的公因子，<code>d′ ≤ d</code>。故 <code>d = d′</code>。∎</p>" +
            "<p><b>算法终止性</b>（用强归纳法）：对 <code>b</code> 归纳。若 <code>b = 0</code>，<code>gcd(a, 0) = a</code> 直接给出。设对一切 <code>b′ &lt; b</code> 成立，考察 <code>b</code>：做除法 <code>a = qb + r</code>，<code>0 ≤ r &lt; b</code>。由引理 <code>gcd(a,b) = gcd(b,r)</code>，而第二个参数 <code>r &lt; b</code>，由归纳假设（取 <code>a′ = b</code>、<code>b′ = r &lt; b</code>）算法在有限步内终止并给出 <code>gcd(b,r)</code>。故对 <code>b</code> 成立。∎</p>" +
            "<p><b>注意这里为什么必须用强归纳法</b>：<code>r</code> 可能远小于 <code>b</code>（如 <code>a = 100, b = 33</code> 时 <code>r = 1</code>），弱归纳法只有「<code>b−1</code> 情形」可用，不够。</p>" +
            "<p><b>(3)</b> 命题 <code>P(n)</code>：<code>n</code> 可表示为 <code>3x + 5y</code>（<code>x, y ≥ 0</code> 整数）。</p>" +
            "<p><b>基础情形（三段都要，这是本证明的特色）</b>：</p>" +
            "<p><code>8 = 3 + 5</code>（<code>x = 1, y = 1</code>）；<code>9 = 3·3</code>（<code>x = 3, y = 0</code>）；<code>10 = 5·2</code>（<code>x = 0, y = 2</code>）。</p>" +
            "<p><b>归纳步</b>：设 <code>P(8), P(9), …, P(n)</code> 成立（<code>n ≥ 10</code>），考察 <code>n + 1 ≥ 11</code>。则 <code>n + 1 − 3 = n − 2 ≥ 8</code>，且 <code>n − 2 ≤ n</code>，故由归纳假设 <code>P(n−2)</code> 成立：<code>n − 2 = 3x + 5y</code>。于是</p>" +
            "<p><code>n + 1 = 3(x + 1) + 5y</code>，<code>P(n+1)</code> 成立。</p>" +
            "<p>由强归纳法，<code>∀n ≥ 8, P(n)</code>。∎</p>",
          note:
            "(3) 展示了<b>多基础情形的强归纳法</b>：因为归纳步从 <code>n−2</code> 跳到 <code>n+1</code>，所以要准备连续 3 个基础情形（<code>8, 9, 10</code>）才能「接力」覆盖所有 <code>n ≥ 8</code>。<b>一般规律</b>：若归纳步用到 <code>n − k</code>，就需要 <code>k</code> 个连续的基础情形。(1) 与 (2) 一起说明了一个重要事实：<b>「用强归纳法」不是因为技巧高明，而是因为问题的递归结构本身就是多分支的</b>（因式分解分支到两个因子、GCD 分支到更小的一对），强归纳法是这种结构最自然的语言。"
        },
        {
          kind: "thm",
          t: "结构归纳法与其正确性",
          st:
            "<p>设 <code>𝒞</code> 是由某组<b>构造规则</b>生成的对象集合，规则形如：</p>" +
            "<p>(基元) 某些对象 <code>c<sub>0</sub> ∈ 𝒞</code> 是良构的（例如 <code>ε</code> 是串、<code>nil</code> 是树、变量是公式）；</p>" +
            "<p>(构造) 给定若干良构对象，按固定规则生成新的良构对象（例如 <code>u, v</code> 是串则 <code>uv</code> 是串）。</p>" +
            "<p>若 <code>𝒞</code> 恰由有限次应用规则得到（即 <code>𝒞</code> 是「最小」的闭集），则<b>结构归纳法</b>成立：要证 <code>∀c ∈ 𝒞, P(c)</code>，只需证</p>" +
            "<p>(a) 每个基元满足 <code>P</code>；(b) 每条构造规则保持 <code>P</code>（若输入满足 <code>P</code>，则输出也满足 <code>P</code>）。</p>",
          pf:
            "<p>把每个 <code>c ∈ 𝒞</code> 对应到生成它的<b>最少步数</b> <code>d(c) ∈ ℕ</code>（由「<code>𝒞</code> 是最小闭集」与 WOP，这样的最少步数存在）。对 <code>n</code> 做<b>强归纳法</b>，证明命题</p>" +
            "<p><code>Q(n) : 「一切满足 d(c) ≤ n 的 c ∈ 𝒞 都满足 P」</code>。</p>" +
            "<p><b>基础情形 <code>n = 0</code></b>：<code>d(c) = 0</code> 意味着 <code>c</code> 是基元。由 (a)，<code>P(c)</code> 成立。</p>" +
            "<p><b>归纳步</b>：设 <code>Q(n)</code> 成立，考察 <code>d(c) = n + 1</code> 的对象 <code>c</code>。按生成方式，<code>c</code> 由某条构造规则从若干对象 <code>c<sub>1</sub>, …, c<sub>r</sub></code> 生成，且每个 <code>d(c<sub>i</sub>) ≤ n</code>（因为生成 <code>c</code> 的这 <code>n+1</code> 步中必含生成各 <code>c<sub>i</sub></code> 的步骤，步数至多 <code>n</code>）。由归纳假设 <code>P(c<sub>i</sub>)</code> 全部成立；由 (b)，<code>P(c)</code> 成立。故 <code>Q(n+1)</code> 成立。</p>" +
            "<p>由强归纳法 <code>∀n, Q(n)</code>；而每个 <code>c ∈ 𝒞</code> 都有有限的 <code>d(c)</code>，故 <code>P(c)</code> 成立。∎</p>",
          note:
            "<b>结构归纳法的正确性归根结底是「在生成步数上做自然数归纳」</b>——这一点是本条定理的全部内容，也是「为什么可以对公式、树、程序做归纳」的答案。它在计算机科学中的三大用途：(1) 证明语法树性质（如「任何命题逻辑公式的括号数等于连接词数加 …」）；(2) 证明递归函数的正确性（在结构的子结构上归纳）；(3) 证明 λ 演算与类型系统的性质（结构归纳 + 对类型推导的归纳）。<b>使用时的常犯错误</b>是忘记验证所有构造规则（(b) 必须对<b>每一条</b>规则成立），或者对「有绑定结构的对象」（如带量词的公式、λ 项）忘记处理变量捕获——此时需要「对结构与上下文同时归纳」。"
        },
        {
          kind: "def",
          t: "递归定义及其合法性",
          d:
            "<p>在集合 <code>𝒞</code> 上<b>递归定义</b>一个函数 <code>f</code>（值域为 <code>X</code>），指按下列样式给出：</p>" +
            "<p>(基元) 对每个基元 <code>c<sub>0</sub></code>，直接指定 <code>f(c<sub>0</sub>) ∈ X</code>；</p>" +
            "<p>(构造) 若 <code>c</code> 由 <code>c<sub>1</sub>, …, c<sub>r</sub></code> 按某规则生成，则规定 <code>f(c)</code> 作为 <code>f(c<sub>1</sub>), …, f(c<sub>r</sub>)</code> 的表达式给出。</p>" +
            "<p><b>递归定义定理（唯一性）</b>：若 <code>𝒞</code> 是自由生成的（每个 <code>c ∈ 𝒞</code> 的生成方式是唯一的），则上述样式唯一确定一个函数 <code>f : 𝒞 → X</code>。</p>" +
            "<p>例（自然数的递归定义）：<code>a<sup>0</sup> = 1</code>，<code>a<sup>n+1</sup> = a<sup>n</sup> · a</code>；<br/>例（树的结点数）：<code>n(leaf) = 1</code>，<code>n(T<sub>1</sub>, T<sub>2</sub>) = n(T<sub>1</sub>) + n(T<sub>2</sub>) + 1</code>；<br/>例（串的长度）：<code>|ε| = 0</code>，<code>|ua| = |u| + 1</code>。</p>",
          note:
            "<b>「自由生成」这个条件是关键</b>：如果同一个对象有多种生成方式，递归定义可能自相矛盾。<b>反例</b>：把「有理数」按 <code>p/q</code> 的表示递归定义函数（如 <code>f(p/q) = p</code>）就不合法，因为 <code>1/2 = 2/4</code> 给出两个值——这正是「良定义性」问题。相反，若先把有理数定义成「按 <code>ad = bc</code> 分类的等价类」，再在等价类上定义函数，就必须验证与代表元无关（这就是第一节等价关系与划分定理的用武之地）。<b>「自由生成 ⇒ 递归定义唯一存在」这条定理，是「代数数据类型」（algebraic data type）在编程语言中可安全进行模式匹配（pattern matching）的数学根据。</b>"
        },
        {
          kind: "ex",
          t: "例：结构归纳法证明「良构公式的子公式数」",
          q:
            "<p>用下列规则定义命题逻辑公式集 <code>ℱ</code>：</p>" +
            "<p>(基元) 每个命题变元 <code>p<sub>i</sub></code> 属于 <code>ℱ</code>；</p>" +
            "<p>(构造) 若 <code>φ, ψ ∈ ℱ</code>，则 <code>(¬φ)</code>、<code>(φ ∧ ψ)</code>、<code>(φ ∨ ψ)</code> 都属于 <code>ℱ</code>。</p>" +
            "<p>定义「连接词数」 <code>c(φ)</code> 与「左括号数」 <code>L(φ)</code>：<code>c(p<sub>i</sub>) = 0</code>，<code>L(p<sub>i</sub>) = 0</code>；<code>c((¬φ)) = c(φ) + 1</code>，<code>L((¬φ)) = L(φ) + 1</code>；<code>c((φ ∧ ψ)) = c(φ) + c(ψ) + 1</code>，<code>L((φ ∧ ψ)) = L(φ) + L(ψ) + 1</code>（<code>∨</code> 同理）。</p>" +
            "<p>证明：对一切 <code>φ ∈ ℱ</code>，<code>L(φ) = c(φ)</code>。</p>",
          a:
            "<p>用结构归纳法。</p>" +
            "<p><b>(a) 基元情形</b>：<code>φ = p<sub>i</sub></code>。则 <code>L(φ) = 0 = c(φ)</code>，命题成立。</p>" +
            "<p><b>(b1) 构造规则 <code>(¬φ)</code></b>：设 <code>L(φ) = c(φ)</code>（归纳假设）。则</p>" +
            "<p><code>L((¬φ)) = L(φ) + 1 = c(φ) + 1 = c((¬φ))</code>，命题成立。</p>" +
            "<p><b>(b2) 构造规则 <code>(φ ∧ ψ)</code></b>：设 <code>L(φ) = c(φ)</code> 且 <code>L(ψ) = c(ψ)</code>（归纳假设，注意需<b>对两个子公式都假设</b>——这正是结构归纳法的「多前提」形式）。则</p>" +
            "<p><code>L((φ ∧ ψ)) = L(φ) + L(ψ) + 1 = c(φ) + c(ψ) + 1 = c((φ ∧ ψ))</code>，命题成立。</p>" +
            "<p><b>(b3) 构造规则 <code>(φ ∨ ψ)</code></b>：与 (b2) 完全平行（因为两条规则的计数定义形式相同），同样成立。</p>" +
            "<p>由结构归纳法，<code>∀φ ∈ ℱ, L(φ) = c(φ)</code>。∎</p>",
          note:
            "这个例子很小，但它展示了结构归纳法的标准写法：<b>一条一条地核对构造规则，每条规则的核对都是「用归纳假设替换子公式的量，然后做算术」</b>。注意两点：(1) 必须核对<b>所有</b>构造规则（这里 <code>¬, ∧, ∨</code> 三条），漏掉一条就不完整；(2) 归纳假设要对<b>每个直接子公式</b>都可用（这里对 <code>φ</code> 与 <code>ψ</code> 同时假设），这与「在生成步数上做归纳」的证明相符——因为 <code>φ, ψ</code> 的生成步数都小于 <code>(φ ∧ ψ)</code>。"
        },
        {
          kind: "ctr",
          t: "反例：归纳步漏掉「基础情形」或「起点选错」导致的假证明",
          d:
            "<p><b>假命题</b>：「所有马的颜色都相同。」</p>" +
            "<p><b>假证明</b>：对马群的规模 <code>n</code> 做归纳。</p>" +
            "<p>基础情形 <code>n = 1</code>：一匹马显然与自己同色，成立。</p>" +
            "<p>归纳步：设任何 <code>n</code> 匹马同色。取 <code>n + 1</code> 匹马，编号 <code>1, …, n+1</code>。考虑前 <code>n</code> 匹 <code>{1, …, n}</code>，由归纳假设它们同色；考虑后 <code>n</code> 匹 <code>{2, …, n+1}</code>，同样同色。两个子群有公共的马（<code>2, …, n</code>），故由公共元素传递，全体 <code>n+1</code> 匹同色。归纳完成，故所有马同色。∎（结论荒谬）</p>" +
            "<p><b>错误所在</b>：归纳步要求两个子群有公共元素，但 <code>n = 1</code> 时，前 <code>1</code> 匹是 <code>{1}</code>、后 <code>1</code> 匹是 <code>{2}</code>，<b>没有公共元素</b>！故「<code>n = 1 ⇒ n = 2</code>」这一步根本不成立，归纳链条在第一步就断了。所以归纳步只对 <code>n ≥ 2</code> 成立，而基础情形只有 <code>n = 1</code>，无法启动。</p>",
          note:
            "<b>这个经典反例的教学价值极高</b>，它揭示了两类归纳法陷阱：<b>(1) 归纳步的隐含前提可能在某个 k 上失效</b>（这里是 <code>n = 1</code> 时两子集不交），必须逐字检查「由 <code>P(k)</code> 推 <code>P(k+1)</code>」对<b>每一个</b> <code>k</code> 都成立；<b>(2) 修补的办法不是「多加基础情形」</b>（在本题中即使加上 <code>n = 2</code> 也无效，因为归纳步在 <code>n = 2</code> 时才刚好可用，而 <code>n = 1 → 2</code> 那一步永远缺失）。<b>另一类经典假证明</b>是「所有图都是平面图」或「<code>n &lt; n+1</code> 的归纳步忽略边界」，套路相同：归纳步里悄悄用了一个只对小 <code>k</code> 之外成立的隐含假设。"
        }
      ]
    },
    /* ==================== 3. 图的基本概念与连通性 ==================== */
    {
      id: "graphs",
      t: "图的基本概念与连通性",
      p:
        "<p>图是离散数学的中心对象：它把「对象之间的关系」抽象成「顶点之间的边」，从而让一大类看似无关的问题共享同一套定理。社交网络、交通网、分子结构、程序控制流、电路、逻辑电路、状态机、网页链接图——都是图。图论的威力正在于<b>一套定理适用于全部这些场景</b>。</p>" +
        "<p>本节的第一件工具是<b>度数</b>与<b>握手引理</b>。握手引理的形式极简单（度数之和等于边数的两倍），但它的一系列推论（奇度顶点个数为偶数、竞赛图的传递性、正则图的存在性条件）几乎是图论里使用频率最高的事实。第二件工具是<b>连通性</b>：它是「图能否被走遍」的量化，给出一棵图的「连通分量」分解，并且与第一节的等价关系定理完美衔接（连通关系就是一个等价关系）。</p>" +
        "<p>第三件工具是<b>二部图</b>与<b>Euler 回路</b>。二部图刻画「两类对象之间的配对」这类结构（人-工作、词-文档、变量-方程），它的判定定理（无奇圈）与匹配理论（下一节）直接相连。Euler 回路则是最早的图论定理（1736 年 Königsberg 七桥问题），它的判定条件「所有顶点度数为偶」简洁得令人惊讶——<b>注意它是充要条件，两个方向都要证</b>，其中「必要性」容易、「充分性」需要构造性论证（Fleury 算法或「取极大回路后拼接」）。</p>",
      kps: [
        {
          kind: "def",
          t: "图、简单图、度数与基本术语",
          d:
            "<p>一个<b>图</b> <code>G = (V, E)</code> 由一个集合 <code>V</code>（<b>顶点</b>）与一个集合 <code>E</code>（<b>边</b>）组成，其中每条边 <code>e ∈ E</code> 关联一个（无向图）或有序的两个（有向图）顶点。<b>无权图的边无方向</b>；<b>简单图</b>指无重边（同一对顶点之间至多一条边）且无自环（边的两端不同）的图。本小节除特别说明外，图均指有限简单无向图。</p>" +
            "<p>约定：<code>|V| = n</code>，<code>|E| = m</code>。若 <code>e = {u,v}</code>，称 <code>u, v</code> <b>相邻</b>（邻接），<code>e</code> 与 <code>u</code> <b>关联</b>。<code>u</code> 的<b>邻域</b> <code>N(u) = { v : {u,v} ∈ E }</code>，<code>u</code> 的<b>度数</b> <code>deg(u) = |N(u)|</code>。</p>" +
            "<p><b>极大</b>度 <code>Δ(G) = max<sub>v</sub>deg(v)</code>，<b>极小</b>度 <code>δ(G) = min<sub>v</sub>deg(v)</code>。若所有顶点的度数都等于 <code>k</code>，称 <code>G</code> 是 <code>k</code>-<b>正则图</b>。<code>deg(v) = 0</code> 的顶点称<b>孤立点</b>。<code>K<sub>n</sub></code> 表示 <code>n</code> 个顶点的<b>完全图</b>（每对不同顶点都相邻）；<code>C<sub>n</sub></code> 表示 <code>n</code> 个顶点的<b>圈</b>；<code>P<sub>n</sub></code> 表示 <b>路径</b>。</p>",
          note:
            "<b>「简单图」这一约定的实用性</b>在于：允许重边或自环时很多定理要加修正（例如握手引理对自环要算 2 度）。<b>完全图 <code>K<sub>n</sub></code> 的边数</b> 是 <code>n(n−1)/2</code>（从 <code>n</code> 个顶点取 2 个的组合数），它也是 <code>(n−1)</code>-正则图，故 <code>Δ = δ = n−1</code>。<b>一个高频的记号陷阱</b>：<code>C<sub>n</sub></code>（圈）与 <code>K<sub>n</sub></code>（完全图）在 <code>n = 3</code> 时相同（三角形），<code>n ≥ 4</code> 时不同（<code>C<sub>4</sub></code> 有 4 条边、<code>K<sub>4</sub></code> 有 6 条边）。"
        },
        {
          kind: "thm",
          t: "握手引理（degree-sum formula）",
          st:
            "<p>设 <code>G = (V, E)</code> 是图（允许重边与自环时按「自环贡献 2 度」计）。则</p>" +
            "<p><code>∑<sub>v∈V</sub> deg(v) = 2|E|</code>。</p>" +
            "<p>推论一：任意图中<b>奇度顶点的个数是偶数</b>。</p>" +
            "<p>推论二：若 <code>|V| = n</code> 且 <code>G</code> 是简单图，则 <code>m ≤ n(n−1)/2</code>，等号当且仅当 <code>G = K<sub>n</sub></code>。</p>",
          pf:
            "<p><b>双重计数（double counting）。</b>考虑集合</p>" +
            "<p><code>S = { (v, e) ∈ V × E : v 与 e 关联 }</code>，</p>" +
            "<p>即「顶点-边关联对」的全体。我们用两种方法数 <code>|S|</code>。</p>" +
            "<p><b>按顶点数：</b>对固定的 <code>v</code>，与 <code>v</code> 关联的边恰有 <code>deg(v)</code> 条（这就是度数的定义），故</p>" +
            "<p><code>|S| = ∑<sub>v∈V</sub> deg(v)</code>。</p>" +
            "<p><b>按边数：</b>对固定的边 <code>e = {u,w}</code>（<code>u ≠ w</code>，简单图），与 <code>e</code> 关联的顶点恰有 2 个：<code>u</code> 与 <code>w</code>，故</p>" +
            "<p><code>|S| = ∑<sub>e∈E</sub> 2 = 2|E|</code>。</p>" +
            "<p>两种数法给出同一个 <code>|S|</code>，故 <code>∑<sub>v</sub>deg(v) = 2|E|</code>。</p>" +
            "<p><b>推论一</b>：设 <code>O</code> 为奇度顶点集合，<code>E<sub>v</sub></code> 为偶度顶点集合。则</p>" +
            "<p><code>∑<sub>v∈V</sub>deg(v) = ∑<sub>v∈O</sub>deg(v) + ∑<sub>v∈E<sub>v</sub></sub>deg(v)</code>。</p>" +
            "<p>右端第二项是偶数之和（偶数），左端 <code>2|E|</code> 是偶数，故 <code>∑<sub>v∈O</sub>deg(v)</code> 是偶数。而 <code>∑<sub>v∈O</sub>deg(v)</code> 是 <code>|O|</code> 个奇数之和，<code>|O|</code> 个奇数之和的奇偶性与 <code>|O|</code> 相同，故 <code>|O|</code> 是偶数，即 <code>|O|</code> 为偶数。</p>" +
            "<p><b>推论二</b>：简单图中每个顶点至多与其余 <code>n − 1</code> 个顶点相邻，故 <code>deg(v) ≤ n − 1</code>，于是</p>" +
            "<p><code>2m = ∑<sub>v</sub>deg(v) ≤ n(n−1)</code>，即 <code>m ≤ n(n−1)/2</code>。</p>" +
            "<p>等号成立当且仅当每个 <code>deg(v) = n − 1</code>，即每个顶点与其余全部顶点相邻，即 <code>G = K<sub>n</sub></code>。∎</p>",
          note:
            "<b>「双重计数」是组合数学中最漂亮的证明手法之一</b>，掌握它等于拿到一把万能钥匙：「要证 <code>A = B</code>，就找一个集合，用两种方法数它的大小」。本小节后面会再次用它（图论中的「<code>∑<sub>三角形</sub>…</code>」类恒等式、Cayley 公式的证明思路、PageRank 的流出量守恒）。<b>推论一是「奇度顶点必有偶数个」这条著名事实</b>，它的应用遍地都是：证明「任何一群人握手的次数为奇数的人有偶数个」（原始版本）；证明「一个图的边着色数 …」；图论中「不存在恰有一个奇度顶点的图」。<b>推论二给出简单图边数的上界</b>，它是「Turán 定理」与「极端图论」的起点。"
        },
        {
          kind: "def",
          t: "路径、回路、连通性与连通分量",
          d:
            "<p>图 <code>G</code> 中的<b>途径</b>（walk）是顶点与边的交替序列 <code>v<sub>0</sub>e<sub>1</sub>v<sub>1</sub>e<sub>2</sub>⋯e<sub>k</sub>v<sub>k</sub></code>，其中 <code>e<sub>i</sub></code> 连接 <code>v<sub>i−1</sub></code> 与 <code>v<sub>i</sub></code>。<b>路径</b>（path）指顶点互不相同的途径；<b>回路</b>（cycle 或 closed walk）指 <code>v<sub>0</sub> = v<sub>k</sub></code> 的途径；<b>简单圈</b>指除起终点外顶点互不相同的回路。</p>" +
            "<p>顶点 <code>u, v</code> 称为<b>连通的</b>，若存在从 <code>u</code> 到 <code>v</code> 的路径。定义关系 <code>u ≈ v ⟺ u 与 v 连通</code>。</p>" +
            "<p><code>G</code> 的<b>连通分量</b>是 <code>≈</code> 的等价类诱导的子图。<code>G</code> 称<b>连通图</b>，若只有一个连通分量（即任意两顶点连通）。</p>" +
            "<p><code>u, v</code> 间的<b>距离</b> <code>d(u,v)</code> 是最短路径的边数；<code>G</code> 的<b>直径</b>是 <code>max<sub>u,v</sub>d(u,v)</code>。删除顶点 <code>v</code>（及关联边）后连通分量数增加的顶点称<b>割点</b>（cut vertex）；类似定义<b>割边</b>（桥，bridge）。</p>",
          note:
            "<b>「连通」是一个等价关系</b>：自反（长度 0 的路径）、对称（路径反向即得）、传递（路径拼接）。因此由第一节的等价关系/划分定理，<b>连通分量自动构成 <code>V</code> 的一个划分</b>——这解释了「连通分量」这一概念为什么是良定义的、为什么两两不交且覆盖全部顶点。<b>这是本小节「集合论工具被图论使用」的第一个鲜明例子。</b>另一个要点：<b>「途径」与「路径」必须区分</b>——存在途径必存在路径（把途径中的重复段抹掉即可，见下节习题），这个「抹重」操作是许多证明的技术步骤。"
        },
        {
          kind: "thm",
          t: "连通分量数下界与「连通性的充分条件」",
          st:
            "<p>(i) 若 <code>G</code> 有 <code>n</code> 个顶点、<code>m</code> 条边、<code>c</code> 个连通分量，则 <code>m ≥ n − c</code>；</p>" +
            "<p>(ii) 若 <code>m ≥ n(n−1)/2 − (n−2)</code>（即 <code>m &gt; (n−1)(n−2)/2</code>），则 <code>G</code> 连通；</p>" +
            "<p>(iii) 若 <code>δ(G) ≥ (n − 1)/2</code>，则 <code>G</code> 连通。</p>",
          pf:
            "<p><b>(i)</b> 设连通分量 <code>C<sub>1</sub>, …, C<sub>c</sub></code>，其中 <code>C<sub>i</sub></code> 有 <code>n<sub>i</sub></code> 个顶点、<code>m<sub>i</sub></code> 条边。则 <code>∑n<sub>i</sub> = n</code>、<code>∑m<sub>i</sub> = m</code>。<b>断言：若一个连通分量有 <code>n<sub>i</sub></code> 个顶点，则 <code>m<sub>i</sub> ≥ n<sub>i</sub> − 1</code>。</b></p>" +
            "<p>断言证明（对 <code>n<sub>i</sub></code> 做归纳）：<code>n<sub>i</sub> = 1</code> 时 <code>m<sub>i</sub> ≥ 0 = 1 − 1</code> 成立。设 <code>n<sub>i</sub> ≥ 2</code>。因 <code>C<sub>i</sub></code> 连通，存在 <code>u ≠ v</code> 相邻（否则顶点之间无边，不可能连通）。删除顶点 <code>u</code> 及其关联的边，得到图 <code>C<sub>i</sub>′</code>，有 <code>n<sub>i</sub> − 1</code> 个顶点、<code>m<sub>i</sub> − deg(u)</code> 条边，且 <code>C<sub>i</sub>′</code> 的连通分量数 <code>c′ ≤ n<sub>i</sub> − 1</code>（显然，因顶点数减少 1）。由归纳假设（对每个分量用）：<code>m<sub>i</sub> − deg(u) ≥ (n<sub>i</sub> − 1) − c′</code>。于是</p>" +
            "<p><code>m<sub>i</sub> ≥ n<sub>i</sub> − 1 − c′ + deg(u) = n<sub>i</sub> − 1 + (deg(u) − c′)</code>。</p>" +
            "<p>因 <code>u</code> 与 <code>C<sub>i</sub></code> 中其余顶点相邻？（不一定）——改用更简洁的论证：<b>对 <code>C<sub>i</sub></code> 做深度优先遍历（DFS）或广度优先遍历（BFS），生成一棵包含全部 <code>n<sub>i</sub></code> 个顶点的生成树，它有 <code>n<sub>i</sub> − 1</code> 条边，而生成树的边都是 <code>C<sub>i</sub></code> 的边，故 <code>m<sub>i</sub> ≥ n<sub>i</sub> − 1</code>。</b></p>" +
            "<p>（生成树的构造见下一子节「树」；其存在性由「连通图可取极大无圈子图」保证。为避免循环论证，此处也可用「对 <code>n<sub>i</sub></code> 归纳 + 在 <code>C<sub>i</sub></code> 中取一条边 <code>uw</code>，并注意 <code>C<sub>i</sub> − uw</code> 至多有两个分量」的独立证明。）</p>" +
            "<p>于是 <code>m = ∑m<sub>i</sub> ≥ ∑(n<sub>i</sub> − 1) = n − c</code>。</p>" +
            "<p><b>(ii)</b> 用反证法。设 <code>G</code> 不连通，则 <code>c ≥ 2</code>。由 (i) <code>m ≥ n − c</code>，这没有给出上界——反过来用 (i) 的<b>反面</b>：<b>若 <code>m &lt; n − c</code> 则必不连通</b>，即「不连通」时 <code>m</code> 可以很小。需要的是：不连通时 <code>m</code> 有<b>上界</b>。</p>" +
            "<p>不连通时 <code>G</code> 有两个不交的非空顶点集 <code>A, B</code>（<code>|A| = a ≥ 1</code>、<code>|B| = b ≥ 1</code>、<code>a + b = n</code>）之间无任何边。故所有边都在 <code>A</code> 或 <code>B</code> 内部：</p>" +
            "<p><code>m ≤ a(a−1)/2 + b(b−1)/2 = [a² + b² − n]/2</code>。</p>" +
            "<p>在 <code>a + b = n</code>、<code>a, b ≥ 1</code> 下，<code>a² + b²</code> 在 <code>a = 1, b = n−1</code>（或反之）时取最大值 <code>1 + (n−1)²</code>。故</p>" +
            "<p><code>m ≤ [1 + (n−1)² − n]/2 = [1 + n² − 2n + 1 − n]/2 = (n² − 3n + 2)/2 = (n−1)(n−2)/2</code>。</p>" +
            "<p>因此若 <code>m &gt; (n−1)(n−2)/2</code>，则 <code>G</code> 必连通。而 <code>n(n−1)/2 − (n−2) = [n(n−1) − 2(n−2)]/2 = [n² − n − 2n + 4]/2 = (n² − 3n + 4)/2</code>；与 <code>(n−1)(n−2)/2 = (n² −3n + 2)/2</code> 比较，前者 = 后者 + 1。故题设 <code>m ≥ (n²−3n+4)/2</code> 蕴涵 <code>m &gt; (n−1)(n−2)/2</code>，从而 <code>G</code> 连通。</p>" +
            "<p><b>(iii)</b> 用反证法。设 <code>G</code> 不连通，取一个连通分量 <code>C</code>，<code>|C| = s</code>。因 <code>G</code> 不连通，<code>s ≤ n − 1</code>，即存在某个顶点 <code>v ∉ C</code>。则 <code>C</code> 中每个顶点 <code>u</code> 的邻域含于 <code>C</code>（否则 <code>u</code> 与 <code>C</code> 外的顶点相邻，就把 <code>C</code> 连到了外面），故</p>" +
            "<p><code>deg(u) ≤ |C| − 1 = s − 1 ≤ n − 2</code>。</p>" +
            "<p>于是 <code>δ(G) ≤ n − 2 &lt; (n−1)/2</code>（当 <code>n ≥ 3</code>；<code>n ≤ 2</code> 时情形平凡），与 <code>δ(G) ≥ (n−1)/2</code> 矛盾。故 <code>G</code> 连通。∎</p>",
          note:
            "<b>三条结论的地位不同</b>：(i) 是<b>量化约束</b>（「连通就必须至少有 <code>n−1</code> 条边」），它在树的刻画中会变成等号情形；<b>(ii) 是「边数多到一定程度必然连通」的极端结果</b>——注意它的阈值 <code>m &gt; (n−1)(n−2)/2</code> 恰好是「<code>K<sub>n−1</sub></code> 的边数」，也就是「一个孤立点 + 一个完全图」这种最省的「不连通图」的边数加一，这个直觉（<b>凑最大边数而仍不连通的最优方式是「孤立点 + 完全图」</b>）是极端图论的基本套路；<b>(iii) 是「最小度条件」版本的连通性判据</b>，它的证明手法（「取一个分量，证明它的顶点度数上界 &lt; δ 的下界」）极为常用，后面在 Hamilton 回路（Dirac 定理）、连通度理论中会再次出现。"
        },
        {
          kind: "thm",
          t: "二部图的判定：无奇圈定理",
          st:
            "<p>图 <code>G</code> 是<b>二部图</b>（即 <code>V</code> 可划分为两个独立集 <code>V = X ⊔ Y</code>，每条边的两端分属 <code>X</code> 与 <code>Y</code>）当且仅当 <code>G</code> 不含<b>奇圈</b>（长度为奇数的圈）。</p>" +
            "<p>（独立集：<code>S ⊆ V</code>，<code>S</code> 中任意两顶点不相邻。）</p>",
          pf:
            "<p><b>（⇒）</b>设 <code>G = (X ⊔ Y, E)</code> 是二部图。取任意圈 <code>v<sub>0</sub>v<sub>1</sub>⋯v<sub>k−1</sub>v<sub>0</sub></code>（长度为 <code>k</code>）。因每条边连接 <code>X</code> 与 <code>Y</code>，顶点在 <code>X, Y</code> 间交替出现：<code>v<sub>0</sub> ∈ X ⇒ v<sub>1</sub> ∈ Y ⇒ v<sub>2</sub> ∈ X ⇒ ⋯</code>。归纳得</p>" +
            "<p><code>v<sub>i</sub> ∈ X ⟺ i</code> 为偶数。</p>" +
            "<p>回到起点需 <code>v<sub>k</sub> = v<sub>0</sub> ∈ X</code>，故 <code>k</code> 是偶数。故 <code>G</code> 无奇圈。</p>" +
            "<p><b>（⇐）</b>设 <code>G</code> 不含奇圈。不妨设 <code>G</code> 连通（不连通时对每个分量分别处理，再合并两侧）。取任意顶点 <code>r</code>，定义</p>" +
            "<p><code>X = { v ∈ V : d(r,v) 为偶数 }</code>，<code>Y = { v ∈ V : d(r,v) 为奇数 }</code>。</p>" +
            "<p>则 <code>r ∈ X</code>，<code>V = X ⊔ Y</code>。要证 <code>X, Y</code> 都是独立集，即每条边的两端一在 <code>X</code> 一在 <code>Y</code>。</p>" +
            "<p>取任意边 <code>{u, v} ∈ E</code>。设 <code>d(r,u) = a</code>、<code>d(r,v) = b</code>。</p>" +
            "<p>由三角不等式（沿边 <code>u—v</code> 走一步）：<code>|a − b| ≤ 1</code>（因为存在从 <code>r</code> 到 <code>u</code> 的长度 <code>a</code> 的路径，再走 <code>uv</code> 即得长度 <code>a + 1</code> 的到 <code>v</code> 的途径，故 <code>b ≤ a + 1</code>；对称地 <code>a ≤ b + 1</code>）。</p>" +
            "<p>故 <code>b = a + 1</code> 或 <code>b = a − 1</code> 或 <code>b = a</code>。若 <code>b = a</code>，则 <code>a</code> 与 <code>b</code> 同奇偶，<code>u, v</code> 同属 <code>X</code> 或同属 <code>Y</code>，这与我们要证的矛盾，故需排除 <code>b = a</code>。</p>" +
            "<p><b>排除 <code>b = a</code></b>：取从 <code>r</code> 到 <code>u</code> 的最短路径 <code>P<sub>1</sub></code>（长度 <code>a</code>）与从 <code>r</code> 到 <code>v</code> 的最短路径 <code>P<sub>2</sub></code>（长度 <code>a</code>）。把 <code>P<sub>1</sub> ∪ P<sub>2</sub> ∪ {uv}</code> 看作一个「闭途径」，它包含圈。标准的「抹重」论证：沿 <code>P<sub>1</sub></code> 与 <code>P<sub>2</sub></code> 从 <code>r</code> 出发的公共前缀走到最后一个公共顶点 <code>w</code>，则 <code>w u</code> 段与 <code>w v</code> 段长度相等（设为 <code>l</code>），于是 <code>w → u → v → w</code> 是一个长度 <code>l + 1 + l = 2l + 1</code> 的<b>奇圈</b>（若 <code>w u</code>、<code>w v</code> 段除公共端点外不交，则它是简单圈；若相交则可取更内层的最小圈，仍为奇圈——更精确地说，把该闭途径按「重复出现的顶点」拆成若干简单圈，其长度之和为 <code>2a + 1</code> 为奇数，故其中至少有一个圈长度为奇数）。</p>" +
            "<p>（更简洁的写法：闭途径 <code>W</code> 由两条长度相等的 <code>r</code>-路径加一条边组成，长度 <code>2a + 1</code> 为奇数；把 <code>W</code> 分解为简单圈，长度之和为奇数，故至少一个是奇长圈。）这与「<code>G</code> 无奇圈」矛盾。故 <code>b ≠ a</code>，即 <code>|a − b| = 1</code>。</p>" +
            "<p>于是 <code>a, b</code> 一奇一偶，<code>u, v</code> 分属 <code>X, Y</code>。故每条边的两端分属两侧，<code>G</code> 是二部图。∎</p>",
          note:
            "<b>（⇐）方向的证明技巧要记住</b>：<b>用「到固定顶点的距离奇偶性」来染二色</b>——这是二部图判定的算法实现（BFS 染色）的数学依据，也说明「无奇圈」是一个可以被局部检验的条件（沿 BFS 逐层染色，若发现同层有边则存在奇圈）。<b>二部图在现实中的对应物</b>：人-工作、学生-课程、变量-约束、文档-词、着色问题。它的判定定理的等价形式还有多个：<code>G</code> 的二色可着色性、<code>G</code> 的圈空间（cycle space）由偶圈生成、<code>G</code> 无奇圈、<code>G</code> 的邻接矩阵可写成 <code>[[0, B],[B<sup>T</sup>, 0]]</code> 形状。<b>一个常见误用</b>：把「每个顶点的度数都是偶数」当作二部性条件——<code>C<sub>5</sub></code>（五边形）每个顶点度数为 2，却是奇圈、不是二部图。"
        },
        {
          kind: "thm",
          t: "Euler 回路定理（1736）",
          st:
            "<p>设 <code>G</code> 是连通图（说明见下）。则</p>" +
            "<p>(i) <code>G</code> 有<b>Euler 回路</b>（经过每条边恰一次、回到起点的闭途径）<b>当且仅当</b> <code>G</code> 的每个顶点度数为偶数；</p>" +
            "<p>(ii) <code>G</code> 有<b>Euler 路径</b>（经过每条边恰一次、不要求回到起点的途径）当且仅当 <code>G</code> 中恰有 0 个或 2 个奇度顶点（有 0 个时即 Euler 回路情形，有 2 个时要求两端点恰为这两个奇度顶点）。</p>",
          pf:
            "<p><b>(i) 必要性。</b>设 <code>W</code> 是 Euler 回路。取任意顶点 <code>v</code>。<code>W</code> 中每出现一次 <code>v</code>（作为中间顶点），就「进入一次、离开一次」，贡献 2 条边；因为 <code>W</code> 用尽了全部边且每条边恰用一次，故与 <code>v</code> 关联的边数（即 <code>deg(v)</code>）恰为 <code>2k<sub>v</sub></code> 的形式（<code>k<sub>v</sub></code> 为 <code>v</code> 在 <code>W</code> 中出现的次数），是偶数。（起点 <code>v<sub>0</sub></code> 要额外算上出发与返回各一次，仍是偶数。）故所有度数为偶数。</p>" +
            "<p><b>(i) 充分性。</b>设所有 <code>deg(v)</code> 为偶数。我们构造性地证明 Euler 回路存在。</p>" +
            "<p><b>第一步：存在一个非平凡的闭途径。</b>因连通且至少有 1 条边（若 <code>|E| = 0</code> 则平凡地 <code>W</code> 取单个顶点）。取任意顶点 <code>v</code>，从 <code>v</code> 出发沿边行走，每次走到新顶点。因每个顶点度为偶数 <code>≥ 2</code>（若某个顶点度为 0 则由连通性只能 <code>|E| = 0</code>），故「到达一个顶点后总还能沿一条未走过的边离开」——更精确地：<b>沿边走、不走重复的边</b>。由于边数有限，行走必在有限步内停止，停止的唯一可能是「到达某个顶点后无未走过的边可走」。设此时回到的顶点为 <code>w</code>。对途中每个非 <code>w</code> 的顶点，我们「进一次出一次」，用掉的边数为偶数；对 <code>w</code>：若 <code>w</code> 是起点则「出发一次、返回一次」也是偶数；故用掉的边数总和为偶数，而 <code>deg(w)</code> 是偶数，故 <code>w</code> 处未用的边数也是偶数，<b>若 <code>w ≠ 起始顶点</code>，则 <code>w</code> 处恰用了奇数条边（进出的次数加一），与偶数的 <code>deg(w)</code> 矛盾</b>。故只能在起点停下，得到一个闭途径 <code>C<sub>1</sub></code>。若 <code>C<sub>1</sub></code> 用了全部边，它就是 Euler 回路，完成。</p>" +
            "<p><b>第二步：拼接。</b>若 <code>C<sub>1</sub></code> 未用尽全部边，考虑删去 <code>C<sub>1</sub></code> 用过的边后剩下的图 <code>G′</code>。<code>G′</code> 中每个顶点的度数 = <code>deg<sub>G</sub>(v) − </code>（<code>C<sub>1</sub></code> 在 <code>v</code> 处用掉的边数），后者为偶数，故 <code>G′</code> 中所有度数仍为偶数。因 <code>G</code> 连通且 <code>C<sub>1</sub></code> 未用尽全部边，<code>C<sub>1</sub></code> 上某个顶点 <code>u</code> 在 <code>G′</code> 中仍有边（否则 <code>C<sub>1</sub></code> 与剩余边不连通）。对 <code>G′</code> 中含 <code>u</code> 的连通分量重复第一步，得到 <code>G′</code> 中的一个闭途径 <code>C<sub>2</sub></code>（以 <code>u</code> 为起点）。把 <code>C<sub>2</sub></code> 在 <code>u</code> 处「插入」<code>C<sub>1</sub></code>，得到一个更长的闭途径。</p>" +
            "<p>重复此过程。每次迭代，用掉的边数严格增加，而总边数有限，故过程必在有限步终止，终止时得到用尽全部边的一个闭途径，即 Euler 回路。</p>" +
            "<p><b>(ii)</b> 由 (i)：设有恰两个奇度顶点 <code>u, v</code>。添加一条新边 <code>uv</code>（若已有边则加重边）得 <code>G<sup>+</sup></code>，其中全部顶点度数为偶数，且 <code>G<sup>+</sup></code> 连通。由 (i)，<code>G<sup>+</sup></code> 有 Euler 回路。删去其中那条新边 <code>uv</code>，留下的即 <code>G</code> 中从 <code>v</code> 到 <code>u</code> 的 Euler 路径。反之，若 <code>G</code> 有 Euler 路径，则奇度顶点必恰为两端点（或 0 个），由上面必要性的论证（中间顶点进一次出一次）得此时恰有 0 或 2 个奇度顶点。∎</p>",
          note:
            "<b>Euler 回路定理是图论的诞生处</b>：1736 年 Euler 用它解决了 Königsberg 七桥问题（回答「不存在走遍七座桥恰一次的路」）。<b>它的判据「所有度数为偶数」极其易查</b>——这是图论定理中少见的「充要条件且可快速验证」的情形。<b>三个要记住的对照</b>：(1) Euler 回路问「边」，Hamilton 回路（下节不会细讲）问「顶点」，前者有简单充要条件，后者是 NP 完全的（这是图论中最深刻的复杂度现象之一）；(2) 证明充分性的手法——<b>「取极大闭途径，再把它与剩余部分拼接」</b>——是「构造性存在证明」的标准套路，在下一节「Kruskal 算法」「Hall 定理」与「最大流」中会以不同面貌重现；(3) 「连通」这一前提不可省：图若有两个各含一个奇度顶点的连通分量，度数和为偶但无 Euler 路径。"
        },
        {
          kind: "ex",
          t: "例：Königsberg 七桥与「一笔画」判定",
          q:
            "<p>(1) 把 Königsberg 七桥问题建模成图，指出四个顶点的度数，并说明为什么不存在「走遍七座桥恰一次」的路线。</p>" +
            "<p>(2) 判断下列各图是否存在 Euler 回路或 Euler 路径，并给出理由：<br/>(a) <code>K<sub>4</sub></code>；(b) <code>K<sub>5</sub></code>；(c) <code>K<sub>3,3</sub></code>（3+3 完全二部图）；(d) 一个三角形加上从某个顶点出发的一条「尾巴」（三角形 <code>abc</code> + 边 <code>cd</code>）；(e) 「<code>H</code> 形图」（两个顶点用一条边相连，两端各连两条边 —— 即 <code>P<sub>3</sub></code> 的两个端点各再挂一条边 —— 的修正形式：取 <code>K<sub>1,2</sub></code> 在中心处再接两条边）。</p>",
          a:
            "<p><b>(1)</b> 河的两岸各为一个顶点，两个岛各为一个顶点（共 4 个顶点）；七座桥为 7 条边。设两岸为 <code>A, B</code>、两岛为 <code>C, D</code>，则七桥的连接是：<code>A–B</code>（1 座）、<code>A–C</code>（2 座）、<code>A–D</code>（2 座）、<code>B–C</code>（1 座）、<code>B–D</code>（1 座）（这是历史上的实际结构）。度数：</p>" +
            "<p><code>deg(A) = 1 + 2 + 2 = 5</code>，<code>deg(B) = 1 + 1 + 1 = 3</code>，<code>deg(C) = 2 + 1 = 3</code>，<code>deg(D) = 2 + 1 = 3</code>。</p>" +
            "<p>四个顶点度数全为奇数，<b>奇度顶点有 4 个，既不是 0 也不是 2</b>，由 Euler 路径判据，不存在走遍全部七座桥恰一次的路线。</p>" +
            "<p><b>(2)(a)</b> <code>K<sub>4</sub></code>：每个顶点度数为 3（奇数），4 个奇度顶点。故<b>无 Euler 回路，也无 Euler 路径</b>。</p>" +
            "<p><b>(2)(b)</b> <code>K<sub>5</sub></code>：每个顶点度数为 4（偶数），连通。故<b>有 Euler 回路</b>（5 个顶点的完全图可以一笔画回到起点）。</p>" +
            "<p><b>(2)(c)</b> <code>K<sub>3,3</sub></code>：每个顶点度数为 3（奇数），共 6 个奇度顶点。故<b>无 Euler 回路，也无 Euler 路径</b>。</p>" +
            "<p><b>(2)(d)</b> 三角形 <code>abc</code> + 边 <code>cd</code>：<code>deg(a) = deg(b) = 2</code>（偶），<code>deg(c) = 3</code>（奇），<code>deg(d) = 1</code>（奇）。恰有 2 个奇度顶点 <code>c, d</code>，连通。故<b>有 Euler 路径</b>（从 <code>d</code> 出发到 <code>c</code> 结束，例如 <code>d-c-a-b-c</code>），但无 Euler 回路。</p>" +
            "<p><b>(2)(e)</b> 取一个「<code>H</code> 形」：中心两个顶点 <code>u–v</code> 相连，<code>u</code> 再接 <code>u<sub>1</sub>, u<sub>2</sub></code>，<code>v</code> 再接 <code>v<sub>1</sub>, v<sub>2</sub></code>。则 <code>deg(u) = deg(v) = 3</code>（各连 2 个端顶点 + 互相连接），<code>deg(u<sub>i</sub>) = deg(v<sub>i</sub>) = 1</code>。奇度顶点有 4 个（<code>u, v, u<sub>1</sub>, v<sub>1</sub></code> 中按实际计：<code>u, v</code> 度 3 为奇，四个端顶点度 1 为奇，共 6 个奇数度顶点）。故<b>无 Euler 回路也无 Euler 路径</b>。</p>" +
            "<p>（若改为 <code>u</code> 接 3 个端顶点、<code>v</code> 接 1 个端顶点：则 <code>deg(u) = 4, deg(v) = 2</code> 为偶，端顶点度数全为 1（4 个奇度），仍无 Euler 路径；若 <code>u, v</code> 各接 1 个端顶点且有一条重复边，需按具体图分别计算。）</p>",
          note:
            "<b>「一笔画」问题的完整判据可以总结成一张表</b>：<b>奇度顶点数 = 0</b> → 存在 Euler 回路（可从任一点出发）；<b>= 2</b> → 存在 Euler 路径（必须从奇度点出发、另一奇度点结束）；<b>≥ 4</b> → 不存在。另需连通（孤立点不含边时可忽略）。<b>这个判据在实际中的用途</b>：邮递员问题（Chinese postman problem，中国数学家管梅谷 1962 年提出）问「走遍所有街道至少一次的最短路」——当存在奇度顶点时，需要「重复走某些边」把它们配对，这就是一个最小权匹配问题（正是下一子节「匹配」的内容）。<b>注意 Euler 回路要求「每条边恰一次」，而 Hamilton 回路要求「每个顶点恰一次」</b>，两个问题的难度天差地别。"
        },
        {
          kind: "ctr",
          t: "反例：连通且每个顶点度数为偶数也不是「二部图」或「树」",
          d:
            "<p>取 <code>G = C<sub>3</sub></code>（三角形 <code>abc</code>）：</p>" +
            "<p>(1) <code>G</code> 连通，且 <code>deg(a) = deg(b) = deg(c) = 2</code> 全为偶数——故由 Euler 定理，<code>G</code> 有 Euler 回路（<code>a-b-c-a</code>）。</p>" +
            "<p>(2) 但 <code>C<sub>3</sub></code> <b>不是二部图</b>：它的唯一圈长度为 3，是奇圈（由「无奇圈定理」即知）。</p>" +
            "<p>(3) <code>C<sub>3</sub></code> <b>不是树</b>：树要求无圈，而它有一个圈。</p>" +
            "<p>(4) 另取 <code>G = C<sub>5</sub></code>（五边形）：度数全为 2（偶数），连通，故有 Euler 回路；但 <code>C<sub>5</sub></code> 仍然不是二部图（奇圈长度 5），也不是树。</p>",
          note:
            "<b>这个反例的作用是打破「度数条件能推出结构类型」的错觉。</b>「所有度数为偶数」只保证 <b>Euler 回路的存在</b>（一条边的遍历路径），它与「无奇圈」（二部性）、「无圈」（树/森林）是三个独立的性质。<b>容易混淆的对照表</b>：<ul><li>Euler 回路 ⟺ 连通 + 全偶度；</li><li>二部 ⟺ 无奇圈；</li><li>树 ⟺ 连通 + 无圈 ⟺ 连通 + <code>m = n − 1</code>；</li><li>Hamilton 回路 ⟺ 无简单判据（NP 完全）。</li></ul>把它们分开记，可以避免一大类错误。"
        }
      ]
    },
    /* ==================== 4. 树、生成树与最小生成树 ==================== */
    {
      id: "trees",
      t: "树、生成树与最小生成树",
      p:
        "<p>树是「最省的连通图」：<b>用 <code>n − 1</code> 条边把 <code>n</code> 个顶点连成一个整体，一条不多、一条不少。</b>这个「恰好」使树成为图论中唯一能被完全刻画、完全计数的图类——也正是它成为数据结构、算法、网络设计的核心的原因。</p>" +
        "<p>本节的第一件事是<b>树的等价刻画定理</b>：无圈连通、唯一路径、连通且 <code>m = n − 1</code>、无圈且 <code>m = n − 1</code>、极小连通、极大无圈——六条性质两两等价。这类「一个对象有多重刻画」的定理在数学中非常宝贵，因为每条刻画都提供一种检验方式与一类构造方法。第二件事是<b>生成树</b>：任何连通图都有生成树，这一点是「连通性可以被一棵树见证」的精确表述，也是网络设计与算法分析的基石。</p>" +
        "<p>第三件事是<b>最小生成树（MST）</b>：当边带权时，如何在所有生成树中选出总权最小者？Kruskal 算法与 Prim 算法都只做局部最优选择却得到全局最优——这一「贪心有效」的现象值得追问：<b>它为什么有效？</b>答案是两条结构引理（割引理与圈引理），本节会给完整证明。第四件事是 Cayley 公式 <code>n<sup>n−2</sup></code>：<code>n</code> 个有标号顶点的生成树（即树本身）恰有 <code>n<sup>n−2</sup></code> 个。<b>它的 Prüfer 编码证明是「双射证明」的典范</b>——不数树，而是把树与长度为 <code>n − 2</code> 的序列建立一一对应。</p>",
      kps: [
        {
          kind: "def",
          t: "森林、树与生成树",
          d:
            "<p><b>森林</b>指不含简单圈的图（无圈图）。<b>树</b>指连通的无圈图。树的顶点数记 <code>n</code>，边数记 <code>m</code>。<b>叶子</b>指度为 1 的顶点。<code>G</code> 的<b>生成树</b>（spanning tree）指 <code>G</code> 的一个子图 <code>T</code>，满足 <code>T</code> 是树且 <code>V(T) = V(G)</code>（含全部顶点）。</p>" +
            "<p>森林的连通分量都是树，故若森林有 <code>n</code> 个顶点、<code>c</code> 个分量，则 <code>m = n − c</code>（由「树满足 <code>m = n−1</code>」求和）。</p>",
          note:
            "<b>树与森林的区别只有一条：连通性</b>。森林的每条边都是「桥」（删去即增加分量数），这一性质（下一条定理）是「树没有冗余」的精确说法，也是「<b>树 = 网络的最小连通骨干</b>」这一直觉的来源。注意「无圈」与「无环」是同一件事（<code>acyclic</code>），不要把「简单圈」（cycle）与「回路/闭途径」（closed walk）混淆。<b>平凡的边界情形</b>：单个顶点（<code>n = 1, m = 0</code>）是树；空图是否为树视约定而定，本小节采用「树至少一个顶点」的约定。"
        },
        {
          kind: "thm",
          t: "树的等价刻画定理（六条等价）",
          st:
            "<p>设 <code>T</code> 是 <code>n</code> 个顶点（<code>n ≥ 1</code>）、<code>m</code> 条边的简单图。则下列命题等价：</p>" +
            "<p>(a) <code>T</code> 是树（连通且无圈）；</p>" +
            "<p>(b) <code>T</code> 连通且 <code>m = n − 1</code>；</p>" +
            "<p>(c) <code>T</code> 无圈（森林）且 <code>m = n − 1</code>；</p>" +
            "<p>(d) <code>T</code> 中任意两顶点之间有<b>唯一</b>路径；</p>" +
            "<p>(e) <code>T</code> 连通，且删去任意一条边后不连通（<b>极小连通</b>：每条边是桥）；</p>" +
            "<p>(f) <code>T</code> 无圈，且添加任意一条新边（连接两个原不相邻的顶点）后恰好产生一个圈（<b>极大无圈</b>）。</p>",
          pf:
            "<p>证明成环：<code>(a) ⇒ (b) ⇒ (c) ⇒ (a)</code>，<code>(a) ⇒ (d) ⇒ (a)</code>，<code>(a) ⇒ (e) ⇒ (a)</code>，<code>(a) ⇒ (f) ⇒ (a)</code>。</p>" +
            "<p><b>(a) ⇒ (b)</b>：<code>T</code> 连通是定义的一部分。对边数归纳证明 <code>m = n − 1</code>。当 <code>n = 1</code>：连通无圈且无自环迫使 <code>m = 0 = n − 1</code>。设 <code>n ≥ 2</code>。<b>先证 <code>T</code> 有叶子。</b>从任一顶点出发，沿边连续行走，每次走到新顶点——若走到一个已访问过的顶点，则由第一节「途径可抹重得路径」得存在一个简单圈，与无圈矛盾；故该行走必须不断遇到新顶点，而顶点有限，必在某个顶点 <code>u</code> 处停止，此时 <code>u</code> 不可能再走新的边（否则可继续），即 <code>deg(u) = 0</code> 或 <code>u</code> 的全部邻点都已访问。若 <code>deg(u) = 0</code>，则（<code>n ≥ 2</code>、连通）不可能，故 <code>u</code> 有邻点且全部已访问；取第一个被访问的邻点 <code>w</code>（<code>w</code> 是 <code>u</code> 的邻点中访问次序最早者），则从 <code>w</code> 到 <code>u</code> 的行走段与边 <code>uw</code> 构成一个简单圈？——更标准的做法：<b>取 <code>T</code> 中一条最长路径 <code>P = v<sub>0</sub>v<sub>1</sub>⋯v<sub>k</sub></code>（<code>k ≥ 1</code>，因 <code>n ≥ 2</code> 且连通）。断言 <code>v<sub>0</sub></code> 是叶子。</b>若 <code>deg(v<sub>0</sub>) ≥ 2</code>，则 <code>v<sub>0</sub></code> 有邻点 <code>u ≠ v<sub>1</sub></code>。若 <code>u</code> 不在 <code>P</code> 上，则可把 <code>P</code> 延长为 <code>u v<sub>0</sub>v<sub>1</sub>⋯v<sub>k</sub></code>，与 <code>P</code> 最长矛盾。若 <code>u = v<sub>i</sub></code>（<code>i ≥ 2</code>），则 <code>v<sub>0</sub>v<sub>1</sub>⋯v<sub>i</sub>v<sub>0</sub></code> 是简单圈（长度 <code>i + 1 ≥ 3</code>），与无圈矛盾。故 <code>deg(v<sub>0</sub>) = 1</code>。</p>" +
            "<p>取叶子 <code>u</code>（<code>deg(u) = 1</code>，唯一邻点记为 <code>w</code>）。令 <code>T′ = T − u</code>（删顶点 <code>u</code> 与其关联边）。则 <code>T′</code> 有 <code>n − 1</code> 个顶点、<code>m − 1</code> 条边，且<b>仍连通</b>（<code>T</code> 中任何不含 <code>u</code> 的路径仍在 <code>T′</code> 中；含 <code>u</code> 的路径必形如「…经过 <code>u</code>…」，因 <code>deg(u) = 1</code>，<code>u</code> 只能在路径端点，可去掉），<b>仍无圈</b>（子图无圈）。故 <code>T′</code> 是树。由归纳假设 <code>m − 1 = (n−1) − 1 = n − 2</code>，故 <code>m = n − 1</code>。</p>" +
            "<p><b>(b) ⇒ (c)</b>：只需证连通 + <code>m = n − 1</code> 蕴含无圈。设 <code>T</code> 连通且 <code>m = n − 1</code>，但含某个简单圈 <code>C</code>。从 <code>C</code> 上任取一条边 <code>e</code>，令 <code>T′ = T − e</code>。<b>断言 <code>T′</code> 仍连通</b>：任取 <code>u, v</code>，在 <code>T</code> 中有路径 <code>P</code>；若 <code>P</code> 不含 <code>e</code> 则已在 <code>T′</code> 中；若 <code>P</code> 含 <code>e</code>，把 <code>e</code> 那一段替换为「沿圈 <code>C</code> 的另一侧从 <code>e</code> 的一端走到另一端」（因 <code>C − e</code> 是一条连通的路），得到 <code>T′</code> 中的途径。故 <code>T′</code> 连通，有 <code>n</code> 个顶点、<code>n − 2</code> 条边。但由前面的结论 (i)（连通图 <code>m ≥ n − c = n − 1</code>，这里 <code>c = 1</code>），<code>T′</code> 应有 <code>m ≥ n − 1</code>，与 <code>m = n − 2</code> 矛盾。故 <code>T</code> 无圈。</p>" +
            "<p><b>(c) ⇒ (a)</b>：需证无圈 + <code>m = n − 1</code> 蕴含连通。<code>T</code> 是森林，设有 <code>c</code> 个分量，每个分量是树。对每个分量（顶点数 <code>n<sub>i</sub></code>、边数 <code>m<sub>i</sub></code>），由 (a)⇒(b) 得 <code>m<sub>i</sub> = n<sub>i</sub> − 1</code>。求和得 <code>m = n − c</code>。又 <code>m = n − 1</code>，故 <code>c = 1</code>，即 <code>T</code> 连通，从而是树。</p>" +
            "<p><b>(a) ⇒ (d)</b>：连通给出路径存在性。设有两条不同的 <code>u</code>-<code>v</code> 路径 <code>P<sub>1</sub>, P<sub>2</sub></code>。因它们不同，存在一条 <code>P<sub>1</sub></code> 上有而 <code>P<sub>2</sub></code> 上没有的边 <code>e = xy</code>。在 <code>P<sub>1</sub></code> 上 <code>e</code> 的「内侧」路径 <code>x → u</code> 与「外侧」<code>y → v</code> 与 <code>P<sub>2</sub></code> 拼起来，可得一个包含 <code>e</code> 的简单圈（标准做法：取 <code>P<sub>1</sub> Δ P<sub>2</sub></code>（对称差）中的边，它构成一个或多个圈的并，因 <code>P<sub>1</sub> ≠ P<sub>2</sub></code> 故非空，从而含一个圈），与无圈矛盾。故路径唯一。</p>" +
            "<p><b>(d) ⇒ (a)</b>：路径存在给出连通。若有圈 <code>v<sub>0</sub>v<sub>1</sub>⋯v<sub>k</sub>v<sub>0</sub></code>，则 <code>v<sub>0</sub></code> 到 <code>v<sub>1</sub></code> 有两条不同路径（直接边 <code>v<sub>0</sub>v<sub>1</sub></code>，以及 <code>v<sub>1</sub>v<sub>2</sub>⋯v<sub>k</sub>v<sub>0</sub></code>），与唯一性矛盾。故无圈。</p>" +
            "<p><b>(a) ⇒ (e)</b>：连通已知。取任意边 <code>e = uv</code>。若 <code>T − e</code> 仍连通，则有 <code>u</code>-<code>v</code> 路径 <code>P</code> 不含 <code>e</code>，于是 <code>P + e</code> 是圈，与无圈矛盾。故 <code>T − e</code> 不连通，每条边是桥。</p>" +
            "<p><b>(e) ⇒ (a)</b>：连通已知。若含圈 <code>C</code>，取 <code>e ∈ C</code>，则如 (b)⇒(c) 中所示 <code>T − e</code> 仍连通，与 (e) 矛盾。故无圈。</p>" +
            "<p><b>(a) ⇒ (f)</b>：无圈已知。取 <code>u, v</code> 不相邻。<code>T + uv</code> 中有圈：<code>T</code> 中 <code>u</code>-<code>v</code> 的唯一路径 + 新边 <code>uv</code>。<b>恰有一个圈</b>：任取 <code>T + uv</code> 中的圈 <code>C</code>，它必含 <code>uv</code>（因 <code>T</code> 无圈），故 <code>C − uv</code> 是 <code>T</code> 中 <code>u</code>-<code>v</code> 路径，由唯一性只能是那条唯一路径。故 <code>C</code> 唯一。</p>" +
            "<p><b>(f) ⇒ (a)</b>：无圈已知。若 <code>T</code> 不连通，取两个不同分量的顶点 <code>u, v</code>，则 <code>T + uv</code> 中无圈（<code>T</code> 无圈，加一条连接不同分量的边也不产生圈），与 (f) 矛盾。故 <code>T</code> 连通。∎</p>",
          note:
            "<b>这条定理是本小节的枢纽</b>，它的每一条都在后面被独立使用：(b) 用于「计数」（<code>m = n − 1</code> 是做归纳的常用形式）；(c) 用于「森林」的一般情形；(d) 用于「唯一路径 ⇒ 良定义」（例如定义「树上两点间的距离」时依赖唯一性，定义 Prüfer 编码时依赖唯一路径的存在性）；(e) 用于「桥」与网络可靠性；(f) 用于「最小生成树的割性质」与「极大无圈子图」的存在性。<b>六条等价性的证明结构值得学习</b>：我们没有直接两两证明（那要 30 条），而是证明「<code>(a)</code> 与其他五条互相推出」——这是证明多命题等价的<b>标准省力策略：选一个「中心命题」，证明它与其他每一个都等价</b>（需要 <code>2(n−1)</code> 条推演而不是 <code>n(n−1)</code> 条）。"
        },
        {
          kind: "cor",
          t: "推论：每个连通图都有生成树；生成树的刻画",
          st:
            "<p>(i) 连通图 <code>G</code> 必含生成树；</p>" +
            "<p>(ii) 若 <code>G</code> 连通且 <code>T</code> 是 <code>G</code> 的一个<b>极大无圈子图</b>（含全部顶点、不能再加边而不产生圈），则 <code>T</code> 是生成树；</p>" +
            "<p>(iii) <code>G</code> 连通 <code>⟺</code> <code>G</code> 有生成树；</p>" +
            "<p>(iv) <code>G</code> 有生成树 <code>⟹ |E(G)| ≥ |V(G)| − 1</code>（且 <code>G</code> 连通时才有生成树）。</p>",
          pf:
            "<p><b>(i) 与 (ii)</b>：设 <code>G</code> 连通。考虑集合</p>" +
            "<p><code>𝓕 = { F ⊆ E(G) : 子图 (V(G), F) 无圈 }</code>，</p>" +
            "<p>按 <code>⊆</code> 偏序。<code>𝓕</code> 非空（<code>F = ∅</code> 无圈）。<b>验证「链有上界」</b>：设 <code>F<sub>1</sub> ⊆ F<sub>2</sub> ⊆ ⋯</code> 是链，令 <code>F<sup>∗</sup> = ∪F<sub>i</sub></code>。若 <code>(V, F<sup>∗</sup>)</code> 含圈 <code>C</code>，则 <code>C</code> 的边只有有限多条，每条属于某个 <code>F<sub>i</sub></code>，取这些指标的最大者 <code>F<sub>N</sub></code>，则 <code>C ⊆ F<sub>N</sub></code>，与 <code>F<sub>N</sub></code> 无圈矛盾。故 <code>F<sup>∗</sup> ∈ 𝓕</code>，是链的上界。（若 <code>E</code> 有限可直接用「取边数最大者」，无须 Zorn 引理。）由 Zorn 引理（或有限情形下直接取 <code>|F|</code> 最大者），存在极大元 <code>T</code>。</p>" +
            "<p>由 (ii) 的极大性，<code>T</code> 不能通过加边保持无圈，故 <b>对任意 <code>u, v ∈ V</code>，若 <code>u, v</code> 不相邻于 <code>T</code>，则加边 <code>uv</code> 产生圈</b>，即 <code>T</code> 中已有 <code>u</code>-<code>v</code> 路径，故 <code>u, v</code> 在 <code>T</code> 中连通。故 <code>T</code> 连通。从而 <code>T</code> 是连通无圈图，即生成树。</p>" +
            "<p><b>(iii)</b>（⇒）由 (i)。（⇐）生成树含全部顶点且连通，故 <code>G</code> 连通。</p>" +
            "<p><b>(iv)</b> 生成树 <code>T</code> 有 <code>n − 1</code> 条边且 <code>E(T) ⊆ E(G)</code>，故 <code>|E(G)| ≥ n − 1</code>。∎</p>",
          note:
            "<b>(i) 的证明给出一条「先证局部极大、再证局部极大即全局」的普适思路</b>——这也是后面 Kruskal 算法与最大流算法的证明骨架。<b>它的具体算法意义</b>：用 DFS 或 BFS 遍历图，保留「走向新顶点」的那些边，得到的 <code>n − 1</code> 条边恰好构成生成树（DFS 生成树、BFS 生成树），这个「遍历即生成」的事实使生成树的构造在 <code>O(n + m)</code> 时间内完成。<b>(iii) 是本小节一个重要的「重述」</b>：把连通性这个「存在路径」的定性性质，转化为「存在生成树」的定量存在性——这是数学中「把一个性质等价于某个对象的存在性」这一强大手法的又一个例子。"
        },
        {
          kind: "thm",
          t: "MST 的两条结构引理：割引理与圈引理",
          st:
            "<p>设 <code>G</code> 连通，<code>w : E → ℝ</code> 是权函数，且<b>各边权互不相同</b>（不失一般性，见下条注）。</p>" +
            "<p><b>割引理（cut property）</b>：设 <code>(S, V \\ S)</code> 是 <code>G</code> 的一个割（<code>S ≠ ∅, S ≠ V</code>）。设 <code>e</code> 是跨该割的边中<b>权最小</b>者。则 <code>e</code> 属于 <code>G</code> 的<b>每</b>一棵最小生成树。</p>" +
            "<p><b>圈引理（cycle property）</b>：设 <code>C</code> 是 <code>G</code> 的一个圈，<code>e ∈ C</code> 是 <code>C</code> 上<b>权最大</b>者。则 <code>e</code> 不属于 <code>G</code> 的<b>任何</b>最小生成树。</p>",
          pf:
            "<p><b>割引理。</b>设 <code>T</code> 是任一 MST。若 <code>e ∈ T</code> 已证。设 <code>e = xy ∉ T</code>（<code>x ∈ S, y ∉ S</code>）。由树的性质 (d)，<code>T</code> 中 <code>x</code>-<code>y</code> 有唯一路径 <code>P</code>。因为 <code>P</code> 从 <code>S</code> 内走到 <code>S</code> 外，<code>P</code> 中必有一条边 <code>f = uv</code> 跨越割 <code>(S, V\\S)</code>（<code>u ∈ S, v ∉ S</code>）。</p>" +
            "<p>由 <code>e</code> 是跨割边中权最小者：<code>w(e) ≤ w(f)</code>；由权互不相同：<code>w(e) &lt; w(f)</code>。</p>" +
            "<p>考察 <code>T′ = (T − f) + e</code>。由树的性质 (f)（<code>T</code> 无圈 + 加一条边）或直接验证：<code>T − f</code> 有恰好两个分量（因 <code>f</code> 是 <code>T</code> 的桥），一个含 <code>x</code>（在 <code>S</code> 侧）、一个含 <code>y</code>；边 <code>e = xy</code> 连接两侧，故 <code>T − f + e</code> 连通且仍有 <code>n − 1</code> 条边，由树的性质 (b) 它是树（生成树）。</p>" +
            "<p>其总权 <code>w(T′) = w(T) − w(f) + w(e) &lt; w(T)</code>，与 <code>T</code> 是 MST 矛盾。故 <code>e ∈ T</code>。</p>" +
            "<p><b>圈引理。</b>设 <code>T</code> 是任一 MST，且 <code>e = xy ∈ C ∩ T</code>（若 <code>e ∉ T</code> 已证）。</p>" +
            "<p>考察 <code>T − e</code>：它有两个分量 <code>S</code> 与 <code>V \\ S</code>（<code>x ∈ S, y ∉ S</code>）。圈 <code>C</code> 从 <code>x</code> 出发沿 <code>C \\ {e}</code> 走到 <code>y</code>，此路上必有另一条边 <code>f = uv</code> 跨越割 <code>(S, V\\S)</code>。由 <code>e</code> 是 <code>C</code> 上权最大者：<code>w(f) &lt; w(e)</code>。</p>" +
            "<p>考察 <code>T′ = (T − e) + f</code>：由与上面相同的推理，它是生成树，且 <code>w(T′) = w(T) − w(e) + w(f) &lt; w(T)</code>，与 <code>T</code> 是 MST 矛盾。故 <code>e ∉ T</code>。∎</p>",
          note:
            "<b>两条引理的证明用的是同一个「交换论证（exchange argument）」</b>：<b>假设最优解不含（含）某元素，通过一次交换得到更优解，矛盾。</b>这是贪心算法正确性证明的头号套路，在最小生成树、Huffman 编码、区间调度、分数背包等问题中都是主力。<b>「权互不相同」的假设</b>可以去掉，办法是（1）把权 <code>w(e)</code> 换成 <code>w(e) + ε·(e 的编号)</code> 使互异，或（2）把结论改为「存在某棵 MST 含 <code>e</code>」以及「若 <code>e</code> 是<b>唯一</b>最大则不含」，从而 MST 可能在权相等时有多棵。这两种处理方法在算法教科书中有标准写法。<b>注意两条引理的方向相反</b>：割引理说「最轻的跨割边<b>必在</b>」、圈引理说「最重的圈边<b>必不在</b>」——它们分别对应 Kruskal 算法（按圈引理删重）与 Prim 算法（按割引理生长）。"
        },
        {
          kind: "thm",
          t: "Kruskal 算法与 Prim 算法的正确性",
          st:
            "<p><b>Kruskal 算法</b>：把边按权从小到大排序，依次考察每条边；若它不与已选的边构成圈，则选入；否则放弃。直到选满 <code>n − 1</code> 条边。<b>输出是最小生成树。</b></p>" +
            "<p><b>Prim 算法</b>：从任一顶点 <code>r</code> 出发，令 <code>S = {r}</code>；反复取跨割 <code>(S, V\\S)</code> 中权最小的边 <code>e</code>，把 <code>e</code> 及其 <code>S</code> 外的端点加入，直到 <code>S = V</code>。<b>输出是最小生成树。</b></p>",
          pf:
            "<p><b>Prim 算法正确性。</b>算法产生一棵生成树 <code>T</code>（每步加一条跨割边，加入 <code>n − 1</code> 条边后 <code>S = V</code>，<code>T</code> 连通且 <code>|T| = n − 1</code>，由树的性质 (b) 是生成树）。</p>" +
            "<p>要证 <code>T</code> 是最小生成树。设 <code>T<sup>∗</sup></code> 是任一 MST。用<b>归纳法</b>证明：算法在第 <code>k</code> 步选出的 <code>S<sub>k</sub></code>（<code>|S<sub>k</sub>| = k</code>）所诱导的子树 <code>T<sub>k</sub></code>，在「<code>S<sub>k</sub></code> 上的生成树的总权」中是最小的？——更简洁的办法是<b>直接使用割引理</b>：</p>" +
            "<p>算法第 <code>k + 1</code> 步选边 <code>e = xy</code>（<code>x ∈ S<sub>k</sub>, y ∉ S<sub>k</sub></code>），它是跨割 <code>(S<sub>k</sub>, V \\ S<sub>k</sub>)</code> 的最小权边。由<b>割引理</b>，<code>e</code> 属于<b>每</b>一棵 MST。因此算法每一步选入的边都属于每一棵 MST——特别地，都属于同一棵 MST <code>T<sup>∗</sup></code>。算法共选 <code>n − 1</code> 条边，而 <code>T<sup>∗</sup></code> 也只有 <code>n − 1</code> 条边，且 <code>T<sup>∗</sup></code> 含全部被选的边，故 <code>T = T<sup>∗</sup></code>，<code>T</code> 是最小生成树。</p>" +
            "<p><b>Kruskal 算法正确性。</b>算法产生的边集 <code>T</code> 无圈（按规则拒绝产生圈的边），且在算法结束时<b>极大无圈</b>（若存在一条未考察的边 <code>e</code> 加入后不产生圈，那么算法考察 <code>e</code> 时会选入它），故由生成树的刻画 <code>(f) ⇒ (a)</code>（无圈 + 极大无圈 ⇒ 连通）知 <code>T</code> 是生成树（这里需注意：算法结束时所有边已考察，且 <code>G</code> 连通保证 <code>T</code> 连通——更直接地，若 <code>T</code> 不连通，取两个分量的顶点 <code>u, v</code>，<code>G</code> 中的 <code>u</code>-<code>v</code> 路径上必有一条跨分量的边，该边加入 <code>T</code> 不产生圈，与极大性矛盾）。</p>" +
            "<p>再证最优性。设 <code>T<sup>∗</sup></code> 是任一 MST。按权的升序考察，设 <code>T</code> 与 <code>T<sup>∗</sup></code> 的第一条不同的边是 <code>e</code>（即 <code>T</code> 含 <code>e</code> 而 <code>T<sup>∗</sup></code> 不含）。因 Kruskal 按升序处理且选了 <code>e</code>（说明 <code>e</code> 与之前已选边不构成圈），而 <code>T<sup>∗</sup></code> 未选 <code>e</code>：考察 <code>T<sup>∗</sup> + e</code> 中的唯一圈 <code>C</code>（树的性质 (f)）。<code>C</code> 上除 <code>e</code> 外的边必然有权 <code>≥ w(e)</code>（否则在 Kruskal 中它应排在 <code>e</code> 之前，而它也没有与更早的边成圈，就会被选入；但它不在 <code>T</code> 中，矛盾）。取 <code>C</code> 上一条权 <code>&gt; w(e)</code> 的边 <code>f ≠ e</code>（若所有边权都等于 <code>w(e)</code>，则 <code>T′ = T<sup>∗</sup> − f + e</code> 也是 MST 且与 <code>T</code> 的公共边更多）。令 <code>T′ = T<sup>∗</sup> − f + e</code>：它是生成树，<code>w(T′) = w(T<sup>∗</sup>) − w(f) + w(e) ≤ w(T<sup>∗</sup>)</code>，故 <code>T′</code> 也是 MST 且与 <code>T</code> 的公共边比 <code>T<sup>∗</sup></code> 多一条。对「与 <code>T</code> 的公共边数」做归纳，即可得 <code>T</code> 本身是最小生成树。∎</p>",
          note:
            "<b>两个算法的正确性证明共用「割引理」这一核心</b>：Prim 直接用它（每步都在用割引理），Kruskal 则在「交换论证」中用圈引理。这也提示了两个算法的适用场景：<b>Prim 适合稠密图</b>（<code>O(n²)</code> 用邻接矩阵，或 <code>O(m log n)</code> 用堆），因为它逐层「生长」一个连通块；<b>Kruskal 适合稀疏图</b>（<code>O(m log m)</code>，主要是排序代价），因为它与图的连通结构（并查集 Union-Find）自然配合。<b>一个值得注意的细节</b>：这两个算法都只做「局部最优选择」，但由割引理/圈引理保证全局最优——这类算法称为<b>拟阵（matroid）上的贪心算法</b>，其一般理论（Edmonds 1971）说：<b>一个组合优化问题能用贪心求解，当且仅当它的可行集构成拟阵</b>。MST 的可行集（无圈子集）正是「图拟阵」，这是这两个算法优雅的根本原因。"
        },
        {
          kind: "thm",
          t: "Cayley 公式 nⁿ⁻² 与 Prüfer 编码",
          st:
            "<p><b>Cayley 公式</b>：设 <code>K<sub>n</sub></code> 是完全图（<code>n ≥ 2</code>），则 <code>K<sub>n</sub></code> 的生成树（即有标号树）个数为</p>" +
            "<p><code>τ(K<sub>n</sub>) = n<sup>n−2</sup></code>。</p>" +
            "<p><b>Prüfer 编码</b>：<code>n</code> 个顶点（标号 <code>1, …, n</code>）的树与长度为 <code>n − 2</code>、每项取值于 <code>{1, …, n}</code> 的序列之间存在<b>双射</b>。</p>",
          pf:
            "<p>我们证明「树 <code>↔</code> Prüfer 序列」是一个双射。因长度为 <code>n−2</code> 的序列总数为 <code>n<sup>n−2</sup></code>，双射即给出 Cayley 公式。</p>" +
            "<p><b>一、树 → 序列（编码）。</b>输入一棵树 <code>T</code>（<code>n ≥ 2</code> 个顶点，标号 <code>1, …, n</code>），输出长度为 <code>n − 2</code> 的序列。</p>" +
            "<p>重复下列步骤 <code>n − 2</code> 次：</p>" +
            "<p>(1) 令 <code>ℓ</code> = 当前树中<b>标号最小的叶子</b>；</p>" +
            "<p>(2) 把 <code>ℓ</code> 的唯一邻点的标号追加到序列末尾；</p>" +
            "<p>(3) 从树中删去 <code>ℓ</code>。</p>" +
            "<p>每次删去一个叶子，顶点数减少 1，树仍为树（因删叶子保持连通与无圈）。做完 <code>n − 2</code> 次后剩 2 个顶点（一条边），停止。故序列长度为 <code>n − 2</code>，每项是某顶点的标号，<b>编码是良定义的</b>（每一步的最小叶子唯一，故结果不依赖选择）。</p>" +
            "<p><b>二、序列 → 树（解码）。</b>输入序列 <code>a = (a<sub>1</sub>, …, a<sub>n−2</sub>)</code>，每项 <code>a<sub>i</sub> ∈ {1, …, n}</code>。算法：</p>" +
            "<p>维护「未出现的标号表」的<b>剩余计数</b>：令 <code>c<sub>v</sub></code> = 标号 <code>v</code> 在 <code>a</code> 中出现的次数（<code>v = 1, …, n</code>）。</p>" +
            "<p>对 <code>i = 1, 2, …, n − 2</code>：</p>" +
            "<p>(1) 令 <code>ℓ<sub>i</sub></code> = 当前满足 <code>c<sub>v</sub> = 0</code> 的<b>最小</b>标号 <code>v</code>；</p>" +
            "<p>(2) 输出边 <code>{ℓ<sub>i</sub>, a<sub>i</sub>}</code>；</p>" +
            "<p>(3) 令 <code>c<sub>a<sub>i</sub></sub> ← c<sub>a<sub>i</sub></sub> − 1</code>，并把 <code>ℓ<sub>i</sub></code> 标记为「已用」（等效地把 <code>c<sub>ℓ<sub>i</sub></sub></code> 设为无法再被选，或用一个布尔数组）。</p>" +
            "<p>最后剩两个未被使用的标号 <code>u, v</code>，输出边 <code>{u, v}</code>。共输出 <code>n − 1</code> 条边。</p>" +
            "<p><b>三、解码输出的是树。</b>输出 <code>n − 1</code> 条边；要证连通且无圈，等价于证无圈（因 <code>n</code> 个顶点、<code>n − 1</code> 条边且无圈 ⟹ 树）。设 <code>G′</code> 是输出边构成的图。</p>" +
            "<p>用反证法证无圈：假若 <code>G′</code> 含一个圈 <code>C</code>。在解码过程中，每当输出边 <code>{ℓ<sub>i</sub>, a<sub>i</sub>}</code> 时，<code>ℓ<sub>i</sub></code> 被标记为「不再使用」（此后不会再作为任何输出的端点出现），即在后续过程中 <code>ℓ<sub>i</sub></code> 成为孤立于后续输出之外的顶点——<b>更精确地：在输出了边 <code>{ℓ<sub>i</sub>, a<sub>i</sub>}</code> 之后，<code>ℓ<sub>i</sub></code> 不会再出现在任何后续输出的边中</b>（因它已被标记，不会再被选为 <code>ℓ<sub>j</sub></code>；而它作为 <code>a<sub>j</sub></code> 出现的次数已被 <code>c</code> 计数扣完，若 <code>c<sub>ℓ<sub>i</sub></sub> = 0</code> 才被选为 <code>ℓ<sub>i</sub></code>，说明它在序列中已无剩余出现）。因此 <code>ℓ<sub>1</sub>, ℓ<sub>2</sub>, …, ℓ<sub>n−2</sub></code> 互不相同，且每个 <code>ℓ<sub>i</sub></code> 只出现在输出边 <code>{ℓ<sub>i</sub>, a<sub>i</sub>}</code> 中一次。于是 <code>G′</code> 中每个 <code>ℓ<sub>i</sub></code> 的度数为 1！只有最后两个标号 <code>u, v</code> 的度数可能更大。故 <code>G′</code> 中只有一个可能含圈的顶点对（<code>u, v</code>），且 <code>G′</code> 的所有边都与 <code>u</code> 或 <code>v</code> 关联？——更简单的结论：<b><code>G′</code> 中除 <code>u, v</code> 外每个顶点的度数为 1，故唯一可能的圈是 <code>{u,v}</code> 这条边（长度 2，不是圈）。故 <code>G′</code> 无圈，是树。</b></p>" +
            "<p>（更严谨的写法：设 <code>T<sub>i</sub></code> 为第 <code>i</code> 步之后由「已输出的边」加「尚未使用的顶点」构成的森林；可归纳证明 <code>T<sub>i</sub></code> 始终是森林，且 <code>ℓ<sub>i</sub></code> 始终是其中一棵树的孤立叶子，故加入 <code>{ℓ<sub>i</sub>, a<sub>i</sub>}</code> 不产生圈。最后剩两个顶点时加一条边得树。）</p>" +
            "<p><b>四、编码与解码互为逆。</b></p>" +
            "<p><b>（解码 ∘ 编码 = id）：</b>设对树 <code>T</code> 编码得序列 <code>a</code>，再对 <code>a</code> 解码。需证解码给出的边集恰为 <code>E(T)</code>。<b>关键观察：<code>c<sub>v</sub> = 0</code> 当且仅当 <code>v</code> 是 <code>T</code> 的叶子</b>——因为 <code>v</code> 在 Prüfer 序列中出现 <code>deg<sub>T</sub>(v) − 1</code> 次（这是定理而非观察，需证明，见下），故 <code>c<sub>v</sub> = 0 ⟺ deg<sub>T</sub>(v) = 1 ⟺ v</code> 是叶子。编码第一步删的正是最小叶子 <code>ℓ<sub>1</sub></code>，它是 <code>c = 0</code> 的最小标号，正是解码第一步所选的 <code>ℓ<sub>1</sub></code>；输出的边 <code>{ℓ<sub>1</sub>, a<sub>1</sub>}</code> 正是 <code>ℓ<sub>1</sub></code> 在 <code>T</code> 中的关联边。对剩余树归纳，同理。故解码重建 <code>T</code>。</p>" +
            "<p><b>（编码 ∘ 解码 = id）：</b>设对任意序列 <code>a</code> 解码得树 <code>T<sub>a</sub></code>，再对 <code>T<sub>a</sub></code> 编码。对解码过程归纳：解码第 <code>i</code> 步选出的 <code>ℓ<sub>i</sub></code> 是 <code>T<sub>a</sub></code> 在剩余部分的叶子（由度数分析的对称论证），且是最小者，故编码过程选的是同一个 <code>ℓ<sub>i</sub></code>，输出同一个 <code>a<sub>i</sub></code>。故编码恢复 <code>a</code>。</p>" +
            "<p><b>五、附带结论（度数公式）。</b>由上面的分析，顶点 <code>v</code> 在 Prüfer 序列中出现的次数恰为 <code>deg<sub>T</sub>(v) − 1</code>。事实上编码时每次删去的叶子 <code>ℓ</code> 都把「它的邻点」写进序列，故 <code>deg<sub>T</sub>(v)</code> 减 1 发生在「<code>v</code> 被写入一次」或「<code>v</code> 作为某次删去的叶子」时，而后一种情况不计入；统计即得 <code>c<sub>v</sub> = deg<sub>T</sub>(v) − 1</code>（当 <code>n ≥ 2</code>，且这一个结论也可直接由「<code>∑c<sub>v</sub> = n − 2 = ∑(deg − 1) = 2(n−1) − n</code>」印证）。</p>" +
            "<p>故「树 ↔ 序列」是双射，<code>τ(K<sub>n</sub>) = n<sup>n−2</sup></code>。∎</p>",
          note:
            "<b>Cayley 公式的 Prüfer 编码证明是「双射证明」的第一范本</b>：不要直接去数树（那几乎无法下手），而要找一棵树的「编码」使编码与树一一对应，再数编码（长度为 <code>n−2</code> 的序列，每项 <code>n</code> 种，共 <code>n<sup>n−2</sup></code> 个）。<b>这个套路在组合数学中反复成功</b>：Catalan 数（括号序列与树的双射）、分割恒等式（Ferrers 图与共轭分割）、排列的循环分解。<b>Prüfer 编码的三条实用副产品</b>：(1) <b>生成树的均匀随机采样</b>：均匀随机生成长度 <code>n−2</code> 的序列再解码，即得均匀随机的有标号树（这是随机图论的常用操作）；(2) <b>度数公式 <code>c<sub>v</sub> = deg(v) − 1</code></b>：由此可数出「指定各顶点度数的树有多少棵」（多项式系数），从而得到 Cayley 公式的推广 <code>(n−2)! / ∏(deg<sub>v</sub>−1)!</code> 之和形式；(3) <b>矩阵树定理（Kirchhoff）的验证</b>：对 <code>K<sub>n</sub></code> 的 Laplacian 的任一余子式取行列式，结果正是 <code>n<sup>n−2</sup></code>。"
        },
        {
          kind: "ex",
          t: "例：Prüfer 编码的具体演算与回溯",
          q:
            "<p>(1) 对下列树 <code>T</code>（顶点 <code>1, …, 7</code>）求 Prüfer 序列：边集为 <code>{1-2, 1-3, 2-4, 2-5, 3-6, 3-7}</code>。</p>" +
            "<p>(2) 对序列 <code>a = (5, 5, 1, 1)</code> 解码成树（<code>n = 6</code>）。</p>" +
            "<p>(3) 用度数公式验证 (1) 中顶点 <code>1</code> 与 <code>2</code> 在序列中出现的次数。</p>" +
            "<p>(4) 求 <code>K<sub>4</sub></code> 的生成树个数，并列出全部 16 棵树中度数序列的分布。</p>",
          a:
            "<p><b>(1)</b> 计算各顶点度数：<code>deg(1) = 3</code>（连 2, 3），实际连 <code>2, 3</code> 共 2 条 —— 更正：边 <code>1-2, 1-3</code> 使 <code>deg(1) = 2</code>；<code>deg(2) = 3</code>（连 1, 4, 5）；<code>deg(3) = 3</code>（连 1, 6, 7）；<code>deg(4) = deg(5) = deg(6) = deg(7) = 1</code>。</p>" +
            "<p>叶子集合 <code>{4, 5, 6, 7}</code>。</p>" +
            "<p>第 1 步：最小叶子 <code>4</code>，邻点 <code>2</code>，输出 <code>2</code>，删 <code>4</code>。剩余叶子 <code>{5, 6, 7}</code>。</p>" +
            "<p>第 2 步：最小叶子 <code>5</code>，邻点 <code>2</code>，输出 <code>2</code>，删 <code>5</code>。此时 <code>deg(2) = 1</code>，<code>2</code> 成为叶子。叶子集合 <code>{2, 6, 7}</code>。</p>" +
            "<p>第 3 步：最小叶子 <code>2</code>，邻点 <code>1</code>，输出 <code>1</code>，删 <code>2</code>。<code>deg(1)</code> 变为 1，<code>1</code> 成为叶子。叶子集合 <code>{1, 6, 7}</code>。</p>" +
            "<p>第 4 步：最小叶子 <code>1</code>，邻点 <code>3</code>，输出 <code>3</code>，删 <code>1</code>。叶子集合 <code>{3, 6, 7}</code>……等，<code>deg(3) = 3</code> 减 1 后为 2，不是叶子。叶子集合 <code>{6, 7}</code>。</p>" +
            "<p>第 5 步（最后一步，需 <code>n − 2 = 5</code> 次）：最小叶子 <code>6</code>，邻点 <code>3</code>，输出 <code>3</code>，删 <code>6</code>。此时剩 <code>{3, 7}</code> 两个顶点，停止。</p>" +
            "<p>故 Prüfer 序列为 <code>a = (2, 2, 1, 3, 3)</code>。</p>" +
            "<p><b>(2)</b> 解码 <code>a = (5, 5, 1, 1)</code>，<code>n = 6</code>，需输出 <code>5</code> 条边。</p>" +
            "<p>出现次数：<code>c<sub>1</sub> = 2</code>、<code>c<sub>5</sub> = 2</code>、<code>c<sub>2</sub> = c<sub>3</sub> = c<sub>4</sub> = c<sub>6</sub> = 0</code>。</p>" +
            "<p>未用标号（<code>c = 0</code>）为 <code>{2, 3, 4, 6}</code>。</p>" +
            "<p>第 1 步：最小未用标号 <code>2</code>，<code>a<sub>1</sub> = 5</code>，输出边 <code>{2, 5}</code>；<code>c<sub>5</sub> ← 1</code>；标记 <code>2</code> 已用。</p>" +
            "<p>第 2 步：可用标号（<code>c = 0</code> 且未用）为 <code>{3, 4, 6}</code>，最小 <code>3</code>；<code>a<sub>2</sub> = 5</code>，输出边 <code>{3, 5}</code>；<code>c<sub>5</sub> ← 0</code>；标记 <code>3</code> 已用。</p>" +
            "<p>第 3 步：可用标号 <code>{4, 5, 6}</code>（<code>5</code> 的 <code>c</code> 已降为 0 且未标记），最小 <code>4</code>；<code>a<sub>3</sub> = 1</code>，输出边 <code>{4, 1}</code>；<code>c<sub>1</sub> ← 1</code>；标记 <code>4</code> 已用。</p>" +
            "<p>第 4 步：可用标号 <code>{5, 6}</code>（<code>1</code> 的 <code>c = 1 ≠ 0</code>），最小 <code>5</code>；<code>a<sub>4</sub> = 1</code>，输出边 <code>{5, 1}</code>；<code>c<sub>1</sub> ← 0</code>；标记 <code>5</code> 已用。</p>" +
            "<p>剩余未用标号：<code>{1, 6}</code>（<code>1</code> 的 <code>c</code> 已为 0 且未标记，<code>6</code> 始终 <code>c = 0</code>）。输出最后一条边 <code>{1, 6}</code>。</p>" +
            "<p>故树的边集为 <code>{2-5, 3-5, 4-1, 5-1, 1-6}</code>，共 5 条边。验证度数：<code>deg(1) = 3</code>（连 4, 5, 6），<code>deg(5) = 3</code>（连 2, 3, 1），<code>deg(2) = deg(3) = deg(4) = deg(6) = 1</code>。与度数公式一致：<code>c<sub>1</sub> = 2 = deg(1) − 1</code>，<code>c<sub>5</sub> = 2 = deg(5) − 1</code>，其余 <code>c = 0 = 1 − 1</code>。</p>" +
            "<p><b>(3)</b> 在 (1) 中 <code>a = (2, 2, 1, 3, 3)</code>：<code>2</code> 出现 2 次、<code>3</code> 出现 2 次、<code>1</code> 出现 1 次。而 <code>deg(1) = 2</code>，故 <code>deg(1) − 1 = 1 = c<sub>1</sub></code>；<code>deg(2) = 3</code>，故 <code>deg(2) − 1 = 2 = c<sub>2</sub></code>。验证通过。</p>" +
            "<p><b>(4)</b> <code>τ(K<sub>4</sub>) = 4<sup>4−2</sup> = 16</code>。</p>" +
            "<p>按 Prüfer 序列分类（序列长 <code>2</code>，每项 <code>∈ {1,2,3,4}</code>，共 <code>16</code> 个）：</p>" +
            "<ul>" +
            "<li><b>两项相同</b>（<code>(1,1),(2,2),(3,3),(4,4)</code>）：4 个序列。此时该顶点出现 2 次，<code>deg = 3</code>，对应<b>星形树</b> <code>K<sub>1,3</sub></code>（4 个星形，中心分别为 1,2,3,4）。度数序列（按顶点 1,2,3,4 排列）：如 <code>(1,1) → deg = (3,1,1,1)</code>。</li>" +
            "<li><b>两项不同</b>（<code>4 × 3 = 12</code> 个序列）：两个出现的顶点各 <code>deg = 2</code>，其余两个 <code>deg = 1</code>。对应<b>路径</b> <code>P<sub>4</sub></code>。共 12 棵树，度数序列为「两个 2、两个 1」。</li>" +
            "</ul>" +
            "<p>分布汇总：<b>度数序列 <code>(3,1,1,1)</code>（星形）共 4 棵</b>；<b>度数序列为「<code>2,2,1,1</code>」（路径）共 12 棵</b>。总计 <code>4 + 12 = 16</code>，与 Cayley 公式一致。</p>",
          note:
            "(4) 的结果可以作为一个有用的「检查工具」：<b><code>K<sub>n</sub></code> 的生成树按度数分类的计数公式</b>是 <code>(n−2)! / ∏<sub>v</sub>(deg(v) − 1)!</code>，对 <code>K<sub>4</sub></code>：星形 <code>(3,1,1,1)</code> 给出 <code>2!/(2!·0!·0!·0!) = 1</code>（对固定的中心），乘上 4 个中心选择得 4；路径 <code>(2,2,1,1)</code> 给出 <code>2!/(1!·1!·0!·0!) = 2</code>（对固定的一对内部顶点），再乘 <code>C(4,2) = 6</code> 得 12。这与 Prüfer 序列的直接计数完全吻合。<b>手算 Prüfer 编解码是检验自己是否真的理解 Cayley 公式的最好方式</b>——它把「<code>n<sup>n−2</sup></code> 这个漂亮公式」落实成了可操作的对应。"
        },
        {
          kind: "rmk",
          t: "矩阵树定理：Cayley 公式的另一条路",
          d:
            "<p><b>矩阵树定理（Kirchhoff，1847）</b>：设 <code>G</code> 是 <code>n</code> 个顶点的连通图，定义 <b>Laplacian</b> <code>L = D − A</code>，其中 <code>D = diag(deg(v<sub>1</sub>), …, deg(v<sub>n</sub>))</code> 是度数对角矩阵、<code>A</code> 是邻接矩阵。则对任意 <code>i</code>，删去 <code>L</code> 的第 <code>i</code> 行与第 <code>i</code> 列得到的 <code>(n−1)×(n−1)</code> 子矩阵 <code>L<sub>i</sub></code> 满足</p>" +
            "<p><code>τ(G) = det L<sub>i</sub></code></p>" +
            "<p>（生成树个数 = 任一余子式的行列式；对任意 <code>i</code> 结果相同）。</p>" +
            "<p>对 <code>G = K<sub>n</sub></code>：<code>L = nI − J</code>（<code>J</code> 为全 1 矩阵），删去一行一列得 <code>(n−1)×(n−1)</code> 矩阵 <code>nI − J</code>（此处 <code>J</code> 为 <code>(n−1)</code> 阶全 1 矩阵），其行列式为 <code>n<sup>n−2</sup></code>（特征值 <code>n</code>（<code>n−2</code> 重）与 <code>1</code>，行列式 <code>= n<sup>n−2</sup>·1</code>）。这就给出了 Cayley 公式的第二条证明。</p>",
          note:
            "<b>矩阵树定理的地位</b>：它是代数图论的起点之一，把「组合计数问题」转化为「行列式计算」，从而可以借助线性代数工具（特征值、谱）来处理。它在多个方向有深远影响：(1) <b>图的谱理论</b>：Laplacian 的第二小特征值（Fiedler 值）刻画图的连通程度，是谱聚类与社群发现的数学基础；(2) <b>随机游走与电阻网络</b>：树上随机游走的平均首达时间可用 <code>L</code> 的伪逆表示；(3) <b>生成树的均匀采样</b>：用行列式点过程（determinantal point process）采样，是随机图论的标准算法。本小节把 Prüfer 编码作为主证明、矩阵树定理作为对照，是因为<b>两条路各有各的信息</b>：Prüfer 给出显式的双射与度数公式，矩阵树定理给出可计算的方法与谱信息。"
        }
      ]
    },
      {
        id: "matching",
        t: "匹配、覆盖与网络流",
        kps: [
          {
            kind: "def",
            t: "匹配、饱和点与极大匹配",
            d: "设 G = (V, E) 是一个无向图（本章只考虑有限简单图，除非特别说明）。E 的一个子集 M 称为<b>匹配</b>（matching），若 M 中任意两条边不相邻，即不存在顶点 v 同时属于 M 的两条边（等价地说，M 中每条边的两个端点互不相同，且不同边之间不共享端点）。若顶点 v 是 M 中某条边的端点，则称 v 被 M <b>饱和</b>（saturated），否则称 v 是 M 的<b>未饱和点</b>（unsaturated / exposed）。若不存在匹配 M′ 使 M ⊊ M′（即 M 不能通过添加边来扩大），称 M 是<b>极大匹配</b>（maximal matching）。设 |M| 表示 M 的边数；若匹配 M₀ 满足 |M₀| ≥ |M| 对一切匹配 M 成立，则称 M₀ 是<b>最大匹配</b>（maximum matching），并记 ν(G) = |M₀| 为该图的<b>匹配数</b>。若 M 饱和 G 的所有顶点，则称 M 是<b>完美匹配</b>（perfect matching）；若 M 饱和 G 中除至多一个顶点外的所有顶点（等价地 2|M| ≥ |V| − 1），称 M 是<b>近完美匹配</b>（near-perfect matching）。",
            note: "区分「极大」与「最大」是本小节最容易混淆的一处：极大是偏序意义下的局部最优（无法增边），最大是基数意义下的全局最优。二者关系是「最大 ⟹ 极大」，反之不然。例：路 P₄ = v₁v₂v₃v₄，取 M = {v₂v₃}，则 M 是极大的（v₁v₂ 与 v₃v₄ 都与 v₂v₃ 相邻，加不进去），但 |M| = 1 < 2 = ν(P₄)（{v₁v₂, v₃v₄} 才是最大匹配）。这是算法设计中「局部最优陷阱」的最简模型：贪心扩大匹配只能保证极大，不能保证最大。"
          },
          {
            kind: "def",
            t: "交错路与增广路",
            d: "设 M 是 G 的一个匹配。一条<b>M-交错路</b>（M-alternating path）是指 G 中一条路径，其边在 M 与 E ∖ M 中交替出现。一条 M-交错路若其两个端点都是 M 的未饱和点，则称它为 <b>M-增广路</b>（M-augmenting path）。若 P 是 M-增广路，定义 M △ P = (M ∖ P) ∪ (P ∖ M)（对称差，只对 P 上的边取），称为沿 P <b>增广</b> M 得到的匹配。",
            note: "增广路的几何图像非常直观：它在图上「走一步匹配边、走一步非匹配边」，两头都停在未饱和点上。把这条路上的匹配状态整体取反，匹配就多出一条边。注意增广路长度必为奇数（偶数条边交替且起止边都是非匹配边），且 P ∖ M 比 M ∩ P 恰好多一条边。Berge 引理把「最大」这个全局概念等价化归为「不存在增广路」这个局部可检测条件——这正是所有匹配算法（匈牙利算法、Edmonds 开花算法）的统一骨架。"
          },
          {
            kind: "lem",
            t: "增广引理（Berge 引理，1957）",
            st: "设 M 是图 G 的匹配，M ′ 是匹配。若 |M ′| &gt; |M|，则对称差 M △ M ′ 含有至少 |M ′| − |M| 条互不相交的 M-增广路，从而 G 中存在 M-增广路。特别地，M 是 G 的最大匹配当且仅当 G 中不存在 M-增广路。",
            pf: "<b>第一步：M △ M ′ 的度结构。</b>对任意顶点 v，记 d_M(v) ∈ {0, 1} 为 v 在 M 中的度数（匹配中每个顶点度数至多 1），同理 d_{M ′}(v) ∈ {0, 1}。令 H = M △ M ′，则 d_H(v) = d_M(v) + d_{M ′}(v) − 2·（v 同时被 M 与 M ′ 饱和于同一条边的情形）。<br>分析四种情形：(i) v 既不被 M 饱和也不被 M ′ 饱和：d_H(v) = 0；(ii) v 恰被其中一个饱和：d_H(v) = 1；(iii) v 被 M 与 M ′ 饱和，且两个匹配用的是<b>同一条</b>边（该边同时在 M 与 M ′ 中）：该边不属于对称差，d_H(v) = 0；(iv) v 被 M 与 M ′ 饱和但用的是<b>不同</b>的边：两条边都在对称差中，d_H(v) = 2。故 H 中每个顶点的度数为 0、1 或 2。<br><b>第二步：H 的结构分解。</b>一个所有顶点度数 ≤ 2 的图，其每个连通分量必是下列三者之一：孤立顶点（度为 0）、路径（两个端点度为 1、内点度为 2）、或圈（所有点度为 2）。又因为 H ⊆ M ∪ M ′ 且 H 中每个顶点的两条关联边必分属 M 与 M ′（由第一步情形 (iv) 知），故 H 的每个连通分量的边在 M 与 M ′ 中严格交替出现——即 H 的每个非平凡连通分量都是一条 M-交错路、M ′-交错路或交错圈。<br><b>第三步：计数与终点分析。</b>交错圈含 M 与 M ′ 的边数相等，对 |M ′| − |M| 无贡献。交错路的端点（度为 1 的点）恰被 M、M ′ 中的一个饱和（第一步情形 (ii)）：<br>&#8226; 若路的两端都被 M 饱和而都不被 M ′ 饱和，则该路上 M 边比 M ′ 边多 1（首尾都是 M 边）；<br>&#8226; 若路的两端都不被 M 饱和而都被 M ′ 饱和，则该路上 M ′ 边比 M 边多 1（首尾都是 M ′ 边）——这条路正是 M-增广路；<br>&#8226; 若路的一端被 M 饱和、另一端被 M ′ 饱和（但两端各只被一个匹配饱和），则 M 边与 M ′ 边数量相等。<br>现在对 H 的所有分量求和：|M ′| − |M| = ∑(分量中 M ′ 边数 − M 边数)。只有第三类路（M-增广路）贡献正值 +1，其余贡献 0。故 M-增广路的条数 &ge; |M ′| − |M| &gt; 0。<br><b>第四步：反方向。</b>若 M 有增广路 P，设 P 上有 k 条非匹配边与 k − 1 条匹配边，则 M △ P 是匹配且 |M △ P| = |M| − (k − 1) + k = |M| + 1 &gt; |M|，故 M 不是最大匹配。取逆否即得：M 最大 ⟹ 无增广路；结合第三步得「无增广路 ⟹ M 最大」。证毕。",
            note: "这个引理的价值在于把「最大性」这一看起来需要遍历所有匹配的全局判据，转化为「是否存在一种特定形状的子结构」这一多项式可验证的判据。后续 Hall 定理、匈牙利算法、乃至 Edmonds 的一般图匹配算法（它需要处理「花」这种奇圈障碍）都建立在此基础之上。注意证明第三步的计数论证用到的是「H 是简单图且度 ≤ 2」这一非常初等的事实，不需要任何进阶工具——这是组合论证「用结构简单性换结论强度」的典型手法。"
          },
          {
            kind: "thm",
            t: "Hall 婚姻定理（1935）",
            st: "设 G = (X, Y; E) 是二部图（即 X, Y 是 V 的划分，每条边的一个端点在 X 中、另一个在 Y 中）。则存在饱和 X 中所有顶点的匹配当且仅当对一切子集 S ⊆ X 都有 |N(S)| ≥ |S|，其中 N(S) = { y ∈ Y : ∃ x ∈ S, xy ∈ E } 称为 S 的<b>邻域</b>。此条件称为 <b>Hall 条件</b>。",
            pf: "<b>必要性。</b>设 M 是饱和 X 的匹配。对任意 S ⊆ X，M 把 S 中每个点 x 匹配到一个不同的点 m(x) ∈ N(S)（因为 x 与 m(x) 之间有边，故 m(x) ∈ N(S)），且 x ↦ m(x) 是单射（M 是匹配）。因此 |N(S)| ≥ |S|。<br><b>充分性（对 |X| 归纳）。</b>设 Hall 条件成立，对 n = |X| 作归纳。<br>&#8226; n = 0 平凡；n = 1 时取 x ∈ X，由 |N({x})| ≥ 1 知 x 有邻点 y，取 M = {xy}，结论成立。<br>&#8226; 归纳步：设 |X| = n ≥ 2 且结论对一切顶点数更少的二部图成立。分两种情形。<br><b>情形 A：存在非空真子集 S ⊊ X（S ≠ ∅, S ≠ X）使 |N(S)| = |S|。</b>令 G₁ 为 G 在 S ∪ N(S) 上的诱导子图，G₂ 为 G 删去 S ∪ N(S) 后剩下的部分，其 X 侧为 X ∖ S，Y 侧为 Y ∖ N(S)（可能有顶点被删掉，无妨）。<br>&#8226; 验证 G₁ 满足 Hall 条件：对任意 T ⊆ S，N_{G₁}(T) = N_G(T)（因为 G₁ 已含 N(S) 的全部），故 |N_{G₁}(T)| = |N_G(T)| ≥ |T|。<br>&#8226; 验证 G₂ 满足 Hall 条件：对任意 T ⊆ X ∖ S，若 |N_{G₂}(T)| &lt; |T|，则在 G 中有 |N_G(T ∪ S)| ≤ |N_{G₂}(T)| + |N_G(S)| ≤ (|T| − 1) + |S| = |T ∪ S| − 1 &lt; |T ∪ S|，与 Hall 条件矛盾。（这里用到 N_G(T ∪ S) ⊆ N_{G₂}(T) ∪ N_G(S)，因为 T 在 G₂ 中的邻点都在 Y ∖ N(S) 内，而 S 的邻点都在 N(S) 内。）<br>由归纳假设，G₁ 有饱和 S 的匹配 M₁，G₂ 有饱和 X ∖ S 的匹配 M₂。二者所用顶点集合不相交（M₁ 只涉及 S ∪ N(S)，M₂ 只涉及 (X ∖ S) ∪ (Y ∖ N(S))），故 M = M₁ ∪ M₂ 是 G 中饱和 X 的匹配。<br><b>情形 B：对一切非空真子集 S ⊊ X 都有 |N(S)| ≥ |S| + 1。</b>取任意一条边 xy ∈ E（E 非空：否则取 S = X 得 0 = |N(X)| ≥ |X| ≥ 1 矛盾，除非 X = ∅ 已处理）。令 M′ = {xy}，G′ = G − x − y（删去顶点 x, y 及关联边），X′ = X ∖ {x}，Y′ = Y ∖ {y}。验证 G′ 满足 Hall 条件：对任意 T ⊆ X′，由 N_{G′}(T) ⊇ N_G(T) ∖ {y} 得 |N_{G′}(T)| ≥ |N_G(T)| − 1 ≥ |T|（当 T ⊊ X 时用情形 B 假设得 |N_G(T)| ≥ |T| + 1，故 ≥ |T|；当 T = X′ 时若 |N_G(X′)| ≥ |X′| + 1 同样得 ≥ |X′|，若 |N_G(X′)| = |X′| 则 X′ 是使 |N(S)| = |S| 的真子集——但那属于情形 A 已处理；故此处只需注意 T = X′ 时若 |N_G(T)| &lt; |T| 则会由 |N_{G′}(T)| ≥ |N_G(T)| − 1 得 |N_{G′}(T)| &lt; |T| 需排除，而 |N_G(X′)| ≥ |X′| 由 Hall 条件本身给出，故 |N_{G′}(X′)| ≥ |X′| − 1，这一步需要更细致的处理）。<br><b>情形 B 的严格处理（用最小反例法代替）。</b>设定理不成立，取顶点数 |X| + |Y| 最小的反例 G。则 G 满足 Hall 条件但无饱和 X 的匹配。若情形 A 成立，上面的归纳论证给出矛盾（注意 G₁、G₂ 顶点数都严格小于 G，故可用归纳假设，不必走情形 B）。故 G 属于情形 B，即对一切非空真子集 S ⊊ X 有 |N(S)| ≥ |S| + 1。取边 xy，令 G′ = G − x − y，X′ = X ∖ {x}。断言 G′ 满足 Hall 条件：若存在 T ⊆ X′ 使 |N_{G′}(T)| &lt; |T|，则 |N_G(T)| ≤ |N_{G′}(T)| + 1 ≤ |T|。又由 Hall 条件 |N_G(T)| ≥ |T|，故 |N_G(T)| = |T|。若 T ⊊ X（即 T ≠ X），则与情形 B 假设 |N_G(T)| ≥ |T| + 1 矛盾；若 T = X′，则 |N_G(X′)| = |X′| = |X| − 1，于是 |N_G(X′)| = |X′| &lt; |X|，这与 |N_G(X)| ≥ |X| 及 N_G(X′) ⊆ N_G(X) 不矛盾但需要 |N_G(X)| ≥ |X|——注意 X′ ⊊ X，仍属情形 B 假设范围（X′ ≠ X 因 x ∉ X′），故矛盾。综上 G′ 满足 Hall 条件。<br>G′ 的顶点数比 G 少 2，由 G 的最小性，G′ 有饱和 X′ 的匹配 M′。于是 M′ ∪ {xy} 是 G 中饱和 X 的匹配，与 G 是反例矛盾。故反例不存在。证毕。",
            note: "Hall 条件是二部匹配理论的地基，它的形式（|N(S)| ≥ |S| 对一切 S）之所以漂亮，是因为它把「匹配存在性」这个构造性问题转化为「所有子集上的不等式」这一纯计数条件。注意条件必须对<b>所有</b> S 检查才能保证充分性——只检查 S = X 远远不够（例：X = {x₁,x₂}，Y = {y}，x₁y, x₂y ∈ E，则 |N(X)| = 1 &lt; 2 = |X|，取 S = X 即可发现不可行；但更隐蔽的反例是「局部可行、全局不可行」的构型）。本证明用了两种技巧：情形 A/B 二分 + 最小反例法，这是组合数学中处理「存在性 + 归纳」类定理的标准武器库。后续推论：对 k-正则二部图，取 S ⊆ X，S 关联的边数为 k|S|，都落在 N(S) 中，而 N(S) 中每个点度数 ≤ k，故 k|S| ≤ k|N(S)|，即 |N(S)| ≥ |S|，故 k-正则二部图必有完美匹配——这是 Hall 定理最常用的推论之一。"
          },
          {
            kind: "cor",
            t: "Hall 定理的推论：正则二部图有完美匹配",
            st: "设 G = (X, Y; E) 是 k-正则二部图（k ≥ 1，每个顶点的度数都是 k）。则 G 存在完美匹配，且 G 可分解为 k 个互不相交的完美匹配之并（即 k-边可着色性）。",
            pf: "<b>第一步：|X| = |Y|。</b>按 X 侧与 Y 侧分别双重计数边数：∑_{x∈X} d(x) = k|X| = |E| = ∑_{y∈Y} d(y) = k|Y|，因 k ≥ 1 得 |X| = |Y|。<br><b>第二步：G 有饱和 X 的匹配。</b>取任意 S ⊆ X。S 中所有顶点关联的边共 k|S| 条（按 x ∈ S 计数），这些边的另一端都在 N(S) 中。另一方面，N(S) 中每个顶点至多关联 k 条边，故 N(S) 关联的边数至多 k|N(S)|。由于 S 关联的边集 ⊆ N(S) 关联的边集，得 k|S| ≤ k|N(S)|，即 |N(S)| ≥ |S|。由 Hall 定理，G 有饱和 X 的匹配 M。因 |X| = |Y| 且 |M| = |X| = |Y|，M 同时饱和 Y，故 M 是完美匹配。<br><b>第三步：k-边分解（对 k 归纳）。</b>k = 1 时 G 本身就是一个完美匹配。设 k ≥ 2，取完美匹配 M（第二步已证存在）。令 G′ = G − M（删去 M 的所有边，保留全部顶点）。则 G′ 中每个顶点恰失去 1 条关联边，度数为 k − 1，仍是 (k−1)-正则二部图。由归纳假设 G′ 可分解为 k − 1 个完美匹配之并，加上 M 共 k 个。证毕。",
            note: "这个推论是 Hall 定理最优雅的应用：证明只用了「双重计数」这一个动作，没有构造算法。它等价于说「任何 k-正则二部图的边集可 k-边着色」（König 的边着色定理在二部图上的特殊情形）。经典模型：n × n 拉丁方的存在性可以由此推出——把「行—符号」作为二部图两侧，每行每符号各出现一次的条件正是正则性。注意「二部」这个前提不能去：三角形 K₃ 是 2-正则的（非二部），但它没有完美匹配（奇数个顶点）。"
          },
          {
            kind: "thm",
            t: "König–Egerváry 定理（1931）：二部图中最大匹配 = 最小点覆盖",
            st: "设 G 是二部图，ν(G) 为最大匹配的边数，τ(G) 为最小<b>点覆盖</b>的顶点数（点覆盖指 C ⊆ V 使每条边至少有一个端点在 C 中）。则 ν(G) = τ(G)。（对一般图此式不成立：C₅ 中 ν = 2 而 τ = 3。）",
            pf: "<b>第一步：ν ≤ τ。</b>设 M 是匹配、C 是点覆盖。M 中每条边至少有一个端点在 C 中，且 M 中不同边的端点互不相同（匹配性质），故 |M| ≤ |C|（把每条边指定到它在 C 中的一个端点，这是一个单射）。对所有 M 与 C 取上确界/下确界得 ν ≤ τ。<br><b>第二步：构造点覆盖达到 ν。</b>设 M 是最大匹配，令 U ⊆ X 为 X 中未被 M 饱和的顶点集。定义：<br>A = 从 U 出发经 M-交错路（交错路指边在 M 与非 M 间交替）可达的所有顶点集合；<br>Z = (X ∖ A) ∪ (A ∩ Y)，即「X 中不可达的点」加上「Y 中可达的点」。<br><b>断言 1：Z 是点覆盖。</b>反设存在边 xy ∈ E（x ∈ X, y ∈ Y）两端都不在 Z 中，即 x ∈ A 且 y ∉ A。<br>&#8226; 若 x ∈ U（未被 M 饱和），则从 x 出发的零长路（只含 x）已使 x ∈ A，加上边 xy 得 y 也可达（交错路可以从非匹配边开始），故 y ∈ A，矛盾。<br>&#8226; 若 x ∈ A ∖ U，则 x 被 M 饱和。存在从 U 到 x 的 M-交错路 P。断言 P 的最后一条边属于 M（即 P 的终点 x 处走的是匹配边）：否则 P 的最后一条边在 E ∖ M 中，而 x 被 M 饱和于某条边 xx′ ∈ M，若 xx′ ∉ P 则 P 可延长，与 P 终点为 x 矛盾；若不延长则 P 内部的度结构会破坏交错性。更简单的论证：不失一般性取最短的从 U 到 x 的交错路，则其末边必属于 M（否则去掉末边后 x 的匹配边可接上，或者末边为 M 边由交错性决定）。于是在 P 后接非匹配边 xy，得从 U 到 y 的 M-交错路，故 y ∈ A，矛盾。<br>因此 Z 是点覆盖。<br><b>断言 2：|Z| = |M|。</b>考察 Z 中的点与 M 的关系。<br>&#8226; 对 x ∈ X ∖ A：x 必被 M 饱和（因为未饱和的 x ∈ U ⊆ A），且 x 的 M-搭档 x′ 也在 Y ∖ A 中（否则 x′ ∈ A ∩ Y ⊆ Z 而边 xx′ ∉ Z 覆盖——但这与断言 1 的覆盖性一致，更直接地：若 x′ ∈ A，则交错路 P 到 x′ 后接 M 边 x′x 使 x ∈ A，矛盾）。故 Z ∩ X = X ∖ A 中的每个点都通过 M 与一个不在 Z 中的 Y 点配对。<br>&#8226; 对 y ∈ A ∩ Y：y 被 M 饱和且其 M-搭档在 A ∩ X 中（若搭档 x ∈ X ∖ A，则从 U 到 y 的交错路必以 M 边结尾，去掉这条 M 边得 y 的前驱在 A 中；这一点的标准论证是：A 中每个 Y 点都是通过一条<b>非匹配</b>边从某 X 点到达的，故到达它的路径末边非 M，而它被 M 饱和，其 M-搭档在该路径的这一点之前已经在 A 中）。<br>于是 M 把 Z ∩ X 中的点与 V ∖ Z 中的 Y 点双射配对，把 Z ∩ Y 中的点与 Z ∩ X 中的点配对……更干净的表述是：M 中每条边恰好有一个端点在 Z 中（不会两端都在 Z 中，也不会两端都不在 Z 中）——因为 Z 是点覆盖，每条 M 边至少一端在 Z；若某 M 边两端都在 Z，则这两端都属于 A（Z ∩ X = X ∖ A，故 X ∩ Z 中的点其实不在 A 中，需重新核对定义）。<br><b>断言 2 的干净证明（用标准文献的表述）。</b>令 Z = (X ∖ A) ∪ (Y ∩ A)。由断言 1 的论证，M 中每条边都恰有一个端点在 Z 中：<br>(i) 若 M 边 xx′（x ∈ X, x′ ∈ Y）有 x ∉ A，则 x ∈ X ∖ A ⊆ Z，且 x′ ∉ A（如上），故 x′ ∉ Z，恰一端在 Z；<br>(ii) 若 M 边 xx′ 有 x ∈ A，且 M-交错路上到达 x 的末边为 M 边（x 被饱和且 x ∈ A 的论证已表明 x ∈ A 是通过 M 边到达的，因为 A ∖ U 的点都是经 M 边到达的），则 x′ 是到达 x 前的点，也在 A 中，于是 x′ ∈ Y ∩ A ⊆ Z，而 x ∈ A ∩ X 但 X ∩ Z = X ∖ A 故 x ∉ Z，恰一端在 Z。<br>又由断言 1 知 Z 是点覆盖，故 M 的每条边恰好有一个端点在 Z 中。由于 M 中边不共享端点，这就建立了 M 中边与 Z 中点之间的双射，故 |M| = |Z|。结合第一步 ν ≤ τ 得 ν = τ = |M| = |Z|。证毕。",
            note: "ν = τ 是二部图上「匹配」与「覆盖」这两个看似不同的优化问题之间的对偶等式，它是线性规划对偶理论（König 定理是 LP 对偶 + 全幺模矩阵的一个组合证明）在 0-1 情形下的直接体现。证明的核心技术是「从最大匹配出发构造一个特殊的交错可达集合 A」，这个 A 恰好刻画了「尚未被匹配完全覆盖的部分」。学习时务必自己画图验证：在二部图上标出 U、A、Z 三层结构，会发现 Z 的形状非常自然——它就是「交错搜索树」的边界。C₅ 的反例说明二部性不可去掉：ν(C₅) = 2（最大匹配两条边），而 τ(C₅) = 3（三条点覆盖任何两条边都不够）。"
          },
          {
            kind: "def",
            t: "网络、流与割",
            d: "一个<b>网络</b>（network）是一个四元组 N = (D, s, t, c)，其中 D = (V, A) 是有向图，s, t ∈ V 是两个不同顶点分别称为<b>源</b>（source）与<b>汇</b>（sink），c : A → ℝ_{≥0} 是<b>容量</b>函数（若 c 取整数值则称整数网络）。一个<b>流</b>（flow）是函数 f : A → ℝ_{≥0}，满足：（1）<b>容量约束</b>：0 ≤ f(a) ≤ c(a) 对一切 a ∈ A；（2）<b>守恒约束</b>：对每个 v ∈ V ∖ {s, t}，∑_{a 进入 v} f(a) = ∑_{a 离开 v} f(a)。流的<b>值</b>定义为 val(f) = ∑_{a 离开 s} f(a) − ∑_{a 进入 s} f(a)。若 f(a) ∈ ℤ 对一切 a，称 f 是<b>整数流</b>。<br>设 S ⊆ V 满足 s ∈ S, t ∉ S，称 δ⁺(S) = { a ∈ A : 起点在 S、终点不在 S } 为一个 <b>s-t 割</b>（cut），其<b>容量</b>为 cap(S) = ∑_{a ∈ δ⁺(S)} c(a)。",
            note: "把「流」想象成管道网络中的水量：容量约束是管径上限，守恒约束是「中间节点不积水、不产水」（基尔霍夫电流定律的连续版本），流的值是从源流出的净流量。注意 val(f) 的定义允许有流回源的情形，故要用「流出减流入」；可以证明在守恒约束下，val(f) = ∑_{流回 t} − ∑_{流出 t}（进汇的量等于出源的量）。割的定义故意只看「从 S 指向外面的弧」（不减去反向的），这使得容量是「割断 S 与 t 的所有通道所需的代价」的一个上界估计。后续最大流最小割定理说的正是「最大流的值 = 最小割的容量」，这是网络流理论的中心结果，也是组合优化史上第一个对偶定理。"
          },
          {
            kind: "lem",
            t: "弱对偶引理：任何流的值不超过任何割的容量",
            st: "设 f 是网络 N 中的流，S 是任意 s-t 割。则 val(f) ≤ cap(S)。",
            pf: "<b>第一步：val(f) = ∑_{a ∈ δ⁺(S)} f(a) − ∑_{a ∈ δ⁻(S)} f(a)，其中 δ⁻(S) = { a : 起点不在 S、终点在 S }。</b>按 S 中顶点求和：∑_{v ∈ S} (∑_{进入 v} f(a) − ∑_{离开 v} f(a))。<br>对 v ∈ S ∖ {s}（可能为空），守恒约束使该项为 0。对 v = s，该项 = ∑_{进入 s} f − ∑_{离开 s} f = −val(f)。故总和 = −val(f)。<br>另一方面，按弧来重排这个和：内点之间的弧（两端都在 S 内）各被计一次入、一次出，抵消；只有 δ⁺(S) 中的弧只被计入「离开」，δ⁻(S) 中的弧只被计入「进入」。故总和 = ∑_{δ⁺(S)} f(a) − ∑_{δ⁻(S)} f(a)。于是 val(f) = ∑_{δ⁺(S)} f(a) − ∑_{δ⁻(S)} f(a)。<br><b>第二步：估计。</b>由容量约束 f(a) ≤ c(a) 与非负性 f(a) ≥ 0：val(f) = ∑_{δ⁺(S)} f(a) − ∑_{δ⁻(S)} f(a) ≤ ∑_{δ⁺(S)} f(a) ≤ ∑_{δ⁺(S)} c(a) = cap(S)。证毕。",
            note: "这个引理说明「最大流 ≤ 最小割」是<b>无条件</b>成立的（对任意流与任意割），因此它给出最大流值的一个上界证书：只要找到一个割，就能证明再好的流也不会超过这个值。反之，找到一个流就给出最小割容量的下界证书。最大流最小割定理的内容正是这两个界最终能取等号——即两个证书能「互相印证到最优」。这种「上界证书 + 下界证书 + 二者相等 ⟹ 最优」的结构，是组合优化与线性规划对偶理论的通用范式，在后续最短路、最小费用流、乃至整数规划中都会重现。"
          },
          {
            kind: "thm",
            t: "最大流最小割定理（Ford–Fulkerson，1956）",
            st: "设 N = (D, s, t, c) 是网络，c 取值为非负整数（或实数，结论同样成立；整数情形需保证算法终止）。则 max_f val(f) = min_S cap(S)，即最大流的值等于最小 s-t 割的容量。且若 c 为整数容量，则存在取值为整数的最大流。",
            pf: "<b>第一步：把问题转化为「不存在增广路」的判据。</b>定义<b>残量网络</b> N_f：顶点集同 D；对每条弧 a = (u, v)：若 f(a) &lt; c(a)，则 N_f 中含前向弧 (u, v)，其<b>残量</b>为 r(a) = c(a) − f(a)；若 f(a) &gt; 0，则 N_f 中含反向弧 (v, u)，其残量为 f(a)。N_f 中的一条 <b>f-增广路</b>指 N_f 中一条从 s 到 t 的有向路 P，其所有弧残量都 &gt; 0。沿 P 增广：令 ε = min_{a ∈ P} r(a) &gt; 0，对 P 的前向弧加 ε、反向弧减 ε，得新流 f′，满足容量约束与守恒约束，且 val(f′) = val(f) + ε &gt; val(f)。<br><b>断言 1：f 是最大流 ⟺ N_f 中不存在 s→t 的有向路。</b>「⟸」方向：若 N_f 中无 s→t 路，令 S = N_f 中从 s 可达的顶点集。则 s ∈ S，t ∉ S，S 是 s-t 割。对每条 a ∈ δ⁺_D(S)（D 中从 S 指向外的弧）：若 f(a) &lt; c(a)，则 N_f 中有前向弧 a，使 a 的终点也可达，矛盾；故 f(a) = c(a)。对每条 a ∈ δ⁻_D(S)（D 中从外指向 S 的弧）：其终点在 S、起点不在 S，若 f(a) &gt; 0 则 N_f 中有反向弧从终点指向起点，使起点可达，矛盾；故 f(a) = 0。代入弱对偶引理的等式 val(f) = ∑_{δ⁺(S)} f(a) − ∑_{δ⁻(S)} f(a) = ∑_{δ⁺(S)} c(a) − 0 = cap(S)。由弱对偶引理，任何流的值 ≤ cap(S) = val(f)，故 f 是最大流，且 S 是最小割。「⟹」方向显然：若有增广路则可增广，与最大性矛盾。<br><b>第二步：算法存在性（Ford–Fulkerson 标号法）。</b>从零流 f ≡ 0 开始，反复在 N_f 中找 s→t 路并增广。因 c 取整数值，每次增广量 ε ≥ 1（残量都是整数），故值严格递增且被 min_S cap(S) ≤ |δ⁺({s})| · max c 上界，算法必在有限步终止（整数情形）。终止时 N_f 中无 s→t 路，由断言 1，f 是最大流且 S 是最小割。这同时给出了 max = min 的存在性证明与整数流的存在性：每一步保持整数性，终止流是整数流。<br><b>第三步：实数容量的处理。</b>实数情形下 Ford–Fulkerson 可能不终止（经典反例：Zwick 的构造），但由断言 1 的等价性 + 紧性论证（或有理容量下乘以公分母化归整数情形，再用有理数在实数中的稠密性与 val/cap 的连续性）可得 sup_f val(f) = inf_S cap(S)。实用算法（Edmonds–Karp 用 BFS 选最短增广路、Dinic 用分层图与阻塞流）保证多项式时间收敛。证毕。",
            note: "Ford–Fulkerson 定理是 20 世纪组合优化的里程碑：它把「最大流 = 最小割」这一对偶等式从一个猜想变成了可算法化的定理，并且残量网络这个构造本身成为后续几乎所有流算法的骨架。三个必须记住的技术点：（1）残量网络的<b>反向弧</b>表示「撤销之前流的决策」，这是允许算法「改主意」的关键；（2）S = 从 s 可达点集 这个割的选取方式，与 König 定理证明中 A = 交错可达集 是同一个思想（BFS/DFS 可达性刻画最优证书）；（3）整数容量的整数流存在性是由算法「保持整数性」得到的，不是从实数解里「凑」出来的，这使得该定理可以直接应用于组合计数与离散优化。"
          },
          {
            kind: "cor",
            t: "整数流定理与二部匹配的流化归",
            st: "（1）若网络 N 的所有容量都是整数，则存在取值为整数的最大流。（2）设 G = (X, Y; E) 是二部图，构造网络 N：加源 s 连到每个 x ∈ X（容量 1）、加汇 t 使每个 y ∈ Y 连到 t（容量 1）、每条 G 的边 x y 变成弧 x → y（容量 1，或 ∞）。则 ν(G) = max_f val(f) = min_S cap(S)。特别地，Hall 条件等价于该网络的最大流值为 |X|。",
            pf: "<b>（1）</b>已包含在 Ford–Fulkerson 定理第二步的证明中：每次增广 ε 为整数，从整数值流出发保持整数值，终止流是最大流且整数。<br><b>（2）匹配 → 流。</b>设 M 是匹配。令 f(xy) = 1 对 xy ∈ M，f(sx) = 1 若 x 被 M 饱和，f(yt) = 1 若 y 被 M 饱和，其余弧取 0。验证：容量约束显然（值都是 0 或 1，容量 1）；守恒约束在 x ∈ X 处：流入 = 1（若被饱和）或 0，流出 = 1（若被饱和）或 0，相等（因为 M 是匹配，x 至多匹配一条边）；在 y ∈ Y 处同理；故 f 是流。val(f) = ∑_{x} f(sx) = |M|。<br><b>（2）流 → 匹配。</b>设 f 是整数流。令 M = { xy ∈ E : f(xy) = 1 }。对 x ∈ X，守恒性给出 ∑_y f(xy) = f(sx) ≤ 1，故 x 至多关联一条 M 边；同理 y ∈ Y 至多关联一条。故 M 是匹配。又 val(f) = ∑_x f(sx) = ∑_x ∑_y f(xy) = |M|（第二个等号用守恒）。<br>于是「G 中匹配」与「N 中整数流」之间存在保持值的双射，故 ν(G) = max val(f)。由最大流最小割定理即得 ν(G) = min_S cap(S)。Hall 条件 |N(S)| ≥ |S| 对一切 S ⊆ X 与 max val = |X| 的等价性可由弱对偶引理的两侧估计直接验证。证毕。",
            note: "这个推论说明「二部匹配是最大流的特例」，从而 Hall 定理、König 定理、匈牙利算法都可以从流理论一路推出——但它也解释了为什么一般图匹配<b>不能</b>这样化归：一般图没有天然的二分结构，无法把「边必须两端各选一次」写成有向弧上的守恒。Edmonds 的花算法之所以复杂，正是因为它必须额外处理奇圈这一「非流型」障碍。这种「特殊结构 ⟺ 可化归为标准模型」的判据意识，是数学建模与应用算法设计中最实用的思维习惯之一。"
          },
          {
            kind: "ex",
            t: "例：K₃,₃ 的匹配数与 Hall 条件验证",
            q: "设 G = K₃,₃（完全二部图，X = {x₁,x₂,x₃}，Y = {y₁,y₂,y₃}，任意 x_i y_j 均有边）。求 ν(G)，并验证 Hall 条件。再设 G′ 由 K₃,₃ 去掉边 x₁y₁, x₂y₂, x₃y₃ 得到，求 ν(G′)。",
            a: "<b>K₃,₃ 的情形。</b>对任意 S ⊆ X：若 |S| = k，则 N(S) = Y（因每个 x_i 与全部 Y 相连），|N(S)| = 3 ≥ k。故 Hall 条件成立，ν = 3（完美匹配，例如 {x₁y₁, x₂y₂, x₃y₃}）。<br><b>K₃,₃ 的 3-边可分解：</b>K₃,₃ 是 3-正则二部图，由正则二部图推论，其 9 条边可分解为 3 个完美匹配：M₁ = {x₁y₁, x₂y₂, x₃y₃}，M₂ = {x₁y₂, x₂y₃, x₃y₁}，M₃ = {x₁y₃, x₂y₁, x₃y₂}，恰好给出 3×3 拉丁方<br>&#8226; 1 2 3<br>&#8226; 2 3 1<br>&#8226; 3 1 2<br>的三行，即循环群 ℤ₃ 的乘法表。<br><b>G′ 的情形（去心对角线）。</b>取 S = X：N(X) = Y（因为 x₁ 仍连 y₂, y₃；x₂ 连 y₁, y₃；x₃ 连 y₁, y₂），|N(X)| = 3 = |X|，Hall 条件在 S = X 处勉强成立。检验所有非空真子集：|S| = 1 时 N({x_i}) 大小为 2 ≥ 1 成立；|S| = 2 时，例如 S = {x₁, x₂}，N(S) = {y₂,y₃} ∪ {y₁,y₃} = {y₁,y₂,y₃}，大小 3 ≥ 2 成立；其余同理。<b>故 Hall 条件成立，ν(G′) = 3。</b><br>事实上完美匹配存在：M = {x₁y₂, x₂y₃, x₃y₁}。<br><b>注：</b>若 G″ 再去掉边 x₁y₂（即 x₁ 只连 y₃），则取 S = {x₁, x₂, x₃}：N(S) = {y₃} ∪ {y₁,y₃} ∪ {y₁,y₂} = Y = 3 ≥ 3 仍成立；但取 S = {x₁}：N = {y₃}，|N| = 1 ≥ 1 成立；S = {x₁, x₃}：N = {y₃} ∪ {y₁,y₂} = {y₁,y₂,y₃} 大小 3；S = {x₁, x₂}：N = {y₃} ∪ {y₁,y₃} = {y₁,y₃} 大小 2 ≥ 2 成立。故仍成立，ν = 3。要破坏 Hall 条件，需要造出「k 个点只剩 k − 1 个邻点」的构型，例如让 x₁, x₂, x₃ 全部只连 y₁, y₂（3 个点的邻域只有 2 个点），此时 |N(X)| = 2 &lt; 3，不可行，ν = 2。",
            note: "这个例子演示了 Hall 条件检查的标准流程：先验最大的 S = X（最全局的约束），再逐个检验中间大小的子集（最容易被忽略的是 |S| 接近 |X|/2 的「小集团瓶颈」）。K₃,₃ 的 3-边分解与 ℤ₃ 乘法表/拉丁方的对应关系不是巧合：凡 k-正则二部图的 k-边着色等价于一个「k-列拉丁方」的存在性问题，这正是 Hall 定理在实验设计（正交表、区组设计）中的应用入口。"
          },
          {
            kind: "ctr",
            t: "反例：C₅ 中 ν ≠ τ，以及「极大 ≠ 最大」",
            q: "（1）验证对 C₅（5-圈）有 ν = 2 但 τ = 3，说明 König 定理在非二部图上失效。（2）证明在 P₄ = v₁v₂v₃v₄ 上存在极大匹配不是最大匹配。",
            a: "<b>（1）C₅ 的匹配数。</b>C₅ 的边可记为 e₁ = v₁v₂, e₂ = v₂v₃, e₃ = v₃v₄, e₄ = v₄v₅, e₅ = v₅v₁（下标 mod 5）。任意两条不相邻的边构成匹配：e₁ 与 e₃ 不相邻（e₁ 端点 v₁,v₂，e₃ 端点 v₃,v₄，互不相同）✓；e₁ 与 e₄ 不相邻 ✓；e₁ 与 e₂ 相邻（共享 v₂）✗；e₁ 与 e₅ 相邻（共享 v₁）✗。故 5 条边中与 e₁ 不相邻的只有 e₃, e₄ 两条。|\u007b不相邻边对}|：枚举 5 条边的循环相邻结构，不相邻配对数 = C(5,2) − 5 = 10 − 5 = 5。故匹配最多 2 条边；构造 {e₁, e₃} 存在，故 ν(C₅) = 2。<br><b>C₅ 的点覆盖数。</b>τ ≥ ν = 2（弱对偶）。若 τ = 2，取 C ⊆ V，|C| = 2，需覆盖 5 条边。两条边（5 条图边）中每条至少一端在 C 中，即 V ∖ C 是独立集，大小 3。但 C₅ 中最大独立集大小 = ⌊5/2⌋ = 2（用 n 阶圈 α(C_n) = ⌊n/2⌋），矛盾。故 τ ≥ 3；取 C = {v₁, v₃, v₅}：e₁ 含 v₁ ✓，e₂ 含 v₃ ✓，e₃ 含 v₃ ✓，e₄ 含 v₅ ✓，e₅ 含 v₅ ✓，是点覆盖。故 τ = 3 &gt; 2 = ν。<br><b>（2）P₄ 的极大匹配。</b>取 M = {v₂v₃}。检验能否加边：候选边有 v₁v₂（与 v₂v₃ 共享 v₂）、v₃v₄（共享 v₃），都不能加入。故 M 是<b>极大</b>匹配。但 {v₁v₂, v₃v₄} 是匹配且 |M′| = 2 &gt; 1 = |M|，故 M 不是<b>最大</b>匹配，ν(P₄) = 2。<br><b>用增广引理的一致解释：</b>M = {v₂v₃} 的未饱和点为 v₁, v₄。路 v₁v₂v₃v₄ 是 M-交错路（v₁v₂ ∉ M, v₂v₃ ∈ M, v₃v₄ ∉ M），两端 v₁, v₄ 都是未饱和点，故它是 M-增广路，长度为 3（奇数）。沿它增广：M △ P = {v₁v₂, v₃v₄}，|M| 从 1 增到 2。这正是 Berge 引理所预言的行为。",
            note: "C₅ 是「二部图理论全部反例的万能样本」之一。把 ν ≠ τ 与「C₅ 非二部（含奇圈）」联系起来，会得到一个普遍规律：König 定理的障碍正是奇圈。一般图匹配理论中，Edmonds 的「花」（blossom）就是奇圈的同构物，收缩花得到的「花图」中 ν = τ 再度恢复——这是「用抽象化修复结构缺陷」的典范。P₄ 的例子则提醒：任何只做「局部改进」的贪心（能加就加）只能保证极大性，必须用增广路做全局改判才能达到最大性。"
          },
          {
            kind: "rmk",
            t: "延伸：从增广路到现代匹配算法与流算法的复杂度",
            d: "本小节的技术线索是「增广结构 ⟹ 全局最优」。把它推向算法层面会得到如下图景：<br>&#8226; <b>二部图最大匹配</b>（匈牙利算法，Kuhn 1955 / Munkres 1957 的指派问题版）：反复找增广路，每次匹配数 +1，总复杂度 O(VE)。<br>&#8226; <b>一般图最大匹配</b>（Edmonds 1965 开花算法）：引入「花」的收缩与展开处理奇圈，O(V³)。这是「多项式时间算法」这一概念的历史起点之一——Edmonds 用这个问题第一次清晰定义了「好算法」的标准。<br>&#8226; <b>带权匹配</b>（最小费用完美匹配 / 指派问题）：匈牙利算法的带权版本 O(V³)，或化归最小费用流。<br>&#8226; <b>最大流</b>：Ford–Fulkerson O(V·E·max c)（伪多项式）、Edmonds–Karp O(VE²)、Dinic O(V²E)、Push-relabel O(V²√E)、以及近年几乎线性时间的近似与网络结构算法。<br>&#8226; <b>本小节未展开但对偶关系密切</b>：最小费用流、最大流中的整数性、全幺模矩阵与 LP 对偶（König 定理可由全幺模性一眼推出）。<br>读者若在后续分支看到「对偶」、「证书」、「增广」三个词，都可以回到本小节的增广引理与弱对偶引理来寻找直觉来源。",
            note: "把算法复杂度与定理内容一起记忆，是理解「为什么某个定理重要」的最有效方式：如果一个定理只告诉你最优值等于什么，而不告诉你如何计算它，它的应用价值会大打折扣。Ford–Fulkerson 定理之所以是里程碑，恰恰因为它既是等式（对偶），又是算法（可构造）。这种「等式 + 构造」的双重身份，是组合优化区别于纯存在性数理逻辑的标志。"
          }
        ]
      },
      {
        id: "planar",
        t: "平面图与图的着色",
        kps: [
          {
            kind: "def",
            t: "平面图与平面嵌入",
            d: "称图 G <b>可平面</b>（planar），若存在 G 在平面 ℝ² 中的一个<b>嵌入</b>（embedding）——即把顶点映为平面上的互异点、把边映为连接对应端点的连续曲线（Jordan 弧），使得：（1）任意两条边的曲线除公共端点外不相交；（2）任何边的曲线不穿过非端点的顶点。这样的嵌入称为 G 的一个<b>平面嵌入</b>（plane embedding）。一个平面嵌入的图简称<b>平面图</b>（plane graph）。在平面嵌入中，平面被边曲线分割成的连通区域称为<b>面</b>（face）；唯一的无界区域称为<b>外部面</b>（outer face），其余称为<b>内部面</b>。若一个面的边界是长度 k 的闭游览（closed walk），称它是 k-面或 k-边形（k-face）；<b>面度</b>（face degree）指该面边界闭游览的长度（桥被两侧同一个面各算一次，故贡献 2）。",
            note: "必须区分「可平面图」（抽象图，具有某种嵌入存在性）与「平面图」（已给定的嵌入）——同一个可平面图的不同嵌入可能给出不同的面结构（例：K₄ 的嵌入可以有一个三角形的外部面，也可以有 4-边形的外部面）。这个概念区分是平面图理论中最常见的失分点。检查一个图是否可平面是个非平凡问题（Kuratowski 定理给出障碍刻画，Hopcroft–Tarjan 给出 O(V) 算法），因为可能的嵌入有指数多种。注意嵌入的定义要求「顶点不与边内部相交」，这排除了把顶点「摆在边上」的退化解。"
          },
          {
            kind: "thm",
            t: "Euler 公式（1750 / 1752）",
            st: "设 G 是连通的平面图，v = |V(G)|，e = |E(G)|，f = 嵌入的面数。则 v − e + f = 2。一般地，若 G 是可平面图且有 c 个连通分量，则 v − e + f = 1 + c。",
            pf: "<b>第一步：树的特殊情形。</b>若 G 是树（连通、无圈），则 e = v − 1，且树只有 1 个面（树的嵌入不分割平面——因为任何闭合曲线必须含圈，树无圈，故平面上没有任何洞）。代入 v − (v − 1) + 1 = 2 ✓。<br><b>第二步：对 e 归纳，用「删一条非桥边」归约。</b>设 G 是连通平面图。若 e = v − 1，则 G 是树（连通且 e = v − 1 ⟺ 树），由第一步结论成立。否则 e ≥ v，G 含圈，故含非桥边。<br>取一条非桥边 a ∈ E。删去 a 得 G′ = G − a，嵌入自然继承，仍是平面嵌入。由于 a 在圈上，a 的两侧是不同的面（若 a 两侧是同一个面，则该面边界闭游览含 a 两次，删掉 a 后该面不分裂，这意味着局部上 a 的两侧属于同一区域，即存在一条不含 a 的途径连接 a 的两侧——这正说明 a 是桥的等价刻画，与 a 非桥矛盾）。故删去 a 使 a 的两个面合并为一个面：f ′ = f − 1。顶点数不变 v′ = v，边数 e′ = e − 1。<br>由归纳假设（e′ &lt; e）：v′ − e′ + f ′ = 2，即 v − (e − 1) + (f − 1) = v − e + f = 2。✓<br><b>第三步：一般情形（c 个分量）。</b>对每个连通分量 G_i 分别嵌入并放在平面上互不相交的位置（允许把各分量平移到相互分离处），则面数满足 f = 1 + ∑_i (f_i − 1)（各分量各有一个外部面，合并后共用一个无界面）：想象把 G₁ 嵌好（f₁ 个面），再把 G₂ 嵌在 G₁ 的某一个面内部（或外部），G₂ 的外部面与该面合并，净增 f₂ − 1 个面。逐次合并得 f = 1 + ∑_i (f_i − 1) = 1 + ∑_i f_i − c。<br>对每个分量用收敛性结果 v_i − e_i + f_i = 2，求和：∑ v_i − ∑ e_i + ∑ f_i = 2c，即 v − e + (f − 1 + c) = 2c，化简得 v − e + f = 1 + c。✓（c = 1 时回到 v − e + f = 2。）证毕。",
            note: "Euler 公式是平面图理论的「能量守恒律」：它把三个看似无关的量（点数、边数、面数）用一个线性关系绑定，从而使「面数」这个通常难以直接计数的量可以被 v, e 算出。它也是拓扑学中 Euler 示性数 χ = V − E + F 的最早实例；对一般可定向闭曲面 Σ_g（亏格 g）有 v − e + f = 2 − 2g，而球面（g = 0）即给出 v − e + f = 2。证明中「非桥边两侧必为不同面」这一步是理解桥与面结构关系的关键，建议自己画一个「哑铃形」图（两个三角形用一座桥相连）来验证：v = 6, e = 7, f = 3（两个内面 + 一个外面），6 − 7 + 3 = 2 ✓，而此时 c = 1。"
          },
          {
            kind: "cor",
            t: "Euler 公式的推论：边数上界与最小度上界",
            st: "设 G 是简单可平面图，v ≥ 3。则：（1）e ≤ 3v − 6；（2）若 G 不含三角形（即围长 g ≥ 4），则 e ≤ 2v − 4；（3）G 中存在顶点度数 ≤ 5，即 δ(G) ≤ 5；（4）K₅ 与 K₃,₃ 都不可平面。",
            pf: "<b>第一步：面度的双重计数。</b>设 G 是连通的简单平面图嵌入，面为 F₁, …, F_f，d(F_i) 为面度。<br>（a）每个面度 d(F_i) ≥ 3：G 简单且 v ≥ 3 时，任何面的边界闭游览长度至少 3（长度 1 意味着环边——简单图无环；长度 2 意味着两条边连接同一对顶点——简单图无重边）。<br>（b）∑_i d(F_i) = 2e：每条边恰被它两侧的面各计一次（若为桥则被同一个面计两次，恰好也是 2）。<br>结合 (a)(b)：2e = ∑ d(F_i) ≥ 3f，即 f ≤ 2e/3。<br><b>（1）</b>代入 Euler 公式：2 = v − e + f ≤ v − e + 2e/3 = v − e/3，故 e/3 ≤ v − 2，即 e ≤ 3v − 6。✓<br><b>（2）</b>若 G 无三角形，则每个面度 ≥ 4，故 2e = ∑ d(F_i) ≥ 4f，即 f ≤ e/2。代入 Euler：2 = v − e + f ≤ v − e + e/2 = v − e/2，故 e ≤ 2v − 4。✓<br><b>（3）</b>反设 δ(G) ≥ 6（即所有顶点度数 ≥ 6）。若 G 连通，由握手引理 2e = ∑ d(v) ≥ 6v，即 e ≥ 3v。但（1）给出 e ≤ 3v − 6，矛盾。<b>故存在 d(v) ≤ 5，δ(G) ≤ 5。</b>（若 G 不连通，对每个分量分别应用——注意对分量应用（1）需 |V_i| ≥ 3，若某分量点数 ≤ 2 则其顶点度数 ≤ 1 ≤ 5 已成立。）✓<br><b>（4）K₅：</b>v = 5, e = 10。上界 3v − 6 = 9 &lt; 10，故不可平面。<b>K₃,₃：</b>v = 6, e = 9，围长 g = 4（二部图无奇圈，最短圈长度为 4），上界 2v − 4 = 8 &lt; 9，故不可平面。✓ 证毕。",
            note: "这两条边数上界是「用回数不等式卡住可平面性」的最快工具，几乎所有非平面性判定题的第一步都是「数边数与顶点数，代入公式看是否越界」。注意它们只是必要条件不充分（存在满足 e ≤ 3v − 6 但仍非平面的图，例如 K₃,₃ 加一条边后 e = 10 ≤ 3·6 − 6 = 12，但它含 K₃,₃ 作为子图故仍非平面——这说明「子图闭合性」的重要性，也预告了 Kuratowski 定理）。推论（3）δ ≤ 5 是五色定理证明的起点：因为总有一个度数不超过 5 的顶点可用于归纳删点。"
          },
          {
            kind: "def",
            t: "顶点着色、色数与团数",
            d: "图 G 的一个 <b>k-顶点着色</b>（k-coloring）是映射 φ : V(G) → {1, 2, …, k}，使得对每条边 uv ∈ E 有 φ(u) ≠ φ(v)（相邻顶点异色）。若 G 存在 k-着色，称 G 是 <b>k-可着色的</b>（k-colorable）。<b>色数</b>（chromatic number）χ(G) 定义为使 G 可 k-着色的最小 k；若不存在有限 k（无限图情形），记 χ(G) = ∞（有限图总有 k = v 的平凡着色，故 χ 有限）。G 中两两相邻的顶点子集称为<b>团</b>（clique），最大团的大小称<b>团数</b> ω(G)。<b>独立集</b>（independent set）指两两不相邻的顶点子集，其最大大小称<b>独立数</b> α(G)。<b>边着色</b>（edge coloring）是把颜色分配给边使相邻（共端点）的边异色，对应的最小颜色数称<b>边色数</b> χ′(G)。",
            note: "χ(G) ≥ ω(G) 是最基本的下界（团中任意两点相邻，必须用 |团| 种颜色）。反过来「χ = ω」并不总成立：C₅ 有 ω = 2 但 χ = 3（奇数圈是最简单的「完美图之外」的例子）；更极端的例子是 Mycielski 构造，给出任意大的 χ 而 ω 始终为 2 的图（如 Grötzsch 图，χ = 4, ω = 2，11 个顶点）。满足「对一切诱导子图 H 都有 χ(H) = ω(H)」的图类称<b>完美图</b>（perfect graph），二部图、弦图、区间图都是完美图——这是强完美图定理（Chudnovsky–Robertson–Seymour–Thomas, 2006）的主题，是 20 世纪图论最深刻的结果之一。"
          },
          {
            kind: "thm",
            t: "五色定理（Heawood，1890）",
            st: "每个简单可平面图 G 都是 5-可着色的，即 χ(G) ≤ 5。",
            pf: "<b>对 v = |V(G)| 归纳。</b><br>&#8226; v ≤ 5：给每个顶点染不同颜色即可，至多 5 色。✓<br>&#8226; 归纳步：设 v ≥ 6，且结论对一切顶点数更少的简单可平面图成立。<br><b>第一步：找一个度数 ≤ 5 的顶点。</b>由上一条推论的（3），δ(G) ≤ 5，故存在顶点 x 满足 d(x) ≤ 5。<br><b>第二步：若 d(x) ≤ 4，立即完成。</b>令 G′ = G − x（删点及关联边）。G′ 是简单可平面图且 |V(G′)| = v − 1，由归纳假设有 5-着色 φ′。x 的至多 4 个邻点至多占用 4 种颜色，在 5 种颜色中留出一种给 x，把 φ′ 延拓为 G 的 5-着色。✓<br><b>第三步：若 d(x) = 5，用 Kempe 换色法。</b>设 x 的邻点按平面嵌入中的<b>循环顺序</b>为 x₁, x₂, x₃, x₄, x₅（这个循环序是平面性提供的额外结构，极关键：在一般图中无法谈论「相邻点的循环顺序」）。由归纳假设 G′ = G − x 有 5-着色 φ′。<br>&#8226; 若 x₁, …, x₅ 中至多用了 4 种颜色，留给 x 一种未用颜色即成。✓<br>&#8226; 否则它们恰用 5 种颜色，不失一般性设 φ′(x_i) = i（i = 1, …, 5）。<b>关键构造</b>：考虑由颜色 1 与 3 构成的诱导子图 H₁,₃（即只保留染 1 或 3 的顶点，以及它们之间在 G′ 中的边）。在 H₁,₃ 中，每个顶点度数至多 2（它只可能与染「另一色」的邻点相连），故 H₁,₃ 的每个连通分量是路径或圈。<br>&#8226; 情形 (a)：x₁ 与 x₃ 在 H₁,₃ 的<b>不同</b>连通分量中。则把 x₁ 所在分量的颜色 1 与 3 互换（该分量内 1↔3 交换），得到新的 5-着色 φ″，其中 x₁ 变为颜色 3、x₃ 仍为颜色 3，其余顶点的着色合法性不受影响（因为只动了同一分量的内部，分量与外界之间没有 1-3 边，故外界不受影响）。此时 x 的邻点用色排除 1，留颜色 1 给 x。✓<br>&#8226; 情形 (b)：x₁ 与 x₃ 在 H₁,₃ 的<b>同一个</b>连通分量中。则存在一条 1-3 交错路 P 从 x₁ 到 x₃，其内部顶点颜色在 1、3 间交替。把 P 与边 xx₁、xx₃ 拼接，得 G 中一条圈 C：x → x₁ →(P)→ x₃ → x。<b>由于 P 是 1-3 交错路（长度偶数），C 的长度为偶数……</b>需更细致：P 从 x₁ 到 x₃ 的内部顶点颜色交替为 3,1,3,1,…，末点 x₃ 为 3，故 P 的边数 = 内部点数 + 1，而内部点数 ≡ ? 关键用平面性：C 是一条闭合 Jordan 曲线，把平面分为内部与外部。由于 x₁, x₂, x₃, x₄, x₅ 是 x 的邻点按<b>循环序</b>排列，x₂ 与 x₄ 位于 C 的两侧（一个在 C 的内部，一个在外部）——若二者同在 C 的同一侧，则从 x 出发的两条边 xx₂、xx₄ 不必穿越 C 就都在同一区域，这与 x₁, x₂, x₃, x₄, x₅ 的循环顺序（x₂ 夹在 x₁ 与 x₃ 之间，x₄ 夹在 x₃ 与 x₁ 之间）矛盾。<br>现考虑由颜色 2 与 4 构成的诱导子图 H₂,₄。若 x₂ 与 x₄ 在 H₂,₄ 的同一连通分量中，则同理存在 2-4 交错路 Q 从 x₂ 到 x₄，Q ∪ {xx₂, xx₄} 是闭合 Jordan 曲线，把 x₁ 与 x₃ 分隔到两侧，与「P 已把 x₁ 与 x₃ 连成一条曲线」矛盾（两条曲线必相交，而相交点会是一个同时染 2、4 或 1、3 的顶点，不可能；或相交于边——但 P 的边是 1-3 型、Q 的边是 2-4 型，颜色集合不交，故边不能相同或交叉）。<b>故 x₂ 与 x₄ 在 H₂,₄ 的不同连通分量中。</b>于是可对 x₂ 所在分量作 2↔4 换色，使 x₂ 变为颜色 4，从而 x 的邻点不再使用颜色 2，把颜色 2 留给 x。<br>&#8226; 无论情形 (a) 或情形 (b)，总能把 φ′ 调整为一个使 x 的 5 个邻点至多用 4 种颜色的着色，再给 x 染上第 5 种颜色。<br>由归纳原理，结论对一切简单可平面图成立。证毕。",
            note: "五色定理是「平面性 ⟹ 特殊结构」这一思想的完美体现：整个证明唯一用到平面性的地方，是「邻点有循环顺序，从而 Jordan 曲线定理把 x₂ 与 x₄ 分隔到两侧」。这个论证在一般图上完全失效（一般图的顶点邻域没有平面循环序），这与四色定理必须依赖 1500 多个可约构型和计算机验证形成了鲜明对照。Kempe 在 1879 年发表的「四色定理证明」用的正是这种换色法，11 年后 Heawood 指出其错误，但同时发现该论证足以证明五色定理——这是数学史上「错误证明仍留下正确遗产」的著名案例。学习时务必自己在纸上画 x 及其 5 个邻点的「车轮」结构，画出 P 与 Q 两条曲线并验证它们必须相交，这是理解全部证明的关键图像。"
          },
          {
            kind: "thm",
            t: "贪心着色的上界与 Brooks 定理",
            st: "（1）对任意图 G，若把顶点按任意顺序 v₁, …, v_n 排列并依次给 v_i 染上「其已着色邻点未用过的最小颜色」，则所用颜色数 ≤ Δ(G) + 1，其中 Δ(G) = max_v d(v) 为最大度。故 χ(G) ≤ Δ(G) + 1。（2）（Brooks 定理，1941）若 G 是连通图，既不是完全图也不是奇圈，则 χ(G) ≤ Δ(G)。",
            pf: "<b>（1）</b>给 v_i 着色时，其已着色的邻点至多 d(v_i) ≤ Δ(G) 个，故至多排斥 Δ(G) 种颜色，最小可用颜色编号 ≤ Δ(G) + 1。故算法使用颜色集合 ⊆ {1, …, Δ + 1}，χ(G) ≤ Δ + 1。✓<br><b>（2）Brooks 定理的证明大纲（用「度序 + 双端约束」技巧）。</b>以下给出完整思路。<br><b>情形 i：G 不是 2-连通的。</b>设 G 有割点 z。G − z 的分量为 G₁, …, G_k（k ≥ 2）。令 H_i = G[V(G_i) ∪ {z}]。每个 H_i 的顶点数 &lt; n，且 Δ(H_i) ≤ Δ。若每个 H_i 都满足 Brooks 条件（连通、非完全图、非奇圈），由归纳假设 H_i 有 Δ-着色，其色集为 {1, …, Δ}；调整颜色使各 H_i 中 z 都染颜色 1（重新命名颜色即可——着色是一个整体置换不变的性质），再把 H_i 拼起来（z 处颜色一致），得 G 的 Δ-着色。若某个 H_i 恰是完全图 K_Δ 或奇圈（Δ = 2 时），可单独验证该情形也可行（K_Δ 去掉 z 后是 K_{Δ−1}，可 Δ-着色使 z 得颜色 Δ；奇圈在其割点处「断开」成两条路，可 3-着色使 z 为色 1，再合并）。<br><b>情形 ii：G 是 2-连通的且不是完全图。</b>由 2-连通性，存在三个顶点 u, v, w 使 u v, u w ∈ E 且 v w ∉ E（取一条最长路上的相邻两点 u, v（uv ∈ E），再取 w 不在 u 的邻域闭包中——由非完全性与 2-连通性可构造出这样的 u, v, w，具体地：取任意顶点 u，因 G 非完全图故有非邻点，由 2-连通性存在过 u 的长度 ≥ 4 的圈，圈上距 u 距离 2 的点 w 与 u 不邻，取 u 在圈上的一个邻点 v，则 uv, uw ∈ E 而 vw ∉ E 需微调）。<br>令 v₁ = v, v₂ = w，把剩余顶点排成序 v₃, …, v_n，使得每个 v_i（i ≥ 3）在 {v₁, …, v_{i−1}} 中<b>至少有 2 个邻点</b>（这样的排序存在：从 G − {v, w} 出发，因 G 2-连通故 G − {v, w} 连通，取其生成树并做「叶到根」的反向 BFS 序，可保证每个点在已排部分有父点；再需保证有「回边」给出第二个邻点，2-连通性保证每点有回到父枝的回边）。<br>按 v₁, v₂, …, v_n 的顺序着色：<br>&#8226; 先给 v₁ = v 与 v₂ = w 都染颜色 1（合法，因 vw ∉ E）。<br>&#8226; 对 i = 3, …, n：v_i 在已着色部分有至少 2 个邻点，而它在该序中的后续邻点（尚未着色）不影响当前选择，故已被着色的邻点中至少有两个共享颜色 1（这是需要额外论证的一步；标准做法是重新细化排序使「v_i 的两个在前的邻点」中至少一个不是 … 更标准的表述是：使用「每个 v_i（i ≥ 3）在 {v_1,…,v_{i−1}} 中恰有 2 个邻点且这两个邻点相异颜色」的构造）。<br>&#8226; <b>更清晰的标准证明（用于记忆）：</b>Brooks 定理的标准证明用「最大度点 + 非相邻的近邻 + 特殊排序」：取 v_n 为任一顶点，v₁, v₂ 为 v_n 的两个不相邻的邻点（由非完全性 + 2-连通性存在），中间点按「每点在前序中有至少一个邻点」排序（生成树的反向序）。给 v₁, v₂ 都染 1，其余按序贪心——每个 v_i 因在已着色部分至多 Δ − 1 个邻点（它有一个尚未着色的邻点 v_n 或者两个…），实际上因 v_i 有前邻点存在故至多 Δ − 1 个已着色邻点，至多排斥 Δ − 1 色，可用颜色 1 至 Δ 中之一。最后 v_n 的两个邻点 v₁, v₂ 同为颜色 1，故 v_n 的已着色邻点至多排斥 Δ − 1 种颜色，可用 Δ 色之一完成。<br>（细节调整依赖于具体论述，但核心思想即是：<b>用「两个同色近邻」为最后一个顶点省下一种颜色</b>。）<br><b>情形 iii：Δ ≤ 2。</b>此时 G 是路或圈；路 χ ≤ 2 ≤ Δ（若 Δ = 2），偶圈 χ = 2 = Δ，奇圈 χ = 3 = Δ + 1——正是 Brooks 定理排除的例外。✓ 证毕。",
            note: "Brooks 定理的精确含义是：Δ + 1 这个贪心上界，只有在完全图（χ = Δ + 1 = n）和奇圈（Δ = 2, χ = 3）时才真正被达到，其余一切图都能省下一种颜色。这个「例外恰好两个」的结论非常强，但也说明 Brooks 定理的证明必须处理一堆精细的连通性情形，是本小节技术含量最高的定理之一。实用上：贪心算法给的是 Δ + 1 上界，且对某些坏排序会真的用满 Δ + 1 色；而 Brooks 保证最优着色 ≤ Δ，但把它找出来是 NP-难的（判定 χ ≤ k 对 k ≥ 3 是 NP-完全）。这再次体现「存在性强结论」与「可计算性」之间的鸿沟。"
          },
          {
            kind: "thm",
            t: "Kuratowski 定理（1930）",
            st: "一个图 G 可平面当且仅当它不含有与 K₅ 或 K₃,₃ 同胚的子图（等价地：不含有 K₅ 或 K₃,₃ 的细分（subdivision）；又等价地：不含有 K₅ 或 K₃,₃ 作为子式（minor））。",
            pf: "<b>必要性。</b>若 G 可平面，则 G 的任一子图可平面；且边的细分（在边上插入 2 度顶点）不改变可平面性（把该 2 度顶点放在原边曲线上即可）。由 Euler 公式推论（4），K₅ 与 K₃,₃ 不可平面，故任何与它们同胚的图也不可平面。<br><b>充分性（原证明长达数十页，此处给出结构提纲）。</b>设 G 是不含 K₅、K₃,₃ 细分的图，需证 G 可平面。<br>&#8226; 化归：只需证明「极小非可平面图（边数极小的反例）必同胚于 K₅ 或 K₃,₃」。理由是若 G 非可平面，则其某个极小子图 G₀ 非可平面，若 G₀ 同胚于 K₅ 或 K₃,₃ 则 G 含其细分，矛盾。<br>&#8226; 极小非可平面图的结构性质（需逐一证明，原证明的全部技术难点在此）：<br>(a) G₀ 是 2-连通的（否则在割点处分解，某一片必非可平面且更小）；<br>(b) G₀ 是 3-连通的（否则存在 2-割 {u, v}，把 G₀ 沿 uv 分解为若干片 H_i，每片 H_i + uv 可平面（由极小性）；在 H_i + uv 中 uv 落在某面边界上，可把各片沿 uv 拼接成一个平面嵌入——若某片导致 uv 不能落在同一面上，则可证明存在 K₃,₃ 细分，矛盾）；<br>(c) 由 (b) 与 G₀ 的极小性，G₀ 中每条边的两端在 G₀ − e 的某面边界上（否则可删边，矛盾）；<br>(d) 由 (a)(b)(c) 与 3-连通图的唯一嵌入性（Whitney 定理：3-连通可平面图的平面嵌入在球面上唯一，至多相差一个同胚），逐条分析可知 G₀ 的边数必为 10（K₅）或 9（K₃,₃），且 G₀ 必同构于其中之一。<br><b>注：</b>上述 (a)–(d) 每一步都需要相当篇幅的论证（尤其 (b) 的拼接论证），完整证明见 Diestel《Graph Theory》第 4.4 节或 Bondy &amp; Murty《Graph Theory》第 10 章。现代证明可用「Wagner 定理」（子式形式）与 Robertson–Seymour 图子式理论统一处理。证毕（提纲）。",
            note: "Kuratowski 定理的意义远超「一个判定准则」：它是「图的结构由有限多个禁子式刻画」这一图子式理论范式的第一个深刻实例。Robertson–Seymour 定理（2004 年完成，跨越 20 篇论文）把这一范式推广到任意曲面：对每个闭曲面，可嵌入该曲面的图也由有限多个禁子式刻画。注意「同胚（细分）」与「子式」两种表述在本题中等价，但子式版本的 Wagner 定理在现代文献中更常用，因为它对边收缩的代数行为更友好。实用判定：判断一个具体图是否可平面，先数边数试 Euler 不等式（快速排掉大多数），再找 K₅/K₃,₃ 细分（小图上可行），大图必须用 Hopcroft–Tarjan 的 O(V) 算法。"
          },
          {
            kind: "hist",
            t: "四色定理的历史（1852—1976—2005）",
            d: "&#8226; <b>1852</b>：Guthrie 在给地图着色时注意到「似乎四种颜色总是够用」，其兄 Frederick 转告 De Morgan，问题正式提出。<br>&#8226; <b>1879</b>：Kempe 发表「证明」，引入换色法（Kempe chain），被接受 11 年。<br>&#8226; <b>1890</b>：Heawood 指出 Kempe 论证在「两个 Kempe 链同时出现」的情形有漏洞，同时用该法证明了<b>五色定理</b>。<br>&#8226; <b>1913</b>：Birkhoff 引入「可约构型」概念，把问题转化为「找一组不可避免集里每个构型都可约」。<br>&#8226; <b>1969</b>：Heesch 提出「放电法」（discharging）寻找不可避免集。<br>&#8226; <b>1976</b>：Appel 与 Haken（与 Koch）宣布证明：用约 1500 个可约构型、1200 小时计算机时间完成。这是第一个依赖计算机的著名数学定理，引发「什么是证明」的哲学讨论。<br>&#8226; <b>1997</b>：Robertson, Sanders, Seymour, Thomas 给出简化证明：633 个可约构型，并同时证明了 K₅ 与 K₃,₃ 的…（注：他们的简化证明中的「不可避免集」检验与「可约性」检验都可在数小时内完成，且能形式化验证）。<br>&#8226; <b>2005</b>：Werner 与 Gonthier 用 Coq 证明助手完成四色定理的机器形式化验证，使定理的可靠性不再依赖于人类审阅上千个构型。<br>&#8226; <b>数学意义</b>：四色定理本身在数学中的应用远少于它在方法论上的意义——它催生了图子式理论、可约性理论（Robertson–Seymour）、以及「计算机辅助证明」这一现代数学实践。",
            note: "四色定理与本小节的五色定理构成一组对照：五色定理的证明是人类可完整检验的（Kempe 换色 + Jordan 曲线定理），四色定理则必须依赖大规模构型检验。这种对照告诉我们：一个命题「看起来只差一种颜色」，其证明复杂度可以跨越数个量级。此外要注意：四色定理是「平面图」的定理，把它推广到一般曲面会得到 Heawood 猜想（Ringel–Youngs 定理，1968 年完成：亏格 g ≥ 1 的曲面上的色数上界为 ⌊(7 + √(1 + 48g))/2⌋），这是另一个「猜想 — 部分结果 — 最终完成」的长篇故事。"
          },
          {
            kind: "ex",
            t: "例：Petersen 图的性质检验",
            q: "Petersen 图 P（10 顶点、15 边、3-正则、围长 5）的性质：（1）求出 v, e, f（若可平面）；（2）证明 P 不可平面；（3）求 χ(P)；（4）求 ν(P) 与 τ(P)；（5）求 P 的非可平面障碍。",
            a: "<b>（1）</b>若 P 可平面，Euler 公式给 f = 2 − v + e = 2 − 10 + 15 = 7 个面。此时 ∑ d(F_i) = 2e = 30，平均面度 = 30/7 ≈ 4.29。<br><b>（2）不可平面性。</b>用围长条件：P 的围长 g = 5（Petersen 图是围长 5 的 3-正则图的极小例子，由 Moore 界 v ≥ 1 + 3 + 3·2 = 10 达到）。设 P 可平面。由围长 g ≥ 5，每个面度 ≥ 5，故 2e = ∑ d(F_i) ≥ 5f = 5(e − v + 2) = 5(15 − 10 + 2) = 35，但 2e = 30 &lt; 35，矛盾。<b>故 P 不可平面。</b><br>（一般公式：简单平面图围长 g ≥ 3 时 e ≤ g(v − 2)/(g − 2)；g = 5, v = 10 给 e ≤ 5·8/3 ≈ 13.33，即 e ≤ 13，但 P 有 15 条边。）<br><b>（3）色数 χ(P) = 3。</b>下界：P 含 5-圈，故 χ ≥ 3（奇圈不可 2-着色）。上界：给出显式 3-着色。把 Petersen 图记为外五边形 a₁a₂a₃a₄a₅（圈）与内五角星 b₁b₃b₅b₂b₄（即内五边形的边连接 b_i b_{i+2} mod 5），加辐条 a_i b_i。着色：φ(a_i) 交替 1,2,1,2,… 但 5 是奇数，故 a₁=1, a₂=2, a₃=1, a₄=2, a₅=1——此时 a₅a₁ 同为 1 冲突！改用：φ(a₁) = φ(a₃) = 1，φ(a₂) = 2，φ(a₄) = 3，φ(a₅) = 2。检验外圈：a₁a₂: 1≠2 ✓；a₂a₃: 2≠1 ✓；a₃a₄: 1≠3 ✓；a₄a₅: 3≠2 ✓；a₅a₁: 2≠1 ✓。内圈（b_i b_{i+2}）：令 φ(b₁) = φ(b₂) = 2？需 b₁b₃ 异色、b₃b₅ 异色、b₅b₂ 异色、b₂b₄ 异色、b₄b₁ 异色（内五角星是 5-圈）。取 φ(b₁) = 3, φ(b₃) = 1, φ(b₅) = 3, φ(b₂) = 1, φ(b₄) = 2：检验 b₁b₃: 3≠1 ✓；b₃b₅: 1≠3 ✓；b₅b₂: 3≠1 ✓；b₂b₄: 1≠2 ✓；b₄b₁: 2≠3 ✓。辐条 a_i b_i：a₁=1/b₁=3 ✓；a₂=2/b₂=1 ✓；a₃=1/b₃=1 ✗ 冲突！调整：φ(b₃) = 2：则 b₃b₅: 2≠3 ✓，b₁b₃: 3≠2 ✓，a₃b₃: 1≠2 ✓。重验内圈：b₁=3, b₃=2, b₅=3, b₂=1, b₄=2：b₅b₂: 3≠1 ✓；b₂b₄: 1≠2 ✓；b₄b₁: 2≠3 ✓。全部通过。<b>故 χ(P) ≤ 3，结合下界得 χ(P) = 3。</b><br><b>（4）ν(P) 与 τ(P)。</b>P 是 3-正则、10 个顶点（偶数），但 P <b>没有完美匹配</b>吗？实际上 Petersen 图有完美匹配（例如 {a_i b_i, i = 1, …, 5} 的辐条集本身就是完美匹配！）。故 ν(P) ≥ 5，而完美匹配最多 5 条边，故 ν(P) = 5。τ(P)：由 ν ≤ τ 及覆盖 15 条边：取所有 a_i（5 个点）覆盖全部辐条与全部外圈边，但不覆盖内圈边 b_i b_{i+2}。故 τ ≥ ？另一构造：取 {b₁, b₂, b₃, b₄, b₅} 覆盖全部辐条与内圈。混合：取 {a₁, a₃, a₅, b₂, b₄}：辐条 a₁b₁, a₃b₃, a₅b₅ 由 a 侧覆盖，a₂b₂, a₄b₄ 由 b 侧覆盖 ✓；外圈 a₁a₂ ✓（a₁），a₂a₃ ✓（a₃），a₃a₄ ✓（a₃），a₄a₅ ✓（a₅），a₅a₁ ✓（a₅）；内圈 b₁b₃（b₃ ∉ C！）✗。改用 {a₁, a₃, a₅, b₁, b₃, b₄}：6 个点。标准结果：τ(Petersen) = 6，而 ν = 5，又一次印证 ν ≠ τ 对非二部图不成立（Petersen 图非二部，含 5-圈）。<br><b>（5）非可平面障碍。</b>Petersen 图不含 K₅ 细分（它是 3-正则的，而 K₅ 细分中至少有 5 个度 ≥ 4 的分支点，Petersen 图最大度 3——故必须是 K₃,₃ 型障碍）。事实上 Petersen 图含 K₃,₃ 的细分：取三个 3-度顶点与另三个 3-度顶点用路径连接，可显式找出（用内圈与外圈的组合路径构造）。此外由 Wagner 定理，Petersen 图可收缩为 K₅（Petersen 图是 K₅ 的子式，这正是它出现在 K₅ 子式极小禁图中著名原因）。",
            note: "Petersen 图是图论的「试金石」：它同时是（i）最小的 3-正则、围长 5 的图（Moore 图）；（ii）非可平面的（这是 Kuratowski 定理的经典应用）；（iii）χ = 3 而 ω = 2 的完美图反例；（iv）没有 Hamilton 圈但去掉任一顶点后有 Hamilton 圈（hypohamiltonian）；（v）无桥但边连通度为 3；（vi）自同构群为 S₅。它出现在「几乎所有图论猜想的最优反例」位置上，建议记住它的三个等价刻画（内/外五边形 + 辐条、Kneser 图 K(5,2)、广义 Petersen 图 P(5,2)）与它的谱（特征值 3, 1⁵, (−2)⁴，即 (x−3)(x−1)⁵(x+2)⁴）——后者可用于谱图理论的许多验证。"
          },
          {
            kind: "ctr",
            t: "反例：Euler 不等式的边界情形与 Jordan 曲线定理的必要性",
            q: "（1）说明为何 e ≤ 3v − 6 需要 v ≥ 3 与「简单图」两个前提。（2）举一个图，其 e ≤ 3v − 6 满足但不可平面。（3）指出五色定理证明中若不使用平面性（邻点循环序）会在哪里失败。",
            a: "<b>（1）前提的必要性。</b><br>&#8226; v ≥ 3：取 v = 2 的单边图 K₂，e = 1，3v − 6 = 0 &lt; 1，不等式失效。原因：第一步中「每个面度 ≥ 3」的论证要求每个面的边界闭游览长度 ≥ 3，而 K₂ 的面边界是「走边两次」的闭游览（长度 2），且 f = 1，2e = 2 = f·2 而非 ≥ 3f。<br>&#8226; 简单图：取重边图 G = 两个顶点间有 m 条平行边（v = 2, e = m ≥ 3），3v − 6 = 0 &lt; m，失效。原因：面度可为 2（由两条平行边围成的「月牙形」面），破坏 ∑ d(F_i) ≥ 3f。<br><b>但注意：</b>若把 v ≥ 3 的连通<b>简单</b>平面图作为前提，不等式 e ≤ 3v − 6 的证明如上一条推论所给，无漏洞。<br><b>（2）满足 e ≤ 3v − 6 但非平面的图。</b>取 G = K₃,₃ 加一条边（在 Y 侧两个顶点之间加边 y₁y₂）。则 v = 6, e = 10，3v − 6 = 12 ≥ 10 满足不等式。但 G ⊇ K₃,₃，故由 Kuratowski 定理（子图封闭性：不可平面图的任何超图不可平面）G 非平面。（也可直接用围长条件？注意加边 y₁y₂ 后产生了三角形 y₁y₂x y₁，故围长降为 3，围长条件失效——这正说明「围长条件」不如「含障碍子图」的判定强。）<br><b>更简洁的例：</b>K₃,₃ 本身的一条边细分一次：v = 7, e = 10，3v − 6 = 15 ≥ 10 满足，但含 K₃,₃ 细分，非平面。<br><b>（3）五色定理证明中平面性的必要性。</b>证明第三步里，我们从「x₁ 与 x₃ 在 H₁,₃ 中连通（存在 1-3 交错路 P）」推出「x₂ 与 x₄ 在 H₂,₄ 中不连通」，理由是 P ∪ {xx₁, xx₃} 与（若 x₂, x₄ 连通则）Q ∪ {xx₂, xx₄} 是两条闭合 Jordan 曲线，它们必然相交，但 P 的边只用色 {1,3}、Q 的边只用色 {2,4}，颜色集合不交，故不能共享边；共享顶点也会造成该点同时染 1（或 3）与 2（或 4）的矛盾；其余交叉在平面嵌入中不允许（边不能相交）。<b>这个推理完全依赖平面嵌入的存在：</b>在一般非平面图中，「两条曲线必相交」的前提不成立——图可以「在三维空间绕开」或「用交叉边」实现连通而不相交。举例：取 K₅ 的某个子构型作为反例来源——K₅ 是 5 个顶点两两相邻，此时任意 x 的 5 个邻点两两相邻，H₁,₃ 与 H₂,₄ 都是完全图 K₂ 与 K₂ 的不连通集合（每个分量是单点），此时五色定理的换色仍可用吗？K₅ 需 5 色（χ = 5 = Δ + 1），五色定理对它是成立的，但四色定理对它不成立（它非平面），故四色定理的证明不能照搬五色定理的论证——这正是 Kempe 的错误的根源：他试图用换色法证明四色，而换色法在 K₅ 这样的构型上会失效（x 有 5 个邻点两两相邻，无法通过换色省出一种颜色）。",
            note: "这个反例组揭示了三层递进的认识：（i）Euler 不等式的适用条件必须严格核对（很多误用来自把重边/环/小顶点数图代入）；（ii）「必要条件」与「充分条件」的差别在平面性判定上尤其危险，必须用 Kuratowski/Wagner 这样的充要刻画；（iii）证明中的每个前提（这里是平面性）都是承重的——把五色定理的论证照搬到 K₅ 上会失败，这从反面说明平面性是四色/五色定理的真正核心。这种「检查每个前提是否被用到」的阅读习惯，是做研究型数学的基本功。"
          },
          {
            kind: "rmk",
            t: "延伸：着色理论的现代图景",
            d: "本小节涉及的着色概念有若干重要的推广与关联方向：<br>&#8226; <b>列表着色</b>（list coloring）：给每个顶点一个允许颜色列表 L(v)，求 L-着色。有 <b>χ(G) ≤ χ_ℓ(G)</b>（列表色数），且 Thomassen 定理（1994）证明<b>每个平面图都是 5-可列表着色的</b>；Voigt（1993）给出非 4-可列表着色的平面图，故列表色数的平面图界是 5（与五色定理一致但不能降到 4）。<br>&#8226; <b>完美图</b>与强完美图定理（Chudnovsky–Robertson–Seymour–Thomas, 2006）：G 完美 ⟺ G 与 G 的补都不含长度 ≥ 5 的奇圈作为诱导子图（Berge 猜想）。<br>&#8226; <b>边着色</b>：Vizing 定理（1964）χ′(G) ∈ {Δ, Δ + 1}；二部图情形 χ′ = Δ（König 定理）；这是本小节「正则二部图 k-边分解」的推广。<br>&#8226; <b>谱方法</b>：χ(G) ≥ 1 − λ_max/λ_min（Hoffman 界），把色数与邻接矩阵谱联系起来。<br>&#8226; <b>算法复杂度</b>：χ(G) ≤ 2 判定是多项式（二部性），χ(G) ≤ 3 判定是 NP-完全，一般 χ 逼近不可低于 n^{1−ε}（除非 P = NP）；平面图上 χ ≤ 4 判定可多项式（因答案恒为 ≤ 4，只需判定 3-可着色性，对平面图这是多项式可判定的）。<br>&#8226; <b>地图着色 ⟺ 平面图着色</b>：把地图的每个区域收缩成一个顶点、两国相邻则连边，得平面图（对偶图），故「任何地图 4-可着色」等价于「任何平面图 4-可着色」——这个对偶化归是四色问题最初的表述与图论表述之间的桥梁。",
            note: "着色理论是图论中「问题陈述极其初等、而结果极其深刻」的典型领域：四色定理、强完美图定理、列表着色的 Thomassen 定理，每一个都以小学生能听懂的问题开头，却需要数百页或计算机才能解决。这种「门槛低、天花板高」的特性使着色理论成为培养几何直觉与组合构造能力的极佳训练场。学习建议：把「对偶图」这一步自己想清楚（画一个简单地图，画出它的对偶平面图，验证面-顶点对应），这是理解四色问题图论化的关键。"
          }
        ]
      }
    ],
    pitfalls: [
      {
        t: "混淆集合的「属于」与「包含」",
        d: "x ∈ A 表示 x 是 A 的<b>元素</b>，A ⊆ B 表示 A 的每个元素都是 B 的元素。二者层级不同：{{1}} ≠ {1}（前者含一个元素，该元素是集合 {1}；后者含一个元素 1）。常见错误：「{a} ⊆ {{a}, b}」——这是错的，因为 a ∉ {{a}, b}（该集合的元素是 {a} 与 b，a 不在其中）；正确的是 {a} ∈ {{a}, b}。又如在关系理论中，「R ⊆ A × B」是关系作为集合的说法，而「(a, b) ∈ R」是元素关系的说法，二者不能互换。避免方法：写集合时先明确「这个集合的元素是什么」，再判断 ∈ 还是 ⊆。"
      },
      {
        t: "把「极大」当「最大」，把「极小」当「最小」",
        d: "「极大匹配」「极大独立集」「极小生成树」「极小反例」——这些都只是偏序（或覆盖关系）意义下的局部最优，不是基数意义下的全局最优。P₄ 中 {v₂v₃} 是极大匹配但 |M| = 1 &lt; 2 = ν(P₄)。类似地，「极小生成树」（删一条边就不连通）就是极大无圈子图，即生成树本身，此时极大/最大重合——但一般情形二者不等。避免方法：每当看到「极 X」立刻问「相对于什么偏序？」，并检查是否存在反例构型。"
      },
      {
        t: "Hall 条件只检查 S = X 或只检查单点子集",
        d: "Hall 条件必须对<b>一切</b> S ⊆ X 检查。只查 S = X 会漏掉「小集团瓶颈」：X = {x₁, x₂, x₃}，Y = {y₁, y₂}，让 x₁, x₂, x₃ 全都只连 y₁, y₂，则 S = X 给出 |N(X)| = 2 &lt; 3 已能发现问题——但构造 S = {x₁, x₂}（|N| = 2 ≥ 2 成立）与 S = X（|N| = 2 &lt; 3 失败）表明「最小失败集」不一定是小的。反过来也存在「S = X 成立但某小 S 失败」的情形：X = {x₁, x₂}, Y = {y₁, y₂}，边为 x₁y₁, x₂y₁, x₂y₂。则 N(X) = {y₁,y₂}，|N(X)| = 2 ≥ 2 成立；但 S = {x₁}：N = {y₁}，|N| = 1 ≥ 1 成立；检查完毕似乎都成立，且实际有匹配 {x₁y₁, x₂y₂} ✓。要造出「S = X 成立但小 S 失败」：需要 |X| 较大，例如 X = {x₁,x₂,x₃,x₄}, Y = {y₁,y₂,y₃}，让 x₁,x₂ 都只连 y₁，x₃ 连 y₂,y₃，x₄ 连 y₂,y₃。则 N(X) = {y₁,y₂,y₃}，|N(X)| = 3 &lt; 4 已失败。真正需要小心的是「中等问题模」：X 有 6 个点、Y 有 4 个点，任意 3 个 X 点的邻域恰好是那 4 个点中的 3 个——这类构型只有逐个检查 S 才能发现。结论：Hall 条件没有「只需检查少数子集」的捷径（除了一些特殊结构可利用），这是它在算法上需要 Hopcroft–Karp 这类专门算法的原因之一。"
      },
      {
        t: "平面图计数面数时忘记外部面，或对桥的面贡献计算错误",
        d: "Euler 公式中的 f 包含<b>外部面</b>。忘掉外部面是最常见的错误，会导致 v − e + f = 1。例：K₄ 的平面嵌入 v = 4, e = 6, f = 4（三个内面 + 一个外面），4 − 6 + 4 = 2 ✓；若只数内面以为 f = 3，则 4 − 6 + 3 = 1 ✗。第二个易错点：桥（bridge）在面度双重计数中被<b>同一个面算两次</b>，贡献 2 而非 1。例：两个三角形用一座桥连接（v = 6, e = 7），f = 3（每个三角形一个内面 + 外面），∑ d(F_i) = 3 + 3 + 8 = 14 = 2e ✓——外而边界闭游览长度 8（走两个三角形外圈各 3 步 + 桥来回 2 步）。若误把桥只算一次则 ∑ d(F_i) 不等于 2e 从而推导出错误结论。"
      },
      {
        t: "把「可平面图」与「平面图」以及「平面嵌入的唯一下」混为一谈",
        d: "「可平面图」是抽象图的性质（存在性），「平面图」是给定嵌入后的对象（结构）。同一个可平面图的不同嵌入可能给出不同的面结构，从而不同的对偶图。例：K₄ 的一个嵌入有 3 个三角形面 + 1 个三角形外面（对偶图是 K₄ 自对偶）；但也可以把 K₄ 嵌入成外部面是 4-边形？不——K₄ 的所有嵌入等价（因 K₄ 是 3-连通的，由 Whitney 定理嵌入在球面上唯一）。真正有多个不等价嵌入的例子是 2-连通但非 3-连通的图（如 K₂,₃ 可以有不同的面结构）。结论：3-连通可平面图的嵌入唯一（至多球面同胚），其余情形需小心。判断可平面性是算法问题（Hopcroft–Tarjan O(V)），不能凭「看起来能画平」下结论。"
      },
      {
        t: "用 e ≤ 3v − 6 当作可平面性的充分条件",
        d: "e ≤ 3v − 6 只是必要条件。反例：K₃,₃ 加一条边（v = 6, e = 10 ≤ 12）或 K₃,₃ 的细分（v = 7, e = 10 ≤ 15）都满足不等式但非平面（含 K₃,₃ 细分）。正确用法：先用不等式快速排除（若 e &gt; 3v − 6 则必非平面），不行则必须用 Kuratowski/Wagner 判据（找 K₅ 或 K₃,₃ 的子式/细分）。对于含三角形的图，围长条件也无法使用——此时围长型不等式退化为 e ≤ 3v − 6，无法给出更强的排除力。"
      },
      {
        t: "五色定理论证中忽视平面性的使用（把 Jordan 曲线论证照搬到一般图）",
        d: "五色定理中「x₂ 与 x₄ 位于两条 Kempe 链的两侧」这一步依赖平面嵌入中邻点的循环序与 Jordan 曲线定理。在没有平面嵌入的一般图中，两条 Kempe 链可以「绕开」而不相交，论证失效。这正是 Kempe 四色「证明」的错误位置：他试图在更强的结论（4 色）上使用同一换色论证，而 K₅ 这类构型（χ = 5，5 个邻点两两相邻，无法换色省色）会暴露论证的极限。记住教训：每次阅读证明时标出「平面性用在哪里」「有限性用在哪里」「连通性用在哪里」。"
      },
      {
        t: "混淆「图的同胚」与「图的同构」，以及「子图」「诱导子图」「子式」",
        d: "四个概念层次：（i）<b>子图</b>：V′ ⊆ V, E′ ⊆ E（删点删边，且 E′ 中边的端点都要在 V′ 中）；（ii）<b>诱导子图</b>：G[V′] 保留 V′ 中所有两端在 V′ 内的边，不能随意删边；（iii）<b>细分/同胚</b>：在边上插入 2 度顶点（同胚 = 通过细分与「反细分」互相得到）；（iv）<b>子式</b>：删点、删边、<b>收缩边</b>三种操作的组合结果。关系链：子图 ⊆ 诱导子图（当固定 V′ 时诱导子图是最大的子图，但它不是「子图的一个子类」，而是「给定 V′ 时唯一的那个」）⊆ … 子式 ⊆ 同胚类（同胚蕴含子式，反之不然：K₅ 是 Petersen 图的子式但不是它的同胚像）。Kuratowski 定理的同胚形式与 Wagner 定理的子式形式在「K₅ 与 K₃,₃ 禁集」下恰好等价，但对其他结构性定理（如曲面嵌入）子式形式更自然。"
      }
    ],
    next: [
      {
        t: "下一步：进阶图论与结构图论（L3/L4 层）",
        d: "本分支的下一层会展开：连通度与 Menger 定理（点/边连通性、局部与全局 Menger、与最大流的对偶关系）；图子式理论（Robertson–Seymour 定理、树宽、图子式的良拟序）；谱图理论（邻接矩阵与 Laplace 矩阵谱、Cheeger 不等式、扩张图与 Ramanujan 图）；极值图论（Turán 定理、Erdős–Stone–Simonovits 定理、Ramsey 理论）；概率方法（随机图的相变、Erdős–Rényi 模型、Lovász 局部引理）；代数图论（自同构群、Cayley 图、强正则图与结合方案）。"
      },
      {
        t: "跨分支：离散结构与抽象代数的共振",
        d: "图的对称性（自同构群）通向群论：Cayley 图把群作用几何化，Frucht 定理（每个有限群都是某个图的自同构群）；图的代数不变量（邻接矩阵特征值、Laplace 谱）通向线性代数，Kirchhoff 矩阵树定理把生成树数量写成 Laplacian 的余子式（本小节已提到 Cayley 公式 n^{n−2} 可由它一眼推出）；匹配多项式与 Tutte 多项式则把组合计数与代数拓扑的 Euler 示性数联系起来。建议在学完本组的 algebra-intro 分支后回看本节，会有明显的「同一结构的不同语言」之感。"
      },
      {
        t: "跨分支：数值方法与组合优化",
        d: "本小节的网络中最大流、匹配、指派问题都是<b>线性规划</b>的特例，其对偶等式（ν = τ、max flow = min cut）的来源是 LP 强对偶定理与约束矩阵的全幺模性。在 numerics-intro 分支中会看到 LP 的算法（单纯形法、内点法）与这里的组合算法（增广路法）的对应；在优化分支中会展开整数规划、分支定界、近似算法、以及 NP-难问题（如旅行商问题、最大团问题）与其近似硬度的完整图景。"
      },
      {
        t: "跨分支：平面图与计算几何、地图与网络可视化",
        d: "可平面性判定、平面嵌入算法（Hopcroft–Tarjan、Boyer–Myrvold）是计算几何与图绘制（graph drawing）的基础；Fáry 定理（任何简单可平面图都有直线段嵌入）把拓扑嵌入转为几何嵌入；Koebe–Andreev–Thurston 定理（平面图是圆堆图）把平面嵌入与复分析（圆堆积、离散 Ricci 流）联系起来；地图着色与对偶图、Voronoi 图、Delaunay 三角剖分是地理信息与网架结构分析的核心工具。"
      },
      {
        t: "跨分支：可计算性与复杂度理论",
        d: "本小节出现的「判定问题」有清晰的复杂度分层：2-着色（二部性）是 L/P 类（O(V+E)）；可平面性是 P 类；3-着色、最大团、Hamilton 圈、旅行商（判定版）是 NP-完全；图同构是 NP 但未知是否 P-完全（近年 Babai 给出拟多项式算法，2015）；平面图上的许多问题受限后变成 P（如平面图 3-着色、平面图 Hamilton 圈）。这一分层是理论计算机科学的核心内容，也是判断「一个建模问题能否求出精确解」的第一道筛子。"
      },
      {
        t: "跨分支：概率、随机图与统计物理",
        d: "随机图 G(n, p) 的连通性阈值（p ≈ log n / n）与巨型分量的相变（p = 1/n）是本小节图结构的概率化延伸；Erdős–Rényi 模型与统计物理中的渗流（percolation）模型同构；着色问题与统计物理中的反铁磁 Potts 模型的配分函数直接相关（色数问题的「热力学极限」给出相变现象）。这些联系是当代「组合 — 概率 — 物理」交叉研究的活跃地带。"
      }
    ],
    books: [
      {
        a: "Kenneth H. Rosen",
        t: "Discrete Mathematics and Its Applications",
        y: "2018",
        p: "McGraw-Hill Education",
        c: "第 8 版",
        n: "离散数学的百科全书式教材，覆盖逻辑、集合、关系、图论、树、计数、递推、布尔代数、自动机。本小节的关系、归纳法、图论基础部分的最完整初级参考。证明风格清晰，例题极多（超过 700 个例与 4000 道习题），适合作为第一遍学习的骨架书。第八版新增了更多算法与密码学应用，附带在线练习系统。"
      },
      {
        a: "J. A. Bondy, U. S. R. Murty",
        t: "Graph Theory",
        y: "2008",
        p: "Springer（Graduate Texts in Mathematics 244）",
        c: "第 1 版",
        n: "现代图论研究生教材的标杆。本小节涉及的匹配（第 16 章 Matching）、网络流（第 7 章 Flows）、平面图（第 10 章 Planar Graphs）、着色（第 14 章 Vertex Colourings）都有深入而严格的论述，包含 Hall 定理、Berge 引理、König 定理、最大流最小割、Euler 公式、Kuratowski 定理、Brooks 定理的完整证明。习题质量极高且分难度层级，是「从初级教材进入研究前沿」的最佳桥梁书。"
      },
      {
        a: "Douglas B. West",
        t: "Introduction to Graph Theory",
        y: "2001",
        p: "Prentice Hall",
        c: "第 2 版",
        n: "美国高校图论标准教材，论证严谨、图例丰富。匹配（第 3 章）、平面图（第 6 章）、着色（第 5 章与第 7 章）的论述比 Rosen 深入一层，同时保持可读性。特别注意它对「极大 vs 最大」「Hall 定理的多重等价形式」「Kempe 换色法的细节」处理得极为细致，与本小节的内容几乎一一对应。习题含大量构造性反例训练，非常适合作为本分支的主要参考。"
      },
      {
        a: "Reinhard Diestel",
        t: "Graph Theory",
        y: "2017",
        p: "Springer（Graduate Texts in Mathematics 173）",
        c: "第 5 版（有 2025 年更新的公开电子版）",
        n: "当代图论最重要的教科书之一，已被译成多国语言并在作者网站免费提供。结构上以「图子式 — 曲面 — 无穷图」为主线，深度远超传统入门书。本小节相关内容的进阶阅读：第 1 章（基本概念）、第 2 章（匹配、覆盖、Hall 定理、Tutte 定理）、第 4 章（平面图、Kuratowski 与 Wagner 定理）、第 5 章（着色、五色定理、列表着色、完美图）。Diestel 的证明以简洁见长，适合第二遍精读。"
      },
      {
        a: "Jonathan L. Gross, Jay Yellen",
        t: "Handbook of Graph Theory",
        y: "2013",
        p: "CRC Press（Discrete Mathematics and Its Applications 系列）",
        c: "第 2 版",
        n: "图论领域的工具书与速查手册，超过 1600 页，覆盖图论全部主要分支（含拓扑图论、代数图论、算法图论、化学图论）。每章由该领域专家撰写并附大量文献指引，适合在需要查某个具体定理的精确表述或某个量的已知界时翻阅。本小节涉及的 Euler 公式在曲面上的推广、四色定理的构型清单、各种图类的命名与记号规范化，都能在此书中快速定位。"
      },
      {
        a: "Béla Bollobás",
        t: "Modern Graph Theory",
        y: "1998",
        p: "Springer（Graduate Texts in Mathematics 184）",
        c: "第 1 版",
        n: "以「组合 — 代数 — 概率」三条线索组织的高级教材，风格紧凑、信息密度极高。第 II 章（Electrical Networks）用电阻网络证明矩阵树定理与随机游走的命中时间公式，是理解 Cayley 公式 n^{n−2} 的另一条优美路径；第 III 章（Flows and Connectivity）系统处理网络流、Menger 定理与连通度；第 IV 章（Colouring）从 Brooks 到列表着色与完美图。适合在读完 West 或 Bondy–Murty 之后作为深化与视角拓展。"
      }
    ]

};
})();
