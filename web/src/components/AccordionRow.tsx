import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { InternshipItem } from "@/data/experience";
import { cn } from "@/lib/cn";

interface AccordionRowProps {
  item: InternshipItem;
  defaultOpen?: boolean;
}

/**
 * Interactive engineering timeline row using CSS grid-template-rows: 0fr → 1fr.
 */
export function AccordionRow({ item, defaultOpen = false }: AccordionRowProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      id={item.id}
      className="border-b border-[var(--border-subtle)] first:border-t"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group w-full py-5 text-left transition-colors hover:bg-[var(--bg-hover)]/60 px-2 -mx-2 rounded-xl cursor-pointer"
      >
        <div className="grid grid-cols-1 gap-2 md:grid-cols-[175px_minmax(0,1fr)_auto] md:items-center md:gap-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12.5px] text-[var(--ink-muted)] font-tabular">
            <span>{item.period}</span>
            {item.isCurrent && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-live-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-live)]">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                在岗
              </span>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="text-[16px] font-semibold text-[var(--ink-primary)]">
                {item.org}
              </span>
              <span className="text-[13.5px] text-[var(--ink-secondary)]">
                {item.role}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.pills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <span className="hidden md:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] transition-all group-hover:border-[var(--border-strong)] group-hover:text-[var(--ink-primary)]">
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-300",
                open && "rotate-180"
              )}
            />
          </span>
        </div>
      </button>

      <div className="accordion-panel" data-open={open}>
        <div>
          <div className="pb-6 pt-1 md:pl-[199px] space-y-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {item.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3"
                >
                  <div className="font-mono text-[15px] font-semibold text-[var(--ink-primary)] font-tabular">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--ink-muted)]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
            <ul className="space-y-2 text-[14px] leading-relaxed text-[var(--ink-secondary)] list-disc pl-5">
              {item.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
