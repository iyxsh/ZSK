/* ============================================================
   学科知识库 · 门类定义（九大门类）
   门类是学科的上级分组，用于组织「学科总览」页与「学科地图」页。
   排布顺序即展示顺序：从最抽象的形式科学到最具体的社会与军事实践。
   字段：
     id      门类标识（与 subjects 记录的 faculty 字段对应）
     name    中文名
     en      英文名
     glyph   单字标识
     tone    配色令牌（cinnabar|daiqing|indigo|gold|jade）
     desc    该门类的共同特征（一句话）
     q       该门类回答的核心问题
   ============================================================ */
window.FACULTIES = [
  {
    id: "formal", name: "形式科学", en: "Formal Sciences", glyph: "形", tone: "dai",
    desc: "不依赖经验观察，只研究抽象结构与推理规则本身。它们为其余所有学科提供语言与工具。",
    q: "什么样的推理是有效的？什么样的结构是可能的？"
  },
  {
    id: "nature", name: "自然科学", en: "Natural Sciences", glyph: "自", tone: "ind",
    desc: "以可重复的实验与观测为最终裁判，研究物质世界本身。其结论必须可被证伪。",
    q: "自然界实际是怎样运行的？"
  },
  {
    id: "eng", name: "工程技术", en: "Engineering & Technology", glyph: "工", tone: "ind",
    desc: "在约束条件下把科学结论变成可用的东西。评价标准是「能否在预算、时间与安全边界内实现」。",
    q: "如何可靠地造出它？代价是什么？"
  },
  {
    id: "agri", name: "农业科学", en: "Agricultural Sciences", glyph: "农", tone: "jade",
    desc: "研究食物与生物质的生产体系。它同时受生态规律与市场规律支配，是最大的受控生态系统。",
    q: "如何可持续地养活人口？"
  },
  {
    id: "med", name: "医学与健康", en: "Medicine & Health", glyph: "医", tone: "jade",
    desc: "以人的健康为对象的应用科学。它的特殊性在于：干预对象是复杂个体，且不做干预本身也是一种风险。",
    q: "如何减轻痛苦、延长有质量的生命？"
  },
  {
    id: "social", name: "社会科学", en: "Social Sciences", glyph: "社", tone: "gold",
    desc: "研究人的集体行为与制度。其对象会阅读研究结论并改变行为——这一反身性是其方法论困境的根源。",
    q: "人如何组织起来？制度如何变迁？"
  },
  {
    id: "human", name: "人文学科", en: "Humanities", glyph: "文", tone: "cin",
    desc: "研究人类的意义世界：文本、历史、信仰、语言与遗存。其评价标准不是预测能力，而是解释的深度与融贯性。",
    q: "人如何理解自己？"
  },
  {
    id: "art", name: "艺术学", en: "Arts", glyph: "艺", tone: "gold",
    desc: "研究审美创造与感性经验。既做创作实践，也对创作本身做理论反思。",
    q: "什么是美？它如何被创造与被感知？"
  },
  {
    id: "mil", name: "军事科学", en: "Military Sciences", glyph: "军", tone: "dai",
    desc: "以冲突与安全为研究对象，涵盖军事思想史、战略研究、国防经济、军事技术与国际安全。",
    q: "冲突如何发生？力量如何被组织与约束？"
  }
];
