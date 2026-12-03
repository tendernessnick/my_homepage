import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PearlButton } from "@/components/PearlButton";
import { TOOLBOX } from "@/data/profile";

const TICKS = [
  { id: "bio-title", label: "简介" },
  { id: "approach", label: "核心方向" },
  { id: "toolbox", label: "工具栈" },
  { id: "bio-outside-title", label: "球场与镜头" },
];

export function AboutPage() {
  return (
    <SiteShell
      activePage="about"
      ticks={TICKS}
      prevPage={{ label: "首页", href: "index.html" }}
      nextPage={{ label: "实习与校园经历", href: "experience.html" }}
    >
      {/* Hero */}
      <section className="mx-auto max-w-[1160px] px-5 pt-4 pb-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:items-center">
          <div>
            <h1 id="bio-title" className="text-[36px] sm:text-[48px] font-semibold leading-[1.1] tracking-tight text-[var(--ink-primary)]">
              从代码出发，走近业务。
            </h1>
            <p className="mt-3 font-mono text-[12.5px] text-[var(--ink-muted)]">
              上海出发 · 深圳在岗实习 · 2026–2027 港城大在读
            </p>
            <p className="mt-4 max-w-[54ch] text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
              常州大学华罗庚学院计算机科学与技术本科（GPA 4.1/5），香港城市大学商业人工智能硕士在读（MSc in Artificial Intelligence in Business，2026.09–2027.06）。
            </p>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              经历覆盖战略行研、业务数据分析、私募量化与软件开发；英语可作为工作语言（雅思 7.0）。
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PearlButton href="cv.html" size="md">
                <span>在线简历</span>
              </PearlButton>
              <a
                href="experience.html"
                className="inline-flex h-11 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--ink-primary)] no-underline hover:border-[var(--border-strong)]"
              >
                <span>实习经历</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="works.html"
                className="inline-flex h-11 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--ink-primary)] no-underline hover:border-[var(--border-strong)]"
              >
                <span>作品集</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <figure className="m-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] max-w-[380px] lg:justify-self-end w-full">
            <img
              src="assets/profile-hero.jpg"
              alt="胡睿杰个人照片"
              width={720}
              height={960}
              loading="eager"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </figure>
        </div>
      </section>

      {/* Core Directions */}
      <section
        id="approach"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14 sm:py-18"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 id="approach-title" className="text-[28px] font-semibold text-[var(--ink-primary)] mb-7">
            核心方向
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <SpotlightCard as="article" interactive className="flex flex-col gap-3">
              <h3 className="text-[19px] font-semibold text-[var(--ink-primary)]">数据与口径</h3>
              <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                以 Python / R / SQL 整理原始明细并先界定指标口径，覆盖外企德科 900 条运营转化分析、NYC Taxi 380 万行程与 Data Helper 电商案例复核。
              </p>
              <div className="mt-auto pt-3">
                <a href="data-case.html" className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--accent-focal)] no-underline hover:underline">
                  <span>查看数据案例</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard as="article" interactive className="flex flex-col gap-3">
              <h3 className="text-[19px] font-semibold text-[var(--ink-primary)]">工具与交付</h3>
              <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                AI 辅助独立完成 NoticeMe、Data Helper、Weather Helper、MailHelper 四个工具，并将 SE-CGAN 毕业设计部署为云端在线推理服务。
              </p>
              <div className="mt-auto pt-3">
                <a href="works.html" className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--accent-focal)] no-underline hover:underline">
                  <span>查看全部作品</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard as="article" interactive className="flex flex-col gap-3">
              <h3 className="text-[19px] font-semibold text-[var(--ink-primary)]">行业与研究</h3>
              <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                钰泰私募 651 只股票多因子打分、期权策略历史回测与三因子复现；现于深圳和宏战略与投资部实习，岗位职责方向为消费电子产业链与竞品资料整理。
              </p>
              <div className="mt-auto pt-3">
                <a href="experience.html" className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--accent-focal)] no-underline hover:underline">
                  <span>查看实习记录</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Toolbox */}
      <section id="toolbox" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-18">
        <h2 id="toolbox-title" className="text-[28px] font-semibold text-[var(--ink-primary)] mb-7">
          工具栈
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TOOLBOX.map((group) => (
            <SpotlightCard key={group.title} as="article" className="space-y-3.5">
              <h3 className="text-[18px] font-semibold text-[var(--ink-primary)]">{group.title}</h3>
              <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">{group.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {group.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2 py-0.5 font-mono text-[11.5px] text-[var(--ink-secondary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Campus & Life */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]/45 py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <h2 id="bio-outside-title" className="text-[28px] font-semibold text-[var(--ink-primary)]">
                球场与取景框
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                常州大学网球协会社长（独立组织周训 10+ 次、累计 100+ 人次，策划并执裁校级比赛）；华罗庚学院学生会新闻部部长（产出近 50 篇推文，累计阅读 10k+）。
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-[14px] font-medium">
                <a href="life.html" className="inline-flex items-center gap-1 text-[var(--accent-focal)] no-underline hover:underline">
                  <span>摄影与生活</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a href="works.html#wx" className="inline-flex items-center gap-1 text-[var(--ink-primary)] no-underline hover:underline">
                  <span>代表推文</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] aspect-[3/4]">
                <img src="assets/life/life-p1.jpg" alt="手持相机走在林荫小路" width={675} height={900} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] aspect-[3/4]">
                <img src="assets/life/life-p3.jpg" alt="雪场手持相机" width={675} height={900} loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
