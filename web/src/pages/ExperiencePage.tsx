import { ArrowUpRight, Download } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PearlButton } from "@/components/PearlButton";
import { DehazeArchDiagram } from "@/components/EditorialDiagrams";
import { CAMPUS_ROLES, INTERNSHIPS } from "@/data/experience";
import { PROFILE } from "@/data/profile";

const TICKS = [
  { id: "hehong", label: "在岗实习" },
  { id: "completed-cases", label: "过往实习" },
  { id: "campus", label: "校园经历" },
  { id: "dehaze-case", label: "工程落地" },
];

export function ExperiencePage() {
  const current = INTERNSHIPS[0];
  const pastMajor = INTERNSHIPS.slice(1, 3);
  const pastEng = INTERNSHIPS.slice(3);

  return (
    <SiteShell
      activePage="experience"
      ticks={TICKS}
      prevPage={{ label: "关于", href: "about.html" }}
      nextPage={{ label: "作品与研究", href: "works.html" }}
    >
      {/* Header */}
      <section className="mx-auto max-w-[1160px] px-5 pt-4 pb-8 sm:px-8">
        <h1 className="text-[36px] sm:text-[46px] font-semibold tracking-tight text-[var(--ink-primary)]">
          实习与校园经历
        </h1>
        <p className="mt-2.5 max-w-[58ch] text-[15px] text-[var(--ink-secondary)]">
          覆盖消费电子战略行研、业务数据分析、私募量化研究与软件工程开发，完整记录岗位职责边界与可核对量化产出。
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a href="#hehong" className="inline-flex h-9 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[13px] text-[var(--ink-secondary)] no-underline hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]">
            在岗实习
          </a>
          <a href="#completed-cases" className="inline-flex h-9 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[13px] text-[var(--ink-secondary)] no-underline hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]">
            过往实习 (4)
          </a>
          <a href="#campus" className="inline-flex h-9 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[13px] text-[var(--ink-secondary)] no-underline hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]">
            校园经历 (2)
          </a>
          <a href="#dehaze-case" className="inline-flex h-9 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[13px] text-[var(--ink-secondary)] no-underline hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]">
            工程落地
          </a>
        </div>
      </section>

      {/* Current Internship */}
      <section id="hehong" className="mx-auto max-w-[1160px] px-5 pb-14 sm:px-8">
        <SpotlightCard as="article" className="space-y-5 border-[var(--accent-live)]/30">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[12px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-live-soft)] px-2.5 py-0.5 text-[var(--accent-live)]">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              在岗 · 职责方向
            </span>
            <span className="text-[var(--ink-muted)]">深圳 · 2026.10 — 至今（2026.10.09 入职）</span>
          </div>

          <h2 id="current-title" className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[var(--ink-primary)]">
            {current.org}｜{current.role}
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                title: "行业研究与竞品分析",
                desc: "拟参与消费电子产业链动态跟踪、终端新品与渠道变化整理，协助行业简报及头部厂商竞品对标资料。",
              },
              {
                title: "数据整理与市场测算",
                desc: "拟参与全球及国内出货量、市场份额与用户偏好数据整理和图表制作，协助市场容量与潜力测算。",
              },
              {
                title: "战略材料与专题研究",
                desc: "拟协助整理战略研讨、经营复盘与新项目可行性材料，参与新品赛道和海外市场专题资料工作。",
              },
            ].map((block) => (
              <div
                key={block.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4"
              >
                <h3 className="text-[15.5px] font-semibold text-[var(--ink-primary)]">{block.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                  {block.desc}
                </p>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </section>

      {/* Completed Internships */}
      <section
        id="completed-cases"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14 sm:py-18"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 space-y-6">
          <h2 id="completed-heading" className="text-[28px] font-semibold text-[var(--ink-primary)]">
            过往实习 (4)
          </h2>

          {pastMajor.map((exp) => (
            <SpotlightCard key={exp.id} id={exp.id} as="article" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
                <span>
                  {exp.city} · {exp.period}
                </span>
                <span>{exp.role}</span>
              </div>

              <h3 className="text-[22px] font-semibold text-[var(--ink-primary)]">{exp.org}</h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 border-y border-[var(--border-subtle)] py-4">
                {exp.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono text-[20px] font-semibold font-tabular text-[var(--ink-primary)]">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-[12.5px] text-[var(--ink-muted)]">{m.label}</div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2 text-[14.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </SpotlightCard>
          ))}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {pastEng.map((exp) => (
              <SpotlightCard key={exp.id} id={exp.id} as="article" className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
                  <span>
                    {exp.city} · {exp.period}
                  </span>
                  <span>{exp.role}</span>
                </div>
                <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">{exp.org}</h3>
                <ul className="space-y-2 text-[14px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Campus */}
      <section id="campus" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
        <h2 id="campus-heading" className="text-[28px] font-semibold text-[var(--ink-primary)] mb-6">
          校园经历
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CAMPUS_ROLES.map((c) => (
            <SpotlightCard key={c.id} id={c.id} as="article" className="flex flex-col gap-3.5">
              <div className="font-mono text-[12px] text-[var(--ink-muted)]">{c.period}</div>
              <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">
                {c.org}｜{c.role}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">{c.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2 py-0.5 font-mono text-[11.5px] text-[var(--ink-secondary)]"
                  >
                    {m}
                  </span>
                ))}
              </div>
              {c.links && (
                <div className="mt-auto flex flex-wrap gap-4 pt-2 text-[13.5px] font-medium">
                  {c.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className="inline-flex items-center gap-1 text-[var(--accent-focal)] no-underline hover:underline"
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* SE-CGAN Engineering Case */}
      <section
        id="dehaze-case"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]/45 py-14"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 space-y-5">
          <div className="font-mono text-[12px] text-[var(--ink-muted)]">2025 · 本科毕业设计</div>
          <h2 id="dehaze-case-heading" className="text-[26px] font-semibold text-[var(--ink-primary)]">
            SE-CGAN 图像去雾｜工程落地链路
          </h2>
          <DehazeArchDiagram />
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <PearlButton href="dehaze.html" size="sm">
                <span>查看去雾对比与契约</span>
              </PearlButton>
              <a
                href="works.html#dehaze"
                className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline"
              >
                <span>作品详情</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumeZh.href}
                download={PROFILE.resumeZh.filename}
                className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline"
              >
                <Download className="h-3.5 w-3.5" />
                <span>中文简历 PDF</span>
              </a>
              <a
                href={PROFILE.resumeEn.href}
                download={PROFILE.resumeEn.filename}
                className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline"
              >
                <Download className="h-3.5 w-3.5" />
                <span>English CV</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
