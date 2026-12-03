import { ArrowUpRight, Download, Printer } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PearlButton } from "@/components/PearlButton";
import { EDUCATION, HONORS_CV, PROFILE, SKILLS_CV } from "@/data/profile";
import { CAMPUS_ROLES, INTERNSHIPS } from "@/data/experience";

const TOC = [
  { id: "resume-intent", label: "求职意向" },
  { id: "education", label: "教育背景" },
  { id: "internships", label: "实习经历 (5)" },
  { id: "projects", label: "项目经历 (7)" },
  { id: "campus", label: "校园经历 (2)" },
  { id: "skills", label: "技能与证书" },
  { id: "honors", label: "荣誉" },
];

export function CvPage() {
  return (
    <SiteShell
      activePage="cv"
      prevPage={{ label: "作品", href: "works.html" }}
      nextPage={{ label: "摄影与生活", href: "life.html" }}
    >
      {/* Header */}
      <section className="mx-auto max-w-[1160px] px-5 pt-4 pb-8 sm:px-8">
        <h1 className="text-[34px] sm:text-[44px] font-semibold tracking-tight text-[var(--ink-primary)]">
          胡睿杰 · 在线简历
        </h1>
        <p className="mt-2.5 text-[15.5px] text-[var(--ink-secondary)]">
          男 · 香港城市大学商业人工智能硕士在读 · 常州大学计科本科（GPA 4.1/5）
        </p>
        <p className="mt-2 font-mono text-[13px] text-[var(--ink-muted)]">
          <a href={`mailto:${PROFILE.email}`} className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]">
            {PROFILE.email}
          </a>{" "}
          ·{" "}
          <a href={`tel:${PROFILE.phone}`} className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]">
            {PROFILE.phone}
          </a>{" "}
          · 微信 {PROFILE.wechat}
        </p>

        <div className="no-print mt-5 flex flex-wrap items-center gap-3">
          <PearlButton href={PROFILE.resumeZh.href} download={PROFILE.resumeZh.filename} size="md">
            <Download className="h-4 w-4" />
            <span>下载中文简历 PDF</span>
          </PearlButton>
          <a
            href={PROFILE.resumeEn.href}
            download={PROFILE.resumeEn.filename}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]"
          >
            <Download className="h-4 w-4" />
            <span>English CV PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 text-[14px] font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>打印 / 存为 A4 PDF</span>
          </button>
        </div>
        <p className="no-print mt-2.5 text-[12px] text-[var(--ink-muted)]">
          中文 PDF 含 4 个工具与 IS6335 更新；英文 PDF 为原通用版。打印时自动切换为白底清晰排版。
        </p>
      </section>

      {/* Main Sheet + Sticky TOC */}
      <section className="mx-auto max-w-[1160px] px-5 pb-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:items-start">
          <aside className="no-print hidden lg:block sticky top-24" aria-label="简历目录">
            <ul className="space-y-1 border-l border-[var(--border-subtle)] pl-3">
              {TOC.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13.5px] text-[var(--ink-muted)] no-underline transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]"
                  >
                    <span className="font-mono text-[11px] opacity-60">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10 space-y-10">
            {/* Intent */}
            <section id="resume-intent" className="border-b border-[var(--border-subtle)] pb-8">
              <h2 className="text-[19px] font-semibold text-[var(--ink-primary)]">求职意向</h2>
              <p className="mt-2.5 text-[15px] font-medium text-[var(--ink-primary)]">
                业务分析 · 战略研究 · 商业分析 · 数据分析 · 商业 AI 落地
              </p>
            </section>

            {/* Education */}
            <section id="education" className="border-b border-[var(--border-subtle)] pb-8 space-y-5">
              <h2 className="text-[19px] font-semibold text-[var(--ink-primary)]">教育背景</h2>
              {EDUCATION.map((edu) => (
                <div key={edu.school} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                      {edu.school}｜{edu.degree}
                    </div>
                    <span className="font-mono text-[12.5px] text-[var(--ink-muted)] font-tabular">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                    {edu.courses}
                  </p>
                </div>
              ))}
            </section>

            {/* Internships */}
            <section id="internships" className="border-b border-[var(--border-subtle)] pb-8 space-y-6">
              <h2 className="text-[19px] font-semibold text-[var(--ink-primary)]">实习经历</h2>
              {INTERNSHIPS.map((exp) => (
                <div key={exp.id} className="space-y-2 border-t border-[var(--border-subtle)] pt-5 first:border-t-0 first:pt-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                      {exp.org}｜{exp.role}
                      {exp.isCurrent && (
                        <span className="ml-2 font-mono text-[11.5px] text-[var(--accent-live)]">
                          （在岗 · 职责方向）
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[12.5px] text-[var(--ink-muted)] font-tabular">
                      {exp.city} · {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Projects */}
            <section id="projects" className="border-b border-[var(--border-subtle)] pb-8 space-y-6">
              <h2 className="text-[19px] font-semibold text-[var(--ink-primary)]">项目经历</h2>

              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                    纽约出租车运营分析与数据可视化｜CityU IS6335 · 独立完成 · AI 辅助
                  </div>
                  <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">2026.11</span>
                </div>
                <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                  <li>
                    R 清洗 2025 年 3 月 4,145,257 条黄车行程至 3,801,542 条有效记录；构建 5 代表年份各 4 个月共 20 个月度观测（非连续、非全年），ggplot2 / sf / igraph 分析时段、区域、OD 客流与机场业务，Python 复核指标。
                  </li>
                  <li>
                    JFK 固定价单占 2.73% 有效行程、贡献 10.12% 票面毛收入（分母 <code className="text-[12.5px]">fare_amount</code>，非净利润）；已建成 Tableau 交互看板（Dashboard-Main，含 255 街区票面地图、7×24 热图联动与 60s 演示）。
                  </li>
                </ul>
                <div className="no-print flex flex-wrap items-center gap-3 pt-1">
                  <a href="works.html#nyc-taxi" className="inline-flex items-center gap-1 text-[13px] text-[var(--accent-focal)] no-underline hover:underline">
                    <span>Tableau 看板与 60s 演示</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="assets/taxi/IS6335_C_dashboard.twbx"
                    download="IS6335_C_dashboard.twbx"
                    className="inline-flex items-center gap-1 text-[13px] text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>下载 .twbx 工作簿</span>
                  </a>
                </div>
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                    NoticeMe · 待办、提醒与日记｜独立开发 · AI 辅助 · Windows 版已发布
                  </div>
                  <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">2026.11</span>
                </div>
                <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                  <li>整合任务清单、今日计划、重复提醒与日记，本机存储（JSON 原子写入 + 7 份备份）；置顶卡片、延后与循环提醒调度不依赖模型。</li>
                  <li>规则式自然语言快速记任务；可选本地 AI 拆解待办与生成周回顾，提议预览确认后保存。</li>
                </ul>
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                    Data Helper · 数据分析小助手｜独立开发 · AI 辅助 · 已上线
                  </div>
                  <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">2026.09</span>
                </div>
                <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                  <li>Excel/CSV 体检、问题样本与修复入口、清洗先预览后确认、多步撤销回溯与 DuckDB SQL 导出。</li>
                  <li>UCI Online Retail II 1,067,371 行按有效销售业务口径筛选至 805,549 行（8→7 列，评分 83.4→77.5），完整记录口径与复检。</li>
                </ul>
                <div className="no-print pt-1">
                  <a href="data-case.html" className="inline-flex items-center gap-1 text-[13px] text-[var(--accent-focal)] no-underline hover:underline">
                    <span>数据案例</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                    Weather Helper · 香港网球天气助手｜独立开发 · AI 辅助 · 已上线
                  </div>
                  <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">2026.09</span>
                </div>
                <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                  <li>覆盖香港 57 公共网球场，按开打时间与 1/2/3h 场次输出 0–100 启发式降雨风险指数（非已验证降雨概率）、雨图与提醒。</li>
                  <li>事前预报快照与测站实测、球友上报双轨验证；数据不足明确提示“无法判断”。</li>
                </ul>
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                    MailHelper · 校园邮件管家｜独立开发 · AI 辅助 · 已发布
                  </div>
                  <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">2026.10</span>
                </div>
                <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                  <li>校园邮件七类 / P0–P3 分级与待确认纠错沉淀同发件人规则；从已有 Canvas 模板化通知合并并同步截止事项。</li>
                </ul>
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                    SE-CGAN 单幅图像去雾｜毕业设计 · 在线可体验
                  </div>
                  <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">2025</span>
                </div>
                <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                  <li>Tiramisu U-Net + 70×70 PatchGAN（L1 + VGG + 对抗损失），SOTS 离线 PSNR 28.05 dB / SSIM 0.9707；PyQt6 → FastAPI → Docker → CloudBase 独立演示（≤128KB，256px 最长边）。</li>
                </ul>
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                    基于 VR 的青少年记忆研究｜大学生创新创业训练项目（团队参与）
                  </div>
                  <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">2023.05 — 2024.05</span>
                </div>
                <p className="text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                  参与 Unity VR 记忆实验，负责 N-Back 任务实施、脑电数据收集与 Python 数据清洗整理。
                </p>
              </div>
            </section>

            {/* Campus */}
            <section id="campus" className="border-b border-[var(--border-subtle)] pb-8 space-y-5">
              <h2 className="text-[19px] font-semibold text-[var(--ink-primary)]">校园经历</h2>
              {CAMPUS_ROLES.map((c) => (
                <div key={c.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[15.5px] font-semibold text-[var(--ink-primary)]">
                      {c.org}｜{c.role}
                    </span>
                    <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">{c.period}</span>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">{c.desc}</p>
                </div>
              ))}
            </section>

            {/* Skills */}
            <section id="skills" className="border-b border-[var(--border-subtle)] pb-8 space-y-3">
              <h2 className="text-[19px] font-semibold text-[var(--ink-primary)]">技能与证书</h2>
              <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                {SKILLS_CV.map((s) => (
                  <li key={s.label}>
                    <strong className="text-[var(--ink-primary)]">{s.label}：</strong>
                    {s.detail}
                  </li>
                ))}
              </ul>
              <div className="no-print pt-1">
                <a href="works.html#certs" className="inline-flex items-center gap-1 text-[13px] text-[var(--accent-focal)] no-underline hover:underline">
                  <span>查看 12 张证书原件</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </section>

            {/* Honors */}
            <section id="honors" className="space-y-3">
              <h2 className="text-[19px] font-semibold text-[var(--ink-primary)]">荣誉</h2>
              <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
                {HONORS_CV.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <span id="approach" className="sr-only" />
            </section>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
