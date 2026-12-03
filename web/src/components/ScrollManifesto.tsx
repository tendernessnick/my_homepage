import { useEffect, useRef, useState } from "react";

interface ScrollManifestoProps {
  segments: string[];
}

/**
 * Elaya scroll-illuminated manifesto (library/01-配色/elaya-dark-palette.md):
 * segments begin at 28% opacity and reach 100% ink in reading order as the user scrolls.
 */
export function ScrollManifesto({ segments }: ScrollManifestoProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Reveal between 88% viewport height and 34% viewport height
      const raw = (vh * 0.88 - rect.top) / (vh * 0.54);
      setProgress(Math.min(1, Math.max(0.12, raw)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className="mx-auto max-w-[820px] py-6 sm:py-10">
      <p className="text-[22px] sm:text-[28px] lg:text-[32px] font-medium leading-[1.42] tracking-tight">
        {segments.map((seg, idx) => {
          const threshold = idx / segments.length;
          const local = Math.min(1, Math.max(0, (progress - threshold) * segments.length));
          const opacity = 0.26 + local * 0.74;
          return (
            <span
              key={idx}
              style={{ opacity }}
              className="transition-opacity duration-150 text-[var(--ink-primary)]"
            >
              {seg}
            </span>
          );
        })}
      </p>
    </div>
  );
}
