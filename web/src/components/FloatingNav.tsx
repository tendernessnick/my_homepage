import { Download, Menu, Moon, Search, Sun } from "lucide-react";
import { motion } from "motion/react";
import { MAIN_NAV, PROFILE, type PageId } from "@/data/profile";
import type { ThemeMode } from "@/lib/theme";
import { PearlButton } from "./PearlButton";
import { cn } from "@/lib/cn";

interface FloatingNavProps {
  activePage: PageId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCmd: () => void;
  onOpenDrawer: () => void;
  isEnglish?: boolean;
}

/**
 * Raycast-inspired floating glass island navbar (137deg glass gradient,
 * top 1px inner light highlight, 16px radius, non-edge-hugging).
 */
export function FloatingNav({
  activePage,
  theme,
  onToggleTheme,
  onOpenCmd,
  onOpenDrawer,
  isEnglish = false,
}: FloatingNavProps) {
  const enNav = [
    { label: "Overview", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  const isNavActive = (id: PageId) => {
    if (activePage === id) return true;
    if ((activePage === "data-case" || activePage === "dehaze") && id === "works") return true;
    return false;
  };

  return (
    <header className="no-print fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-5 pointer-events-none">
      <div className="glass-nav pointer-events-auto mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-2 rounded-2xl px-3.5 sm:h-[60px] sm:px-5">
        {/* Brand mark */}
        <a
          href={isEnglish ? "en.html" : "index.html"}
          className="group flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[var(--ink-primary)] no-underline shrink-0"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-[11px] font-semibold text-[var(--ink-primary)] transition-transform duration-200 group-hover:scale-105">
            HR
          </span>
          <span>{isEnglish ? PROFILE.displayNameEn : PROFILE.nameZh}</span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label={isEnglish ? "Primary navigation" : "主导航"}
          className="hidden lg:flex items-center gap-0.5"
        >
          {isEnglish
            ? enNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-1.5 text-[13.5px] font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] no-underline"
                >
                  {item.label}
                </a>
              ))
            : MAIN_NAV.map((item) => {
                const active = isNavActive(item.id);
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-md px-3 py-1.5 text-[13.5px] font-medium transition-colors no-underline",
                      active
                        ? "text-[var(--ink-primary)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-md bg-[var(--bg-hover)] border border-[var(--border-subtle)]"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCmd}
            aria-label={isEnglish ? "Open command palette" : "打开命令面板 (⌘K)"}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]/70 px-2.5 text-[12.5px] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{isEnglish ? "Search" : "搜索"}</span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10.5px] leading-none text-[var(--ink-muted)]">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "切换亮色瑞士主题" : "切换暗色精密主题"}
            title={theme === "dark" ? "切换亮色" : "切换暗色"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]/70 text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Language Switch */}
          <a
            href={isEnglish ? "index.html" : "en.html"}
            lang={isEnglish ? "zh-CN" : "en"}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]/70 px-2.5 font-mono text-[12px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] no-underline"
          >
            {isEnglish ? "中文" : "EN"}
          </a>

          {/* Sticky Pearl Resume CTA (Desktop & Tablet) */}
          <PearlButton
            href={isEnglish ? PROFILE.resumeEn.href : PROFILE.resumeZh.href}
            download={isEnglish ? PROFILE.resumeEn.filename : PROFILE.resumeZh.filename}
            size="sm"
            magnetic={false}
            className="hidden sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isEnglish ? "CV PDF" : "简历 PDF"}</span>
          </PearlButton>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={isEnglish ? "Open navigation menu" : "打开导航菜单"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)]/70 text-[var(--ink-primary)] lg:hidden cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
