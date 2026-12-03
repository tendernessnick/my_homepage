import { Drawer } from "vaul";
import { ArrowUpRight, Download, Moon, Search, Sun } from "lucide-react";
import { MAIN_NAV, PROFILE, SECONDARY_NAV, type PageId } from "@/data/profile";
import type { ThemeMode } from "@/lib/theme";
import { PearlButton } from "./PearlButton";
import { cn } from "@/lib/cn";

interface MobileDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activePage: PageId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCmd: () => void;
}

/**
 * Emil Kowalski Vaul physics bottom drawer:
 * top-only 10px radius, centered grabber pill, 40% dark overlay, gesture swipe-to-dismiss.
 */
export function MobileDrawer({
  open,
  onOpenChange,
  activePage,
  theme,
  onToggleTheme,
  onOpenCmd,
}: MobileDrawerProps) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[var(--drawer-overlay)]" />
        <Drawer.Content
          aria-label="移动端导航抽屉"
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[86vh] max-w-[600px] flex-col rounded-t-[14px] border-t border-[var(--border-strong)] bg-[var(--drawer-bg)] px-5 pb-7 pt-3 text-[var(--ink-primary)] outline-none"
        >
          {/* Grabber pill */}
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--border-strong)]" />

          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
            <Drawer.Title className="text-[15px] font-semibold">
              {PROFILE.nameZh} · {PROFILE.nameEn}
            </Drawer.Title>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  window.setTimeout(onOpenCmd, 150);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-[12.5px] text-[var(--ink-secondary)]"
              >
                <Search className="h-3.5 w-3.5" />
                <span>检索</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="切换主题"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <Drawer.Description className="sr-only">
            切换站点页面、下载中英文简历或调整主题
          </Drawer.Description>

          <nav className="mt-3 grid grid-cols-2 gap-2 overflow-y-auto" aria-label="移动端主导航">
            {MAIN_NAV.map((item) => {
              const active = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-11 items-center justify-between rounded-xl border px-3.5 text-[14px] font-medium no-underline transition-colors",
                    active
                      ? "border-[var(--border-strong)] bg-[var(--bg-raised)] text-[var(--ink-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              );
            })}
            {SECONDARY_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className="flex h-11 items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[14px] font-medium text-[var(--ink-secondary)] no-underline"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 pt-4 border-t border-[var(--border-subtle)]">
            <PearlButton
              href={PROFILE.resumeZh.href}
              download={PROFILE.resumeZh.filename}
              size="md"
              magnetic={false}
              className="w-full"
            >
              <Download className="h-4 w-4" />
              <span>中文简历 PDF</span>
            </PearlButton>
            <a
              href={PROFILE.resumeEn.href}
              download={PROFILE.resumeEn.filename}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-[13.5px] font-medium text-[var(--ink-primary)] no-underline"
            >
              <Download className="h-4 w-4" />
              <span>English CV</span>
            </a>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
