export const PROFILE = {
  nameZh: "胡睿杰",
  nameEn: "HU RUIJIE",
  displayNameEn: "Ruijie Hu",
  roleLine: "业务 · 战略 · 商业 · 数据分析",
  roleLineEn: "Business · Strategy · Commercial · Data Analysis",
  taglineZh: "把复杂业务问题，做成可运行的数据与 AI 产品。",
  statusZh: "深圳 · 和宏战略与投资部在岗实习",
  statusEn: "Strategy Intern · Shenzhen",
  email: "921458257@qq.com",
  phone: "18916647173",
  phoneIntl: "+86 189 1664 7173",
  wechat: "nick921458257",
  github: "https://github.com/tendernessnick",
  githubHandle: "tendernessnick",
  resumeZh: {
    href: "assets/resume.pdfx",
    filename: "胡睿杰-简历-2026.pdf",
    note: "含 4 个独立工具与 IS6335 更新",
  },
  resumeEn: {
    href: "assets/resume-en.pdfx",
    filename: "HuRuijie-Resume-2026.pdf",
    note: "原通用英文版本",
  },
} as const;

export type PageId =
  | "home"
  | "about"
  | "experience"
  | "works"
  | "cv"
  | "life"
  | "contact"
  | "data-case"
  | "dehaze"
  | "en"
  | "404";

export interface NavItem {
  id: PageId;
  label: string;
  href: string;
}

export const MAIN_NAV: NavItem[] = [
  { id: "home", label: "首页", href: "index.html" },
  { id: "about", label: "关于", href: "about.html" },
  { id: "experience", label: "经历", href: "experience.html" },
  { id: "works", label: "作品", href: "works.html" },
  { id: "cv", label: "简历", href: "cv.html" },
  { id: "life", label: "生活", href: "life.html" },
  { id: "contact", label: "联系", href: "contact.html" },
];

export const SECONDARY_NAV = [
  { label: "数据案例", href: "data-case.html" },
  { label: "去雾实验", href: "dehaze.html" },
  { label: "English", href: "en.html" },
];

export interface SearchEntry {
  title: string;
  desc: string;
  url: string;
  tag: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  {
    title: "Data Helper · 数据分析小助手",
    desc: "Excel/CSV 体检、清洗预览确认、回溯与 DuckDB SQL（CloudBase 在线）",
    url: "works.html#data-helper",
    tag: "产品",
    keywords: "data helper excel csv sql duckdb uci 清洗 体检 fastapi vue",
  },
  {
    title: "Data Helper 案例：为什么清洗后评分从 83.4 降至 77.5？",
    desc: "UCI Online Retail II 1,067,371 → 805,549 行，字段投影与口径拆解",
    url: "data-case.html",
    tag: "深度案例",
    keywords: "data case 83.4 77.5 重复 投影 口径 uci online retail sql",
  },
  {
    title: "NYC Taxi 纽约出租车运营分析与 Tableau 看板（CityU IS6335）",
    desc: "4,145,257 → 3,801,542 行程；JFK 2.73% 行程 / 10.12% 票面毛收入；含交互看板、60s 演示与 .twbx",
    url: "works.html#nyc-taxi",
    tag: "数据分析",
    keywords: "nyc taxi is6335 jfk 2.73 10.12 r python tableau twbx dashboard 出租车",
  },
  {
    title: "Weather Helper · 香港网球天气助手",
    desc: "香港 57 公共网球场，启发式降雨风险指数、事前快照与双轨验证",
    url: "works.html#weather-helper",
    tag: "产品",
    keywords: "weather helper 网球 天气 香港 57 球场 swirls react",
  },
  {
    title: "NoticeMe · 待办、提醒与日记",
    desc: "Windows 版已发布；本机优先、自然语言记任务、可选本机 AI 预览确认",
    url: "works.html#noticeme",
    tag: "桌面工具",
    keywords: "noticeme windows electron 待办 提醒 日记 react",
  },
  {
    title: "MailHelper · 校园邮件管家",
    desc: "七类/P0-P3 分级、人工纠错沉淀规则、Canvas 模板截止提取",
    url: "works.html#mail-helper",
    tag: "桌面工具",
    keywords: "mailhelper 邮件 canvas ddl wpf avalonia dotnet",
  },
  {
    title: "SE-CGAN 单幅图像去雾（毕业设计）",
    desc: "预生成雾图/去雾光学对比 + CloudBase 在线推理演示与 API 契约",
    url: "dehaze.html",
    tag: "视觉研究",
    keywords: "dehaze se-cgan 去雾 pytorch fastapi docker 256px 128kb",
  },
  {
    title: "实习：深圳和宏实业（战略与投资部 · 在岗）",
    desc: "2026.10–至今 · 消费电子产业链、竞品对标与战略研究职责方向",
    url: "experience.html#hehong",
    tag: "在岗实习",
    keywords: "和宏 战略 投资 深圳 消费电子 实习 dns",
  },
  {
    title: "实习：北京外企德科（业务数据分析）",
    desc: "900 条 AI 招聘明细转化分析、257 人面试协调、批量归档工具链",
    url: "experience.html#waifuyuan",
    tag: "实习案例",
    keywords: "外企德科 fesco adecco 900 257 漏斗 转化 德勤",
  },
  {
    title: "实习：海南钰泰私募（投资经理助理）",
    desc: "651 只股票多因子打分、股指期权 5 步回测流水线、Fama-French 复现",
    url: "experience.html#yutai",
    tag: "量化实习",
    keywords: "钰泰 私募 651 多因子 期权 covered call fama french 量化",
  },
  {
    title: "实习：睿鑫信息科技 & 江苏今点软件",
    desc: "ARM 开发板调试与文档管理；政务平台 APP 功能修改与接口测试",
    url: "experience.html#ruixin",
    tag: "工程实习",
    keywords: "睿鑫 今点 arm 嵌入式 测试 文档",
  },
  {
    title: "在线简历与中英文 PDF 下载",
    desc: "教育背景、五段实习、七项项目、技能证书与可打印 A4 视图",
    url: "cv.html",
    tag: "简历 CV",
    keywords: "cv resume 简历 pdf 下载 雅思 7.0 gpa 4.1 打印",
  },
  {
    title: "关于胡睿杰（教育背景与工具栈）",
    desc: "常州大学计科本科 GPA 4.1/5 × 香港城市大学 MSc AIB 硕士在读",
    url: "about.html",
    tag: "关于",
    keywords: "about 关于 城市大学 cityu 常州大学 华罗庚 工具栈",
  },
  {
    title: "摄影、网球与书影音档案",
    desc: "12 帧摄影作品、网球协会社长、电影/番剧/书籍与歌单",
    url: "life.html",
    tag: "生活档案",
    keywords: "life 摄影 照片 网球 电影 书影音 歌单",
  },
  {
    title: "联系方式（邮箱 / 电话 / 微信 / GitHub）",
    desc: "921458257@qq.com · 18916647173 · nick921458257",
    url: "contact.html",
    tag: "联系",
    keywords: "contact 联系 邮箱 电话 微信 github",
  },
  {
    title: "English Overview / 英文精炼入口",
    desc: "Concise English profile, products, internships & CV downloads",
    url: "en.html",
    tag: "EN",
    keywords: "english en summary profile cityu",
  },
];

export const EDUCATION = [
  {
    school: "香港城市大学",
    schoolEn: "City University of Hong Kong",
    degree: "商业人工智能（MSc in Artificial Intelligence in Business）· 硕士在读",
    degreeEn: "MSc in Artificial Intelligence in Business (Candidate)",
    period: "2026.09 — 2027.06",
    courses:
      "面向商业的生成式人工智能、金融科技与 AI、AI 增强商业分析（Excel 与 Python）、数据可视化、商业数据分析、大语言模型与提示工程。",
  },
  {
    school: "常州大学 · 华罗庚学院",
    schoolEn: "Changzhou University · Hua Luogeng College",
    degree: "计算机科学与技术 · 本科（GPA 4.1 / 5）",
    degreeEn: "BEng in Computer Science and Technology · GPA 4.1 / 5",
    period: "2021.10 — 2025.06",
    courses:
      "数据结构与算法分析、计算机组成与体系结构、计算机网络、操作系统、数据库原理及应用、分布式系统原理与实践、移动应用开发技术、单片机原理及应用、Java、C 语言、信息安全、信息论与编码。",
  },
];

export const TOOLBOX = [
  {
    title: "数据分析与商业研究",
    summary: "Python、R（ggplot2 / sf / igraph）、SQL（DataGrip / DuckDB）、Tableau、Power BI、Kettle、Excel 高级应用。",
    tags: ["Python", "R", "DuckDB / SQL", "Tableau", "Power BI", "Kettle", "Excel"],
  },
  {
    title: "产品与 AI 全栈工程",
    summary: "FastAPI、DuckDB / Parquet、React / Vue3 / TypeScript、Electron、.NET 8（WPF / Avalonia）、PyTorch、Function Calling / MCP、Docker / CloudBase。",
    tags: ["FastAPI", "React / Vue3", "TypeScript", "Electron", ".NET 8", "PyTorch", "MCP", "Docker"],
  },
  {
    title: "影像与内容表达",
    summary: "Premiere Pro / 剪映、Lightroom / Photoshop、135 编辑器公众号排版与美编。",
    tags: ["Premiere Pro", "Lightroom", "Photoshop", "公众号排版"],
  },
];

export const SKILLS_CV = [
  { label: "数据", detail: "Python、R、SQL（DataGrip / DuckDB）、Tableau、Power BI、Kettle、Excel。" },
  { label: "AI 应用", detail: "AI 辅助开发 4 个独立工具，掌握 Function Calling / MCP 与提示工程。" },
  { label: "证书", detail: "CDA 数据分析师一级、计算机三级（数据库技术）、证券从业两科（64.5 / 62）。" },
  { label: "语言", detail: "雅思 7.0（听 8.5 / 读 7 / 写 6 / 口 6）、CET-6 552、CET-4 571、普通话二级乙等。" },
  { label: "媒体与开发", detail: "Office、PR / 剪映、Lightroom / PS、135 编辑器、Android Studio。" },
];

export const HONORS_CV = [
  "2021-2022 / 2023-2024 学年：校综合评测三等奖学金（两次）",
  "2022 / 2023 年：全国大学生英语竞赛 C 类二等奖（连续两年）",
  "2021-2022 学年：院学生会「先进个人」",
];
