import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/cn";

interface CopyStateButtonProps {
  value: string;
  label: string;
  idleText?: string;
  copiedText?: string;
  variant?: "ghost" | "surface" | "pearl";
  size?: "sm" | "md";
  className?: string;
}

/**
 * Rauno Freiberg state-machine copy button:
 * idle → copied (spring icon morph + lock) → idle + Sonner toast.
 */
export function CopyStateButton({
  value,
  label,
  idleText = "复制",
  copiedText = "已复制",
  variant = "surface",
  size = "sm",
  className,
}: CopyStateButtonProps) {
  const [state, setState] = useState<"idle" | "copied">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onCopy = async () => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setState("copied");
      toast.success(`已复制${label}`, { description: value });
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setState("idle"), 1800);
    } else {
      toast.error(`复制失败，请手动复制${label}`, { description: value });
    }
  };

  const base =
    variant === "pearl"
      ? "pearl-btn"
      : variant === "ghost"
        ? "border border-transparent bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]"
        : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)]";

  return (
    <button
      type="button"
      onClick={onCopy}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap cursor-pointer transition-all duration-200 active:scale-[0.98]",
        size === "sm" ? "h-9 px-3.5 text-[13px]" : "h-11 px-4 text-[14px]",
        state === "copied" && variant !== "pearl"
          ? "border-[var(--accent-live)]/40 bg-[var(--accent-live-soft)] text-[var(--accent-live)]"
          : base,
        className
      )}
    >
      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
        <Copy
          className={cn(
            "absolute h-3.5 w-3.5 transition-all duration-200",
            state === "copied" ? "scale-50 opacity-0" : "scale-100 opacity-100"
          )}
        />
        <Check
          className={cn(
            "absolute h-3.5 w-3.5 transition-all duration-200",
            state === "copied" ? "scale-100 opacity-100" : "scale-50 opacity-0"
          )}
        />
      </span>
      <span>{state === "copied" ? copiedText : idleText}</span>
    </button>
  );
}
