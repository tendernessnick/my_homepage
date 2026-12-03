import { ArrowUpRight, Download, Mail, MessageSquare, Phone } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PearlButton } from "@/components/PearlButton";
import { CopyStateButton } from "@/components/CopyStateButton";
import { PROFILE } from "@/data/profile";

export function ContactPage() {
  return (
    <SiteShell
      activePage="contact"
      prevPage={{ label: "生活与摄影", href: "life.html" }}
      nextPage={{ label: "首页", href: "index.html" }}
    >
      {/* Hero */}
      <section className="mx-auto max-w-[1160px] px-5 pt-4 pb-8 sm:px-8">
        <h1 className="text-[36px] sm:text-[46px] font-semibold tracking-tight text-[var(--ink-primary)]">
          联系胡睿杰
        </h1>
        <p className="mt-2.5 max-w-[56ch] text-[15.5px] text-[var(--ink-secondary)]">
          业务 / 战略 / 商业 / 数据分析岗位机会、AI 产品交流，或约球与摄影。
        </p>
      </section>

      {/* 3 Contact Cards */}
      <section className="mx-auto max-w-[1160px] px-5 pb-14 sm:px-8" aria-labelledby="reach-email-title">
        <h2 id="reach-email-title" className="sr-only">
          联系方式
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <SpotlightCard as="article" interactive className="flex flex-col gap-4">
            <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
              <Mail className="h-4 w-4 text-[var(--accent-focal)]" />
              <span>邮箱</span>
            </div>
            <div className="font-mono text-[18px] sm:text-[19px] font-semibold break-all text-[var(--ink-primary)]">
              {PROFILE.email}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
              <PearlButton href={`mailto:${PROFILE.email}`} size="sm">
                <span>发邮件</span>
              </PearlButton>
              <CopyStateButton value={PROFILE.email} label="邮箱" idleText="复制邮箱" />
            </div>
          </SpotlightCard>

          <SpotlightCard as="article" interactive className="flex flex-col gap-4">
            <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
              <Phone className="h-4 w-4 text-[var(--accent-live)]" />
              <span>电话</span>
            </div>
            <div className="font-mono text-[18px] sm:text-[19px] font-semibold font-tabular text-[var(--ink-primary)]">
              {PROFILE.phone}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
              <PearlButton href={`tel:${PROFILE.phone}`} size="sm">
                <span>拨打</span>
              </PearlButton>
              <CopyStateButton value={PROFILE.phone} label="手机号" idleText="复制号码" />
            </div>
          </SpotlightCard>

          <SpotlightCard as="article" interactive className="flex flex-col gap-4">
            <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--ink-muted)]">
              <MessageSquare className="h-4 w-4 text-[var(--accent-link)]" />
              <span>微信</span>
            </div>
            <div className="font-mono text-[18px] sm:text-[19px] font-semibold break-all text-[var(--ink-primary)]">
              {PROFILE.wechat}
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
              <CopyStateButton
                value={PROFILE.wechat}
                label="微信号"
                idleText="复制微信号"
                copiedText="已复制微信"
                variant="pearl"
              />
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Resources */}
      <section
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14"
        aria-labelledby="reach-resource-title"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 id="reach-resource-title" className="text-[26px] font-semibold text-[var(--ink-primary)] mb-6">
            简历与主页入口
          </h2>
          <span id="reach-topic-title" className="sr-only">
            交流方向
          </span>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SpotlightCard className="flex flex-col gap-2">
              <h3 className="text-[16.5px] font-semibold text-[var(--ink-primary)]">中文简历 PDF</h3>
              <p className="text-[13px] text-[var(--ink-muted)]">{PROFILE.resumeZh.note}</p>
              <div className="mt-auto pt-3">
                <PearlButton href={PROFILE.resumeZh.href} download={PROFILE.resumeZh.filename} size="sm">
                  <Download className="h-3.5 w-3.5" />
                  <span>下载 PDF</span>
                </PearlButton>
              </div>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col gap-2">
              <h3 className="text-[16.5px] font-semibold text-[var(--ink-primary)]">English CV PDF</h3>
              <p className="text-[13px] text-[var(--ink-muted)]">{PROFILE.resumeEn.note}</p>
              <div className="mt-auto pt-3">
                <a
                  href={PROFILE.resumeEn.href}
                  download={PROFILE.resumeEn.filename}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>下载英文版</span>
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col gap-2">
              <h3 className="text-[16.5px] font-semibold text-[var(--ink-primary)]">GitHub</h3>
              <p className="font-mono text-[13px] text-[var(--ink-muted)]">{PROFILE.githubHandle}</p>
              <div className="mt-auto pt-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--accent-focal)] no-underline hover:underline"
                >
                  <span>打开仓库</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col gap-2">
              <h3 className="text-[16.5px] font-semibold text-[var(--ink-primary)]">在线履历与作品</h3>
              <p className="text-[13px] text-[var(--ink-muted)]">简历 · 经历 · 作品 · 去雾</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-3 text-[13.5px] font-medium">
                <a href="cv.html" className="text-[var(--ink-primary)] hover:text-[var(--accent-focal)] no-underline">简历 ›</a>
                <a href="works.html" className="text-[var(--ink-primary)] hover:text-[var(--accent-focal)] no-underline">作品 ›</a>
                <a href="dehaze.html" className="text-[var(--ink-primary)] hover:text-[var(--accent-focal)] no-underline">去雾 ›</a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
