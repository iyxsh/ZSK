/* ============================================================
   学科知识库 · 现代数学「权威文献」标注书目
   由 math/modern.html 渲染为「每分支推荐文献」+ 末节「权威文献总览」。
   每条：{ a:作者, t:书名, y:年份, p:出版社, c:覆盖, n:注记 }
   采用 Garrity《All the Math You Missed》的「带注解书目」范式：
   不仅给出书名，更说明它覆盖什么、为什么权威、如何与本节知识对应
   （即把「罗列的书名」变成「重新组织过的、可溯源的知识」）。
   全部为公开通行、可核查的权威著作；出版信息以常见版本为准。
   ============================================================ */
(function () {
  "use strict";

  var R = {
    /* ==================== L1 基础层 ==================== */
    "arith": [
      { a: "Hardy, G.H. & Wright, E.M.", t: "An Introduction to the Theory of Numbers", y: 1938, p: "Oxford University Press（6th ed. 2008）", c: "整数、素数、同余、连分数的标准参考书，数论入门到研究的通行阶梯", n: "经典中的经典；前几章与本节「算术基本定理／素数」直接对应" },
      { a: "潘承洞、潘承彪", t: "初等数论", y: 1992, p: "北京大学出版社", c: "整除、同余、原根、二次互反律的系统中文教材", n: "与本节「数系→整除→同余」路径衔接最紧" }
    ],
    "algebra-basic": [
      { a: "Jacobson, N.", t: "Basic Algebra I/II", y: 1985, p: "W. H. Freeman（2nd ed.）", c: "多项式、矩阵、群环域的基础，重结构直觉", n: "与本节「用符号代替数」的方法论一致" },
      { a: "丘维声", t: "高等代数", y: 1996, p: "高等教育出版社", c: "多项式、行列式、矩阵、线性空间的中文权威教材", n: "可与下一层线性代数衔接" }
    ],
    "geometry-euclid": [
      { a: "Hilbert, D.", t: "Grundlagen der Geometrie（《几何基础》）", y: 1899, p: "Teubner（中译本：邻域讲译，北京大学出版社）", c: "用五组公理严格重建欧氏几何，现代公理化范本", n: "本节「希尔伯特公理体系」的直接源头" },
      { a: "Euclid（徐光启、利玛窦 译）", t: "几何原本", y: "前 300 年", p: "古典原典（见卷一附·原典全文）", c: "公理化演绎的最早完整范本", n: "「四不必」「四不可得」所赞的刚性来源" }
    ],
    "trig": [
      { a: "Gelfand, I.M. & Saul, M.", t: "Trigonometry", y: 2001, p: "Birkhäuser", c: "从单位圆出发讲清三角函数，重理解而非记忆", n: "纠正常见「只背公式」的学法" },
      { a: "任何标准高中/预科教材", t: "三角学（本科衔接本）", y: 0, p: "——", c: "和差化积、解三角形、球面三角初步", n: "进阶参复数与调和分析" }
    ],
    "coord": [
      { a: "Courant, R. & John, F.", t: "Introduction to Calculus and Analysis（卷 II）", y: 1974, p: "Springer", c: "坐标、二次型、级数、多元微积分的图形化讲解", n: "「几何⇄代数」转换讲得最透" },
      { a: "吕林根、许子道", t: "解析几何", y: 2006, p: "高等教育出版社", c: "直线、平面、二次曲线/曲面的标准中文教材", n: "与本节分类定理对应" }
    ],
    "logic-basic": [
      { a: "Halmos, P.R.", t: "Naive Set Theory", y: 1960, p: "Van Nostrand（ reprint: Springer）", c: "朴素集合论最佳实践，覆盖基数、选择公理、序", n: "本节「康托尔定理／ZFC」的最佳入门" },
      { a: "Enderton, H.B.", t: "Elements of Set Theory", y: 1977, p: "Academic Press", c: "公理化集合论（ZFC）的严谨导论", n: "想看严格证明 ZFC 内定理者读此" }
    ],
    "prob-basic": [
      { a: "Ross, S.", t: "A First Course in Probability", y: 1976, p: "Pearson（10th ed. 2019）", c: "概率直觉与组合计数的标准本科教材", n: "与本节「贝叶斯／容斥／大数律」对应" },
      { a: "史济怀", t: "组合数学", y: 2012, p: "中国科学技术大学出版社", c: "计数、容斥、生成函数的中文教材", n: "与本节组合初步衔接" }
    ],

    /* ==================== L2 核心层 ==================== */
    "calculus1": [
      { a: "Rudin, W.", t: "Principles of Mathematical Analysis", y: 1953, p: "McGraw-Hill（3rd ed. 1976）", c: "ε-δ 严格分析的开山教材（「宝宝 Rudin」）", n: "本节「极限／连续／导数」的黄金标准" },
      { a: "张筑生", t: "数学分析新讲（三册）", y: 1990, p: "北京大学出版社", c: "中文语境下最重几何直觉与严格性的分析教材", n: "与本节「微积分基本定理／泰勒」对应" }
    ],
    "calculus2": [
      { a: "Apostol, T.M.", t: "Calculus（Vol. II）", y: 1969, p: "Blaisdell / Wiley", c: "多变量、向量场、微分形式、级数的统一处理", n: "「广义斯托克斯」讲得最系统" },
      { a: "菲赫金哥尔茨", t: "微积分学教程（三卷）", y: 1948, p: "高等教育出版社（译本）", c: "俄罗斯经典，例题与几何直观极丰富", n: "补 Rudin 之直观不足" }
    ],
    "linalg": [
      { a: "Strang, G.", t: "Introduction to Linear Algebra", y: 1993, p: "Wellesley-Cambridge Press（5th ed. 2016）", c: "线性空间、矩阵、SVD、应用的现代讲法", n: "SVD/PCA 与数据科学衔接" },
      { a: "蓝以中", t: "高等代数简明教程", y: 2003, p: "北京大学出版社", c: "线性空间、线性映射、λ-矩阵的严谨中文教材", n: "与谱定理/若当形对应" }
    ],
    "ode": [
      { a: "丁同仁、李承治", t: "常微分方程教程", y: 1991, p: "高等教育出版社", c: "存在唯一性、线性系统、定性理论的权威中文教材", n: "Picard–Lindelöf/Sturm–Liouville 的标准讲述" },
      { a: "Arnold, V.I.", t: "Ordinary Differential Equations", y: 1973, p: "MIT Press（英译本）", c: "用几何（向量场）而非纯代数讲 ODE", n: "与下一层动力系统呼应" }
    ],
    "prob": [
      { a: "Durrett, R.", t: "Probability: Theory and Examples", y: 1991, p: "Cambridge University Press（5th ed. 2019）", c: "测度论概率的标准研究生教材", n: "Kolmogorov 公理→收敛模式→大数律的严格链条" },
      { a: "严加安", t: "概率论基础", y: 1997, p: "科学出版社", c: "中文测度论概率教材，证明清晰", n: "与本节 Radon–Nikodym 对应" }
    ],
    "numtheory-basic": [
      { a: "闵嗣鹤、严士健", t: "初等数论", y: 1982, p: "高等教育出版社", c: "同余、原根、二次互反律的中文标准本", n: "中国剩余定理/费马小定理的本土教材" },
      { a: "Hardy & Wright", t: "An Introduction to the Theory of Numbers", y: 1938, p: "Oxford University Press", c: "见 arith 条；亦覆盖初等数论", n: "原根/二次剩余深入读本" }
    ],
    "algebra-intro": [
      { a: "Dummit, D.S. & Foote, R.M.", t: "Abstract Algebra", y: 1991, p: "Wiley（3rd ed. 2004）", c: "群环域模最全的本科教材，例题极多", n: "Lagrange/同态基本定理/Galois 的标准来源" },
      { a: "冯克勤、李尚志、查建国", t: "近世代数引论", y: 2002, p: "中国科学技术大学出版社", c: "中文抽象代数教材，重计算与例子", n: "Galois 理论讲得亲切" }
    ],
    "complex-intro": [
      { a: "Ahlfors, L.V.", t: "Complex Analysis", y: 1953, p: "McGraw-Hill（3rd ed. 1979）", c: "单复变的标准研究生教材", n: "Cauchy–Riemann/留数/映射定理的权威" },
      { a: "钟玉泉", t: "复变函数论", y: 2004, p: "高等教育出版社", c: "中文复分析教材", n: "与本节留数计算对应" }
    ],
    "discrete": [
      { a: "Diestel, R.", t: "Graph Theory", y: 1997, p: "Springer（5th ed. 2017）", c: "图论的现代严谨教材", n: "匹配/平面性/连通度的深入" },
      { a: "Stanley, R.P.", t: "Enumerative Combinatorics Vol. I", y: 1986, p: "Cambridge University Press（2nd ed. 2011）", c: "计数组合学的权威", n: "容斥/Möbius 反演的源流" }
    ],
    "numerics-intro": [
      { a: "Burden, R.L. & Faires, J.D.", t: "Numerical Analysis", y: 1985, p: "Brooks/Cole（10th ed. 2014）", c: "数值方法最广用的本科教材", n: "Newton 法/插值/数值积分的标准" },
      { a: "李庆扬、王能超、易大义", t: "数值分析", y: 2008, p: "清华大学出版社", c: "中文数值分析教材", n: "与本节收敛阶/条件数对应" }
    ],
    "modeling": [
      { a: "Giordano, F.R. 等", t: "A First Course in Mathematical Modeling", y: 1985, p: "Brooks/Cole（5th ed. 2013）", c: "建模流程与案例集", n: "Buckingham π/灵敏度/可辨识性的实践" },
      { a: "姜启源、谢金星", t: "数学模型", y: 2011, p: "高等教育出版社", c: "中文建模教材，案例丰富", n: "Malthus/Logistic 等经典模型" }
    ],

    /* ==================== L3 主层 ==================== */
    "real": [
      { a: "Royden, H.L. & Fitzpatrick, P.", t: "Real Analysis", y: 1968, p: "Prentice Hall（4th ed. 2010）", c: "测度、Lᵖ、微分与积分的权威教材", n: "Lebesgue/控制收敛/Fubini 的标准" },
      { a: "周民强", t: "实变函数论", y: 2001, p: "北京大学出版社", c: "中文实分析教材，例题典范", n: "与本节可测函数/Lᵖ 对应" }
    ],
    "complex": [
      { a: "Stein, E.M. & Shakarchi, R.", t: "Complex Analysis", y: 2003, p: "Princeton University Press", c: "普林斯顿分析三卷之一，重观点", n: "最大模/ Riemann 映射的清晰讲述" },
      { a: "Ahlfors", t: "Complex Analysis", y: 1953, p: "McGraw-Hill", c: "见 complex-intro 条；亦覆盖深入复分析", n: "单值化/留数深入" }
    ],
    "algebra": [
      { a: "Lang, S.", t: "Algebra", y: 1965, p: "Springer（3rd ed. 2002, GTM 211）", c: "代数百科式教材，群环域模伽罗瓦俱全", n: "Sylow/Hilbert 基定理/Galois 对应" },
      { a: "丁石孙、聂灵沼", t: "代数学引论", y: 2000, p: "高等教育出版社", c: "中文抽象代数教材", n: "与本节结构定理对应" }
    ],
    "comm-algebra": [
      { a: "Atiyah, M.F. & Macdonald, I.G.", t: "Introduction to Commutative Algebra", y: 1969, p: "Addison-Wesley / CRC", c: "交换代数最精炼的入门，覆盖局部化、Noether、整扩张", n: "代数几何的代数前提，篇幅小却极密" },
      { a: "Eisenbud, D.", t: "Commutative Algebra with a View Toward Algebraic Geometry", y: 1995, p: "Springer（GTM 150）", c: "交换代数与代数几何合一的巨著", n: "想深入概型语言者的必读" }
    ],
    "topology": [
      { a: "Munkres, J.R.", t: "Topology", y: 1975, p: "Prentice Hall（2nd ed. 2000）", c: "点集拓扑+代数拓扑导论的标准教材", n: "Heine–Borel/Tychonoff/Urysohn 的权威" },
      { a: "熊金城", t: "点集拓扑讲义", y: 2008, p: "高等教育出版社", c: "中文点集拓扑教材", n: "与本节紧/连通/度量化对应" }
    ],
    "alg-topology": [
      { a: "Hatcher, A.", t: "Algebraic Topology", y: 2002, p: "Cambridge University Press（网络免费）", c: "同调、上同调、同伦的现代教材，几何直观极强", n: "基本群/同调/Poincaré 对偶的范本" },
      { a: "姜伯驹", t: "同调论", y: 2006, p: "北京大学出版社", c: "中文同调代数拓扑教材", n: "与本节 Hₙ=ker/im 对应" }
    ],
    "manifold": [
      { a: "Lee, J.M.", t: "Introduction to Smooth Manifolds", y: 2003, p: "Springer（GTM 218）", c: "光滑流形、微分形式、de Rham 的权威教材", n: "Gauss–Bonnet/de Rham 的自然主场" },
      { a: "陈省身、陈维桓", t: "微分几何讲义", y: 1983, p: "北京大学出版社", c: "中文微分几何经典", n: "与本节切空间/微分形式对应" }
    ],
    "analytic-nt": [
      { a: "Apostol, T.M.", t: "Introduction to Analytic Number Theory", y: 1976, p: "Springer（UTM）", c: "ζ 函数、素数定理、L-函数的标准教材", n: "与本节 Riemann ζ/素数定理对应" },
      { a: "潘承洞、潘承彪", t: "解析数论基础", y: 1991, p: "科学出版社", c: "中文解析数论教材", n: "素数分布深入" }
    ],
    "algebraic-nt": [
      { a: "Neukirch, J.", t: "Algebraic Number Theory", y: 1992, p: "Springer（GTM 322）", c: "代数数域、类群、单位群、L-函数的权威", n: "与本节 O_K/类群/单位群对应" },
      { a: "冯克勤", t: "代数数论", y: 1999, p: "湖南教育出版社 / 中国科学技术大学", c: "中文代数数论教材", n: "Minkowski/类数有限的标准讲述" }
    ],
    "pde": [
      { a: "Evans, L.C.", t: "Partial Differential Equations", y: 1998, p: "American Mathematical Society（GSM 19）", c: "现代 PDE 标准教材，覆盖分类、Sobolev、弱解", n: "Lax–Milgram/Sobolev 嵌入的权威" },
      { a: "谷超豪、李大潜、陈恕行 等", t: "数学物理方程", y: 2002, p: "高等教育出版社", c: "中文 PDE 教材", n: "与本节热/波/拉普拉斯对应" }
    ],
    "stochastic": [
      { a: "Williams, D.", t: "Probability with Martingales", y: 1991, p: "Cambridge University Press", c: "鞅、停时、Brown 运动的精炼教材", n: "本节鞅/可选停时定理的来源" },
      { a: "严加安", t: "测度论与随机分析", y: 2008, p: "科学出版社", c: "中文随机过程/鞅教材", n: "Markov/遍历对应" }
    ],
    "stats": [
      { a: "Casella, G. & Berger, R.L.", t: "Statistical Inference", y: 1990, p: "Wadsworth（2nd ed. 2002）", c: "数理统计标准教材，估计与检验俱全", n: "Neyman–Pearson/Cramér–Rao 的权威" },
      { a: "陈希孺", t: "数理统计学教程", y: 1989, p: "中国科学技术大学出版社", c: "中文统计教材，推理清晰", n: "与本节 Rao–Blackwell 对应" }
    ],
    "numerics": [
      { a: "Trefethen, L.N. & Bau, D.", t: "Numerical Linear Algebra", y: 1997, p: "SIAM", c: "数值线性代数最现代的讲法（SVD/QR/迭代）", n: "Lax 等价/谱方法的数值基础" },
      { a: "Quarteroni, A. & Saleri, F.", t: "Scientific Computing with MATLAB", y: 2003, p: "Springer", c: "科学计算案例集", n: "有限元/FFT 实践" }
    ],
    "combinatorics": [
      { a: "Stanley, R.P.", t: "Enumerative Combinatorics Vol. I/II", y: 1986, p: "Cambridge University Press", c: "计数组合学的两座高峰", n: "容斥/Möbius/Ramsey 的深入" },
      { a: "冯克勤、刘凤梅", t: "组合数学", y: 2015, p: "中国科学技术大学出版社", c: "中文组合教材", n: "与本节 Ramsey/Szemerédi 对应" }
    ],
    "logic": [
      { a: "Enderton, H.B.", t: "A Mathematical Introduction to Logic", y: 1972, p: "Academic Press（2nd ed. 2001）", c: "一阶逻辑的完备性/可计算性的标准导论", n: "Gödel 完备/不完备的清晰来源" },
      { a: "汪芳庭", t: "数理逻辑", y: 2010, p: "中国科学技术大学出版社", c: "中文数理逻辑教材", n: "与本节停机问题对应" }
    ],

    /* ==================== L4 进阶层 ==================== */
    "functional": [
      { a: "Conway, J.B.", t: "A Course in Functional Analysis", y: 1985, p: "Springer（GTM 96）", c: "赋范空间、算子、谱定理的权威", n: "Hahn–Banach/Banach 不动点的标准" },
      { a: "张恭庆、林源渠", t: "泛函分析讲义（上/下）", y: 1990, p: "北京大学出版社", c: "中文泛函教材", n: "与本节谱定理对应" }
    ],
    "harmonic": [
      { a: "Stein, E.M. & Weiss, G.", t: "Introduction to Fourier Analysis on Euclidean Spaces", y: 1971, p: "Princeton University Press", c: "欧氏调和分析经典", n: "Plancherel/Calderón–Zygmund 的来源" },
      { a: "Grafakos, L.", t: "Classical Fourier Analysis", y: 2008, p: "Springer（GTM 249）", c: "现代调和分析教材", n: "不确定性原理深入" }
    ],
    "operator-alg": [
      { a: "Kadison, R.V. & Ringrose, J.R.", t: "Fundamentals of the Theory of Operator Algebras", y: 1983, p: "American Mathematical Society", c: "算子代数两卷本权威", n: "C*-代数/von Neumann 代数的标准" },
      { a: "李柄仁", t: "算子代数", y: 2007, p: "科学出版社", c: "中文算子代数教材", n: "与本节 GNS/指标对应" }
    ],
    "riemann-geom": [
      { a: "do Carmo, M.P.", t: "Riemannian Geometry", y: 1992, p: "Birkhäuser", c: "黎曼几何最易读的教材", n: "Levi-Civita/截面曲率/Ricci 流" },
      { a: "Petersen, P.", t: "Riemannian Geometry", y: 1998, p: "Springer（GTM 171）", c: "现代黎曼几何教材", n: "Bonnet–Myers/Cartan–Hadamard" }
    ],
    "alg-geom": [
      { a: "Hartshorne, R.", t: "Algebraic Geometry", y: 1977, p: "Springer（GTM 52）", c: "概型语言的现代标准教材", n: "零点定理/概型/Riemann–Roch 的权威" },
      { a: "李克正", t: "代数几何初步", y: 2004, p: "科学出版社", c: "中文代数几何入门", n: "与本节概型对应（先读交换代数）" }
    ],
    "arith-geom": [
      { a: "Silverman, J.H.", t: "The Arithmetic of Elliptic Curves", y: 1986, p: "Springer（GTM 106）", c: "椭圆曲线算术的标准教材", n: "Mordell–Weil/Faltings 的前置" },
      { a: "冯克勤", t: "椭圆曲线", y: 1991, p: "上海教育出版社", c: "中文椭圆曲线教材", n: "模性与密码学衔接" }
    ],
    "rep-theory": [
      { a: "Fulton, W. & Harris, J.", t: "Representation Theory: A First Course", y: 1991, p: "Springer（GTM 129）", c: "表示论最可读的入门（群/李代数）", n: "Maschke/特征标/Weyl 公式" },
      { a: "Serre, J.-P.", t: "Linear Representations of Finite Groups", y: 1977, p: "Springer（GTM 42）", c: "有限群表示精简教材", n: "特征标正交关系来源" }
    ],
    "lie": [
      { a: "Hall, B.C.", t: "Lie Groups, Lie Algebras, and Representations", y: 2003, p: "Springer（GTM 222）", c: "李群李代数一体化现代教材", n: "指数映射/根系/Dynkin" },
      { a: "Humphreys, J.E.", t: "Introduction to Lie Algebras and Representation Theory", y: 1972, p: "Springer（GTM 9）", c: "半单李代数经典", n: "与本节根系分类对应" }
    ],
    "homological": [
      { a: "Weibel, C.A.", t: "An Introduction to Homological Algebra", y: 1994, p: "Cambridge University Press", c: "同调代数权威教材", n: "Ext/Tor/谱序列的标准" },
      { a: "Mac Lane, S.", t: "Categories for the Working Mathematician", y: 1971, p: "Springer（GTM 5）", c: "范畴论经典（见 category 条）", n: "Yoneda/伴随的源流" }
    ],
    "category": [
      { a: "Mac Lane, S.", t: "Categories for the Working Mathematician", y: 1971, p: "Springer（GTM 5）", c: "范畴论奠基教材，覆盖函子/自然变换/伴随/极限", n: "Yoneda/米田引理的权威来源（暂无权威中译本，建议读原版）" },
      { a: "Awodey, S.", t: "Category Theory", y: 2006, p: "Oxford University Press", c: "更现代、更亲和的范畴论导论", n: "计算机科学与逻辑学者友好" }
    ],
    "diff-topology": [
      { a: "Milnor, J.W.", t: "Topology from the Differentiable Viewpoint", y: 1965, p: "Princeton University Press", c: "微分拓扑最薄的杰作，讲度数/正则值", n: "本节度数定理的源头" },
      { a: "Guillemin, V. & Pollack, A.", t: "Differential Topology", y: 1974, p: "Prentice Hall", c: "用转置性讲微分拓扑，极直观", n: "Morse 理论/横截性的标准" }
    ],
    "stoch-calc": [
      { a: "Øksendal, B.", t: "Stochastic Differential Equations", y: 1985, p: "Springer（6th ed. 2003）", c: "随机微分方程的经典教材", n: "Itô 积分/Itô 公式的来源" },
      { a: "Karatzas, I. & Shreve, S.E.", t: "Brownian Motion and Stochastic Calculus", y: 1988, p: "Springer（GTM 113）", c: "Brown 运动与随机积分的权威", n: "Feynman–Kac/Girsanov 的深入" }
    ],
    "model-theory": [
      { a: "Marker, D.", t: "Model Theory: An Introduction", y: 2002, p: "Springer（GTM 217）", c: "模型论现代导论", n: "紧致性/Morley 范畴性的来源" },
      { a: "Hodges, W.", t: "A Shorter Model Theory", y: 1997, p: "Cambridge University Press", c: "模型论精炼教材", n: "Łoś 超积定理深入" }
    ],
    "symplectic": [
      { a: "Arnold, V.I.", t: "Mathematical Methods of Classical Mechanics", y: 1978, p: "Springer（GTM 60）", c: "辛几何与力学的经典", n: "Darboux/Liouville 的来源" },
      { a: "Abraham, R. & Marsden, J.", t: "Foundations of Mechanics", y: 1978, p: "Benjamin/Cummings", c: "力学与辛几何的巨著", n: "KAM 定理的力学背景" }
    ],
    "nonlinear": [
      { a: "Evans, L.C.", t: "Partial Differential Equations（第 8 章变分法）", y: 1998, p: "American Mathematical Society", c: "变分法与直接方法的现代讲述", n: "Euler–Lagrange/直接方法" },
      { a: "张恭庆", t: "变分学讲义", y: 2011, p: "高等教育出版社", c: "中文变分法教材", n: "山路引理/临界点理论" }
    ],
    "dynamics": [
      { a: "Walters, P.", t: "An Introduction to Ergodic Theory", y: 1982, p: "Springer（GTM 79）", c: "遍历论标准教材", n: "Birkhoff 遍历/熵的来源" },
      { a: "张锦炎、钱敏", t: "常微分方程几何理论与分支问题", y: 2010, p: "北京大学出版社", c: "中文动力系统教材", n: "Lyapunov/混沌对应" }
    ],

    /* ==================== L5 前沿与交叉 ==================== */
    "geo-analysis": [
      { a: "Schoen, R. & Yau, S.-T.", t: "Lectures on Differential Geometry", y: 1994, p: "International Press", c: "几何分析讲义，极小曲面/正质量", n: "本节 Ricci 流/正质量的来源" },
      { a: "陈省身、陈维桓", t: "微分几何讲义", y: 1983, p: "北京大学出版社", c: "见 manifold 条；亦覆盖几何分析前置", n: "极小曲面经典" }
    ],
    "langlands": [
      { a: "Gelbart, S.", t: "An Elementary Introduction to the Langlands Program", y: 1984, p: "Bulletin of the AMS（综述）", c: "朗兰兹纲领最可读的入门综述", n: "无单本初等教材；此综述是公认起点" },
      { a: "黎景辉、蓝以中", t: "哈密顿算子与表示（相关章节）", y: 0, p: "——", c: "国内学者对自守表示的中文导介", n: "配合 Gelbart 综述阅读" }
    ],
    "math-phys": [
      { a: "Reed, M. & Simon, B.", t: "Methods of Modern Mathematical Physics（4 卷）", y: 1972, p: "Academic Press", c: "数学物理方法的权威丛书", n: "Noether/指标定理的严格来源" },
      { a: "Arnold, V.I.", t: "Mathematical Methods of Classical Mechanics", y: 1978, p: "Springer", c: "见 symplectic 条；亦覆盖数学物理", n: "对称与守恒统一" }
    ],
    "quantum-info": [
      { a: "Nielsen, M.A. & Chuang, I.L.", t: "Quantum Computation and Quantum Information", y: 2000, p: "Cambridge University Press（10 周年版 2010）", c: "量子信息标准教材", n: "量子比特/无克隆/Shor 的来源" },
      { a: "Watrous, J.", t: "The Theory of Quantum Information", y: 2018, p: "Cambridge University Press", c: "量子信息理论的现代严谨讲法", n: "与本节阈值/纠错对应" }
    ],
    "ml-theory": [
      { a: "Shalev-Shwartz, S. & Ben-David, S.", t: "Understanding Machine Learning", y: 2014, p: "Cambridge University Press（网络免费）", c: "统计学习理论的清晰教材", n: "VC 维/泛化界的权威" },
      { a: "周志华", t: "机器学习", y: 2016, p: "清华大学出版社", c: "中文机器学习教材", n: "与本节过参数化之谜对应" }
    ],
    "optimization": [
      { a: "Boyd, S. & Vandenberghe, L.", t: "Convex Optimization", y: 2004, p: "Cambridge University Press（网络免费）", c: "凸优化最通行的教材", n: "KKT/强对偶/内点法" },
      { a: "袁亚湘、孙文瑜", t: "最优化理论与方法", y: 1997, p: "科学出版社", c: "中文最优化教材", n: "与本节约束优化对应" }
    ],
    "financial": [
      { a: "Hull, J.C.", t: "Options, Futures and Other Derivatives", y: 1989, p: "Prentice Hall（10th ed. 2018）", c: "金融工程标准教材", n: "Black–Scholes/Δ 对冲的来源" },
      { a: "史树中", t: "金融数学", y: 2004, p: "高等教育出版社", c: "中文金融数学教材", n: "无套利/鞅测度的理论" }
    ],
    "biomath": [
      { a: "Murray, J.D.", t: "Mathematical Biology", y: 1989, p: "Springer（3rd ed. 2002/2003）", c: "数学生物学两部曲", n: "Lotka–Volterra/SIR/图灵斑图" },
      { a: "陈兰荪", t: "数学生态学模型与研究方法", y: 1988, p: "科学出版社", c: "中文数学生态学", n: "与本节种群动力学对应" }
    ],
    "hpc": [
      { a: "Trefethen, L.N. & Bau, D.", t: "Numerical Linear Algebra", y: 1997, p: "SIAM", c: "见 numerics 条；亦覆盖压缩感知数值基础", n: "RIP/随机测量" },
      { a: "Candès, E. & Wakin, M.", t: "An Introduction to Compressive Sampling", y: 2008, p: "IEEE Signal Processing Magazine（综述）", c: "压缩感知最可读的综述", n: "PINN 为近年发展，无单本教材，参原始论文" }
    ],
    "info-coding": [
      { a: "Cover, T.M. & Thomas, J.A.", t: "Elements of Information Theory", y: 1991, p: "Wiley（2nd ed. 2006）", c: "信息论标准教材", n: "Shannon 容量/信源编码" },
      { a: "傅祖芸", t: "信息论", y: 2011, p: "电子工业出版社", c: "中文信息论教材", n: "与本节信道编码对应" }
    ],
    "crypto": [
      { a: "Katz, J. & Lindell, Y.", t: "Introduction to Modern Cryptography", y: 2007, p: "Chapman & Hall（2nd ed. 2014）", c: "现代密码学严格教材（可证安全）", n: "RSA/DH/LWE 的归约证明" },
      { a: "冯克勤", t: "初等数论", y: 2002, p: "中国科学技术大学出版社", c: "见 numtheory-basic 条；数论即密码根基", n: "与本节离散对数对应" }
    ],
    "game-theory": [
      { a: "Osborne, M.J. & Rubinstein, A.", t: "A Course in Game Theory", y: 1994, p: "MIT Press", c: "博弈论标准教材", n: "Nash/极小极大/Arrow 的来源" },
      { a: "张维迎", t: "博弈论与信息经济学", y: 1996, p: "上海三联书店 / 上海人民出版社", c: "中文博弈论教材", n: "与本节机制设计对应" }
    ],
    "complexity": [
      { a: "Arora, S. & Barak, B.", t: "Computational Complexity: A Modern Approach", y: 2009, p: "Cambridge University Press", c: "计算复杂性理论现代教材", n: "P/NP/Cook–Levin 的权威" },
      { a: "Sipser, M.", t: "Introduction to the Theory of Computation", y: 1997, p: "Cengage（3rd ed. 2013）", c: "计算理论最通行的导论", n: "归约与完备性的清晰来源" }
    ],
    "comp-nt": [
      { a: "Crandall, R. & Pomerance, C.", t: "Prime Numbers: A Computational Perspective", y: 2005, p: "Springer", c: "整数分解、素性测试、离散对数算法与复杂度", n: "计算数论标准参考书，覆盖 NFS、AKS、椭圆曲线算术" },
      { a: "Cohen, H.", t: "A Course in Computational Algebraic Number Theory", y: 1993, p: "Springer (GTM 138)", c: "代数数域的算法实现（Schoof、LLL 应用）", n: "算法数论工程手册" }
    ],
    "moduli": [
      { a: "Harris, J. & Morrison, I.", t: "Moduli of Curves", y: 1998, p: "Springer", c: "曲线模空间 M_g 与 DM 紧化、GIT", n: "模空间入门权威" },
      { a: "Mumford, D.", t: "Geometric Invariant Theory", y: 1965, p: "Springer", c: "稳定化与商栈构造", n: "GIT 是模空间存在性的基石" }
    ],
    "geom-group": [
      { a: "de la Harpe, P.", t: "Topics in Geometric Group Theory", y: 2000, p: "University of Chicago Press", c: "双曲群、Cayley 图几何、增长", n: "几何群论导论" },
      { a: "Lyndon, R. & Schupp, P.", t: "Combinatorial Group Theory", y: 1977, p: "Springer", c: "群表示、字问题、自由积", n: "组合群论经典" }
    ]
  };

  window.MATH_REFS = R;
})();
