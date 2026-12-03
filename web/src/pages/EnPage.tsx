import { ArrowUpRight, Download } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PearlButton } from "@/components/PearlButton";
import { CopyStateButton } from "@/components/CopyStateButton";
import { ServiceAction } from "@/components/ServiceAction";
import { PROFILE } from "@/data/profile";

const TICKS = [
  { id: "about", label: "Overview" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function EnPage() {
  return (
    <SiteShell activePage="en" ticks={TICKS} isEnglish>
      {/* Hero */}
      <section id="about" className="mx-auto max-w-[1160px] px-5 pt-4 pb-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.22fr)_minmax(280px,0.78fr)] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[12.5px] text-[var(--ink-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-live)]" />
              <span>{PROFILE.statusEn}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <h1 id="en-title" className="hero-sheen text-[40px] sm:text-[52px] font-semibold leading-[1.06] tracking-[-0.025em]">
                {PROFILE.displayNameEn}
              </h1>
              <span className="text-[16px] text-[var(--ink-muted)]">{PROFILE.nameZh}</span>
            </div>

            <p className="mt-3.5 text-[20px] sm:text-[23px] font-medium text-[var(--ink-primary)]">
              {PROFILE.roleLineEn}
            </p>

            <p className="mt-3.5 max-w-[58ch] text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              MSc in Artificial Intelligence in Business candidate at City University of Hong Kong (2026–2027). BEng in Computer Science, Changzhou University (GPA 4.1 / 5). IELTS 7.0. Five internships and four AI-assisted independent products.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PearlButton href={PROFILE.resumeEn.href} download={PROFILE.resumeEn.filename} size="md">
                <Download className="h-4 w-4" />
                <span>English CV PDF</span>
              </PearlButton>
              <a
                href={PROFILE.resumeZh.href}
                download={PROFILE.resumeZh.filename}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]"
              >
                <Download className="h-4 w-4" />
                <span>Chinese CV (Latest)</span>
              </a>
              <a
                href="index.html"
                lang="zh-CN"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--accent-focal)] no-underline hover:underline"
              >
                <span>中文完整站</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-3 text-[12px] text-[var(--ink-muted)]">
              Chinese PDF includes the 4 tool projects &amp; IS6335; English PDF is the general edition.
            </p>
          </div>

          <figure className="m-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] max-w-[380px] lg:justify-self-end w-full">
            <img
              src="assets/profile-hero.jpg"
              alt="Portrait of Ruijie Hu"
              width={720}
              height={960}
              loading="eager"
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </figure>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 id="projects-title" className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-[var(--ink-primary)] mb-7">
            Selected Work
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <SpotlightCard as="article" interactive className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between font-mono text-[11.5px]">
                <span className="text-[var(--accent-live)]">● Live Web App</span>
                <span className="text-[var(--ink-muted)]">AI-Assisted · FastAPI · DuckDB</span>
              </div>
              <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">Data Helper</h3>
              <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                Rules-based Excel/CSV preparation workbench with issue sampling, preview-before-apply cleaning, multi-step rollback, DuckDB SQL, and MCP. In a UCI Online Retail II e-commerce preprocessing case (1,067,371 → 805,549 valid-sales rows; 8 → 7 columns), the score shifted 83.4 → 77.5 as both row filter and column projection changed (not directly comparable).
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <ServiceAction serviceKey="DATAHELPER_DEMO_URL" activeLabel="Open App" pendingLabel="Unavailable" variant="pearl" />
                <a href="data-case.html" className="text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline">Case (中文) ›</a>
                <a href="https://github.com/tendernessnick/data-helper" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] no-underline">GitHub ›</a>
              </div>
            </SpotlightCard>

            <SpotlightCard as="article" interactive className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between font-mono text-[11.5px] text-[var(--ink-muted)]">
                <span>Windows Released</span>
                <span>AI-Assisted · Electron · React</span>
              </div>
              <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">NoticeMe</h3>
              <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                Local-first tasks, daily planner, recurring reminders, and diary with atomic JSON backups. Reminder scheduling does not depend on LLMs; optional local AI proposals require preview and confirmation.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <PearlButton href="https://github.com/tendernessnick/noticeme/releases/latest" target="_blank" rel="noopener noreferrer" size="sm">
                  <span>Windows Release</span>
                </PearlButton>
                <a href="https://github.com/tendernessnick/noticeme" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] no-underline">GitHub ›</a>
              </div>
            </SpotlightCard>

            <SpotlightCard as="article" interactive className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between font-mono text-[11.5px]">
                <span className="text-[var(--accent-live)]">● Live PWA</span>
                <span className="text-[var(--ink-muted)]">57 HK Tennis Courts</span>
              </div>
              <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">Weather Helper</h3>
              <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                1/2/3-hour court rain-risk support combining HKO SWIRLS, Open-Meteo, and ERA5 with pre-play snapshots and dual-track station/community verification. Outputs a 0–100 heuristic risk index (not a calibrated probability) and flags insufficient data explicitly.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <ServiceAction serviceKey="WEATHER_APP_URL" activeLabel="Open App" pendingLabel="Unavailable" variant="pearl" />
                <a href="https://github.com/tendernessnick/weather_helper" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] no-underline">GitHub ›</a>
              </div>
            </SpotlightCard>

            <SpotlightCard as="article" interactive className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between font-mono text-[11.5px] text-[var(--ink-muted)]">
                <span>Released</span>
                <span>.NET 8 · WPF / Avalonia</span>
              </div>
              <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">MailHelper</h3>
              <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                Local campus email triage (7 categories, P0–P3), review queue turning manual corrections into sender rules, and due-date syncing from supported Canvas notification templates.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <PearlButton href="https://github.com/tendernessnick/mail_helper/releases/latest" target="_blank" rel="noopener noreferrer" size="sm">
                  <span>Download</span>
                </PearlButton>
                <a href="https://github.com/tendernessnick/mail_helper" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] no-underline">GitHub ›</a>
              </div>
            </SpotlightCard>

            <SpotlightCard id="nyc-taxi" as="article" interactive className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between font-mono text-[11.5px] text-[var(--ink-muted)]">
                <span className="text-[var(--accent-live)]">● Tableau Ready · Nov 2026</span>
                <span>Independent · R, Python &amp; Tableau</span>
              </div>
              <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">NYC Taxi Operations Analysis</h3>
              <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                Cleaned 4,145,257 March 2025 TLC yellow-taxi records into 3,801,542 valid trips ($71.68M gross meter fares across 255 active pickup zones) in R plus 20 selected monthly observations (Mar/Jun/Sep/Dec across 2015–2025), cross-checked in Python and paired with a Tableau dashboard (<code className="text-[12px]">.twbx</code>) and 60s walkthrough. JFK flat-rate trips:{" "}
                <strong className="text-[var(--accent-focal)]">2.73% of valid trips</strong> and{" "}
                <strong className="text-[var(--accent-focal)]">10.12% of gross fare revenue</strong> (<code className="text-[12.5px]">fare_amount</code>, not net profit).
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <PearlButton href="works.html#nyc-taxi" size="sm">
                  <span>Tableau Dashboard &amp; 60s Demo</span>
                </PearlButton>
                <a
                  href="assets/taxi/IS6335_C_dashboard.twbx"
                  download="IS6335_C_dashboard.twbx"
                  className="text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline"
                >
                  Download .twbx ›
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard as="article" interactive className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between font-mono text-[11.5px] text-[var(--ink-muted)]">
                <span>BEng Thesis · 2025</span>
                <span>PyTorch · FastAPI · CloudBase</span>
              </div>
              <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">SE-CGAN Image Dehazing</h3>
              <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                Tiramisu U-Net + 70×70 PatchGAN deployed from PyQt6 desktop demo to a containerized FastAPI inference service (PNG/JPG ≤ 128KB, 256px longest edge). Offline SOTS: PSNR 28.05 dB / SSIM 0.9707.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <PearlButton href="dehaze.html" size="sm">
                  <span>Compare &amp; Specs</span>
                </PearlButton>
                <ServiceAction serviceKey="DEHAZE_DEMO_URL" activeLabel="Live Demo" pendingLabel="Unavailable" variant="link" />
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
        <h2 id="experience-title" className="text-[28px] font-semibold text-[var(--ink-primary)] mb-6">
          Experience
        </h2>
        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {[
            {
              time: "Oct 2026 — Present",
              badge: "Current · Role Scope",
              org: "Shenzhen DNS Industries Co., Ltd.",
              role: "Strategy Intern · Strategy & Investment Dept",
              desc: "Role scope: consumer-electronics industry tracking, competitor benchmarking, market-size data compilation, and strategy briefing materials.",
            },
            {
              time: "Sep — Dec 2025",
              org: "FESCO Adecco Shanghai",
              role: "Business Data Analysis Intern",
              desc: "~900 recruiting-operation records funnel analysis; 257 interviews (90 second-round) & 220-candidate tracker; batch CV-archiving toolchain.",
            },
            {
              time: "Jun — Aug 2025",
              org: "Hainan Yutai Private Fund",
              role: "Investment Manager's Assistant (Intern)",
              desc: "651-stock factor ranking, 2020–2025 index-option pandas backtest pipeline (incl. CSI 300 Covered Call), and Fama–French 3-factor replication (historical research backtests).",
            },
            {
              time: "Dec 2024 — Jan 2025 · Jan — Feb 2024",
              org: "Ruixin IT · Jindian Software",
              role: "Embedded & Software Dev Intern",
              desc: "ARM board test setup, debugging & technical documentation; government-platform app feature updates, API & black-box testing.",
            },
          ].map((row) => (
            <div key={row.org} className="grid grid-cols-1 gap-3 py-5 md:grid-cols-[190px_minmax(0,0.9fr)_minmax(0,1.3fr)] md:items-baseline md:gap-6">
              <div className="font-mono text-[12.5px] text-[var(--ink-muted)]">
                <div>{row.time}</div>
                {row.badge && (
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[var(--accent-live)]">
                    ● {row.badge}
                  </span>
                )}
              </div>
              <div>
                <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">{row.org}</div>
                <div className="text-[13px] text-[var(--ink-secondary)]">{row.role}</div>
              </div>
              <p className="text-[14px] leading-relaxed text-[var(--ink-secondary)]">{row.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Toolkit */}
      <section id="education" className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 id="education-title" className="text-[28px] font-semibold text-[var(--ink-primary)] mb-6">
            Education &amp; Toolkit
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <SpotlightCard>
              <div className="font-mono text-[12px] text-[var(--ink-muted)]">2026.09 — 2027.06</div>
              <h3 className="mt-1.5 text-[18px] font-semibold text-[var(--ink-primary)]">City University of Hong Kong</h3>
              <p className="mt-2 text-[14px] text-[var(--ink-secondary)]">MSc in Artificial Intelligence in Business.</p>
            </SpotlightCard>
            <SpotlightCard>
              <div className="font-mono text-[12px] text-[var(--ink-muted)]">2021.10 — 2025.06</div>
              <h3 className="mt-1.5 text-[18px] font-semibold text-[var(--ink-primary)]">Changzhou University</h3>
              <p className="mt-2 text-[14px] text-[var(--ink-secondary)]">BEng in Computer Science and Technology, Hua Luogeng College · GPA 4.1 / 5.</p>
            </SpotlightCard>
            <SpotlightCard>
              <div className="font-mono text-[12px] text-[var(--ink-muted)]">Skills &amp; Beyond</div>
              <h3 className="mt-1.5 text-[18px] font-semibold text-[var(--ink-primary)]">Toolkit</h3>
              <p className="mt-2 text-[14px] text-[var(--ink-secondary)]">Python, R, SQL, Tableau, Power BI, Excel, FastAPI, MCP. IELTS 7.0, CDA Level I. Tennis, photography, video editing.</p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
        <SpotlightCard className="space-y-5">
          <h2 id="contact-title" className="text-[26px] font-semibold text-[var(--ink-primary)]">Contact</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 font-mono text-[13.5px]">
            <div>
              <div className="text-[11.5px] text-[var(--ink-muted)]">Email</div>
              <a href={`mailto:${PROFILE.email}`} className="text-[var(--ink-primary)] hover:text-[var(--accent-focal)]">{PROFILE.email}</a>
            </div>
            <div>
              <div className="text-[11.5px] text-[var(--ink-muted)]">Phone</div>
              <a href={`tel:${PROFILE.phoneIntl.replace(/\s+/g, "")}`} className="text-[var(--ink-primary)] hover:text-[var(--accent-focal)]">{PROFILE.phoneIntl}</a>
            </div>
            <div>
              <div className="text-[11.5px] text-[var(--ink-muted)]">WeChat</div>
              <span className="text-[var(--ink-primary)]">{PROFILE.wechat}</span>
            </div>
            <div>
              <div className="text-[11.5px] text-[var(--ink-muted)]">GitHub</div>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-[var(--ink-primary)] hover:text-[var(--accent-focal)]">{PROFILE.githubHandle}</a>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <CopyStateButton value={PROFILE.email} label="Email" idleText="Copy Email" copiedText="Copied" variant="pearl" />
            <a href={PROFILE.resumeEn.href} download={PROFILE.resumeEn.filename} className="inline-flex h-9 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]">
              English CV
            </a>
            <a href={PROFILE.resumeZh.href} download={PROFILE.resumeZh.filename} className="inline-flex h-9 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 text-[13px] font-medium text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]">
              Chinese CV
            </a>
            <a href="cv.html" className="text-[13.5px] font-medium text-[var(--accent-focal)] no-underline hover:underline">
              Online CV (中文) ›
            </a>
          </div>
        </SpotlightCard>
      </section>
    </SiteShell>
  );
}
