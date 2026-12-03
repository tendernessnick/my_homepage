import React, { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { ArrowUpRight } from "lucide-react";
import { PROFILE, type PageId } from "@/data/profile";
import { applyTheme, getInitialTheme, type ThemeMode } from "@/lib/theme";
import { FloatingNav } from "./FloatingNav";
import { MobileDrawer } from "./MobileDrawer";
import { CommandPalette } from "./CommandPalette";
import { ScrollTicks, type TickSection } from "./ScrollTicks";

interface SiteShellProps {
  activePage: PageId;
  children: React.ReactNode;
  ticks?: TickSection[];
  isEnglish?: boolean;
  prevPage?: { label: string; href: string };
  nextPage?: { label: string; href: string };
}

export function SiteShell({
  activePage,
  children,
  ticks = [],
  isEnglish = false,
  prevPage,
  nextPage,
}: SiteShellProps) {
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [cmdOpen, setCmdOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--ink-primary)] transition-colors duration-300">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--accent-focal)] focus:px-3.5 focus:py-2 focus:text-white"
      >
        {isEnglish ? "Skip to main content" : "跳到正文"}
      </a>

      <FloatingNav
        activePage={activePage}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCmd={() => setCmdOpen(true)}
        onOpenDrawer={() => setDrawerOpen(true)}
        isEnglish={isEnglish}
      />

      <MobileDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        activePage={activePage}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <CommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {ticks.length > 0 && <ScrollTicks sections={ticks} />}

      <Toaster
        position="top-center"
        offset={86}
        mobileOffset={76}
        theme={theme}
        toastOptions={{
          style: {
            background: "var(--bg-elevated)",
            color: "var(--ink-primary)",
            border: "1px solid var(--border-strong)",
            borderRadius: "14px",
            fontFamily: "var(--font-sans)",
          },
        }}
      />

      <main id="main" className="flex-1 pt-24 sm:pt-28">
        {children}

        {(prevPage || nextPage) && (
          <nav
            aria-label={isEnglish ? "Page navigation" : "页面跳转"}
            className="no-print border-t border-[var(--border-subtle)] mt-16"
          >
            <div className="mx-auto flex max-w-[1160px] items-center justify-between px-5 py-7 sm:px-8">
              {prevPage ? (
                <a
                  href={prevPage.href}
                  className="text-[14px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors no-underline"
                >
                  ‹ {prevPage.label}
                </a>
              ) : (
                <span />
              )}
              {nextPage && (
                <a
                  href={nextPage.href}
                  className="text-[14px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors no-underline"
                >
                  {nextPage.label} ›
                </a>
              )}
            </div>
          </nav>
        )}
      </main>

      <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]/50">
        <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-[15px] font-semibold tracking-tight text-[var(--ink-primary)]">
                {isEnglish
                  ? `${PROFILE.displayNameEn} (${PROFILE.nameEn})`
                  : `${PROFILE.nameZh} · ${PROFILE.nameEn}`}
              </div>
              <p className="mt-1 text-[12.5px] text-[var(--ink-muted)]">
                {isEnglish
                  ? "Chinese PDF includes the 4 tool projects & IS6335; English PDF is the general edition."
                  : "中文 PDF 含 4 个独立工具与 IS6335 更新；英文 PDF 为原通用版。"}
              </p>
            </div>

            <nav
              aria-label={isEnglish ? "Footer navigation" : "页脚导航"}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--ink-secondary)]"
            >
              {isEnglish ? (
                <>
                  <a href="index.html" lang="zh-CN" className="hover:text-[var(--ink-primary)] no-underline">中文完整站</a>
                  <a href="cv.html" className="hover:text-[var(--ink-primary)] no-underline">Online CV</a>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] no-underline">
                    GitHub <ArrowUpRight className="h-3 w-3" />
                  </a>
                </>
              ) : (
                <>
                  <a href="about.html" className="hover:text-[var(--ink-primary)] no-underline">关于</a>
                  <a href="experience.html" className="hover:text-[var(--ink-primary)] no-underline">经历</a>
                  <a href="works.html" className="hover:text-[var(--ink-primary)] no-underline">作品</a>
                  <a href="cv.html" className="hover:text-[var(--ink-primary)] no-underline">简历</a>
                  <a href="life.html" className="hover:text-[var(--ink-primary)] no-underline">生活</a>
                  <a href="data-case.html" className="hover:text-[var(--ink-primary)] no-underline">数据案例</a>
                  <a href="dehaze.html" className="hover:text-[var(--ink-primary)] no-underline">去雾实验</a>
                  <a href="en.html" lang="en" className="hover:text-[var(--ink-primary)] no-underline">English</a>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] no-underline">
                    GitHub <ArrowUpRight className="h-3 w-3" />
                  </a>
                </>
              )}
            </nav>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-5 font-mono text-[12px] text-[var(--ink-muted)]">
            <span>© 2026 {isEnglish ? PROFILE.displayNameEn : PROFILE.nameZh}</span>
            <span>React 19 · Tailwind v4 · Motion · CloudBase</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
