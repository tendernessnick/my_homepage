import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";

interface DehazeComparatorProps {
  id?: string;
  eager?: boolean;
}

/**
 * Precision darkroom optical before/after comparator for SE-CGAN dehazing.
 * Supports pointer drag with capture, touch-action pan-y, keyboard slider, and 20/50/80 presets.
 */
export function DehazeComparator({ id = "dehaze-range", eager = false }: DehazeComparatorProps) {
  const [pos, setPos] = useState(50);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const activePointer = useRef<number | null>(null);

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPos(Math.round(pct));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    activePointer.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointer.current !== e.pointerId) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointer.current !== e.pointerId) return;
    activePointer.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div>
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative aspect-square max-h-[480px] w-full select-none overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0c] cursor-ew-resize"
        style={{ touchAction: "pan-y" }}
      >
        <img
          src="assets/dehaze/clear-512.webp"
          alt="SE-CGAN 去雾结果"
          width={512}
          height={512}
          loading={eager ? "eager" : "lazy"}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <img
          src="assets/dehaze/hazy-960.webp"
          alt="原始雾图输入"
          width={960}
          height={960}
          loading={eager ? "eager" : "lazy"}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />

        {/* Hairline split */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.65)]"
          style={{ left: `${pos}%`, transform: "translateX(-0.75px)" }}
        />

        {/* Precision knob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-[#e6e6e6] text-[#171717] shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
          style={{ left: `${pos}%` }}
        >
          <MoveHorizontal className="h-4 w-4" />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] text-[#f7f8f8] backdrop-blur-md">
          原始雾图
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[11px] text-[#f7f8f8] backdrop-blur-md">
          SE-CGAN 去雾
        </span>
      </div>

      {/* Controls */}
      <div className="mt-3.5 space-y-2.5">
        <label htmlFor={id} className="sr-only">
          去雾前后对比百分比
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="去雾对比位置"
          className="h-1.5 w-full cursor-ew-resize appearance-none rounded-full bg-white/15 accent-[var(--accent-focal)]"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {[20, 50, 80].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setPos(preset)}
                className={cn(
                  "rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors cursor-pointer",
                  pos === preset
                    ? "border-[var(--accent-focal)]/60 bg-[var(--accent-focal-soft)] text-[var(--accent-focal)]"
                    : "border-white/12 bg-white/5 text-[#a1a1aa] hover:text-white"
                )}
              >
                {preset}%
              </button>
            ))}
          </div>
          <span className="font-mono text-[11.5px] text-[#a1a1aa] font-tabular">
            分割位置 {pos}% · 预生成单张样本
          </span>
        </div>
      </div>
    </div>
  );
}
