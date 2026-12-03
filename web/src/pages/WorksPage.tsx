import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Download, ZoomIn } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PearlButton } from "@/components/PearlButton";
import { ServiceAction } from "@/components/ServiceAction";
import { MailHelperSandbox } from "@/components/InteractiveSandboxes";
import { NycTaxiDiagram } from "@/components/EditorialDiagrams";
import { NycTaxiTableau } from "@/components/NycTaxiTableau";
import { Lightbox, type LightboxSlide } from "@/components/Lightbox";
import { CERTIFICATES, WORKS, WX_ARTICLES } from "@/data/works";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/cn";

type FilterCat = "all" | "product" | "research";

const TICKS = [
  { id: "noticeme", label: "NoticeMe" },
  { id: "data-helper", label: "Data Helper" },
  { id: "weather-helper", label: "Weather" },
  { id: "mail-helper", label: "MailHelper" },
  { id: "dehaze", label: "SE-CGAN" },
  { id: "nyc-taxi", label: "NYC Taxi" },
  { id: "wx", label: "代表推文" },
  { id: "certs", label: "证书墙" },
];

export function WorksPage() {
  const [filter, setFilter] = useState<FilterCat>("all");
  const [slides, setSlides] = useState<LightboxSlide[]>([]);
  const [slideIdx, setSlideIdx] = useState<number | null>(null);

  const visibleWorks = WORKS.filter((w) => filter === "all" || w.category === filter);

  const openSlides = (list: LightboxSlide[], start: number) => {
    setSlides(list);
    setSlideIdx(start);
  };

  return (
    <SiteShell
      activePage="works"
      ticks={TICKS}
      prevPage={{ label: "实习与校园经历", href: "experience.html" }}
      nextPage={{ label: "在线简历", href: "cv.html" }}
    >
      {/* Header */}
      <section className="mx-auto max-w-[1160px] px-5 pt-4 pb-8 sm:px-8">
        <h1 className="text-[36px] sm:text-[46px] font-semibold tracking-tight text-[var(--ink-primary)]">
          作品与研究
        </h1>
        <p className="mt-2.5 max-w-[60ch] text-[15px] text-[var(--ink-secondary)]">
          四个 AI 辅助独立开发产品、两项数据与视觉研究项目，以及学院新闻部 8 篇代表推文与 12 张证书原件。
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-subtle)] py-4">
          <div role="group" aria-label="筛选作品类型" className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "全部 (6)" },
                { id: "product", label: "独立产品 (4)" },
                { id: "research", label: "数据与研究 (2)" },
              ] as const
            ).map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(opt.id)}
                  className={cn(
                    "relative h-9 rounded-lg px-3.5 text-[13px] font-medium transition-colors cursor-pointer",
                    active ? "text-[var(--ink-primary)]" : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="works-filter-pill"
                      className="absolute inset-0 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-[13.5px] font-medium">
            <a href="#wx" className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline">
              公众号推文 (8) ›
            </a>
            <a href="#certs" className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline">
              证书墙 (12) ›
            </a>
          </div>
        </div>
      </section>

      {/* Works List */}
      <section className="mx-auto max-w-[1160px] px-5 pb-16 sm:px-8 space-y-6">
        {visibleWorks.map((work) => (
          <SpotlightCard
            key={work.id}
            id={work.id}
            as="article"
            className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center"
          >
            {/* Copy column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px]">
                {work.isLive ? (
                  <span className="inline-flex items-center gap-1.5 text-[var(--accent-live)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {work.statusLabel}
                  </span>
                ) : (
                  <span className="text-[var(--ink-secondary)]">{work.statusLabel}</span>
                )}
                <span className="text-[var(--ink-muted)]">· {work.period}</span>
              </div>

              <h2 className="text-[24px] sm:text-[26px] font-semibold tracking-tight text-[var(--ink-primary)]">
                {work.title}
              </h2>

              <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                {work.summary}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {work.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2 py-0.5 font-mono text-[11.5px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {work.boundaryNote && (
                <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                  {work.boundaryNote}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {work.serviceKey && (
                  <ServiceAction
                    serviceKey={work.serviceKey}
                    activeLabel={work.serviceActiveLabel || "在线打开"}
                    pendingLabel={work.servicePendingLabel || "待接入"}
                    variant="pearl"
                  />
                )}
                {work.releaseUrl && (
                  <PearlButton
                    href={work.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{work.releaseLabel}</span>
                  </PearlButton>
                )}
                {work.id === "nyc-taxi" && (
                  <PearlButton
                    href="assets/taxi/IS6335_C_dashboard.twbx"
                    download="IS6335_C_dashboard.twbx"
                    size="sm"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>下载 Tableau 工作簿 (.twbx)</span>
                  </PearlButton>
                )}
                {work.detailHref && (
                  <a
                    href={work.detailHref}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]"
                  >
                    <span>{work.detailLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {work.githubUrl && (
                  <a
                    href={work.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Visual / Interactive column */}
            <div className="lg:col-span-6">
              {work.id === "mail-helper" ? (
                <MailHelperSandbox />
              ) : work.id === "nyc-taxi" ? (
                <NycTaxiDiagram />
              ) : work.id === "dehaze" ? (
                <div className="grid grid-cols-2 gap-3">
                  <figure className="m-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                    <img
                      src="assets/dehaze/hazy-480.webp"
                      alt="有雾原图"
                      width={480}
                      height={480}
                      loading="lazy"
                      className="aspect-square w-full object-cover"
                    />
                    <figcaption className="flex items-center justify-between px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
                      <span>有雾原图</span>
                      <a href="assets/sample_hazy.jpg" target="_blank" rel="noopener noreferrer" className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]">
                        原文件
                      </a>
                    </figcaption>
                  </figure>
                  <figure className="m-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
                    <img
                      src="assets/dehaze/clear-480.webp"
                      alt="SE-CGAN 去雾结果"
                      width={480}
                      height={480}
                      loading="lazy"
                      className="aspect-square w-full object-cover"
                    />
                    <figcaption className="flex items-center justify-between px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
                      <span>SE-CGAN 去雾</span>
                      <a href="assets/sample_dehazed.png" target="_blank" rel="noopener noreferrer" className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]">
                        原文件
                      </a>
                    </figcaption>
                  </figure>
                </div>
              ) : work.previewImg ? (
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      openSlides(
                        [
                          {
                            src: work.previewFull || work.previewImg!,
                            caption: work.previewCaption || work.title,
                          },
                        ],
                        0
                      )
                    }
                    className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-left cursor-zoom-in"
                  >
                    <img
                      src={work.previewImg}
                      alt={work.previewAlt || work.title}
                      loading="lazy"
                      className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/65 text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </button>
                  {work.id === "weather-helper" && (
                    <p className="mt-2 font-mono text-[11.5px] text-[var(--ink-muted)]">
                      2026-11-14 13:09 HKT · 历史截图，非实时
                    </p>
                  )}
                </div>
              ) : null}
            </div>

            {work.id === "nyc-taxi" && (
              <div className="lg:col-span-12 pt-2">
                <NycTaxiTableau onOpenLightbox={openSlides} />
              </div>
            )}
          </SpotlightCard>
        ))}
      </section>

      {/* 8 WeChat Articles */}
      <section
        id="wx"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="mb-8">
            <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-[var(--ink-primary)]">
              公众号代表推文
            </h2>
            <p className="mt-1.5 text-[14px] text-[var(--ink-secondary)]">
              累计产出近 50 篇，累计阅读 10k+（精选文编 5 篇、美编 3 篇）。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WX_ARTICLES.map((art) => (
              <a
                key={art.url}
                href={art.url}
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight-card group flex flex-col overflow-hidden rounded-2xl no-underline hover:-translate-y-0.5"
              >
                <div className="aspect-[2.35/1] overflow-hidden bg-[var(--bg-panel)]">
                  <img
                    src={art.thumb}
                    alt={art.title}
                    width={640}
                    height={272}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-4">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {art.role} · {art.org}
                  </span>
                  <span className="text-[13.5px] font-medium leading-snug text-[var(--ink-primary)]">
                    {art.title}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 12 Certificates */}
      <section id="certs" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-8">
          <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-[var(--ink-primary)]">
            证书原件 (12)
          </h2>
          <p className="mt-1.5 text-[14px] text-[var(--ink-secondary)]">
            证件号已打码；CET-6 552 / CET-4 571 成绩单备索。点击任意一张查看大图。
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
          {CERTIFICATES.map((cert, idx) => (
            <button
              key={cert.src}
              type="button"
              onClick={() =>
                openSlides(
                  CERTIFICATES.map((c) => ({ src: c.src, caption: c.caption })),
                  idx
                )
              }
              className="spotlight-card group flex flex-col overflow-hidden rounded-2xl p-0 text-left cursor-zoom-in hover:-translate-y-0.5"
            >
              <span className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-panel)]">
                <img
                  src={cert.src}
                  alt={cert.label}
                  width={cert.width}
                  height={cert.height}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </span>
              <span className="px-3.5 py-2.5 text-[12.5px] font-medium text-[var(--ink-primary)]">
                {cert.label}
              </span>
            </button>
          ))}
        </div>

        {/* Resume strip */}
        <SpotlightCard id="docs" className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 id="docs-heading" className="text-[19px] font-semibold text-[var(--ink-primary)]">
              简历下载与在线履历
            </h3>
            <div className="flex flex-wrap items-center gap-2.5">
              <PearlButton href="cv.html" size="sm">
                <span>在线简历</span>
              </PearlButton>
              <a
                href={PROFILE.resumeZh.href}
                download={PROFILE.resumeZh.filename}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>中文 PDF（最新版）</span>
              </a>
              <a
                href={PROFILE.resumeEn.href}
                download={PROFILE.resumeEn.filename}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 text-[13px] font-medium text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
              >
                <span>English CV（通用版）</span>
              </a>
            </div>
          </div>
        </SpotlightCard>
      </section>

      <Lightbox
        slides={slides}
        index={slideIdx}
        onClose={() => setSlideIdx(null)}
        onNavigate={setSlideIdx}
      />
    </SiteShell>
  );
}
