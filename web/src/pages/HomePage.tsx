import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  Camera,
  Compass,
  Cpu,
  Download,
  FileText,
  ZoomIn,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PearlButton } from "@/components/PearlButton";
import { CopyStateButton } from "@/components/CopyStateButton";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ServiceAction } from "@/components/ServiceAction";
import { TelemetryPanel } from "@/components/TelemetryPanel";
import { DataHelperSandbox, MailHelperSandbox } from "@/components/InteractiveSandboxes";
import { DehazeComparator } from "@/components/DehazeComparator";
import { DehazeArchDiagram, NycTaxiDiagram } from "@/components/EditorialDiagrams";
import { ScrollManifesto } from "@/components/ScrollManifesto";
import { AccordionRow } from "@/components/AccordionRow";
import { Lightbox, type LightboxSlide } from "@/components/Lightbox";
import { PROFILE } from "@/data/profile";
import { INTERNSHIPS } from "@/data/experience";
import { LIFE_PHOTOS } from "@/data/life";
import { cn } from "@/lib/cn";

type LensMode = "all" | "strategy" | "engineering" | "life";

const LENS_OPTIONS: { id: LensMode; label: string; icon: typeof Compass }[] = [
  { id: "all", label: "综合全览", icon: Compass },
  { id: "strategy", label: "战略与数据分析", icon: BarChart3 },
  { id: "engineering", label: "AI 与全栈工程", icon: Cpu },
  { id: "life", label: "生活与影像", icon: Camera },
];

const HOME_TICKS = [
  { id: "intro", label: "首屏" },
  { id: "selected-work", label: "四个产品" },
  { id: "field-note", label: "数据实证" },
  { id: "dehaze-stage", label: "去雾暗房" },
  { id: "experience", label: "五段实习" },
  { id: "off-clock", label: "生活与联系" },
];

export function HomePage() {
  const [lens, setLens] = useState<LensMode>("all");
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const featuredPhotos = useMemo(
    () => LIFE_PHOTOS.filter((p) => p.featured),
    []
  );

  const openLightbox = (slides: LightboxSlide[], startIdx: number) => {
    setLightboxSlides(slides);
    setLightboxIdx(startIdx);
  };

  const showProducts = lens === "all" || lens === "engineering" || lens === "strategy";
  const showDataProof = lens === "all" || lens === "strategy" || lens === "engineering";
  const showDehaze = lens === "all" || lens === "engineering";
  const showExp = lens === "all" || lens === "strategy" || lens === "engineering";
  const showLife = lens === "all" || lens === "life";

  const visibleInternships = useMemo(() => {
    if (lens === "strategy") return INTERNSHIPS.filter((i) => i.tracks.includes("strategy"));
    if (lens === "engineering") return INTERNSHIPS.filter((i) => i.tracks.includes("engineering"));
    return INTERNSHIPS;
  }, [lens]);

  return (
    <SiteShell activePage="home" ticks={HOME_TICKS}>
      {/* HERO */}
      <section id="intro" className="mx-auto max-w-[1160px] px-5 pt-4 pb-12 sm:px-8 sm:pt-8 sm:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.22fr)_minmax(310px,0.78fr)] lg:items-start lg:gap-12">
          {/* Left Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[12.5px] text-[var(--ink-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-live)]" />
              <span>{PROFILE.statusZh}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
              <h1 className="hero-sheen text-[40px] sm:text-[52px] lg:text-[58px] font-semibold leading-[1.08] tracking-normal">
                {PROFILE.nameZh}
              </h1>
              <span className="font-mono text-[14px] sm:text-[15px] tracking-[0.14em] text-[var(--ink-muted)]">
                {PROFILE.nameEn}
              </span>
            </div>

            <p className="mt-4 max-w-[30ch] [text-wrap:balance] text-[21px] sm:text-[25px] font-medium leading-[1.38] text-[var(--ink-primary)]">
              {PROFILE.taglineZh}
            </p>

            <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
              香港城市大学商业人工智能硕士在读（MSc in Artificial Intelligence in Business，2026–2027），常州大学计算机科学与技术本科（GPA 4.1/5）。关注业务分析、战略研究与商业 AI 工程落地。
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PearlButton href="cv.html" size="md">
                <FileText className="h-4 w-4" />
                <span>在线简历</span>
              </PearlButton>
              <a
                href={PROFILE.resumeZh.href}
                download={PROFILE.resumeZh.filename}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--ink-primary)] no-underline transition-colors hover:bg-[var(--bg-raised)] active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                <span>中文简历 PDF</span>
              </a>
              <CopyStateButton
                value={PROFILE.email}
                label="邮箱"
                idleText="复制邮箱"
                copiedText="已复制邮箱"
                size="md"
              />
            </div>

            {/* 4-column hairline facts strip */}
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-4">
              <div>
                <div className="font-mono text-[20px] sm:text-[22px] font-semibold font-tabular whitespace-nowrap text-[var(--ink-primary)]">
                  4.1 / 5
                </div>
                <div className="mt-1 text-[12.5px] text-[var(--ink-muted)]">计科 GPA · 雅思 7.0</div>
              </div>
              <div>
                <div className="font-mono text-[20px] sm:text-[22px] font-semibold font-tabular whitespace-nowrap text-[var(--ink-primary)]">
                  5 段实习
                </div>
                <div className="mt-1 text-[12.5px] text-[var(--ink-muted)]">战略 · 数据 · 量化 · 开发</div>
              </div>
              <div>
                <div className="font-mono text-[20px] sm:text-[22px] font-semibold font-tabular whitespace-nowrap text-[var(--ink-primary)]">
                  4 个产品
                </div>
                <div className="mt-1 text-[12.5px] text-[var(--ink-muted)]">2 Web 在线 + 2 桌面端</div>
              </div>
              <div>
                <div className="font-mono text-[20px] sm:text-[22px] font-semibold font-tabular whitespace-nowrap text-[var(--ink-primary)]">
                  380.2万
                </div>
                <div className="mt-1 text-[12.5px] text-[var(--ink-muted)]">纽约出租车单月有效样本</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Portrait + Live CloudBase Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <figure className="relative m-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <div className="aspect-[4/4.35] w-full overflow-hidden">
                <img
                  src="assets/profile-hero.jpg"
                  alt="胡睿杰肖像"
                  width={720}
                  height={960}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <figcaption className="absolute inset-x-4 bottom-3.5 flex items-center justify-between font-mono text-[11.5px] text-white/90">
                <span>SHENZHEN · HONG KONG</span>
                <span>MSc AIB · 2026–2027</span>
              </figcaption>
            </figure>

            <TelemetryPanel />
          </motion.div>
        </div>

        {/* Recruiter Lens Switcher */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--border-subtle)] py-4">
          <div
            role="group"
            aria-label="按岗位视角筛选首页内容"
            className="flex flex-wrap items-center gap-1.5"
          >
            {LENS_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = lens === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLens(opt.id)}
                  className={cn(
                    "relative inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-[13px] font-medium transition-colors cursor-pointer",
                    active
                      ? "text-[var(--ink-primary)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="home-lens-pill"
                      className="absolute inset-0 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[12px] text-[var(--ink-muted)]">
            按 <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 text-[11px]">⌘K</kbd> 随时检索与一键下载简历
          </span>
        </div>
      </section>

      {/* 01. FEATURED PRODUCTS WITH INTERACTIVE SANDBOXES */}
      {showProducts && (
        <section id="selected-work" className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[var(--ink-primary)]">
                四个独立开发产品
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[var(--ink-secondary)]">
                AI 辅助全链路独立完成：2 个 CloudBase 在线 Web 应用 + 2 个已发布桌面客户端。
              </p>
            </div>
            <a
              href="works.html"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-focal)] no-underline"
            >
              <span>全部 6 项作品、推文与证书</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Data Helper (7 cols) — Interactive UCI Sandbox */}
            <SpotlightCard as="article" interactive className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[12px]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--accent-live)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    CloudBase 已上线
                  </span>
                  <span className="text-[var(--ink-muted)]">· 2026.09</span>
                </div>
                <span className="font-mono text-[11.5px] text-[var(--ink-muted)]">
                  FastAPI · DuckDB · Vue3 · MCP
                </span>
              </div>

              <div>
                <h3 className="text-[21px] font-semibold text-[var(--ink-primary)]">
                  Data Helper · 数据分析小助手
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  面向 Excel / CSV 分析前处理的规则体检工作台：先预览确认再清洗、多步回溯与 DuckDB SQL 导出。下方可直接切换 UCI 百万行零售样本口径，验证规则分反转机制。
                </p>
              </div>

              <DataHelperSandbox />

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <ServiceAction
                  serviceKey="DATAHELPER_DEMO_URL"
                  activeLabel="在线打开"
                  pendingLabel="暂不可用"
                  variant="pearl"
                />
                <a
                  href="data-case.html"
                  className="inline-flex h-9 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] no-underline hover:border-[var(--border-strong)]"
                >
                  <span>83.4→77.5 完整案例</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="works.html#data-helper"
                  className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] no-underline"
                >
                  架构详情
                </a>
              </div>
            </SpotlightCard>

            {/* NoticeMe (5 cols) */}
            <SpotlightCard as="article" interactive className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
                <span>Windows 版已发布 · 2026.11</span>
                <span>Electron · React</span>
              </div>

              <div>
                <h3 className="text-[21px] font-semibold text-[var(--ink-primary)]">
                  NoticeMe · 待办、提醒与日记
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  本机优先桌面工具（JSON 原子写入 + 7 份滚动备份）。提醒调度不依赖模型；可选本地 AI 提议默认关闭，须预览确认后保存。
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  openLightbox(
                    [{ src: "assets/previews/noticeme-tasks.webp", caption: "NoticeMe 任务与提醒界面" }],
                    0
                  )
                }
                className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-left cursor-zoom-in"
              >
                <img
                  src="assets/previews/noticeme-tasks.webp"
                  alt="NoticeMe 任务界面"
                  width={1280}
                  height={620}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.025]"
                />
                <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-black/65 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
              </button>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <PearlButton
                  href="https://github.com/tendernessnick/noticeme/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>下载 Windows 版</span>
                </PearlButton>
                <a
                  href="works.html#noticeme"
                  className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] no-underline"
                >
                  详情与 GitHub ›
                </a>
              </div>
            </SpotlightCard>

            {/* Weather Helper (6 cols) */}
            <SpotlightCard as="article" interactive className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px]">
                <span className="inline-flex items-center gap-1.5 text-[var(--accent-live)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  CloudBase 已上线
                </span>
                <span className="text-[var(--ink-muted)]">香港 57 公共网球场 · React 19</span>
              </div>

              <div>
                <h3 className="text-[21px] font-semibold text-[var(--ink-primary)]">
                  Weather Helper · 香港网球天气助手
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  融合 HKO SWIRLS、Open-Meteo 与 ERA5，按开打时间及 1/2/3 小时场次输出 0–100 启发式降雨风险指数（非已验证降雨概率）、雨图与事前快照双轨验证，数据不足明确提示“无法判断”。
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  openLightbox(
                    [
                      {
                        src: "assets/previews/weather-current.webp",
                        caption: "Weather Helper 历史截图（2026-11-14 13:09 HKT，非实时）",
                      },
                    ],
                    0
                  )
                }
                className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-left cursor-zoom-in"
              >
                <img
                  src="assets/previews/weather-current.webp"
                  alt="Weather Helper 2026-11-14 历史界面截图"
                  width={900}
                  height={860}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-md bg-black/70 px-2 py-0.5 font-mono text-[10.5px] text-white/90 backdrop-blur-sm">
                  2026-11-14 13:09 HKT 历史截图（非实时）
                </span>
              </button>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <ServiceAction
                  serviceKey="WEATHER_APP_URL"
                  activeLabel="在线打开"
                  pendingLabel="暂不可用"
                  variant="pearl"
                />
                <a
                  href="works.html#weather-helper"
                  className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] no-underline"
                >
                  验证边界与详情 ›
                </a>
              </div>
            </SpotlightCard>

            {/* MailHelper (6 cols) — Interactive Rule Learning Sandbox */}
            <SpotlightCard as="article" interactive className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
                <span>已发布 · 2026.10</span>
                <span>.NET 8 · WPF / Avalonia · SQLite</span>
              </div>

              <div>
                <h3 className="text-[21px] font-semibold text-[var(--ink-primary)]">
                  MailHelper · 校园邮件管家
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  本机分类校园邮件（七类 / P0–P3，不存邮箱凭据），不确定项进入“待确认”支持人工纠错自动沉淀发件人规则，并从 Canvas 模板通知同步截止事项。
                </p>
              </div>

              <MailHelperSandbox />

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <PearlButton
                  href="https://github.com/tendernessnick/mail_helper/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>下载最新版</span>
                </PearlButton>
                <a
                  href="works.html#mail-helper"
                  className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] no-underline"
                >
                  详情与 GitHub ›
                </a>
              </div>
            </SpotlightCard>
          </div>
        </section>
      )}

      {/* 02. DATA ANALYSIS PROOF + EDITORIAL DIAGRAMS */}
      {showDataProof && (
        <section
          id="field-note"
          className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/55 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[var(--ink-primary)]">
                  两份可核对的数据分析实证
                </h2>
                <p className="mt-1.5 text-[14.5px] text-[var(--ink-secondary)]">
                  先界定样本口径与分母边界，再下结论——不把相关性写成因果，不把票面收入写成利润。
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* NYC Taxi Editorial Diagram (7 cols) */}
              <SpotlightCard as="article" className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
                  <span>CityU IS6335 · 2026.11</span>
                  <span>独立完成 · R + Python + Tableau</span>
                </div>
                <h3 id="taxi-spotlight-title" className="text-[21px] font-semibold text-[var(--ink-primary)]">
                  纽约出租车运营分析与数据可视化
                </h3>
                <NycTaxiDiagram />
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
                  <PearlButton href="works.html#nyc-taxi" size="sm">
                    <span>Tableau 看板与 60s 演示</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </PearlButton>
                  <a
                    href="assets/taxi/IS6335_C_dashboard.twbx"
                    download="IS6335_C_dashboard.twbx"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>下载 .twbx 工作簿</span>
                  </a>
                </div>
              </SpotlightCard>

              {/* UCI Retail Score Inversion Deep Dive (5 cols) */}
              <SpotlightCard as="article" className="lg:col-span-5 flex flex-col gap-4">
                <div className="font-mono text-[12px] text-[var(--ink-muted)]">
                  Data Helper · UCI Online Retail II · CC BY 4.0
                </div>
                <div className="font-mono text-[36px] sm:text-[42px] font-semibold leading-none tracking-tight font-tabular">
                  <span className="text-[var(--ink-primary)]">83.4</span>
                  <span className="mx-2 text-[var(--ink-muted)]">→</span>
                  <span className="text-[var(--accent-focal)]">77.5</span>
                </div>
                <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">
                  清洗后，规则评分为什么反而降低了？
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  按有效销售口径筛选（1,067,371 → 805,549 行）使缺失单元格由 247,389 降为 0，但移除 <code className="text-[13px]">StockCode</code> 与 <code className="text-[13px]">Description</code> 投影至 7 列后，全列完全重复行占比升至 <strong className="text-[var(--accent-focal)] font-mono">39.09%</strong>。
                </p>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3.5 text-[13px] text-[var(--ink-secondary)]">
                  核心判断：前后样本行数与判重列集合同时变化，通用总分不可跨口径机械比较——须先核对分析粒度与记录层证据，再决定是否去重。
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                  <PearlButton href="data-case.html" size="sm">
                    <span>阅读完整拆解与 SQL</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </PearlButton>
                  <span className="font-mono text-[11.5px] text-[var(--ink-muted)]">
                    2026-11-14 核对
                  </span>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>
      )}

      {/* 03. SE-CGAN DARKROOM STAGE */}
      {showDehaze && (
        <section id="dehaze-stage" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#0b0c0e] p-6 sm:p-9 lg:p-11 text-[#f7f8f8]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono text-[11.5px] text-[#b8bcc4]">
                  <span>本科毕业设计 · 独立在线推理服务</span>
                </div>

                <h2 className="text-[28px] sm:text-[36px] font-semibold leading-tight tracking-tight text-white">
                  SE-CGAN 单幅图像去雾
                </h2>

                <p className="text-[15px] leading-relaxed text-[#b8bcc4]">
                  Tiramisu 密集连接 U-Net 生成器 + 70×70 PatchGAN 判别器（L1 + VGG 感知 + 对抗损失联合训练），从 PyQt6 本地桌面端完整工程化迁移至 FastAPI、Docker 与 CloudBase CPU 云托管服务。
                </p>

                <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-5">
                  <div>
                    <div className="font-mono text-[22px] font-semibold font-tabular text-white">
                      28.05 dB / 0.9707
                    </div>
                    <div className="mt-1 text-[12.5px] text-[#8a8f98]">SOTS 离线 PSNR / SSIM</div>
                  </div>
                  <div>
                    <div className="font-mono text-[22px] font-semibold font-tabular text-[#f08a59]">
                      256px · ≤128KB
                    </div>
                    <div className="mt-1 text-[12.5px] text-[#8a8f98]">在线等比缩放与上传上限</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <ServiceAction
                    serviceKey="DEHAZE_DEMO_URL"
                    activeLabel="打开独立在线演示"
                    pendingLabel="演示暂未开放"
                    variant="pearl"
                    size="md"
                  />
                  <a
                    href="dehaze.html"
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 text-[14px] font-medium text-white no-underline transition-colors hover:bg-white/12"
                  >
                    <span>模型结构与 API 契约</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <DehazeComparator id="focus-range" />
            </div>

            <div className="mt-8 pt-7 border-t border-white/10">
              <DehazeArchDiagram />
            </div>
          </div>
        </section>
      )}

      {/* MANIFESTO SCROLL ILLUMINATION */}
      {showExp && (
        <section className="mx-auto max-w-[1160px] px-5 py-6 sm:px-8">
          <ScrollManifesto
            segments={[
              "从计算机底层代码出发，",
              "走进真实业务现场与口径边界——",
              "用 SQL、Python 与 R 讲清数字背后的取舍，",
              "再把反复出现的分析与工作流，",
              "直接交付成能跑在云端与桌面的小工具。",
            ]}
          />
        </section>
      )}

      {/* 04. INTERNSHIPS TIMELINE */}
      {showExp && (
        <section id="experience" className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[var(--ink-primary)]">
                五段实习轨迹
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[var(--ink-secondary)]">
                点击任意一段展开量化指标与完整工作拆解（2024 — 2026）。
              </p>
            </div>
            <a
              href="experience.html"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-focal)] no-underline"
            >
              <span>完整实习与校园经历</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div id="approach">
            {visibleInternships.map((item, idx) => (
              <AccordionRow key={item.id} item={item} defaultOpen={idx === 0 || idx === 1} />
            ))}
          </div>
        </section>
      )}

      {/* 05. LIFE GALLERY & CONTACT STRIP */}
      {showLife && (
        <section
          id="off-clock"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]/45 py-14 sm:py-20"
        >
          <div id="life-preview" className="mx-auto max-w-[1160px] px-5 sm:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[var(--ink-primary)]">
                  球场与取景框
                </h2>
                <p className="mt-1.5 text-[14.5px] text-[var(--ink-secondary)]">
                  曾任校网球协会社长与学院新闻部部长；业余拍照、剪辑、打球。点击照片进入全屏灯箱。
                </p>
              </div>
              <a
                href="life.html"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-focal)] no-underline"
              >
                <span>12 帧摄影与书影音</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.25fr_1fr_0.85fr]">
              {featuredPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() =>
                    openLightbox(
                      featuredPhotos.map((p) => ({ src: p.src, caption: p.caption })),
                      idx
                    )
                  }
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left cursor-zoom-in",
                    idx === 2 ? "aspect-[4/3] md:aspect-[3/4] md:h-full" : "aspect-[4/3]"
                  )}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent" />
                  <span className="absolute bottom-3 left-3.5 font-mono text-[11.5px] text-white/90">
                    #{photo.id} · {photo.caption}
                  </span>
                </button>
              ))}
            </div>

            {/* Bottom Contact & Dual CV Action Card */}
            <SpotlightCard id="life-contact-title" className="mt-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 id="contact-title" className="text-[20px] font-semibold text-[var(--ink-primary)]">
                    联系与简历下载
                  </h3>
                  <p className="mt-1.5 font-mono text-[13px] text-[var(--ink-secondary)]">
                    {PROFILE.email} · {PROFILE.phone} · 微信 {PROFILE.wechat}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <PearlButton href={PROFILE.resumeZh.href} download={PROFILE.resumeZh.filename} size="sm">
                    <Download className="h-3.5 w-3.5" />
                    <span>中文简历 PDF</span>
                  </PearlButton>
                  <a
                    href={PROFILE.resumeEn.href}
                    download={PROFILE.resumeEn.filename}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>English CV</span>
                  </a>
                  <CopyStateButton value={PROFILE.email} label="邮箱" idleText="复制邮箱" />
                  <CopyStateButton value={PROFILE.wechat} label="微信号" idleText="复制微信" />
                  <a
                    href="contact.html"
                    className="inline-flex h-9 items-center gap-1 px-2 text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline"
                  >
                    <span>全部联系方式 ›</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>
      )}

      <Lightbox
        slides={lightboxSlides}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </SiteShell>
  );
}
