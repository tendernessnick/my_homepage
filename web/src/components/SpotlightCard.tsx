import React from "react";
import { cn } from "@/lib/cn";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  as?: "div" | "article" | "section";
}

/**
 * Linear-inspired precision dark surface card with radial cursor spotlight
 * and controlled 2px hover lift (taste-skill compliant).
 */
export function SpotlightCard({
  children,
  className,
  interactive = false,
  as: Tag = "div",
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };

  return (
    <Tag
      onMouseMove={handleMove}
      className={cn(
        "spotlight-card rounded-2xl p-5 sm:p-6",
        interactive && "hover:-translate-y-0.5",
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
