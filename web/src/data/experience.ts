export interface InternshipItem {
  id: string;
  org: string;
  orgEn: string;
  role: string;
  roleEn: string;
  city: string;
  period: string;
  periodEn: string;
  isCurrent?: boolean;
  summary: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
  pills: string[];
  tracks: ("strategy" | "engineering")[];
}

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: "hehong",
    org: "深圳市和宏实业股份有限公司",
    orgEn: "Shenzhen DNS Industries Co., Ltd.",
    role: "战略与投资部 · 战略实习生",
    roleEn: "Strategy Intern · Strategy & Investment Dept",
    city: "深圳",
    period: "2026.10 — 至今",
    periodEn: "Oct 2026 — Present",
    isCurrent: true,
    summary: "在岗 · 职责方向（2026.10.09 入职）：消费电子产业链动态跟踪、竞品对标、出货量与市场份额数据整理及战略专题支持（拟参与工作）。",
    metrics: [
      { value: "在岗", label: "2026.10.09 入职 · 职责方向" },
      { value: "消费电子", label: "产业链跟踪与竞品对标" },
      { value: "市场测算", label: "出货量 / 份额与专题支持" },
    ],
    highlights: [
      "行业研究与竞品分析：拟参与消费电子产业链动态跟踪、终端新品与渠道变化整理，协助行业简报及头部厂商竞品对标资料。",
      "数据整理与市场测算：拟参与全球及国内出货量、市场份额与用户偏好数据整理和图表制作，协助市场容量与潜力测算。",
      "战略材料与专题研究：拟协助整理战略研讨、经营复盘与新项目可行性材料，参与新品赛道和海外市场专题资料工作。",
    ],
    pills: ["战略行研", "竞品对标", "市场测算"],
    tracks: ["strategy"],
  },
  {
    id: "waifuyuan",
    org: "北京外企德科人力资源服务上海有限公司",
    orgEn: "FESCO Adecco Shanghai",
    role: "业务数据分析实习生",
    roleEn: "Business Data Analysis Intern",
    city: "上海",
    period: "2025.09 — 2025.12",
    periodEn: "Sep — Dec 2025",
    summary: "900 条 AI 招聘明细全链路转化分析；黄浦区选调漏斗 257 人面试 / 90 人二面；220 名德勤候选人主表与 bat + Excel 批量归档工具链。",
    metrics: [
      { value: "~900 条", label: "AI 招聘明细（5 客户 / 4 平台 / 33 天）" },
      { value: "257 / 90", label: "选调面试 / 二面（600+ 投递）" },
      { value: "220 名", label: "德勤审计候选人主表" },
    ],
    highlights: [
      "清洗 AI 招聘助手约 900 条运营明细，以数据透视表构建「曝光-详情-招呼-简历」转化分析，新增转化率指标定位低效岗位。",
      "运营黄浦区选调生「日批制」筛选漏斗（当日 16:00 截止初筛），协调 257 人面试、90 人进入二面；维护德勤项目 220 人跟踪主表。",
      "自研 bat + Excel 公式映射批量重命名工具链归档简历；完成 JLL 代收付薪资核对。",
    ],
    pills: ["900 条转化分析", "257 面试漏斗", "bat+Excel 自动化"],
    tracks: ["strategy", "engineering"],
  },
  {
    id: "yutai",
    org: "海南钰泰私募基金管理有限公司",
    orgEn: "Hainan Yutai Private Fund",
    role: "投资经理助理实习生",
    roleEn: "Investment Manager's Assistant (Intern)",
    city: "上海",
    period: "2025.06 — 2025.08",
    periodEn: "Jun — Aug 2025",
    summary: "651 只江苏股票多因子排名打分、股指期权 2020–2025 日行情 5 步回测流水线与 Fama-French 三因子复现（研究回测）。",
    metrics: [
      { value: "651 只", label: "江苏股票多因子排名打分" },
      { value: "5 步流水线", label: "2020–2025 股指期权回测" },
      { value: "Fama-French", label: "三因子复现与跨期套利" },
    ],
    highlights: [
      "基于聚宽因子库对 651 只江苏股票构建排名制打分模型（8 大类因子、三种加权方案与行业分散约束），Top10 组合历史回测优于同期沪深 300（研究回测，不作实盘收益推论）。",
      "基于沪深 300 / 上证 50 / 中证 1000 股指期权 2020–2025 日行情搭建 pandas 5 步回测流水线，实现 Covered Call、日历效应等策略；历史回测中沪深 300 Covered Call 最大回撤低于标的指数（研究回测，不作实盘或收益推论）。",
      "复现 Fama-French 三因子模型（自建 SMB/HML 序列回归验证），统计上证 50 股指期货跨期套利信号并结项交付。",
    ],
    pills: ["651 只多因子", "5 步期权回测", "Fama-French"],
    tracks: ["strategy", "engineering"],
  },
  {
    id: "ruixin",
    org: "睿鑫信息科技（上海）有限公司",
    orgEn: "Ruixin IT Shanghai",
    role: "嵌入式软件开发助理实习生",
    roleEn: "Embedded Software Dev Assistant Intern",
    city: "上海",
    period: "2024.12 — 2025.01",
    periodEn: "Dec 2024 — Jan 2025",
    summary: "ARM 开发板测试环境搭建、基础功能实现与后期调试验证；独立整理标准化参数与接口文档。",
    metrics: [
      { value: "ARM", label: "开发板环境搭建与调试" },
      { value: "接口文档", label: "标准化参数归纳交付" },
    ],
    highlights: [
      "配合开发团队搭建 ARM 开发板测试环境与基础功能，负责后期代码调试与功能验证。",
      "独立整理技术文档，归纳关键参数与标准化接口说明。",
    ],
    pills: ["ARM 开发板", "代码调试", "接口文档"],
    tracks: ["engineering"],
  },
  {
    id: "jindian",
    org: "江苏今点软件有限公司",
    orgEn: "Jiangsu Jindian Software",
    role: "软件开发实习生",
    roleEn: "Software Development Intern",
    city: "常州",
    period: "2024.01 — 2024.02",
    periodEn: "Jan — Feb 2024",
    summary: "政务平台 APP 功能修改、接口测试与黑盒测试，跟进修复不通过接口并整理技术文档。",
    metrics: [
      { value: "政务 APP", label: "功能修改与接口修复" },
      { value: "黑盒测试", label: "模块验证与参数文档" },
    ],
    highlights: [
      "参与政务平台 APP 项目功能修改、接口测试与部分模块黑盒测试，跟进修复不通过接口。",
      "规范化归纳项目关键参数与接口技术文档。",
    ],
    pills: ["政务 APP", "接口测试", "黑盒验证"],
    tracks: ["engineering"],
  },
];

export const CAMPUS_ROLES = [
  {
    id: "tennis-association",
    org: "常州大学网球协会",
    role: "社长",
    period: "2023.09 — 2025.06",
    desc: "统筹社团运营与周训排班，独立组织周常训练 10+ 次、累计 100+ 人次；从 0–1 参与策划校级比赛并担任裁判（规模 30+ 人，规则修订采纳率 60%）。",
    metrics: ["周训 10+ 次", "累计 100+ 人次", "规则采纳率 60%"],
  },
  {
    id: "campus-media",
    org: "华罗庚学院学生会新闻部",
    role: "部长",
    period: "2022.06 — 2024.04",
    desc: "协助运营「现代产业学院」「长三角现代产业学院」两官方公众号，统筹活动摄影、新闻稿与美编。产出推文近 50 篇，累计阅读 10k+（单篇最高 7000+，3 篇超 2000）。",
    metrics: ["近 50 篇推文", "累计阅读 10k+", "单篇最高 7000+"],
    links: [
      { label: "8 篇代表推文", href: "works.html#wx" },
      { label: "部长聘书", href: "works.html#certs" },
    ],
  },
];

export const DEHAZE_PIPELINE = [
  { step: "01", title: "PyQt6 桌面端", desc: "本地加载权重与前后效果验证。" },
  { step: "02", title: "FastAPI 服务化", desc: "权重逐像素一致性校验，multipart 上传返回 PNG。" },
  { step: "03", title: "Docker 容器化", desc: "固定 PyTorch / CPU 依赖环境，一键迁移部署。" },
  { step: "04", title: "CloudBase 云托管", desc: "CPU 在线推理（≤128KB，最长边 256px，不留存图片）。" },
];
