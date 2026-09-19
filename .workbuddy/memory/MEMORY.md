# ZSK 工作区 · 长期项目记忆

## 项目清单

| 项目 | 路径 | 说明 |
|---|---|---|
| 学科知识库 knowledge-base | `E:\data\gitCode\ZSK\knowledge-base\` | 全学科 HTML 离线知识库，**35 学科 / 9 大门类**，数学为其中之一（另设 5 卷深度专卷） |

---

## 一、全局硬约束

- **零外部依赖**：不引入 CDN、不加载 webfont。公式用 Unicode + HTML 上下标，图形用手写内联 SVG。
  理由：离线可用、可复制、十年后仍能双击打开。必须引库时打包到 `assets/vendor/`。
- **学科平权**：不因某学科内容多就单列。「数学是 35 个学科之一」是结构性约束——额外深度只能以
  `spoke`（深度专卷）显式挂载。全站禁止「其他学科」这类排除性措辞。
- **配色即语义**：朱砂=古典/中国/人文，黛青=形式科学/结构，靛蓝=自然科学/工程技术，
  藤黄=社会科学/艺术/待验证，青玉=农业/医学/已解决。**色调令牌用短形式** `cin`/`dai`/`ind`/`gold`/`jade`
  （CSS 类 `.accent-cin`；写成 `cinnabar`/`daiqing`/`indigo` 会**静默失效**）。
- **可信度标注必备**：前沿宣称须标验证状态（已证实/基本接受/待验证/存疑/传闻）。判定标准只有一个——
  是否经同行评议并获学科共同体接受，不以媒体报道为准。
- **文言文献引用规范**：只引高把握段落，「原文 → 白话译解 → 现代对应 → 世界坐标」四段式；
  页脚声明校勘以中华书局等权威点校本为准。
- **用户内容标准（最强约束，R14 确立）**：`分支 ≠ 知识最小单元，分支 = 一门课`。
  必须落到**真正的学科知识与细节**——精确定义、公式、定理陈述、**完整证明**、具体推导——
  **不是罗列名词，不是总结归纳**。用户已四次反馈同一问题，见 §五 诊断史。
- **验收断言一律动态**：一律「DOM 渲染数 == 数据声明数」比对，**拒绝硬编码魔法数**，
  使「全面性」可机器核查。硬编码数字会在下次铺开后**静默失效**（测试仍绿但已无意义）——R15 多次踩到。

---

## 二、数据层架构

### 2.1 学科数据（单源）

- **唯一事实源 `assets/data/subjects.js`**（`window.SUBJECTS`，35 学科），由 `tools/migrate_subjects_v2.js`
  归一化生成。`subjects-more.js` 已是 **no-op 占位**，**不得再引用**（`grep -c subjects-more` 须为 0）。
- 记录字段：`id/name/glyph/tone/faculty/tagline/intro/tree/branches/concepts/milestones/open/method/path/refs/spoke`
  + `tier("deep"|"framework")` + `deep{...}`。
- **统一深度 schema（13 节）**：`defs`(核心定义) / `keys`(核心方程) / `examples`(经典例与推导) /
  `deep`(分支深挖) / `exps`(判决性实验) / `people`(关键人物) / `misc`(常见误解) / `cross`(跨学科接口) /
  `open`(未解问题，**顶层**，带 `st` 状态徽标) / `path`(学习路径) / `concepts` / `branches` / `classics`。
- **踩坑：`open` 与 `refs` 在记录顶层**（不在 `deep` 内，`check_depth.js` 也从顶层计数）。
  补 refs 要改顶层 `s.refs`，并**同步 `migrate_subjects_v2.js` 的 `TOPLEVEL_ENRICH`**（否则重跑生成器会丢）。
- **踩坑：学科字段名 ≠ 门类字段名**。学科用 `tagline`/`intro`；门类才有 `en`/`desc`/`q`。
  **写数据校验前必须先读一份真实记录确认字段名**，不要按命名直觉推断。
- **渲染器深度来源**：`S.deep || SUBJECTS_DEEP[id]`（单源内联优先，兼容侧挂学科）。
  空节不渲染、自动编号（`add()` 自动登记 TOC）。
- **地图页深度徽标必须读内联 `S.deep`**：正确写法 `var d = s.deep || DP[s.id];` ——
  `subjects/map.html` / `subjects/index.html` / `index.html` 三处曾只读 `SUBJECTS_DEEP[id]`，
  致内联 deep 学科被误标「框架」（R13·B 修复的真实缺陷）。

### 2.2 新增学科三步

① 编辑 `tools/migrate_subjects_v2.js`（单一事实源，改完重跑生成 `subjects.js`）的学科记录（顶层字段 + `tier` + `deep` 子块）；
② `assets/data/classics.js` 加同名 id 键（可空数组）；③ `assets/data/kb-index.js` 加检索条目。
`faculties.js` 的 `id/name/en/glyph/tone/desc/q` 定义门类；两个学科页自动识别并按门类分组。
**生成器幂等性必须验证**：改 `subjects.js` 后须重跑 `migrate_subjects_v2.js` 确认改动被镜像
（该脚本以当前 `subjects.js` 为输入并重写它，未镜像的直改会在重跑时丢失）。

### 2.3 数学分支章节（方案甲，R14 起）

- **三级结构**：分支 = 一门课 → 5–10 子节 → 知识点（最小单元）。
  依据 nLab 撰稿规范：definition/theorem/lemma/remark 是**平级 environment**。
- **数据层** `assets/data/math-chapters-<分支id>.js` →
  `window.MATH_CHAPTERS["<id>"] = { tier, lead, subs:[{id,t,kps:[…]}], pitfalls:[{t,d}], next:[{t,d}], books:[{a,t,y,p,c,n}] }`。
- **知识点 `kind`（注意是 `kind` 不是 `k`）六类**：
  `def`{t,d,note} / `thm|prop|lem|cor`{t,st,pf,note} / `ex`{t,q,a,note} / `ctr`{t,d,note} / `rmk|hist`{t,d,note}。
  `thm/prop/lem/cor` 须有 `st`（**完整陈述**）+ `pf`（**完整证明，非"证明思路"**）；
  `ex` 须有 `q` + `a`（**完整解答**）；**`note` 全部必填**。
- **富文本白名单标签**：`<code> <b> <i> <em> <strong> <sup> <sub> <br> <span> <ul><li> <dl><dt><dd> <mark> <small> <h5> <h6>`。
  **禁 `<script>`、`on*`、`style`、`<a>`**。渲染器 `math/modern.html` 的 `raw()` 会净化。
- **新增章节只改两处**：① 新建数据文件；② `math/modern.html` **与** `math/kb.html` 的 script 列表
  （**两处都要**，`check_kb.js` 会校验一致性）。渲染器/CSS/linter 均**自动发现**。
- **linter 阈值**（`tools/check_depth.js`）：`subs≥5 / kps≥30 / proofs≥15 / examples≥4 / pitfalls≥4 / books≥4`
  （`examples` = `ex` + `ctr` 合并计数）。

### 2.4 数学知识库检索层（R15 新建）

- `math/kb.html`：「卷二附 · 知识库检索」，四名录 = **全文检索**（多关键词 AND + 类型/分支 chips + 分页 +
  `<mark>` 高亮）/ **术语表与符号表**（从 `def` 型 kp 自动抽取）/ **定理总索引**（`STMT_KINDS={thm,prop,lem,cor}`，
  可筛"仅带完整证明"）/ **分支深度进度**（65 支双色进度条 + 分层汇总）。
- **知识点级锚点** `#kp-<分支id>-<序号>`，序号在**分支内连续**（跨子节不重置）。
  深链接 `openAndJump(hash)` 自动展开所属章节 + `.kp-hit` 藤黄高亮，绑定 `hashchange`。
- 样式在 `assets/css/kb-chapter.css`（章节/知识点/徽标/常见误解/文献/响应式/打印），复用 `kb.css` 令牌。

---

## 三、验收体系（已固化为常驻脚本，不再用临时文件）

**一键验收：`python tools/check_all.py` —— 串起下列 7 项，全绿再交付**

| 步骤 | 脚本 | 职责 |
|---|---|---|
| 1 | `tools/verify.py` | 静态验收 8 项：JS 语法 / 链接锚点 / SVG / **标签配平** / 关键内容 / 数据完整性 / JS↔CSS 契约 / 统计 |
| 2 | `tools/check_data.js` | 数据自检：学科数 / 门类数 / 归属 / 文献覆盖 / `spoke` 目标存在 / glyph 去重 |
| 3 | `tools/check_depth.js` | 深度完整度 linter：13 维计数 + pilot 阈值 + 全 35 学科分表 + 分支章节阈值 + **分层覆盖率** |
| 4 | `tools/check_kb.js` | 知识库完整性 7 项：锚点唯一性 / 序号连续 / 索引基数 / 术语表可解析 / 定理索引完备 / 双页脚本一致 / 深链可用 |
| 5 | `tools/smoke_subjects.py` | 35 学科逐个真实渲染冒烟（含门类链接与专卷横幅） |
| 6 | `tools/smoke_pages.py` | 全站每个含内联脚本的页面真实执行冒烟 |
| 7 | `tools/browser_test.js` | **真实浏览器验收**（系统 Chrome/Edge + CDP，零下载），R15 起 **126 项** |

另有 `python tools/gen_texts.py` —— 生成原典卷，**内置自检，未通过中止写入**。

### 3.1 验收工具的设计原则

- **JS↔CSS 契约双向检查**：JS 写入的状态（属性/类）必须有 CSS 规则承接——两个方向都查
  （忘加 CSS / 忘加监听）。这类「无声音失效」语法检查与 DOM 桩都抓不到。
- **禁止片段断言（FORBID）**：计数断言只证明「该有的都在」，必须有**反向断言**证明「不该有的没有」。
  典型目标：`var(----`（颜色静默失效）、`title=""`（属性拼接断裂）、`undefined`（字段名写错）。
- **冒烟三级**：必需容器非空 → 结构计数相等 → 禁止片段为 0。
- **计数片段不得有前缀包含关系**（`class="map-tile` 会算进 `class="map-tiles"`）；
  **模板占位符之间不得有子串包含关系**（`PROBE_IDS_PLACEHOLDER` 被 `IDS_PLACEHOLDER` 污染）。
  同理 `class="branch"` 不是 `class="card branch l1"` 的连续子串 → 用 `id="b-` 计数。
- **临时文件一律写系统临时目录**，不得留在仓库内——异常退出留档会让 `verify.py` 的文件计数与体积统计漂移。
- **动态期望值机制（R15 新增，重要）**：
  - `smoke_pages.py` 新增 `data_counts()` 在数据层实测 + `"dyn:<key>"` 语法；
  - `browser_test.js` 的章节数/深度数改为**按 linter 阈值从数据层实算**。
  - 数据层不可用时**跳过**该断言并打印原因，不误报失败。
- **`verify.py` 的标签配平须先剥离 `<script>/<style>` 内容与 `<!-- -->` 注释**（`markup_only()`）——
  否则 JS 注释/字符串里的 `<code>/<b>/<sup>` 与锚点格式示例会造出 6 项假阳性。
- **linter 须逐文件隔离加载**（R15）：单个文件语法错误只该让该分支 FAIL，
  **不能让整张分表拿不到结果**。`LOAD_ERR[]` 收集 + 报告。**注意 `const` 有 TDZ**——
  `LOAD_ERR` 必须声明在加载循环**之前**，否则 push 直接抛 ReferenceError。
- **区分「字段整块漏写」与「字段存在但数量不足」**：前者是作者忘了顶层数组，后者是内容量不够，
  修法完全不同。linter 须显式提示（曾因只报 `pitfalls = 0` 而让人误以为阈值判错）。

---

## 四、真实浏览器验收要点

- **不必下载 500MB Chromium**：本机 Windows 11 已装 Chrome（`C:\Program Files\Google\Chrome\Application\chrome.exe`）
  与 Edge；Node 22 内置全局 `WebSocket`/`fetch`，可直接 CDP 驱动无头浏览器，零依赖。
- **启动要点**：不要解析 stderr 的 `DevTools listening on`（Windows 上 chrome.exe 可能重启自身后原进程退出，
  父进程一退即误判失败）。改为**固定端口 + 轮询 `http://127.0.0.1:PORT/json/version`**，失败最多换 3 个端口。
- **绝不用 `taskkill /F /IM chrome.exe`**——会误杀用户自己的浏览器。按 `--user-data-dir` 标识精确匹配 PID 后
  `taskkill /PID <pid> /T`。**枚举查询会自匹配**：`cmd.exe`/`powershell.exe` 命令行含该字面量也被算进来，
  造成「残留 2 个进程」假阳性 → **必须再按浏览器进程名过滤**。
- **两个真实陷阱**：① 站点有 `html{scroll-behavior:smooth}`，`scrollIntoView()` 后立刻取
  `getBoundingClientRect()` 拿到的是滚动前位置 → 取坐标前临时把 `scroll-behavior` 压成 `auto`；
  ② 有 CSS 过渡时读 `getComputedStyle` 会拿到插值（曾读到 `0.310829` 而非 `0.28`）→
  读值前轮询 `document.getAnimations()` 直到无 running 动画。
- **`send()` 的超时定时器必须 `unref()`**，并实现 `cancelAllPending()`；
  `close()` 改为「发请求不等待 → 取消全部未决 → 断 ws」——否则定时器在 `ws.close()` 后仍触发 reject，
  抛未捕获异常致进程崩溃（曾报 `Target.closeTarget 超时`）。
- **同页导航优于开新标签页**：新增 `page.navigate(url)` 复用 sid 与监听，避免新 target 关闭竞态。
- **输入类断言允许重试（最多 3 次），结构性断言不重试**——后者重试会掩盖真问题；重试次数必须打印。
- 视觉基线存 `docs/preview/`：`node tools/browser_test.js --shot <页> --clip <选择器> --out docs/preview`；
  `--width 420` 出窄屏图。`--click <sel>` 抓交互后状态。
  **能量测的就不要靠眼睛**（曾把 420px 截图里的正常计数误判为「被裁」）。
- **截图分两类**：超大页面 `Page.captureScreenshot` 会超时 → 按元素 `--clip` 截；
  但**长元素 clip 出的图无意义**（366×6000px 缩略后不可读）→ 长内容用**视口图**
  （`--window-size=980,1600` + `scrollIntoView()` + 等动画结束）。

---

## 五、内容粒度诊断史（四轮同一问题，务必记住）

用户四次反馈，前三轮都判错方向，R15 才定位真因：

| 轮次 | 用户措辞 | 当时的（错误）判断 | 实际结果 |
|---|---|---|---|
| R9/R10 | 「都是总结和归纳」 | 以为缺 `defs` 条目 | 补条目，问题依旧 |
| R12 | 「整体缺失」 | 以为缺分支 | 重建 65 分支，问题依旧 |
| R14 | 「不是全部知识的细节」 | **对**：粒度错一层（分支=一门课，却只给 ≈493 字） | 建立三级结构，但覆盖率仅 3% |
| **R15** | 「**未真正实现知识库处理**」+「基础知识」 | **四条真因**（见下） | 见 §五.1 |

### 5.1 R15 二次根因诊断（四条真实原因）

1. **层级选反**：从 L3 专业课（`real`/`algebra`）入手，而用户说的是「**基础**知识」——
   地基在 **L1 基础层 + L2 核心层**。
2. **覆盖率仅 3%**：65 支逐个手写不可行，**全面性是第一硬约束**（用户：「全面性尽可能不要缺失知识」）。
3. **把「知识库形式」当成「内容量」**：一直在加字数；而知识库 = **可检索、可跳转、可对照、可定位**。
   检索/索引/交叉引用/术语表/分级导航当时**全无**。
4. **渲染器与 CSS 缺陷（技术真因，之前完全没查）**：`esc()` **全转义** + 章节 CSS **完全缺失**——
   内容存在但被转义成字面标签、且无样式。这是「宽泛展示」的真实技术原因。

### 5.2 R15 修正方案（用户拍板）

- **（甲）层级倒转**：铺开顺序改为 **L1(7) → L2(11) → L3(16) → L4(17) → L5(14)**。
  先打地基，让「基础知识」名实相符。**L1+L2 = 18 支是第一战役**。
- **（乙）覆盖率优先于单点深度**：**分档标准** = L1/L2 每支 ≥4000 字（实做 15000–25000）；
  L3+ 每支 ≥2500 字。65/65 全部脱离 250 字摘要级。
- **（丙）补齐知识库形式**：知识点锚点 + 全文检索 + 术语表/符号表 + 定理总索引 + 可点击依赖图 +
  深浅进度徽标。→ 已落地为 `math/kb.html`（见 §2.4）。
- **（丁）不推倒** `real`/`algebra`，保留为「深度卷」。

### 5.3 数学 65 分支分层（铺开路线图）

| 层 | 数 | 分支 id |
|---|---|---|
| L1 基础层 | 7 | `arith` `algebra-basic` `geometry-euclid` `trig` `coord` `logic-basic` `prob-basic` |
| L2 核心层 | 11 | `calculus1` `calculus2` `linalg` `ode` `prob` `numtheory-basic` `algebra-intro` `complex-intro` `discrete` `numerics-intro` `modeling` |
| L3 主层 | 16 | `real` `complex` `algebra` `comm-algebra` `topology` `alg-topology` `manifold` `diff-topology` `analytic-nt` `algebraic-nt` `pde` `stochastic` `stats` `numerics` `combinatorics` `logic` |
| L4 进阶层 | 17 | `functional` `harmonic` `operator-alg` `riemann-geom` `alg-geom` `arith-geom` `rep-theory` `lie` `homological` `category` `stoch-calc` `model-theory` `symplectic` `nonlinear` `dynamics` `moduli` `geom-group` |
| L5 前沿交叉 | 14 | `comp-nt` `geo-analysis` `langlands` `math-phys` `quantum-info` `ml-theory` `optimization` `financial` `biomath` `hpc` `info-coding` `crypto` `game-theory` `complexity` |

**进度（R15·C）**：L1 **7/7 = 100%** ｜ L2 进行中 ｜ L3 2/16 ｜ 合计 11/65（16.9%）。
**选下一支的方法**：`math-tree.js` 的 `deps` 存的是**中文名**（非 id），须建 `byName` 映射后统计
（直接用 id 查会得 indeg=0 的假象）。L3 实测入度：`algebra`=15 > `real`=9 > `topology`=8 > `pde`=7 > …
**但 R15 起以层序为准**（用户明确先要「基础知识」）。

### 5.4 保留区（仅许扩展不许重构）

`math/classical.html`（卷一·中国古典数学）、`math/classical-texts.html`（原典全文卷）、
`tools/texts/*.py` + `tools/gen_texts.py`（原典生成器）。
古典可扩展方向（**待用户批准**）：七段→八段（+近现代中国数学），补华罗庚/陈省身/吴文俊/陈景润/李善兰译介。
**数字口径必须实测后再改**：原典卷「15 部 · 48 **小节** · 203 段原文」经实测三项数字本身正确，
问题只在「原文段」一词混淆，故改称「小节」。该文案由 `gen_texts.py` 动态生成，**必须改生成器而非产物**。

---

## 六、编辑与写入纪律

### 6.1 硬性

- **同一文件的多处修改必须走「单次原子写入 + 逐项断言」**。已证实：对同一文件并行提交多个替换时，
  部分替换会**静默丢失**（工具报成功、文件无变化）。做法：脚本一次性完成全部替换，每处 `assert` 命中数，
  未命中即失败退出。
- **数据 → 模板 → HTML 的管线必须自带自检**。曾因源数据漏写一个 `<b>` 开标签导致成品排版错乱，
  且首次生成时未被发现。检查必须前移到生成阶段（配平 / 标记残留 / 关键内容三项）。

### 6.2 写大文件（R15 实测，必读）

- **Write 工具有输出上限，会截断**——不分段写会被静默腰斩（曾丢 header + 尾部截断在一半的标签里）。
  正确做法：分段写临时文件到 `%TEMP%` → Node 脚本拼接 head/body/tail → 立刻 `node --check`。
- **构造含嵌套引号的 JS 字面量必须用 `JSON.stringify(obj, null, 2)`**，不要手写转义
  （曾报 `SyntaxError: Invalid or unexpected token`）。
- **插字段前先确认上一行结尾有逗号**：`d` 字段最后一行无逗号时直接接 `note:` 非法
  （曾报 `SyntaxError: Unexpected identifier 'note'`）。
- **探测器用「定位 `t: "<title>"` → 找对象边界」而非多行正则**（多行字段会让标题正则失配）。
- **`cat > f <<'EOF'` 写含 `\"` 转义的内容会被 shell 破坏**，改用 Write 工具。
- **Git Bash 陷阱**：`sort -u`、`grep -c` 的参数会被 Windows 程序误解析；`tail -c` 显示的中文乱码
  可能只是**终端渲染问题**而非文件编码损坏（用脚本确认 UTF-8 干净性）。
- **node 在 Git Bash 下路径必须写 `C:/Users/...` 或 `E:/data/...`**，写 `/c/...` 会被解析成 `E:\c\...` 而失败。

### 6.3 章节渲染与断言的坑（R14 实测）

- **字段名先读真实数据确认**：用 `kind`（**不是 `k`**）、`st`、`pf`、`q`/`a`。
  曾按 `kp.k` 统计 → 全 `undefined`、误报「proofs 0<15」。
- **多实例渲染物必须逐实例计数后累加**：原写 `scope = 最后一个 host 卡片` 再 `querySelectorAll`，
  1 个章节时正确、**2 个章节时必然失败**。正确写法 = 逐 `id` 找 `#b-<id>`、在各自 `.chapter` 内计数、累加。
  **禁止「取一个 host 再全局查询」**。
- **`dl.defs` 双重身份**：分支定义块与章节目录的文献都用 `dl.defs` → 断言侧须 `dl.closest('.chapter')` 排除。
- **`kind` 标签计数须显式相加**：DOM 侧 `.kd-ex + .kd-ctr` 合起来，数据侧 `ex`/`ctr` 是独立字段 →
  期望值写 `expEx + expCtr`。**双计数维度必须显式相加**。
- **列表头被计为数据项**：`<li class="ch-*-h">头</li>` 会被 `li` 计数算进去 → 头行放 `<ul>` 外
  （如 `p.ch-h`），断言一律用 `ul > li`。

### 6.4 章节块 DOM 契约（改渲染器时须同步）

```
button.ch-toggle[data-ch=<分支id>]     点开/收起
div.chapter#ch-<id>[hidden]            默认收起
  p.ch-lead                            导语
  p.ch-toc                             本章目录
  div.sub#c-<id>-<subid>               子节
    h6 > span.sn                       自动编号 §n
    p.sp                               子节导语
    div.kp                             知识点（id="kp-<分支>-<序号>"）
      div.kp-t > span.kd.kd-<kind> + span.kdt
      p.kp-d / div.kp-st / div.kp-pf / p.kp-note
  dl.ch-pit > dt.pit-h + dd[]          常见误解
  div.ch-next > p.ch-h + ul > li[]     延伸分支
  div.ch-books > p.ch-h + ul > li[]    细粒度文献
```
断言选择器：`.chapter .sub` / `.chapter .kp` / `.chapter .kp-pf` / `.chapter .kp-st` /
`.chapter .kp .kd-ex` / `.chapter .kp .kd-ctr` / `.chapter .ch-pit dd` /
`.chapter .ch-books ul > li` / `.chapter .ch-next ul > li`。
徽标类：`.kd-def`(黛青) / `.kd-thm|prop|lem|cor`(靛蓝) / `.kd-ex`(青玉) / `.kd-ctr`(朱砂) / `.kd-rmk|hist`(藤黄)。

---

## 七、其他约定

- **经典文献维度**：数据层 `assets/data/classics.js`，键为学科 id。**每条必须标 `t:"orig"`（逐字原文）
  或 `t:"gist"`（要义概述）**，页面以不同徽标呈现，结语声明「要义」不作逐字引用。
  理由：不同学科原始文本可得性差异极大，统一按「原文」呈现会制造虚假文本权威。
  字段 `t/w/a/yr/loc/lang/src/orig/tr/why` 全必填（`orig`/`tr`/`why` 允许 HTML 片段）。
- **导读卷与全文卷分离**：概览用「节录 + 阅全文直链」，逐字全文另立专卷，用锚点互连。
- **知识体系用「依赖 DAG + 分层」**而非板块平铺：每个分支须写「前置依赖」与「通向何处」，
  使静态目录成为可导航的学习路径。
- **专卷机制（`spoke`）**：`spoke:{label,note,href,list:[{href,label,d}]}`。目前只有数学用（5 卷）。
  `subject.html` 顶部渲染 `.vol-banner` + `.vol-grid`；侧栏另列「本学科专卷」。新增专卷只需改数据。
- **新增 `deep` 学科两步**：① 写 `assets/data/deep-<id>.js`（`window.SUBJECTS_DEEP.<id>`）；
  ② **同时**在 `subjects/subject.html` 与 `subjects/map.html` 脚本区加 `<script src>`——
  缺任一处会造成「详情页深、地图页浅」。
- **门类归属是整理便利而非学术定论**：按「主要方法论来源」判定，边界争议（统计学/考古学/环境科学）
  已显式承认，并用「跨学科接口」一节对冲。
- **页面清单**：`index.html`、`subjects/{index,map,subject}.html`、
  `math/{index,classical,classical-texts,modern,open-problems,timeline,kb}.html`。
- **交互组件分工**：能用 HTML/CSS 表达的交互（筛选/高亮/焦点/无障碍）**不要用 SVG**；
  SVG 只留给抽象的「谁流向谁」示意。
- **DOM 桩的局限**：桩只能证明「HTML 被正确生成」，无法执行 DOM 向上遍历。
  **R5 起已解决**——改用系统已装 Chrome/Edge + CDP 真机验证。
  **R15 补强**：桩的 `querySelector('#id')` 必须**解析 id 并返回同一节点**
  （否则页面写 `#glossTbl tbody` 时写入被丢弃、探针取回 0 行 → 假阴性）；
  桩 `El` 须具备 `style/hidden/dataset/parentNode/firstChild/insertAdjacentHTML/closest/focus/blur/getBoundingClientRect/scrollIntoView`。
  页面侧也应加防御（`if (tb && tb.style)`）——真实 DOM 元素本就有，桩补齐是让两者等价。
