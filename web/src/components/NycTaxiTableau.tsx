import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  BarChart3,
  Download,
  ExternalLink,
  Image as ImageIcon,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import {
  TAXI_BOROUGHS,
  TAXI_HEATMAPS,
  TAXI_SUMMARIES,
  TAXI_TOP_ZONES,
  type TaxiBorough,
  type TaxiZoneRow,
} from "@/data/nycTaxi";
import { resolveServiceUrl } from "@/config/services";
import type { LightboxSlide } from "@/components/Lightbox";
import { cn } from "@/lib/cn";

type TabId = "interactive" | "video" | "workbook";

const DOW_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

function formatUSD(v: number): string {
  return (
    "$" +
    v.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

interface NycTaxiTableauProps {
  onOpenLightbox?: (slides: LightboxSlide[], startIdx: number) => void;
}

const TABLEAU_SLIDES: LightboxSlide[] = [
  {
    src: "assets/taxi/tableau-dashboard.webp",
    caption: "IS6335 Tableau Dashboard-Main（全市 3,801,542 单 · $71,682,259.23 · 255 活跃上车区）",
  },
  {
    src: "assets/taxi/tableau-map.webp",
    caption: "Map-Revenue · 纽约 255 街区票面毛收入 log10 分级地图",
  },
  {
    src: "assets/taxi/tableau-heatmap.webp",
    caption: "Heatmap · 星期 × 小时（Dow × Hod）日均需求热力图",
  },
];

export function NycTaxiTableau({ onOpenLightbox }: NycTaxiTableauProps) {
  const [tab, setTab] = useState<TabId>("interactive");
  const [borough, setBorough] = useState<TaxiBorough>("All");
  const [selectedZone, setSelectedZone] = useState<TaxiZoneRow | null>(null);
  const [hoverCell, setHoverCell] = useState<{
    dow: number;
    hod: number;
    val: number;
  } | null>(null);

  const tableauPublicUrl = resolveServiceUrl("TAXI_TABLEAU_URL");

  const summary = TAXI_SUMMARIES[borough];
  const zones = TAXI_TOP_ZONES[borough] ?? [];
  const maxZoneRev = useMemo(
    () => Math.max(1, ...zones.map((z) => z.revenue)),
    [zones]
  );

  // Active KPI numbers: single zone if clicked, otherwise current borough
  const activeTrips = selectedZone ? selectedZone.trips : summary.trips;
  const activeRevenue = selectedZone ? selectedZone.revenue : summary.revenue;
  const activeZonesCount = selectedZone ? 1 : summary.zones;
  const activeAvgFare = selectedZone ? selectedZone.avgFare : summary.avgFare;

  // Heatmap stays on selected borough (matching IS6335_C_dashboard.twbx behavior)
  const heatmapMatrix = TAXI_HEATMAPS[borough] ?? TAXI_HEATMAPS.All;
  const heatmapMax = useMemo(() => {
    let m = 1;
    for (const row of heatmapMatrix) {
      for (const v of row) {
        if (v > m) m = v;
      }
    }
    return m;
  }, [heatmapMatrix]);

  const selectBorough = (b: TaxiBorough) => {
    setBorough(b);
    setSelectedZone(null);
    setHoverCell(null);
  };

  const runJfkWalkthrough = () => {
    setBorough("Queens");
    const jfk = TAXI_TOP_ZONES.Queens?.find((z) => z.id === 132) ?? null;
    setSelectedZone(jfk);
  };

  const resetAll = () => {
    setBorough("All");
    setSelectedZone(null);
    setHoverCell(null);
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 sm:p-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="IS6335 Tableau 展示视图">
          {(
            [
              { id: "interactive", label: "交互看板复刻", icon: BarChart3 },
              { id: "video", label: "实机录屏 (60s)", icon: Play },
              { id: "workbook", label: "Tableau 原图与工作簿", icon: ImageIcon },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[12.5px] font-medium transition-colors cursor-pointer",
                  active
                    ? "text-[var(--ink-primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="taxi-tableau-tab"
                    className="absolute inset-0 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="assets/taxi/IS6335_C_dashboard.twbx"
            download="IS6335_C_dashboard.twbx"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 font-mono text-[11.5px] font-medium text-[var(--ink-primary)] no-underline transition-colors hover:bg-[var(--bg-raised)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>下载 .twbx (760KB)</span>
          </a>
          {tableauPublicUrl && (
            <a
              href={tableauPublicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 font-mono text-[11.5px] text-[var(--ink-secondary)] no-underline hover:text-[var(--ink-primary)]"
            >
              <span>Tableau Public</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {/* TAB 1: REAL INTERACTIVE DATA EXPLORER (EXACT CSV NUMBERS) */}
      {tab === "interactive" && (
        <div className="mt-4 space-y-4">
          {/* Borough Filter + Quick JFK Walkthrough */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="行政区筛选">
              {TAXI_BOROUGHS.map((b) => {
                const active = borough === b;
                return (
                  <button
                    key={b}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectBorough(b)}
                    className={cn(
                      "rounded-md border px-2.5 py-1 font-mono text-[11.5px] transition-colors cursor-pointer",
                      active
                        ? "border-[var(--accent-focal)]/60 bg-[var(--accent-focal-soft)] text-[var(--accent-focal)] font-medium"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    )}
                  >
                    {b === "All" ? "全市 All" : b}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={runJfkWalkthrough}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-focal)]/45 bg-[var(--accent-focal-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-focal)] transition-colors hover:border-[var(--accent-focal)] cursor-pointer"
              >
                <Sparkles className="h-3 w-3" />
                <span>课堂演示路径：Queens → JFK</span>
              </button>
              {(borough !== "All" || selectedZone) && (
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="重置筛选至全市"
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>重置</span>
                </button>
              )}
            </div>
          </div>

          {/* 4 Live KPI Cards */}
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                Trips · 有效行程
              </div>
              <div className="mt-1 font-mono text-[20px] sm:text-[22px] font-semibold font-tabular text-[var(--ink-primary)]">
                {activeTrips.toLocaleString("en-US")}
              </div>
              <div className="mt-0.5 truncate text-[11.5px] text-[var(--ink-muted)]">
                {selectedZone ? selectedZone.zone : borough === "All" ? "纽约全市" : borough}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                Meter Fares · 票面毛收入
              </div>
              <div className="mt-1 font-mono text-[18px] sm:text-[20px] font-semibold font-tabular text-[var(--accent-focal)]">
                {formatUSD(activeRevenue)}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                fare_amount · 非净利润
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                Active Pickup Zones
              </div>
              <div className="mt-1 font-mono text-[20px] sm:text-[22px] font-semibold font-tabular text-[var(--ink-primary)]">
                {activeZonesCount}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                {selectedZone ? "单街区筛选中" : `当前行政区活跃街区`}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                Avg Meter Fare · 均单票面
              </div>
              <div className="mt-1 font-mono text-[20px] sm:text-[22px] font-semibold font-tabular text-[var(--ink-primary)]">
                ${activeAvgFare.toFixed(2)}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                2025.03 清洗口径
              </div>
            </div>
          </div>

          {/* Bottom Split: Top Pickup Zones + 7x24 Demand Heatmap */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Clickable Top Pickup Zones */}
            <div className="lg:col-span-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-[11.5px] font-medium text-[var(--ink-primary)]">
                  Top 上车街区（单击联动 KPI）
                </span>
                {selectedZone && (
                  <button
                    type="button"
                    onClick={() => setSelectedZone(null)}
                    className="font-mono text-[11px] text-[var(--accent-focal)] hover:underline cursor-pointer"
                  >
                    清除选区
                  </button>
                )}
              </div>

              <div className="mt-2.5 space-y-1.5">
                {zones.map((z) => {
                  const isSel = selectedZone?.id === z.id;
                  const isJfk = z.id === 132;
                  const pct = Math.max(4, Math.round((z.revenue / maxZoneRev) * 100));
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setSelectedZone(isSel ? null : z)}
                      className={cn(
                        "w-full rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer",
                        isSel
                          ? "border-[var(--accent-focal)]/70 bg-[var(--accent-focal-soft)]"
                          : "border-transparent bg-[var(--bg-panel)]/70 hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]"
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                        <span className="truncate font-medium text-[var(--ink-primary)]">
                          {z.zone}
                          {isJfk && (
                            <span className="ml-1.5 rounded bg-[var(--accent-focal-soft)] px-1 py-0.5 font-mono text-[10px] text-[var(--accent-focal)]">
                              JFK
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 font-mono text-[11.5px] font-tabular text-[var(--ink-secondary)]">
                          ${(z.revenue / 1e6).toFixed(2)}M · ${z.avgFare.toFixed(0)}/单
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-raised)]">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-300",
                              isSel || isJfk
                                ? "bg-[var(--accent-focal)]"
                                : "bg-[var(--ink-secondary)]/70"
                            )}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-16 text-right font-mono text-[10.5px] font-tabular text-[var(--ink-muted)]">
                          {z.trips.toLocaleString("en-US")} 单
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real 7x24 Dow x Hod Demand Heatmap */}
            <div className="lg:col-span-7 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-[11.5px] font-medium text-[var(--ink-primary)]">
                  Heatmap · {borough === "All" ? "全市 All" : borough}（日均单量 N_per_day）
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)] font-tabular">
                  {hoverCell
                    ? `${DOW_LABELS[hoverCell.dow]} ${String(hoverCell.hod).padStart(2, "0")}:00 → ${hoverCell.val.toLocaleString("en-US")} 单/日`
                    : `峰值 ${heatmapMax.toLocaleString("en-US")} 单/日`}
                </span>
              </div>

              <div className="mt-3 overflow-x-auto pb-1">
                <div className="min-w-[460px]">
                  {/* Hour headers */}
                  <div className="grid grid-cols-[34px_repeat(24,minmax(0,1fr))] gap-[2px] mb-1">
                    <span />
                    {HOURS.map((h) => (
                      <span
                        key={h}
                        className="text-center font-mono text-[9.5px] text-[var(--ink-muted)]"
                      >
                        {h % 3 === 0 ? h : ""}
                      </span>
                    ))}
                  </div>

                  {/* 7 rows */}
                  <div className="space-y-[2px]">
                    {DOW_LABELS.map((dayLabel, dIdx) => (
                      <div
                        key={dayLabel}
                        className="grid grid-cols-[34px_repeat(24,minmax(0,1fr))] gap-[2px] items-center"
                      >
                        <span className="font-mono text-[10.5px] text-[var(--ink-muted)]">
                          {dayLabel}
                        </span>
                        {HOURS.map((h) => {
                          const val = heatmapMatrix[dIdx]?.[h] ?? 0;
                          const ratio = Math.min(1, val / heatmapMax);
                          const alpha = 0.08 + ratio * 0.88;
                          return (
                            <div
                              key={h}
                              onMouseEnter={() =>
                                setHoverCell({ dow: dIdx, hod: h, val })
                              }
                              onMouseLeave={() => setHoverCell(null)}
                              title={`${dayLabel} ${String(h).padStart(2, "0")}:00 · ${val} trips/day`}
                              className="h-6 rounded-[3px] transition-transform duration-100 hover:scale-110 hover:ring-1 hover:ring-[var(--ink-primary)]"
                              style={{
                                backgroundColor: `color-mix(in srgb, var(--accent-focal) ${Math.round(
                                  alpha * 100
                                )}%, var(--bg-panel))`,
                              }}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] text-[11.5px] text-[var(--ink-muted)]">
                <span>
                  数据直出 <code className="text-[11px]">zone_revenue.csv</code> 与{" "}
                  <code className="text-[11px]">hour_day_demand.csv</code>，与 Tableau 工作簿精确对齐。
                </span>
                <span>单击街区仅改 KPI，热图保持所属行政区口径</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 60S NARRATED TABLEAU VIDEO */}
      {tab === "video" && (
        <div className="mt-4 space-y-3.5">
          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              poster="assets/taxi/tableau-dashboard.webp"
              className="aspect-[16/10] w-full block bg-black"
            >
              <source src="assets/taxi/tableau-demo.mp4" type="video/mp4" />
              当前浏览器不支持内嵌视频播放，可下载下方 Tableau 工作簿查看。
            </video>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 font-mono text-[11.5px]">
            {[
              { t: "00–13s", d: "全市 All · 3,801,542 单 · 255 活跃上车区" },
              { t: "13–24s", d: "筛选 Queens · 地图与热图同步缩至 69 区" },
              { t: "24–44s", d: "悬停/单击 JFK · 均价 $61.96，热图保区口径" },
              { t: "44–59s", d: "清空选区并切回 All · 衔接收尾至小费分析" },
            ].map((step) => (
              <div
                key={step.t}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2"
              >
                <div className="font-semibold text-[var(--accent-focal)]">{step.t}</div>
                <div className="mt-0.5 font-sans text-[12px] text-[var(--ink-secondary)]">
                  {step.d}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TABLEAU SCREENSHOTS & TWBX WORKBOOK */}
      {tab === "workbook" && (
        <div className="mt-4 space-y-3.5">
          <button
            type="button"
            onClick={() => onOpenLightbox?.(TABLEAU_SLIDES, 0)}
            className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white text-left cursor-zoom-in"
          >
            <img
              src="assets/taxi/tableau-dashboard.webp"
              alt="IS6335 Tableau Dashboard-Main 完整看板截图"
              width={1800}
              height={1030}
              loading="lazy"
              className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-black/75 px-2.5 py-1 font-mono text-[11px] text-white opacity-90 transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-3.5 w-3.5" />
              <span>放大查看</span>
            </span>
          </button>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onOpenLightbox?.(TABLEAU_SLIDES, 1)}
              className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left cursor-zoom-in"
            >
              <img
                src="assets/taxi/tableau-map.webp"
                alt="Tableau Map-Revenue 分级地图"
                width={1600}
                height={990}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top bg-white"
              />
              <div className="px-3 py-2 font-mono text-[11.5px] text-[var(--ink-secondary)]">
                Map-Revenue · 255 街区票面毛收入 log10 分级地图
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenLightbox?.(TABLEAU_SLIDES, 2)}
              className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left cursor-zoom-in"
            >
              <img
                src="assets/taxi/tableau-heatmap.webp"
                alt="Tableau Heatmap 需求热力图"
                width={1600}
                height={323}
                loading="lazy"
                className="aspect-[16/10] w-full object-contain bg-white p-2"
              />
              <div className="px-3 py-2 font-mono text-[11.5px] text-[var(--ink-secondary)]">
                Heatmap · Dow × Hod 168 格日均需求热力图
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
