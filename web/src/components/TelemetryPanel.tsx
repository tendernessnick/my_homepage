import { useCallback, useEffect, useRef, useState } from "react";
import { Activity, ArrowUpRight, Loader2, Radio } from "lucide-react";
import { toast } from "sonner";
import { CLOUDBASE_SERVICES, resolveServiceUrl } from "@/config/services";
import { cn } from "@/lib/cn";

type ProbeStatus = "checking" | "reachable" | "cold";

interface ProbeResult {
  status: ProbeStatus;
  ms?: number;
}

/**
 * CloudBase Live Services Telemetry Panel.
 * Automatically runs lightweight live reachability probes on mount and provides
 * a manual re-probe trigger with honest latency / cold-start reporting.
 */
export function TelemetryPanel() {
  const [probes, setProbes] = useState<Record<string, ProbeResult>>(() => {
    const init: Record<string, ProbeResult> = {};
    CLOUDBASE_SERVICES.forEach((s) => {
      init[s.id] = { status: "checking" };
    });
    return init;
  });
  const [running, setRunning] = useState(false);
  const runningRef = useRef(false);
  const mountedRef = useRef(true);
  const controllersRef = useRef<AbortController[]>([]);

  const runProbes = useCallback(async (silent = false) => {
    if (runningRef.current) return;
    runningRef.current = true;
    setRunning(true);

    controllersRef.current.forEach((c) => c.abort());
    controllersRef.current = [];

    const initial: Record<string, ProbeResult> = {};
    CLOUDBASE_SERVICES.forEach((s) => {
      initial[s.id] = { status: "checking" };
    });
    if (mountedRef.current) setProbes(initial);

    let reachableCount = 0;

    await Promise.all(
      CLOUDBASE_SERVICES.map(async (svc) => {
        const base = resolveServiceUrl(svc.key);
        if (!base) {
          if (mountedRef.current) {
            setProbes((p) => ({ ...p, [svc.id]: { status: "cold" } }));
          }
          return;
        }
        const target = svc.healthPath
          ? `${base.replace(/\/$/, "")}${svc.healthPath}`
          : base;
        const start = performance.now();
        const ctrl = new AbortController();
        controllersRef.current.push(ctrl);
        const timer = window.setTimeout(() => ctrl.abort(), 12000);
        try {
          await fetch(target, {
            method: "GET",
            mode: "no-cors",
            cache: "no-store",
            signal: ctrl.signal,
          });
          const ms = Math.max(1, Math.round(performance.now() - start));
          reachableCount += 1;
          if (mountedRef.current) {
            setProbes((p) => ({ ...p, [svc.id]: { status: "reachable", ms } }));
          }
        } catch {
          if (mountedRef.current) {
            setProbes((p) => ({ ...p, [svc.id]: { status: "cold" } }));
          }
        } finally {
          window.clearTimeout(timer);
        }
      })
    );

    runningRef.current = false;
    if (mountedRef.current) {
      setRunning(false);
      if (!silent) {
        toast.message("CloudBase 实时探活完成", {
          description: `${reachableCount} / ${CLOUDBASE_SERVICES.length} 项服务在 12 秒内响应（0 实例冷启动唤醒后可达）`,
        });
      }
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    void runProbes(true);
    return () => {
      mountedRef.current = false;
      controllersRef.current.forEach((c) => c.abort());
    };
  }, [runProbes]);

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <Radio className="h-3.5 w-3.5 text-[var(--accent-live)]" />
          <span className="font-mono text-[11.5px] font-medium text-[var(--ink-secondary)]">
            CloudBase 实时探活 · 上海
          </span>
        </div>
        <button
          type="button"
          onClick={() => void runProbes(false)}
          disabled={running}
          className="inline-flex h-7 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] disabled:opacity-60 cursor-pointer"
        >
          {running ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <Activity className="h-3 w-3" />
          )}
          <span>{running ? "探测中…" : "重新实测"}</span>
        </button>
      </div>

      <div className="mt-2.5 grid gap-1.5">
        {CLOUDBASE_SERVICES.map((svc) => {
          const url = resolveServiceUrl(svc.key);
          const probe = probes[svc.id];
          const status = probe?.status ?? "checking";

          return (
            <a
              key={svc.id}
              href={url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 transition-colors hover:bg-[var(--bg-hover)] no-underline"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    status === "checking"
                      ? "bg-[var(--accent-focal)] animate-pulse"
                      : status === "cold"
                        ? "bg-[var(--accent-focal)]"
                        : "bg-[var(--accent-live)]"
                  )}
                />
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-medium text-[var(--ink-primary)]">
                    {svc.name}
                  </div>
                  <div className="truncate font-mono text-[11px] text-[var(--ink-muted)]">
                    {svc.stack}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px]">
                {status === "checking" && (
                  <span className="text-[var(--accent-focal)]">探活中…</span>
                )}
                {status === "reachable" && (
                  <span className="text-[var(--accent-live)] font-tabular">
                    在线 · {probe.ms}ms
                  </span>
                )}
                {status === "cold" && (
                  <span className="text-[var(--accent-focal)]">待唤醒</span>
                )}
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
