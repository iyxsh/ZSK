# ZSK 工作区 · 长期项目记忆

## 项目
| 项目 | 路径 | 说明 |
|---|---|---|
| 学科知识库 knowledge-base | `E:\data\gitCode\ZSK\knowledge-base\` | 全学科 HTML 离线知识库，35 学科 / 9 大门类；数学另设 5 卷深度专卷 |
| GitLab Pages 部署 | `http://gitlab.local:8091/iyxsh/ZSK/` | 该仓库已上 GitLab Pages（路径式），详见 §八 |

---

## 一、全局硬约束
- **零外部依赖**：禁 CDN / webfont。公式用 Unicode + HTML 上下标，图形用手写内联 SVG。必须引库才打包到 `assets/vendor/`。
- **学科平权**：不因内容多就单列。「数学是 35 学科之一」是结构性约束，额外深度只能以 `spoke`（深度专卷）挂载。禁「其他学科」这类排除性措辞。
- **配色即语义**：朱砂=古典/中国/人文，黛青=形式科学/结构，靛蓝=自然科学/工程，藤黄=社科/艺术/待验证，青玉=农业/医学/已解决。**色调令牌用短形式** `cin`/`dai`/`ind`/`gold`/`jade`（类 `.accent-cin`；写 `cinnabar`/`daiqing`/`indigo` 会**静默失效**）。
- **可信度标注必备**：前沿宣称须标验证状态（已证实/基本接受/待验证/存疑/传闻）。判据只有一条——是否经同行评议并获学科共同体接受，不以媒体报道为准。
- **文言引用规范**：只引高把握段落，「原文 → 白话译解 → 现代对应 → 世界坐标」四段式；页脚声明校勘以中华书局等权威点校本为准。
- **内容标准（最强约束，R14 确立）**：`分支 ≠ 知识最小单元，分支 = 一门课`。必须落到**真正的学科知识与细节**——精确定义、公式、定理陈述、**完整证明**、具体推导；**不是罗列名词，不是总结归纳**。用户已四次反馈同一问题，见 §五。
- **验收断言一律动态**：「DOM 渲染数 == 数据声明数」比对，**拒绝硬编码魔法数**。硬编码数字下次铺开会**静默失效**（测试仍绿但已无意义）——R15 多次踩到。

---

## 二、数据层架构

### 2.1 学科数据（单源）
- **唯一事实源 `assets/data/subjects.js`**（`window.SUBJECTS`，35 学科），由 `tools/migrate_subjects_v2.js` 生成。
  `subjects-more.js` 是 **no-op 占位**，**不得再引用**（`grep -c subjects-more` 须为 0）。
- 记录字段：`id/name/glyph/tone/faculty/tagline/intro/tree/branches/concepts/milestones/open/method/path/refs/spoke` + `tier("deep"|"framework")` + `deep{...}`。
- **统一深度 schema（13 节）**：`defs` / `keys` / `examples` / `deep` / `exps` / `people` / `misc` / `cross` / `open`（**顶层**，带 `st` 徽标）/ `path` / `concepts` / `branches` / `classics`。
- **踩坑**：`open` 与 `refs` 在**记录顶层**（不在 `deep` 内）。补 refs 改顶层 `s.refs`，并**同步 `migrate_subjects_v2.js` 的 `TOPLEVEL_ENRICH`**（否则重跑丢）。
- **踩坑**：学科字段名 ≠ 门类字段名。学科用 `tagline`/`intro`；门类才有 `en`/`desc`/`q`。**写校验前先读一份真实记录确认字段名**，勿按命名直觉推断。
- **渲染器深度来源**：`S.deep || SUBJECTS_DEEP[id]`（单源内联优先）。空节不渲染、自动编号（`add()` 登记 TOC）。
- **地图页深度徽标必须读内联 `S.deep`**：`var d = s.deep || DP[s.id];` —— `subjects/map.html` / `subjects/index.html` / `index.html` 三处曾只读 `SUBJECTS_DEEP[id]`，致内联 deep 学科被误标「框架」（R13·B 真实缺陷）。

### 2.2 新增学科三步
① 编辑 `tools/migrate_subjects_v2.js`（单一事实源）的学科记录（顶层字段 + `tier` + `deep` 子块），改完重跑生成 `subjects.js`；② `assets/data/classics.js` 加同名 id 键（可空数组）；③ `assets/data/kb-index.js` 加检索条目。
`faculties.js` 的 `id/name/en/glyph/tone/desc/q` 定义门类；两个学科页自动识别按门类分组。
**生成器幂等性必须验证**：改 `subjects.js` 后须重跑 `migrate_subjects_v2.js` 确认被镜像（未镜像的直改会在重跑时丢失）。

### 2.3 数学分支章节（方案甲，R14 起）
- **三级结构**：分支 = 一门课 → 5–10 子节 → 知识点（最小单元）。依据 nLab：definition/theorem/lemma/remark 是**平级 environment**。
- **数据层** `assets/data/math-chapters-<分支id>.js` → `window.MATH_CHAPTERS["<id>"] = { tier, lead, subs:[{id,t,kps:[…]}], pitfalls:[{t,d}], next:[{t,d}], books:[{a,t,y,p,c,n}] }`。
- **知识点 `kind`（注意是 `kind` 不是 `k`）六类**：`def`{t,d,note} / `thm|prop|lem|cor`{t,st,pf,note} / `ex`{t,q,a,note} / `ctr`{t,d,note} / `rmk|hist`{t,d,note}。`thm/prop/lem/cor` 须有 `st`（完整陈述）+ `pf`（**完整证明，非"思路"**）；`ex` 须有 `q`+`a`（**完整解答**）；**`note` 全部必填**。
- **富文本白名单**：`<code> <b> <i> <em> <strong> <sup> <sub> <br> <span> <ul><li> <dl><dt><dd> <mark> <small> <h5> <h6>`。**禁 `<script>`、`on*`、`style`、`<a>`**（`math/modern.html` 的 `raw()` 净化）。
- **新增章节只改两处**：① 新建数据文件；② `math/modern.html` **与** `math/kb.html` 的 script 列表（**两处都要**，`check_kb.js` 校验一致性）。渲染器/CSS/linter 自动发现。
- **linter 阈值**（`tools/check_depth.js`）：`subs≥5 / kps≥30 / proofs≥15 / examples≥4 / pitfalls≥4 / books≥4`（`examples` = `ex`+`ctr` 合并）。

### 2.4 数学知识库检索层（R15 新建）
- `math/kb.html`「卷二附 · 知识库检索」四名录：**全文检索**（多关键词 AND + 类型/分支 chips + 分页 + `<mark>` 高亮）/ **术语表与符号表**（从 `def` 型 kp 自动抽取）/ **定理总索引**（`STMT_KINDS={thm,prop,lem,cor}`，可筛"仅带完整证明"）/ **分支深度进度**（65 支双色进度条 + 分层汇总）。
- **知识点锚点** `#kp-<分支id>-<序号>`，序号**分支内连续**（跨子节不重置）。深链接 `openAndJump(hash)` 自动展开章节 + `.kp-hit` 藤黄高亮，绑 `hashchange`。
- 样式在 `assets/css/kb-chapter.css`，复用 `kb.css` 令牌。

---

## 三、验收体系（常驻脚本，不用临时文件）
**一键验收 `python tools/check_all.py` —— 串起 7 项，全绿再交付**

| # | 脚本 | 职责 |
|---|---|---|
| 1 | `tools/verify.py` | 静态验收 8 项：JS 语法 / 链接锚点 / SVG / **标签配平** / 关键内容 / 数据完整性 / JS↔CSS 契约 / 统计 |
| 2 | `tools/check_data.js` | 学科数 / 门类数 / 归属 / 文献覆盖 / `spoke` 目标存在 / glyph 去重 |
| 3 | `tools/check_depth.js` | 深度 linter：13 维计数 + pilot 阈值 + 35 学科分表 + 分支阈值 + 分层覆盖率 |
| 4 | `tools/check_kb.js` | 知识库 7 项：锚点唯一 / 序号连续 / 索引基数 / 术语表可解析 / 定理索引完备 / 双页脚本一致 / 深链可用 |
| 5 | `tools/smoke_subjects.py` | 35 学科逐个真实渲染冒烟 |
| 6 | `tools/smoke_pages.py` | 全站每个含内联脚本页面真实执行冒烟 |
| 7 | `tools/browser_test.js` | **真实浏览器验收**（系统 Chrome/Edge + CDP，零下载），R15 起 126 项 |

另有 `python tools/gen_texts.py` 生成原典卷，**内置自检，未通过中止写入**。

### 3.1 设计原则
- **JS↔CSS 契约双向检查**：JS 写入的状态（属性/类）必须有 CSS 承接——两个方向都查。这类「无声音失效」语法/DOM 桩都抓不到。
- **禁止片段断言（FORBID）**：计数只证「该有的都在」，必须有**反向断言**证「不该有的没有」。典型：`var(----`、`title=""`、`undefined`。
- **冒烟三级**：必需容器非空 → 结构计数相等 → 禁止片段为 0。
- **计数片段不得有前缀包含**（`class="map-tile` 会算进 `class="map-tiles"`）；**模板占位符之间不得有子串包含**（`PROBE_IDS_PLACEHOLDER` 被 `IDS_PLACEHOLDER` 污染）。`class="branch"` 不是 `class="card branch l1"` 的连续子串 → 用 `id="b-` 计数。
- **临时文件一律写系统临时目录**，留在仓库会让 `verify.py` 文件计数/体积统计漂移。
- **动态期望值（R15）**：`smoke_pages.py` 加 `data_counts()` + `"dyn:<key>"`；`browser_test.js` 章节/深度数按 linter 阈值从数据层实算；数据层不可用时**跳过**并打印原因。
- **`verify.py` 标签配平先剥离 `<script>/<style>` 内容与注释**（`markup_only()`）——否则 JS 内 `<code>/<b>/<sup>` 造假阳性。
- **linter 逐文件隔离加载**：单文件语法错只让该分支 FAIL，别让整张分表拿不到结果。`LOAD_ERR[]` 收集 + 报告。**注意 `const` TDZ**——`LOAD_ERR` 须声明在加载循环**之前**。
- **区分「字段整块漏写」与「字段存在但数量不足」**：修法完全不同，linter 须显式提示。

---

## 四、真实浏览器验收要点
- **不必下载 Chromium**：本机 Windows 11 已装 Chrome（`C:\Program Files\Google\Chrome\Application\chrome.exe`）与 Edge；Node 22 内置 `WebSocket`/`fetch`，直接 CDP 驱动，零依赖。
- **启动**：不解析 stderr 的 `DevTools listening on`（chrome.exe 可能重启自身后原进程退出 → 误判）。改**固定端口 + 轮询 `http://127.0.0.1:PORT/json/version`**，失败最多换 3 个端口。
- **绝不 `taskkill /F /IM chrome.exe`**（会误杀用户浏览器）。按 `--user-data-dir` 标识精确匹配 PID 后 `taskkill /PID <pid> /T`。**枚举查询会自匹配**（cmd/powershell 命令行含字面量）→ **必须再按浏览器进程名过滤**。
- **两个陷阱**：① `html{scroll-behavior:smooth}` → `scrollIntoView()` 后立刻取 `getBoundingClientRect()` 是滚动前位置 → 取坐标前把 `scroll-behavior` 压成 `auto`；② 有 CSS 过渡时 `getComputedStyle` 拿到插值（读到 `0.310829` 而非 `0.28`）→ 读值前轮询 `document.getAnimations()` 至无 running。
- **`send()` 超时定时器必须 `unref()`** + 实现 `cancelAllPending()`；`close()` 改为「发请求不等待 → 取消全部未决 → 断 ws」（否则定时器在 `ws.close()` 后触发 reject，抛未捕获异常崩溃）。
- **同页导航优于开新标签页**：`page.navigate(url)` 复用 sid 与监听。
- **输入类断言允许重试（≤3 次），结构性断言不重试**（会掩盖真问题）；重试次数必须打印。
- 视觉基线存 `docs/preview/`：`node tools/browser_test.js --shot <页> --clip <选择器> --out docs/preview`；`--width 420` 窄屏；`--click <sel>` 抓交互后状态。**能量测的不要靠眼睛**。
- **截图两类**：超大页面 `Page.captureScreenshot` 超时 → 按元素 `--clip`；但**长元素 clip 图无意义**（366×6000px 缩略不可读）→ 长内容用**视口图**（`--window-size=980,1600` + `scrollIntoView()` + 等动画）。

---

## 五、内容粒度诊断史（四轮同一问题）
| 轮 | 用户措辞 | 当时（错误）判断 | 实际 |
|---|---|---|---|
| R9/R10 | 「都是总结和归纳」 | 以为缺 `defs` | 补条目，问题依旧 |
| R12 | 「整体缺失」 | 以为缺分支 | 重建 65 分支，问题依旧 |
| R14 | 「不是全部知识的细节」 | **对**：粒度错一层（分支=一门课却只给 ≈493 字） | 建三级结构，覆盖率仅 3% |
| **R15** | 「**未真正实现知识库处理**」+「基础知识」 | 四条真因（下） | — |

### 5.1 R15 四条真因
1. **层级选反**：从 L3 专业课入手，而用户要「**基础**知识」——地基在 L1+L2。
2. **覆盖率仅 3%**：65 支手写不可行，**全面性是第一硬约束**。
3. **把「知识库形式」当「内容量」**：知识库 = **可检索、可跳转、可对照、可定位**；检索/索引/交叉引用/术语表/分级导航当时全无。
4. **渲染器与 CSS 缺陷（技术真因）**：`esc()` **全转义** + 章节 CSS **完全缺失** → 内容存在却被转义成字面标签、无样式。

### 5.2 R15 修正（用户拍板）
- **（甲）层级倒转**：铺开顺序 **L1(7) → L2(11) → L3(16) → L4(17) → L5(14)**；L1+L2=18 支是第一战役。
- **（乙）覆盖率优先**：L1/L2 每支 ≥4000 字（实做 15000–25000）；L3+ ≥2500 字。65/65 全部脱离 250 字摘要级。
- **（丙）补齐知识库形式** → 已落地 `math/kb.html`（§2.4）。
- **（丁）不推倒** `real`/`algebra`，保留为「深度卷」。

### 5.3 数学 65 分支分层
| 层 | 数 | 分支 id |
|---|---|---|
| L1 | 7 | `arith` `algebra-basic` `geometry-euclid` `trig` `coord` `logic-basic` `prob-basic` |
| L2 | 11 | `calculus1` `calculus2` `linalg` `ode` `prob` `numtheory-basic` `algebra-intro` `complex-intro` `discrete` `numerics-intro` `modeling` |
| L3 | 16 | `real` `complex` `algebra` `comm-algebra` `topology` `alg-topology` `manifold` `diff-topology` `analytic-nt` `algebraic-nt` `pde` `stochastic` `stats` `numerics` `combinatorics` `logic` |
| L4 | 17 | `functional` `harmonic` `operator-alg` `riemann-geom` `alg-geom` `arith-geom` `rep-theory` `lie` `homological` `category` `stoch-calc` `model-theory` `symplectic` `nonlinear` `dynamics` `moduli` `geom-group` |
| L5 | 14 | `comp-nt` `geo-analysis` `langlands` `math-phys` `quantum-info` `ml-theory` `optimization` `financial` `biomath` `hpc` `info-coding` `crypto` `game-theory` `complexity` |

**进度（R15·C）**：L1 7/7=100% ｜ L2 进行中 ｜ L3 2/16 ｜ 合计 11/65（16.9%）。
选下一支：`math-tree.js` 的 `deps` 存**中文名**（非 id），须建 `byName` 映射（直接用 id 查得 indeg=0 假象）。L3 实测入度 `algebra`=15 > `real`=9 > `topology`=8 > `pde`=7。**R15 起以层序为准**。

### 5.4 保留区（仅许扩展不许重构）
`math/classical.html`（卷一·中国古典数学）、`math/classical-texts.html`（原典全文卷）、`tools/texts/*.py` + `tools/gen_texts.py`。古典可扩展方向（**待批准**）：七段→八段（+近现代中国数学），补华罗庚/陈省身/吴文俊/陈景润/李善兰。**数字口径必须实测后再改**：原典卷「15 部·48 小节·203 段原文」三项数字本身正确，问题只在「原文段」词混淆，故改称「小节」；该文案由 `gen_texts.py` 动态生成，**必须改生成器而非产物**。

---

## 六、编辑与写入纪律
- **同一文件多处修改走「单次原子写入 + 逐项断言」**：并行提交多个替换会让部分**静默丢失**（工具报成功、文件无变化）。脚本一次性完成全部替换，每处 `assert` 命中数，未命中即失败退出。
- **数据 → 模板 → HTML 管线必须自带自检**（曾因源数据漏 `<b>` 开标签致成品排版错乱且首次未发现）；检查前移到生成阶段（配平/标记残留/关键内容）。
- **Write 工具有输出上限会截断**：分段写 `%TEMP%` → Node 拼接 → 立刻 `node --check`。
- **构造含嵌套引号的 JS 字面量用 `JSON.stringify(obj, null, 2)`**，别手写转义。
- **插字段前先确认上一行结尾有逗号**（否则 `SyntaxError: Unexpected identifier`）。
- **探测器用「定位 `t: "<title>"` → 找对象边界」而非多行正则**。
- **`cat > f <<'EOF'` 写含 `\"` 转义的内容会被 shell 破坏** → 用 Write 工具。
- **Git Bash 陷阱**：`sort -u`/`grep -c` 参数被 Windows 程序误解析；`tail -c` 中文乱码可能只是终端渲染（用脚本确认 UTF-8）。
- **node 在 Git Bash 下路径必须写 `C:/Users/...` 或 `E:/data/...`**，写 `/c/...` 会被解析成 `E:\c\...`。

### 6.3 章节渲染与断言的坑（R14）
- **字段名先读真实数据确认**：用 `kind`（**非 `k`**）、`st`、`pf`、`q`/`a`。
- **多实例渲染物必须逐实例计数后累加**：逐 `id` 找 `#b-<id>`、在各自 `.chapter` 内计数、累加。**禁止「取一个 host 再全局查询」**（2 个章节时必失败）。
- **`dl.defs` 双重身份**：分支定义块与章节目录文献都用它 → 断言侧须 `dl.closest('.chapter')` 排除。
- **`kind` 标签计数须显式相加**：DOM `.kd-ex + .kd-ctr`，数据侧 `ex`/`ctr` 独立 → 期望 `expEx + expCtr`。
- **列表头被计为数据项**：头行放 `<ul>` 外（如 `p.ch-h`），断言一律 `ul > li`。

### 6.4 章节块 DOM 契约（改渲染器须同步）
```
button.ch-toggle[data-ch=<分支id>]     点开/收起
div.chapter#ch-<id>[hidden]            默认收起
  p.ch-lead / p.ch-toc
  div.sub#c-<id>-<subid>
    h6 > span.sn                       自动编号 §n
    p.sp                               子节导语
    div.kp                             知识点（id="kp-<分支>-<序号>"）
      div.kp-t > span.kd.kd-<kind> + span.kdt
      p.kp-d / div.kp-st / div.kp-pf / p.kp-note
  dl.ch-pit > dt.pit-h + dd[]          常见误解
  div.ch-next > p.ch-h + ul > li[]     延伸分支
  div.ch-books > p.ch-h > ul > li[]    细粒度文献
```
断言选择器：`.chapter .sub` / `.chapter .kp` / `.chapter .kp-pf` / `.chapter .kp-st` / `.chapter .kp .kd-ex` / `.chapter .kp .kd-ctr` / `.chapter .ch-pit dd` / `.chapter .ch-books ul > li` / `.chapter .ch-next ul > li`。
徽标类：`.kd-def`(黛青) / `.kd-thm|prop|lem|cor`(靛蓝) / `.kd-ex`(青玉) / `.kd-ctr`(朱砂) / `.kd-rmk|hist`(藤黄)。

---

## 七、其他约定
- **经典文献维度**：数据层 `assets/data/classics.js`，键为学科 id。**每条必标 `t:"orig"`（逐字原文）或 `t:"gist"`（要义概述）**，页面用不同徽标，结语声明「要义」不作逐字引用（避免制造虚假文本权威）。字段 `t/w/a/yr/loc/lang/src/orig/tr/why` 全必填。
- **导读卷与全文卷分离**：概览用「节录 + 阅全文直链」，逐字全文另立专卷，锚点互连。
- **知识体系用「依赖 DAG + 分层」**而非板块平铺：每分支写「前置依赖」与「通向何处」。
- **专卷机制（`spoke`）**：`spoke:{label,note,href,list:[{href,label,d}]}`。目前只有数学用（5 卷）。`subject.html` 顶部渲染 `.vol-banner` + `.vol-grid`。
- **新增 `deep` 学科两步**：① 写 `assets/data/deep-<id>.js`；② **同时**在 `subjects/subject.html` 与 `subjects/map.html` 加 `<script src>`（缺任一处 → 详情页深、地图页浅）。
- **门类归属是整理便利而非学术定论**：按「主要方法论来源」判定，边界争议（统计学/考古学/环境科学）已显式承认并用「跨学科接口」对冲。
- **页面清单**：`index.html`、`subjects/{index,map,subject}.html`、`math/{index,classical,classical-texts,modern,open-problems,timeline,kb}.html`。
- **交互组件分工**：能用 HTML/CSS 表达的交互（筛选/高亮/焦点/无障碍）**不要用 SVG**；SVG 只留给抽象「谁流向谁」示意。
- **DOM 桩的局限与补强（R15）**：桩的 `querySelector('#id')` 必须**解析 id 返回同一节点**（否则 `#glossTbl tbody` 写入被丢弃 → 假阴性）；桩 `El` 须具备 `style/hidden/dataset/parentNode/firstChild/insertAdjacentHTML/closest/focus/blur/getBoundingClientRect/scrollIntoView`。页面侧也加防御（`if (tb && tb.style)`）。

---

## 八、GitLab Pages 部署（2026-09-20 落地）
- **环境真相（纠偏）**：GitLab **不在 VirtualBox VM**，而是 **WSL2（`Ubuntu`）内原生 docker-ce** 承载。见 §九。
- **站点 URL**：`http://gitlab.local:8091/iyxsh/ZSK/`（**路径式**，`namespace_in_path` 打开 → 免子域 DNS，用 Windows hosts 里的 `gitlab.local` 即可）。
- **`gitlab.rb` 三行**（落在 bind mount `/home/lifan/devops/data/gitlab/etc`，持久）：
  `gitlab_pages['enable']=true` / `gitlab_pages['namespace_in_path']=true` / `pages_external_url "http://gitlab.local:8091/"`。
- **端口冲突坑**：`pages_external_url` 端口 **不能等于** daemon 内部 `listen-proxy`（默认 localhost:8090），否则 nginx 生成 `listen *:8090` + `proxy_pass localhost:8090` 自冲突 → nginx crash-loop → 整个 GitLab 8080 掉。选 8091 即躲开。
- **发布端口**：`docker-compose.yml` gitlab 服务 ports 加 `- "8091:8091"`，`docker compose up -d gitlab` 重建（bind mount 数据不丢）。
- **CI**：`.gitlab-ci.yml` 的 `pages` 作业把 `knowledge-base/` 拷进 `public/`，`tags:[docker]`，artifacts `public`。commit `5c020ee`。
- **排障铁律**：
  - 判 Pages 是否真开：`gitlab-ctl status | grep pages` + `gitlab-rails runner "puts Gitlab.config.pages.enabled"`。
  - 查「流水线 0 作业」真因：**用 `POST /projects/:id/pipeline?ref=main`**，它 400 直接吐 YAML 校验错误；push 路径会静默成 failed+0builds 掩盖问题。
  - **`.gitlab-ci.yml` 的 `script` 里任何 `: `（冒号+空格）在未加引号的 plain scalar 内会被 YAML 当映射键** → 整个 script 变 dict → GitLab 报 `script config should be a string or a nested array of strings`。**脚本行严禁裸 `: `**（去掉冒号或整行加引号）。
  - 查 pipeline 作业用 `GET /projects/:id/pipelines/:pid/jobs`（正确）；`GET /projects/:id/jobs?pipeline_id=` 该过滤器**不可靠**。
- **三端推送**：`git push gitlab main && git push atomgit main && git push cnb main`，再 `ls-remote` 比对三端 HEAD。

---

## 九、AIO DevOps 平台（WSL2 + docker-ce，跨项目）
- 编排 `/home/lifan/devops/docker-compose.yml`（network `devops_devops-net`，restart unless-stopped）；容器 `gitlab`(omnibus gitlab-jh:19.3.1-jh.0) / `gitlab-runner` / `n8n` / `n8n-postgres`。
- 数据 bind mount `/home/lifan/devops/data/{gitlab,n8n,pg,ci-cache,runner}` → 改配置持久、可安全 recreate。
- 宿主访问：Windows hosts 写死 `127.0.0.1 gitlab.local` / `n8n.local`（非 DNS），WSL2 localhost 转发。
- 运维档：`devops-infra`（EXPERIENCE-LOG/OPS-GUIDE）；相关技能 `wsl2-docker-devops-platform` / `gitlab-service-ops`。

## 平台侧约束（2026-10-02 实测）
- **svc 账号矩阵**：本项目原先只有 root，wf-15 用 svc 凭据开 MR 报 404 Project Not Found
  ⇒ 已补 svc-triage(30)/svc-release(40)/svc-dev(30)/svc-review(20)/svc-qa(30)。
  推论：**新建 GitLab 项目必须同时铺 svc 账号**，否则无法走平台自动晋升链。
- **旧拓扑残留**：本地 remote 曾指 gitlab.local:8080（旧实例，现 502）与旧 token；
  现行平台在 **80 端口**。已修正。
- **无.gitattributes**：Windows 编辑器会把 LF 改成 CRLF，提交前须字节级复检。
- **外接盘 I/O 怪癖**： 用 Python/Node 读报
  EACCES，但 cat/head 可读、权限位正常 ⇒ D:/E: 同盘（UAS 掉线史）文件句柄问题，
  会让 check_kb.js 整体中断（EIO）。校验前需先绕过该文件。
