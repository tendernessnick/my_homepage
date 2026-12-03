import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { CopyStateButton } from "@/components/CopyStateButton";
import { DATA_CASE } from "@/data/dataCase";
import { cn } from "@/lib/cn";

const TICKS = [
  { id: "what-changed", label: "体检对比" },
  { id: "sales-definition", label: "SQL 口径" },
  { id: "projection", label: "字段投影" },
  { id: "interpretation", label: "判重判断" },
  { id: "sources", label: "来源局限" },
];

export function DataCasePage() {
  const [simMode, setSimMode] = useState<"raw" | "projected">("raw");
  const isProjected = simMode === "projected";

  return (
    <SiteShell
      activePage="data-case"
      ticks={TICKS}
      prevPage={{ label: "Data Helper", href: "works.html#data-helper" }}
      nextPage={{ label: "SE-CGAN 去雾", href: "dehaze.html" }}
    >
      {/* Header */}
      <section className="mx-auto max-w-[860px] px-5 pt-4 pb-8 sm:px-8">
        <h1 id="case-title" className="text-[34px] sm:text-[44px] font-semibold leading-tight tracking-tight text-[var(--ink-primary)]">
          清洗后，体检分数为什么降低了？
        </h1>
        <p className="mt-2.5 font-mono text-[12.5px] text-[var(--ink-muted)]">
          Data Helper · UCI Online Retail II · 核对日期 {DATA_CASE.checkedAt}
        </p>
        <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink-secondary)]">
          缺失单元格由 <strong className="font-mono text-[var(--ink-primary)]">247,389</strong> 降为{" "}
          <strong className="font-mono text-[var(--accent-live)]">0</strong>、问题项由 15 减至 11，规则评分却从{" "}
          <strong className="font-mono text-[var(--ink-primary)]">83.4</strong> 降至{" "}
          <strong className="font-mono text-[var(--accent-focal)]">77.5</strong>。
        </p>

        <div className="mt-5 flex flex-wrap gap-3 text-[13.5px] font-medium">
          <a href="#what-changed" className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline">体检对比 ›</a>
          <a href="#sales-definition" className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline">SQL 口径 ›</a>
          <a href="#projection" className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline">字段投影 ›</a>
          <a href="#sources" className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline">来源与局限 ›</a>
        </div>
      </section>

      {/* What Changed Table + Duplicate Bar */}
      <section id="what-changed" className="mx-auto max-w-[860px] px-5 pb-14 sm:px-8 space-y-6">
        <h2 id="change-title" className="text-[24px] font-semibold text-[var(--ink-primary)]">
          两次体检聚合结果
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-left text-[13.5px]">
            <caption id="score-caption" className="sr-only">
              原始与筛选后数据集体检结果对比
            </caption>
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] font-mono text-[12px] text-[var(--ink-muted)]">
                <th className="px-4 py-3 font-medium">指标</th>
                <th className="px-4 py-3 text-right font-medium">原始数据集（8 列）</th>
                <th className="px-4 py-3 text-right font-medium">筛选后数据集（7 列）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              <tr>
                <td className="px-4 py-3 text-[var(--ink-secondary)]">明细行数（非订单数）</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">1,067,371</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">805,549</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[var(--ink-secondary)]">字段数</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">8</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">7</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-[var(--ink-primary)]">规则评分 / 100</td>
                <td className="px-4 py-3 text-right font-mono font-semibold font-tabular">83.4</td>
                <td className="px-4 py-3 text-right font-mono font-semibold font-tabular text-[var(--accent-focal)]">77.5</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[var(--ink-secondary)]">问题项数</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">15</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">11</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[var(--ink-secondary)]">缺失单元格</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">247,389</td>
                <td className="px-4 py-3 text-right font-mono font-semibold font-tabular text-[var(--accent-live)]">0</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[var(--ink-secondary)]">完全重复行（按当前全列判重）</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">34,335</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">314,891</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[var(--ink-secondary)]">完全重复行占比</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">3.22%</td>
                <td className="px-4 py-3 text-right font-mono font-semibold font-tabular text-[var(--accent-focal)]">39.09%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[var(--ink-secondary)]">重复项存储扣分（含舍入）</td>
                <td className="px-4 py-3 text-right font-mono font-tabular">1.6</td>
                <td className="px-4 py-3 text-right font-mono font-semibold font-tabular text-[var(--accent-focal)]">15</td>
              </tr>
            </tbody>
          </table>
        </div>

        <SpotlightCard>
          <h3 id="duplicate-chart-title" className="text-[16px] font-semibold text-[var(--ink-primary)]">
            完全重复行占比（0–100% 同尺度）
          </h3>
          <div className="mt-4 space-y-4">
            <div>
              <div className="flex justify-between text-[13px] text-[var(--ink-secondary)]">
                <span>原始（1,067,371 行 · 8 列）</span>
                <span className="font-mono font-tabular">3.22%</span>
              </div>
              <div className="mt-1.5 h-2.5 rounded-full bg-[var(--bg-raised)] overflow-hidden">
                <div className="h-full rounded-full bg-[var(--ink-secondary)]" style={{ width: "3.22%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[13px] text-[var(--ink-secondary)]">
                <span>筛选后（805,549 行 · 7 列）</span>
                <span className="font-mono font-semibold font-tabular text-[var(--accent-focal)]">39.09%</span>
              </div>
              <div className="mt-1.5 h-2.5 rounded-full bg-[var(--bg-raised)] overflow-hidden">
                <div className="h-full rounded-full bg-[var(--accent-focal)]" style={{ width: "39.09%" }} />
              </div>
            </div>
          </div>
          <p id="duplicate-chart-note" className="mt-4 text-[12.5px] text-[var(--ink-muted)]">
            分母（行数）与判重列集合同时改变；仅反映规则引擎输出，不代表重复交易增加。
          </p>
        </SpotlightCard>
      </section>

      {/* SQL Definition */}
      <section id="sales-definition" className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14">
        <div className="mx-auto max-w-[860px] px-5 sm:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="definition-title" className="text-[24px] font-semibold text-[var(--ink-primary)]">
              业务口径与 DuckDB SQL
            </h2>
            <CopyStateButton value={DATA_CASE.sql} label="SQL" idleText="复制 SQL" copiedText="已复制 SQL" />
          </div>
          <p className="text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
            筛选条件服务于本案例定义的“有效销售明细”（非通用清洗标准，退货分析仍需保留取消单），未执行 <code className="text-[13px]">DISTINCT</code> 或 <code className="text-[13px]">drop_duplicates</code>。
          </p>
          <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0d0e11] p-5 font-mono text-[13px] leading-[1.7] text-[#e5e7eb]">
            <code>{DATA_CASE.sql}</code>
          </pre>
        </div>
      </section>

      {/* Schema Projection + Fictional Interactive Simulator */}
      <section id="projection" className="mx-auto max-w-[860px] px-5 py-14 sm:px-8 space-y-6">
        <div>
          <h2 id="projection-title" className="text-[24px] font-semibold text-[var(--ink-primary)]">
            字段投影导致判重集合改变
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
            输出移除 <code className="text-[13px]">StockCode</code> 与 <code className="text-[13px]">Description</code> 并派生 <code className="text-[13px]">Amount</code>（8 列变为 7 列）。原本由商品字段区分的不同明细，投影后可能在全部输出列上完全一致；重复扣分随之由 1.6 升至 15，拉低总分。
          </p>
        </div>

        <SpotlightCard>
          <h3 id="field-map-title" className="font-mono text-[13px] font-medium text-[var(--ink-secondary)]">
            字段映射 · 8 列 → 7 列
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {DATA_CASE.columns.map((col) => (
              <span
                key={col.name}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-[12px]",
                  col.status === "removed"
                    ? "border-[var(--accent-focal)]/40 bg-[var(--accent-focal-soft)] text-[var(--accent-focal)] line-through"
                    : col.status === "added"
                      ? "border-[var(--accent-live)]/40 bg-[var(--accent-live-soft)] text-[var(--accent-live)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--ink-primary)]"
                )}
              >
                {col.name}
              </span>
            ))}
          </div>
        </SpotlightCard>

        {/* Interactive Fictional 2-Row Simulator */}
        <SpotlightCard id="projection-sim">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[var(--accent-focal)]">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                机制示意 · 虚构两行数据
              </span>
              <h3 id="projection-demo-title" className="mt-1 text-[18px] font-semibold text-[var(--ink-primary)]">
                字段投影对照模拟器
              </h3>
            </div>

            <div role="group" aria-label="字段投影模式" className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-0.5">
              {(
                [
                  { id: "raw", label: "含商品字段 (6 列)" },
                  { id: "projected", label: "移除商品字段 (4 列)" },
                ] as const
              ).map((btn) => {
                const active = simMode === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSimMode(btn.id)}
                    className={cn(
                      "relative rounded-md px-3 py-1.5 text-[12.5px] font-medium cursor-pointer transition-colors",
                      active ? "text-[var(--ink-primary)]" : "text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="case-sim-pill"
                        className="absolute inset-0 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{btn.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p id="projection-demo-note" className="mt-2 text-[12.5px] text-[var(--ink-muted)]">
            示例订单 DEMO-01（虚拟两行演示，独立于真实体检统计）。
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] font-mono text-[11.5px] text-[var(--ink-muted)]">
                  <th className="px-3.5 py-2.5">订单</th>
                  {!isProjected && <th className="px-3.5 py-2.5">商品码</th>}
                  {!isProjected && <th className="px-3.5 py-2.5">商品说明</th>}
                  <th className="px-3.5 py-2.5 text-right">数量</th>
                  <th className="px-3.5 py-2.5 text-right">单价</th>
                  <th className="px-3.5 py-2.5 text-right">金额</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {[
                  { code: "A", desc: "虚构商品 A" },
                  { code: "B", desc: "虚构商品 B" },
                ].map((row) => (
                  <tr
                    key={row.code}
                    className={cn(isProjected && "bg-[var(--accent-focal-soft)]")}
                  >
                    <td className="px-3.5 py-2.5 font-mono">DEMO-01</td>
                    {!isProjected && <td className="px-3.5 py-2.5 font-mono font-semibold">{row.code}</td>}
                    {!isProjected && <td className="px-3.5 py-2.5">{row.desc}</td>}
                    <td className="px-3.5 py-2.5 text-right font-mono font-tabular">2</td>
                    <td className="px-3.5 py-2.5 text-right font-mono font-tabular">10.00</td>
                    <td className="px-3.5 py-2.5 text-right font-mono font-tabular">20.00</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p
            id="sim-verdict"
            aria-live="polite"
            className={cn(
              "mt-3.5 rounded-xl border px-3.5 py-2.5 text-[13px]",
              isProjected
                ? "border-[var(--accent-focal)]/40 bg-[var(--accent-focal-soft)] text-[var(--accent-focal)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--ink-secondary)]"
            )}
          >
            {isProjected
              ? "移除商品字段后（4 列）：仍为 2 行 · 引擎判为 1 条完全重复行。"
              : "完整 6 列：2 行 · 0 条完全重复行（商品码不同）。"}
          </p>
        </SpotlightCard>
      </section>

      {/* Interpretation */}
      <section id="interpretation" className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14">
        <div className="mx-auto max-w-[860px] px-5 sm:px-8">
          <h2 id="interpretation-title" className="text-[24px] font-semibold text-[var(--ink-primary)]">
            先解释口径，再决定是否去重
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SpotlightCard>
              <h3 className="text-[15.5px] font-semibold text-[var(--ink-primary)]">分析粒度</h3>
              <p className="mt-1.5 text-[13.5px] text-[var(--ink-secondary)]">
                明确一行代表订单、商品明细还是客户。
              </p>
            </SpotlightCard>
            <SpotlightCard>
              <h3 className="text-[15.5px] font-semibold text-[var(--ink-primary)]">判重字段</h3>
              <p className="mt-1.5 text-[13.5px] text-[var(--ink-secondary)]">
                回到原始商品字段确认当前列是否足以区分明细。
              </p>
            </SpotlightCard>
            <SpotlightCard>
              <h3 className="text-[15.5px] font-semibold text-[var(--ink-primary)]">记录核实</h3>
              <p className="mt-1.5 text-[13.5px] text-[var(--ink-secondary)]">
                仅聚合值不足以断言 314,891 行全部应留或应删，须查记录层证据。
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Sources & Limits */}
      <section id="sources" className="mx-auto max-w-[860px] px-5 py-14 sm:px-8 space-y-5">
        <h2 id="sources-title" className="text-[24px] font-semibold text-[var(--ink-primary)]">
          来源、署名与局限
        </h2>
        <ul className="space-y-2.5 text-[14px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
          <li>前后缺失、重复数与总分对应不同行列集合，不证明整体质量提升或退步。</li>
          <li>公开仓库保存的计算结果（未在本轮重跑），非性能测试，不声明提效或商业收益；存储扣分项有舍入。</li>
          <li>
            <strong>数据集署名：</strong>Chen, D. (2012). <em>Online Retail II</em> [Dataset]. UCI Machine Learning Repository. DOI:{" "}
            <a href="https://doi.org/10.24432/C5CG6D" target="_blank" rel="noopener noreferrer" className="text-[var(--accent-link)] underline">
              10.24432/C5CG6D
            </a>{" "}
            （2009-12-01 / 2011-12-09），依据{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="text-[var(--accent-link)] underline">
              CC BY 4.0
            </a>{" "}
            提供。
          </li>
        </ul>
        <div className="flex flex-wrap gap-3 pt-2">
          {DATA_CASE.sources.map((src) => (
            <a
              key={src.href}
              href={src.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-[13px] text-[var(--ink-secondary)] no-underline hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <span>{src.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
