import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export interface TickSection {
  id: string;
  label: string;
}

interface ScrollTicksProps {
  sections: TickSection[];
}

/**
 * Rauno Freiberg precision section tick ruler (||||‖||||).
 * Active section tick smoothly widens; click any tick to navigate.
 */
export function ScrollTicks({ sections }: ScrollTicksProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    if (!sections.length) return;
    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = sections[0].id;
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= marker) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  if (sections.length < 2) return null;

  return (
    <aside
      aria-label="页面章节刻度"
      className="no-print fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2.5"
    >
      {sections.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={sec.label}
            aria-current={active ? "location" : undefined}
            className="group flex items-center gap-2.5 py-0.5 no-underline"
          >
            <span
              className={cn(
                "rounded-md px-2 py-0.5 font-mono text-[11px] transition-all duration-200",
                active
                  ? "opacity-100 translate-x-0 text-[var(--ink-primary)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
                  : "opacity-0 translate-x-1 text-[var(--ink-muted)] group-hover:opacity-100 group-hover:translate-x-0"
              )}
            >
              {sec.label}
            </span>
            <span
              className={cn(
                "block h-[2px] rounded-full transition-all duration-300",
                active
                  ? "w-7 bg-[var(--accent-focal)]"
                  : "w-3 bg-[var(--border-strong)] group-hover:w-5 group-hover:bg-[var(--ink-secondary)]"
              )}
            />
          </a>
        );
      })}
    </aside>
  );
}
