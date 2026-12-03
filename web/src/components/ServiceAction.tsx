import { ArrowUpRight, Clock } from "lucide-react";
import { resolveServiceUrl, type ServiceKey } from "@/config/services";
import { PearlButton } from "./PearlButton";
import { cn } from "@/lib/cn";

interface ServiceActionProps {
  serviceKey: ServiceKey;
  activeLabel: string;
  pendingLabel?: string;
  variant?: "pearl" | "secondary" | "link";
  size?: "sm" | "md";
  className?: string;
}

export function ServiceAction({
  serviceKey,
  activeLabel,
  pendingLabel = "待接入",
  variant = "pearl",
  size = "sm",
  className,
}: ServiceActionProps) {
  const url = resolveServiceUrl(serviceKey);

  if (!url) {
    return (
      <span
        aria-disabled="true"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-panel)] px-3 text-[13px] text-[var(--ink-muted)]",
          size === "sm" ? "h-9" : "h-11 px-4",
          className
        )}
      >
        <Clock className="h-3.5 w-3.5" />
        <span>{pendingLabel}</span>
      </span>
    );
  }

  if (variant === "pearl") {
    return (
      <PearlButton
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        size={size}
        className={className}
      >
        <span>{activeLabel}</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </PearlButton>
    );
  }

  if (variant === "link") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--ink-primary)] underline-offset-4 hover:text-[var(--accent-focal)] hover:underline transition-colors",
          className
        )}
      >
        <span>{activeLabel}</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] font-medium whitespace-nowrap transition-all duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)] active:scale-[0.98] no-underline",
        size === "sm" ? "h-9 px-3.5 text-[13px]" : "h-11 px-4 text-[14px]",
        className
      )}
    >
      <span>{activeLabel}</span>
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}
