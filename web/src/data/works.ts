import type { ServiceKey } from "@/config/services";

export interface WorkItem {
  id: string;
  category: "product" | "research";
  title: string;
  titleEn: string;
  period: string;
  statusLabel: string;
  isLive?: boolean;
  stack: string[];
  summary: string;
  boundaryNote?: string;
  serviceKey?: ServiceKey;
  serviceActiveLabel?: string;
  servicePendingLabel?: string;
  releaseUrl?: string;
  releaseLabel?: string;
  githubUrl?: string;
  detailHref?: string;
  detailLabel?: string;
  previewImg?: string;
  previewFull?: string;
  previewAlt?: string;
  previewCaption?: string;
}

export const WORKS: WorkItem[] = [
  {
    id: "noticeme",
    category: "product",
    title: "NoticeMe · 待办、提醒与日记",
    titleEn: "NoticeMe",
    period: "2026.11",
    statusLabel: "Windows 版已发布",
    stack: ["Electron", "React", "JSON 原子写入", "本地 AI 可选"],
    summary:
      "本机优先桌面工具（JSON 原子写入与 7 份滚动备份），整合任务清单、今日计划、重复提醒与日记；支持自然语言快速记任务、置顶提醒卡、延后与未处理循环提醒。",
    boundaryNote: "提醒调度不依赖模型；可选本地 AI 默认关闭，提议须预览确认后保存。",
    releaseUrl: "https://github.com/tendernessnick/noticeme/releases/latest",
    releaseLabel: "下载 Windows 版",
    githubUrl: "https://github.com/tendernessnick/noticeme",
    previewImg: "assets/previews/noticeme-tasks.webp",
    previewFull: "assets/previews/noticeme-tasks.webp",
    previewAlt: "NoticeMe 任务界面",
    previewCaption: "NoticeMe 任务界面",
  },
  {
    id: "data-helper",
    category: "product",
    title: "Data Helper · 数据分析小助手",
    titleEn: "Data Helper",
    period: "2026.09",
    statusLabel: "CloudBase 已上线",
    isLive: true,
    stack: ["FastAPI", "DuckDB", "Parquet", "Vue3", "ECharts", "MCP"],
    summary:
      "面向 Excel / CSV 分析前处理的规则体检工作台：识别缺失、重复、格式与列间关系异常，清洗先预览后确认，支持多步撤销、版本回溯、SQL 导出与 MCP 接口（另维护独立运营看板扩展分支）。",
    boundaryNote:
      "UCI Online Retail II 电商预处理案例：按有效销售业务口径由 1,067,371 行筛选至 805,549 行（8 列 → 7 列，规则评分 83.4 → 77.5）。",
    serviceKey: "DATAHELPER_DEMO_URL",
    serviceActiveLabel: "在线打开",
    servicePendingLabel: "暂不可用",
    detailHref: "data-case.html",
    detailLabel: "评分变化深度案例",
    githubUrl: "https://github.com/tendernessnick/data-helper",
    previewImg: "assets/previews/data-workbench-1280.webp",
    previewFull: "assets/previews/data-workbench.png",
    previewAlt: "Data Helper 工作台界面",
    previewCaption: "Data Helper 工作台界面",
  },
  {
    id: "weather-helper",
    category: "product",
    title: "Weather Helper · 香港网球天气助手",
    titleEn: "Weather Helper",
    period: "2026.09",
    statusLabel: "CloudBase 已上线",
    isLive: true,
    stack: ["React 19", "FastAPI", "Web Push", "HKO SWIRLS", "ERA5"],
    summary:
      "覆盖香港 57 个公共网球场，融合 HKO SWIRLS、Open-Meteo 与 ERA5，按开打时间及 1/2/3 小时场次提供风险评估、时段选场、雨图与事前快照双轨验证（测站实测 + 球友上报，比较漏报、误报与 Brier 误差）。",
    boundaryNote:
      "0–100 启发式降雨风险指数不是已验证的真实降雨概率，单小时峰值不等于整场概率；过期、缺失或覆盖不足提示“无法判断”。",
    serviceKey: "WEATHER_APP_URL",
    serviceActiveLabel: "在线打开",
    servicePendingLabel: "暂不可用",
    githubUrl: "https://github.com/tendernessnick/weather_helper",
    previewImg: "assets/previews/weather-current.webp",
    previewFull: "assets/previews/weather-current.webp",
    previewAlt: "Weather Helper 2026-11-14 历史界面截图",
    previewCaption: "Weather Helper 历史界面（2026-11-14 13:09 HKT，非实时）",
  },
  {
    id: "mail-helper",
    category: "product",
    title: "MailHelper · 校园邮件管家",
    titleEn: "MailHelper",
    period: "2026.10",
    statusLabel: "Releases 已发布",
    stack: [".NET 8", "WPF / Avalonia", "SQLite", "Canvas 模板提取"],
    summary:
      ".NET 8 共享核心 + WPF / Avalonia 本地桌面工具：同步经典版 Outlook 邮件并本机分类（不存邮箱凭据），自动归入七类与 P0–P3 分级；不确定邮件进入“待确认”支持人工纠错沉淀同发件人规则，并从 Canvas 模板通知合并与同步作业截止事项。",
    boundaryNote: "截止时间提取仅限已有 Canvas 模板化通知。",
    releaseUrl: "https://github.com/tendernessnick/mail_helper/releases/latest",
    releaseLabel: "下载最新版",
    githubUrl: "https://github.com/tendernessnick/mail_helper",
  },
  {
    id: "dehaze",
    category: "research",
    title: "SE-CGAN · 单幅图像去雾",
    titleEn: "SE-CGAN Image Dehazing",
    period: "2025",
    statusLabel: "毕业设计 · 在线推理",
    isLive: true,
    stack: ["PyTorch", "Tiramisu U-Net", "PatchGAN", "FastAPI", "Docker", "CloudBase"],
    summary:
      "Tiramisu 密集连接 U-Net 生成器 + 70×70 PatchGAN 判别器，L1 + VGG 感知 + 对抗损失训练；RESIDE 与 O-HAZE 数据集评测，PyQt6 桌面端迁至 FastAPI + Docker + CloudBase 独立推理服务。",
    boundaryNote:
      "离线 SOTS 评测：PSNR 28.05 dB / SSIM 0.9707。在线服务规格：PNG/JPG ≤ 128KB，最长边 256px 等比缩放推理，图片不留存。",
    serviceKey: "DEHAZE_DEMO_URL",
    serviceActiveLabel: "打开独立在线演示",
    servicePendingLabel: "演示暂未开放",
    detailHref: "dehaze.html",
    detailLabel: "交互对比与接口契约",
  },
  {
    id: "nyc-taxi",
    category: "research",
    title: "纽约出租车运营分析与数据可视化",
    titleEn: "NYC Taxi Operations Analysis",
    period: "2026.11",
    statusLabel: "CityU IS6335 · Tableau 已完成",
    isLive: true,
    stack: ["R", "ggplot2", "sf / igraph", "Python 复核", "Tableau"],
    summary:
      "使用 R（ggplot2 / sf / igraph）清洗纽约 TLC 2025 年 3 月 4,145,257 条黄车行程至 3,801,542 条有效记录（255 个活跃上车区、票面毛收入 $71,682,259.23），分析时段需求、区域收入、OD 客流、机场业务与小费构成，并用 Python 独立复核；另建 2015/2019/2021/2023/2025 五个代表年份各 3/6/9/12 月共 20 个月度观测（非连续、非全年），并完成 Tableau 交互看板（Dashboard-Main）与 60 秒实机演示。",
    boundaryNote:
      "JFK 固定价单（RatecodeID == 2）占 2.73% 有效行程、贡献 10.12% 票面毛收入（分母 fare_amount，非净利润；盈利性仍需等待时间与成本数据）。按上车街区口径 JFK 录得 141,497 单、票面毛收入 $8,767,592.92、均价 $61.96。",
    detailHref: "cv.html#projects",
    detailLabel: "简历条目",
  },
];

export interface WxArticle {
  role: string;
  org: string;
  title: string;
  url: string;
  thumb: string;
}

export const WX_ARTICLES: WxArticle[] = [
  {
    role: "文编",
    org: "华罗庚学院",
    title: "【毕业生特辑】窦海波——低头拉车，抬头看路",
    url: "https://mp.weixin.qq.com/s/Bn4-fViV33TYLHsL8V2Tqg",
    thumb: "assets/wx/w1.jpg",
  },
  {
    role: "文编",
    org: "华罗庚学院",
    title: "【篮球常大杯】新的历史，由我们创造！",
    url: "https://mp.weixin.qq.com/s/2otn8EKwWw6X2R6eRwSpQw",
    thumb: "assets/wx/w2.jpg",
  },
  {
    role: "文编",
    org: "华罗庚学院",
    title: "【暑期加油站②】暑期实习日记",
    url: "https://mp.weixin.qq.com/s/0dTZe7gymjFuOjVlIfJ3vw",
    thumb: "assets/wx/w3.jpg",
  },
  {
    role: "文编",
    org: "华罗庚学院",
    title: "【新生特辑】去看看校园吧 就在这个国庆",
    url: "https://mp.weixin.qq.com/s/-TFmLNnZdMkgivTdldQ0sg",
    thumb: "assets/wx/w4.jpg",
  },
  {
    role: "文编",
    org: "华罗庚学院",
    title: "【一线华闻】以赛促学 “疫”起同行",
    url: "https://mp.weixin.qq.com/s/z9P_gwvTAOJxT_MzTmPVcQ",
    thumb: "assets/wx/w5.jpg",
  },
  {
    role: "美编",
    org: "现代产业学院",
    title: "【典型】宁波工程学院杭州湾汽车学院案例推介",
    url: "https://mp.weixin.qq.com/s/NXqxCXMpqaJDm2ABzrMVFQ",
    thumb: "assets/wx/w6.jpg",
  },
  {
    role: "美编",
    org: "现代产业学院",
    title: "【典型】华东理工大学现代生物医药产业联合学院案例推介",
    url: "https://mp.weixin.qq.com/s/Y8-2smrcAndDLQ6BBs83Aw",
    thumb: "assets/wx/w7.jpg",
  },
  {
    role: "美编",
    org: "现代产业学院",
    title: "【动态】南昌航空大学航空制造产业学院案例推介",
    url: "https://mp.weixin.qq.com/s/2cded3dgiGJMzlz9lGpQEA",
    thumb: "assets/wx/w8.jpg",
  },
];

export interface CertItem {
  label: string;
  caption: string;
  src: string;
  width: number;
  height: number;
}

export const CERTIFICATES: CertItem[] = [
  { label: "雅思 · 总分 7.0", caption: "雅思成绩单 · 总分 7.0（听 8.5 / 读 7 / 写 6 / 口 6）", src: "assets/certs/ielts.jpg", width: 798, height: 1100 },
  { label: "CDA 数据分析师 · 一级", caption: "CDA 数据分析师 Level I", src: "assets/certs/cda.jpg", width: 1100, height: 778 },
  { label: "计算机三级 · 数据库技术", caption: "全国计算机等级考试三级（数据库技术）", src: "assets/certs/jisuanji3.jpg", width: 1100, height: 778 },
  { label: "证券从业 · 金融市场基础 64.5", caption: "证券从业 · 金融市场基础知识 64.5", src: "assets/certs/securities_market.jpg", width: 1100, height: 778 },
  { label: "证券从业 · 法律法规 62", caption: "证券从业 · 证券市场基本法律法规 62", src: "assets/certs/securities_law.jpg", width: 1100, height: 778 },
  { label: "英语竞赛 C 类二等奖 · 2023", caption: "2023 全国大学生英语竞赛 C 类二等奖", src: "assets/certs/neccs2023.jpg", width: 801, height: 1100 },
  { label: "英语竞赛 C 类二等奖 · 2022", caption: "2022 全国大学生英语竞赛 C 类二等奖", src: "assets/certs/neccs2022.jpg", width: 844, height: 1100 },
  { label: "校三等奖学金 · 2023-2024", caption: "2023-2024 学年校综合评测三等奖学金", src: "assets/certs/scholarship2024.jpg", width: 1100, height: 772 },
  { label: "校三等奖学金 · 2021-2022", caption: "2021-2022 学年校综合评测三等奖学金", src: "assets/certs/scholarship2022.jpg", width: 1100, height: 778 },
  { label: "新闻部部长聘书", caption: "华罗庚学院学生会新闻部部长聘书", src: "assets/certs/appointment.jpg", width: 825, height: 1100 },
  { label: "院学生会先进个人", caption: "2021-2022 学年院学生会先进个人", src: "assets/certs/advanced.jpg", width: 1100, height: 784 },
  { label: "普通话 · 二级乙等", caption: "普通话水平测试二级乙等", src: "assets/certs/putonghua.jpg", width: 1100, height: 775 },
];
