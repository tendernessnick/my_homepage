import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { DATA_CASE } from "@/data/dataCase";
import { cn } from "@/lib/cn";

/**
 * Interactive Sandbox 1: Data Helper UCI Online Retail II Score Inversion Explorer.
 * Lets visitors toggle between raw 8-column state and valid-sales 7-column projection
 * to experience why quality score shifted 83.4 → 77.5 as duplicate rows rose to 39.09%.
 */
export function DataHelperSandbox() {
  const [mode, setMode] = useState<"raw" | "projected">("raw");
  const isProjected = mode === "projected";
  const current = isProjected ? DATA_CASE.after : DATA_CASE.before;

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <span className="font-mono text-[11.5px] text-[var(--ink-muted)]">
          交互试玩 · UCI Online Retail II 真实聚合对比
        </span>
        <div
          role="group"
          aria-label="切换体检口径"
          className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
        >
          {(
            [
              { id: "raw", label: "原始 8 列" },
              { id: "projected", label: "有效销售 7 列" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(tab.id)}
                className={cn(
                  "relative rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer",
                  active ? "text-[var(--ink-primary)]" : "text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="data-sandbox-pill"
                    className="absolute inset-0 rounded-md bg-[var(--bg-raised)] border border-[var(--border-strong)]"
                    transition={{ type: "spring", stiffness: 440, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live aggregate counters */}
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
          <div className="font-mono text-[11px] text-[var(--ink-muted)]">规则评分</div>
          <div
            className={cn(
              "mt-0.5 font-mono text-[20px] font-semibold font-tabular transition-colors",
              isProjected ? "text-[var(--accent-focal)]" : "text-[var(--ink-primary)]"
            )}
          >
            {current.qualityScore.toFixed(1)}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
          <div className="font-mono text-[11px] text-[var(--ink-muted)]">缺失单元格</div>
          <div
            className={cn(
              "mt-0.5 font-mono text-[20px] font-semibold font-tabular transition-colors",
              isProjected ? "text-[var(--accent-live)]" : "text-[var(--ink-primary)]"
            )}
          >
            {current.missingCells.toLocaleString()}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
          <div className="font-mono text-[11px] text-[var(--ink-muted)]">全列重复率</div>
          <div
            className={cn(
              "mt-0.5 font-mono text-[20px] font-semibold font-tabular transition-colors",
              isProjected ? "text-[var(--accent-focal)]" : "text-[var(--ink-primary)]"
            )}
          >
            {current.duplicatePct}%
          </div>
        </div>
      </div>

      {/* Duplicate bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)]">
          <span>
            {current.rows.toLocaleString()} 行 · {current.columnCount} 列
          </span>
          <span>
            重复行 {current.duplicateRows.toLocaleString()}（扣分 {current.duplicatePenalty}）
          </span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-raised)]">
          <motion.div
            className="h-full rounded-full"
            animate={{
              width: `${current.duplicatePct}%`,
              backgroundColor: isProjected ? "var(--accent-focal)" : "var(--ink-secondary)",
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Schema chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {DATA_CASE.columns.map((col) => {
          const struck = isProjected && col.status === "removed";
          const added = isProjected && col.status === "added";
          if (!isProjected && col.status === "added") return null;
          return (
            <span
              key={col.name}
              className={cn(
                "rounded-md border px-2 py-0.5 font-mono text-[11px] transition-all",
                struck
                  ? "border-[var(--accent-focal)]/35 bg-[var(--accent-focal-soft)] text-[var(--accent-focal)] line-through opacity-80"
                  : added
                    ? "border-[var(--accent-live)]/35 bg-[var(--accent-live-soft)] text-[var(--accent-live)] font-medium"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
              )}
            >
              {col.name}
            </span>
          );
        })}
      </div>

      <p className="mt-2.5 text-[12px] leading-relaxed text-[var(--ink-muted)]">
        {isProjected
          ? "移除 StockCode 与 Description 后，同订单不同商品明细在输出 7 列上可能重合，触发全列判重扣分拉低总分——样本与列集合同变，需先解释口径。"
          : "点击右上角切换「有效销售 7 列」，观察缺失清零的同时为什么规则评分反而从 83.4 降至 77.5。"}
      </p>
    </div>
  );
}

interface MailMockRow {
  id: string;
  tag: string;
  tone: "p0" | "p1" | "review";
  title: string;
  meta: string;
  sender: string;
}

const INITIAL_MAILS: MailMockRow[] = [
  {
    id: "m1",
    tag: "P0",
    tone: "p0",
    title: "学费缴纳截止提醒 · 财务缴费",
    meta: "临期",
    sender: "finance@campus.edu",
  },
  {
    id: "m2",
    tag: "P1",
    tone: "p1",
    title: "Canvas 作业通知 · 模板 DDL 同步",
    meta: "课程",
    sender: "notifications@canvas.edu",
  },
  {
    id: "m3",
    tag: "待确认",
    tone: "review",
    title: "IS6335 研讨课教室变更通知",
    meta: "需纠错",
    sender: "course-admin@campus.edu",
  },
];

/**
 * Interactive Sandbox 2: MailHelper Human-in-the-Loop Rule Learning Demo.
 * Clearly labeled as local anonymous illustration.
 */
export function MailHelperSandbox() {
  const [resolved, setResolved] = useState<null | { tag: string; category: string }>(null);
  const [learnedCount, setLearnedCount] = useState(14);

  const classifyReview = (tag: string, category: string) => {
    setResolved({ tag, category });
    setLearnedCount((n) => n + 1);
    toast.success(`已归类为 ${tag} · ${category}`, {
      description: "本地示意：同发件人 course-admin@campus.edu 后续自动套用该规则",
    });
  };

  const reset = () => {
    setResolved(null);
    setLearnedCount(14);
  };

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3.5">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
          本地交互示意 · 匿名样例
        </span>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-live)] font-tabular">
            <Sparkles className="h-3 w-3" />
            <span>已沉淀发件人规则 {learnedCount}</span>
          </span>
          {resolved && (
            <button
              type="button"
              onClick={reset}
              aria-label="重置邮件示意"
              className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-2 divide-y divide-[var(--border-subtle)]">
        {INITIAL_MAILS.map((row) => {
          const isReviewRow = row.tone === "review";
          const effectiveTag = isReviewRow && resolved ? resolved.tag : row.tag;
          const effectiveMeta = isReviewRow && resolved ? resolved.category : row.meta;
          const effectiveTone = isReviewRow && resolved ? "p1" : row.tone;

          return (
            <div key={row.id} className="py-2.5 first:pt-1 last:pb-0">
              <div className="flex items-center justify-between gap-2.5 text-[12.5px]">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={cn(
                      "shrink-0 rounded px-1.5 py-0.5 font-mono text-[10.5px] font-semibold",
                      effectiveTone === "p0"
                        ? "bg-[var(--accent-focal-soft)] text-[var(--accent-focal)]"
                        : effectiveTone === "p1"
                          ? "bg-[var(--accent-live-soft)] text-[var(--accent-live)]"
                          : "bg-[var(--bg-raised)] text-[var(--ink-secondary)]"
                    )}
                  >
                    {effectiveTag}
                  </span>
                  <span className="truncate text-[var(--ink-primary)]">{row.title}</span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-[var(--ink-muted)]">
                  {effectiveMeta}
                </span>
              </div>

              {isReviewRow && !resolved && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5 pl-1">
                  <span className="text-[11px] text-[var(--ink-muted)]">点一下纠错归类：</span>
                  <button
                    type="button"
                    onClick={() => classifyReview("P1", "课程通知")}
                    className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-focal)] hover:text-[var(--accent-focal)] cursor-pointer"
                  >
                    归入 P1 课程
                  </button>
                  <button
                    type="button"
                    onClick={() => classifyReview("P2", "教务行政")}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11.5px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    归入 P2 行政
                  </button>
                </div>
              )}

              {isReviewRow && resolved && (
                <div className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-[var(--accent-live)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>已记住发件人 {row.sender}，后续自动归入「{resolved.category}」</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
