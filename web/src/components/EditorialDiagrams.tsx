import { useState } from "react";

/**
 * Editorial SVG Diagrams migrated from library/08-设计系统/diagram-design.md:
 * flat hairlines, 4px grid rhythm, single burnt-orange focal node, zero rainbow slop.
 */
export function NycTaxiDiagram() {
  const [focus, setFocus] = useState<"all" | "jfk">("jfk");

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <span className="font-mono text-[11.5px] text-[var(--ink-muted)]">
          编辑风数据流图 · NYC Yellow Taxi 2025.03
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFocus("all")}
            className={`rounded-md px-2 py-0.5 font-mono text-[11px] border cursor-pointer transition-colors ${
              focus === "all"
                ? "border-[var(--border-strong)] bg-[var(--bg-raised)] text-[var(--ink-primary)]"
                : "border-[var(--border-subtle)] text-[var(--ink-muted)]"
            }`}
          >
            清洗漏斗
          </button>
          <button
            type="button"
            onClick={() => setFocus("jfk")}
            className={`rounded-md px-2 py-0.5 font-mono text-[11px] border cursor-pointer transition-colors ${
              focus === "jfk"
                ? "border-[var(--accent-focal)]/50 bg-[var(--accent-focal-soft)] text-[var(--accent-focal)]"
                : "border-[var(--border-subtle)] text-[var(--ink-muted)]"
            }`}
          >
            JFK 杠杆焦点
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 720 220"
        className="mt-3 w-full h-auto block"
        role="img"
        aria-label="纽约出租车 414.5万至380.2万清洗漏斗与 JFK 2.73% 行程贡献 10.12% 票面毛收入对比图"
      >
        <defs>
          <marker id="arr-muted" markerWidth="7" markerHeight="6" refX="6" refY="3" orient="auto">
            <polygon points="0 0, 7 3, 0 6" fill="var(--ink-muted)" />
          </marker>
          <marker id="arr-focal" markerWidth="7" markerHeight="6" refX="6" refY="3" orient="auto">
            <polygon points="0 0, 7 3, 0 6" fill="var(--accent-focal)" />
          </marker>
        </defs>

        {/* Arrows */}
        <line x1="184" y1="84" x2="256" y2="84" stroke="var(--ink-muted)" strokeWidth="1.2" markerEnd="url(#arr-muted)" />
        <line x1="436" y1="84" x2="508" y2="84" stroke="var(--accent-focal)" strokeWidth="1.4" markerEnd="url(#arr-focal)" />

        {/* Labels on arrows */}
        <rect x="192" y="64" width="56" height="14" rx="3" fill="var(--bg-panel)" />
        <text x="220" y="74" textAnchor="middle" fill="var(--ink-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
          R 清洗
        </text>
        <rect x="442" y="64" width="60" height="14" rx="3" fill="var(--bg-panel)" />
        <text x="472" y="74" textAnchor="middle" fill="var(--accent-focal)" fontSize="9.5" fontFamily="var(--font-mono)">
          Ratecode 2
        </text>

        {/* Node 1: Raw */}
        <g opacity={focus === "jfk" ? 0.72 : 1}>
          <rect
            x="16"
            y="40"
            width="168"
            height="88"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text x="32" y="62" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono)">
            RAW · TLC 2025.03
          </text>
          <text x="32" y="88" fill="var(--ink-primary)" fontSize="18" fontWeight="600" fontFamily="var(--font-mono)">
            4,145,257
          </text>
          <text x="32" y="110" fill="var(--ink-secondary)" fontSize="11.5">
            原始黄车行程记录
          </text>
        </g>

        {/* Node 2: Valid */}
        <g opacity={focus === "jfk" ? 0.85 : 1}>
          <rect
            x="264"
            y="40"
            width="172"
            height="88"
            rx="10"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text x="280" y="62" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono)">
            VALID · PYTHON 复核
          </text>
          <text x="280" y="88" fill="var(--ink-primary)" fontSize="18" fontWeight="600" fontFamily="var(--font-mono)">
            3,801,542
          </text>
          <text x="280" y="110" fill="var(--ink-secondary)" fontSize="11.5">
            有效行程（保留 91.7%）
          </text>
        </g>

        {/* Node 3: Focal JFK */}
        <g>
          <rect
            x="516"
            y="32"
            width="188"
            height="104"
            rx="10"
            fill="var(--accent-focal-soft)"
            stroke="var(--accent-focal)"
            strokeWidth="1.3"
          />
          <text x="532" y="54" fill="var(--accent-focal)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
            FOCAL · JFK 固定价单
          </text>
          <text x="532" y="82" fill="var(--ink-primary)" fontSize="19" fontWeight="600" fontFamily="var(--font-mono)">
            2.73% → 10.12%
          </text>
          <text x="532" y="103" fill="var(--ink-secondary)" fontSize="11.5">
            有效行程占比 vs 票面毛收入占比
          </text>
          <text x="532" y="121" fill="var(--ink-muted)" fontSize="10" fontFamily="var(--font-mono)">
            分母 fare_amount · 非净利润
          </text>
        </g>

        {/* Bottom proportion comparison bars */}
        <line x1="16" y1="158" x2="704" y2="158" stroke="var(--border-subtle)" strokeWidth="1" />
        <text x="16" y="178" fill="var(--ink-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
          行程占比 2.73%
        </text>
        <rect x="136" y="169" width="210" height="8" rx="4" fill="var(--bg-raised)" />
        <rect x="136" y="169" width="16" height="8" rx="4" fill="var(--ink-secondary)" />

        <text x="376" y="178" fill="var(--accent-focal)" fontSize="10.5" fontFamily="var(--font-mono)">
          毛收入占比 10.12%
        </text>
        <rect x="514" y="169" width="190" height="8" rx="4" fill="var(--bg-raised)" />
        <rect x="514" y="169" width="60" height="8" rx="4" fill="var(--accent-focal)" />

        <text x="16" y="206" fill="var(--ink-muted)" fontSize="10.5">
          另建 2015 / 2019 / 2021 / 2023 / 2025 五个代表年份 × 3/6/9/12 月共 20 个月度观测（非连续、非全年）
        </text>
      </svg>
    </div>
  );
}

export function DehazeArchDiagram() {
  const nodes = [
    { code: "01", title: "PyQt6 桌面端", sub: "本地权重验证", focal: false },
    { code: "02", title: "FastAPI 服务", sub: "逐像素一致性校验", focal: false },
    { code: "03", title: "Docker 容器", sub: "PyTorch CPU 固化", focal: false },
    { code: "04", title: "CloudBase 云托管", sub: "≤128KB · 256px 在线", focal: true },
  ];

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
      <div className="pb-3 border-b border-[var(--border-subtle)] font-mono text-[11.5px] text-[var(--ink-muted)]">
        工程演化链路 · Desktop → Containerized Cloud Inference
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => (
          <div
            key={node.code}
            className={`rounded-xl border p-3.5 ${
              node.focal
                ? "border-[var(--accent-focal)]/60 bg-[var(--accent-focal-soft)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            }`}
          >
            <span
              className={`font-mono text-[11px] font-semibold ${
                node.focal ? "text-[var(--accent-focal)]" : "text-[var(--ink-muted)]"
              }`}
            >
              STEP {node.code}
            </span>
            <div className="mt-1 text-[14.5px] font-semibold text-[var(--ink-primary)]">
              {node.title}
            </div>
            <div className="mt-1 text-[12.5px] text-[var(--ink-secondary)]">
              {node.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
