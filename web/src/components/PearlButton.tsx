import React, { useRef } from "react";
import { cn } from "@/lib/cn";

type BaseProps = {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md";
  magnetic?: boolean;
};

type LinkVariant = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonVariant = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type PearlButtonProps = LinkVariant | ButtonVariant;

/**
 * Raycast 4-layer pearl CTA button with subtle magnetic pull (coeff 0.16)
 * and Elaya 0.98 press feedback.
 */
export function PearlButton(props: PearlButtonProps) {
  const { children, className, size = "md", magnetic = true } = props;
  const ref = useRef<HTMLElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!magnetic || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "";
  };

  const classes = cn(
    "pearl-btn inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-[0.01em] whitespace-nowrap cursor-pointer select-none no-underline",
    size === "sm" ? "h-9 px-3.5 text-[13px]" : "h-11 px-5 text-[14px]",
    className
  );

  if (typeof props.href === "string") {
    const { children: _c, className: _cl, size: _s, magnetic: _m, ...anchorProps } = props;
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={classes}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const { children: _c, className: _cl, size: _s, magnetic: _m, type = "button", ...buttonProps } = props;
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      className={classes}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
