import { useEffect } from "react";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Copy,
  Download,
  ExternalLink,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { toast } from "sonner";
import { CLOUDBASE_SERVICES, resolveServiceUrl } from "@/config/services";
import { PROFILE, SEARCH_INDEX } from "@/data/profile";
import { copyToClipboard } from "@/lib/clipboard";
import type { ThemeMode } from "@/lib/theme";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

/**
 * Raycast-grade global Command Palette (cmdk):
 * searches all site sections + runs instant recruiter actions (download CV, copy contact,
 * toggle dark/light theme, jump directly to live CloudBase deployments).
 */
export function CommandPalette({
  open,
  onOpenChange,
  theme,
  onToggleTheme,
}: CommandPaletteProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  const triggerDownload = (href: string, filename: string, label: string) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast.success(`开始下载 ${label}`);
    onOpenChange(false);
  };

  const triggerCopy = async (val: string, label: string) => {
    const ok = await copyToClipboard(val);
    if (ok) toast.success(`已复制${label}`, { description: val });
    else toast.error(`复制失败，请手动复制：${val}`);
    onOpenChange(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="全局命令面板"
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
    >
      <Command
        label="站内命令与索引"
        className="w-full max-w-[600px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4">
          <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
          <Command.Input
            autoFocus
            placeholder="搜索作品、实习、简历，或直接执行快捷操作…"
            className="h-12 w-full bg-transparent text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-muted)] cursor-pointer hover:text-[var(--ink-primary)]"
          >
            ESC
          </button>
        </div>

        <Command.List className="max-h-[60vh] overflow-y-auto p-2">
          <Command.Empty className="py-10 text-center text-[13.5px] text-[var(--ink-muted)]">
            没有找到匹配项，试试输入「简历」「去雾」「和宏」或「邮箱」
          </Command.Empty>

          <Command.Group
            heading="HR 快捷操作"
            className="px-2 py-1.5 text-[11.5px] font-medium text-[var(--ink-muted)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5"
          >
            <Command.Item
              value="下载中文简历 PDF resume cv"
              onSelect={() => triggerDownload(PROFILE.resumeZh.href, PROFILE.resumeZh.filename, "中文简历 PDF")}
              className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] text-[var(--ink-primary)] aria-selected:bg-[var(--bg-hover)]"
            >
              <span className="flex items-center gap-2.5">
                <Download className="h-4 w-4 text-[var(--accent-focal)]" />
                <span>下载中文简历 PDF（含 4 个工具与 IS6335）</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">PDF</span>
            </Command.Item>

            <Command.Item
              value="下载英文简历 English CV PDF"
              onSelect={() => triggerDownload(PROFILE.resumeEn.href, PROFILE.resumeEn.filename, "English CV PDF")}
              className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] text-[var(--ink-primary)] aria-selected:bg-[var(--bg-hover)]"
            >
              <span className="flex items-center gap-2.5">
                <Download className="h-4 w-4 text-[var(--ink-secondary)]" />
                <span>下载 English CV PDF（通用英文版）</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">EN</span>
            </Command.Item>

            <Command.Item
              value="复制邮箱 email 921458257@qq.com"
              onSelect={() => triggerCopy(PROFILE.email, "邮箱")}
              className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] text-[var(--ink-primary)] aria-selected:bg-[var(--bg-hover)]"
            >
              <span className="flex items-center gap-2.5">
                <Copy className="h-4 w-4 text-[var(--ink-secondary)]" />
                <span>复制邮箱：{PROFILE.email}</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">Copy</span>
            </Command.Item>

            <Command.Item
              value="复制微信 wechat nick921458257"
              onSelect={() => triggerCopy(PROFILE.wechat, "微信号")}
              className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] text-[var(--ink-primary)] aria-selected:bg-[var(--bg-hover)]"
            >
              <span className="flex items-center gap-2.5">
                <Copy className="h-4 w-4 text-[var(--ink-secondary)]" />
                <span>复制微信：{PROFILE.wechat}</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">Copy</span>
            </Command.Item>

            <Command.Item
              value="切换主题 暗色 亮色 theme dark light"
              onSelect={() => {
                onToggleTheme();
                onOpenChange(false);
              }}
              className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] text-[var(--ink-primary)] aria-selected:bg-[var(--bg-hover)]"
            >
              <span className="flex items-center gap-2.5">
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-[var(--ink-secondary)]" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--ink-secondary)]" />
                )}
                <span>{theme === "dark" ? "切换至瑞士纸感亮色模式" : "切换至暗色精密仪器模式"}</span>
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">Theme</span>
            </Command.Item>
          </Command.Group>

          <Command.Separator className="my-1.5 h-px bg-[var(--border-subtle)]" />

          <Command.Group
            heading="直达线上云托管服务"
            className="px-2 py-1.5 text-[11.5px] font-medium text-[var(--ink-muted)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5"
          >
            {CLOUDBASE_SERVICES.map((svc) => {
              const url = resolveServiceUrl(svc.key);
              if (!url) return null;
              return (
                <Command.Item
                  key={svc.id}
                  value={`云托管 在线 ${svc.name} ${svc.stack}`}
                  onSelect={() => {
                    window.open(url, "_blank", "noopener,noreferrer");
                    onOpenChange(false);
                  }}
                  className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-[13.5px] text-[var(--ink-primary)] aria-selected:bg-[var(--bg-hover)]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent-live)]" />
                    <span>{svc.name}</span>
                    <span className="text-[12px] text-[var(--ink-muted)]">{svc.stack}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </Command.Item>
              );
            })}
          </Command.Group>

          <Command.Separator className="my-1.5 h-px bg-[var(--border-subtle)]" />

          <Command.Group
            heading="站内页面与案例"
            className="px-2 py-1.5 text-[11.5px] font-medium text-[var(--ink-muted)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5"
          >
            {SEARCH_INDEX.map((item) => (
              <Command.Item
                key={item.url}
                value={`${item.title} ${item.desc} ${item.tag} ${item.keywords}`}
                onSelect={() => {
                  onOpenChange(false);
                  window.location.href = item.url;
                }}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[var(--ink-primary)] aria-selected:bg-[var(--bg-hover)]"
              >
                <div className="min-w-0">
                  <div className="truncate text-[13.5px] font-medium">{item.title}</div>
                  <div className="truncate text-[12px] text-[var(--ink-muted)]">{item.desc}</div>
                </div>
                <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--ink-muted)]">
                  <span>{item.tag}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
