import { SiteShell } from "@/components/SiteShell";
import { PearlButton } from "@/components/PearlButton";

export function NotFoundPage() {
  return (
    <SiteShell activePage="404">
      <section className="mx-auto flex max-w-[680px] flex-col items-center justify-center px-5 py-24 text-center sm:py-32">
        <span className="font-mono text-[13px] text-[var(--accent-focal)]">ERROR 404</span>
        <h1 id="error-title" className="mt-3 text-[36px] sm:text-[48px] font-semibold tracking-tight text-[var(--ink-primary)]">
          页面未找到
        </h1>
        <p className="mt-3 text-[15px] text-[var(--ink-secondary)]">
          当前访问的路径不存在，可从以下入口继续浏览，或按 ⌘K 站内检索。
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PearlButton href="index.html" size="md">
            <span>回到首页</span>
          </PearlButton>
          <a href="works.html" className="inline-flex h-11 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--ink-primary)] no-underline hover:bg-[var(--bg-raised)]">
            作品集
          </a>
          <a href="cv.html" className="inline-flex h-11 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 text-[14px] font-medium text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]">
            在线简历
          </a>
          <a href="contact.html" className="text-[14px] font-medium text-[var(--accent-focal)] no-underline hover:underline px-2">
            联系我 ›
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
