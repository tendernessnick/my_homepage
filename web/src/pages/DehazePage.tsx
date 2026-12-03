import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ServiceAction } from "@/components/ServiceAction";
import { DehazeComparator } from "@/components/DehazeComparator";
import { DehazeArchDiagram } from "@/components/EditorialDiagrams";

const TICKS = [
  { id: "result", label: "光学对比" },
  { id: "method", label: "模型评测" },
  { id: "delivery", label: "服务链路" },
  { id: "try", label: "API 契约" },
];

export function DehazePage() {
  return (
    <SiteShell
      activePage="dehaze"
      ticks={TICKS}
      prevPage={{ label: "作品", href: "works.html" }}
      nextPage={{ label: "Data Helper 案例", href: "data-case.html" }}
    >
      {/* Header */}
      <section className="mx-auto max-w-[1160px] px-5 pt-4 pb-8 sm:px-8">
        <h1 id="dehaze-title" className="text-[34px] sm:text-[46px] font-semibold tracking-tight text-[var(--ink-primary)]">
          SE-CGAN 单幅图像去雾
        </h1>
        <p className="mt-2.5 font-mono text-[12.5px] text-[var(--ink-muted)]">
          本科毕业设计 · 独立 CloudBase 云托管服务
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <ServiceAction
            serviceKey="DEHAZE_DEMO_URL"
            activeLabel="打开独立在线演示"
            pendingLabel="在线演示暂未开放"
            variant="pearl"
            size="md"
          />
          <a href="#method" className="inline-flex h-11 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-[13.5px] font-medium text-[var(--ink-primary)] no-underline hover:border-[var(--border-strong)]">
            模型结构
          </a>
          <a href="#try" className="inline-flex h-11 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-[13.5px] font-medium text-[var(--ink-primary)] no-underline hover:border-[var(--border-strong)]">
            API 契约
          </a>
        </div>
      </section>

      {/* Darkroom Comparator */}
      <section id="result" className="mx-auto max-w-[1160px] px-5 pb-14 sm:px-8">
        <div className="rounded-3xl border border-white/12 bg-[#0b0c0e] p-6 sm:p-9 text-[#f7f8f8]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div id="dehaze-compare">
              <DehazeComparator id="dehaze-range" eager />
            </div>

            <div className="space-y-5">
              <h2 id="compare-heading" className="text-[26px] font-semibold text-white">
                样本对比与线上规格
              </h2>
              <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-5">
                <div>
                  <div className="font-mono text-[22px] font-semibold font-tabular text-white">28.05 dB</div>
                  <div className="mt-1 text-[12.5px] text-[#8a8f98]">SOTS 离线 PSNR</div>
                </div>
                <div>
                  <div className="font-mono text-[22px] font-semibold font-tabular text-white">0.9707</div>
                  <div className="mt-1 text-[12.5px] text-[#8a8f98]">SOTS 离线 SSIM</div>
                </div>
                <div>
                  <div className="font-mono text-[22px] font-semibold font-tabular text-[#f08a59]">≤ 128KB</div>
                  <div className="mt-1 text-[12.5px] text-[#8a8f98]">在线上传（PNG / JPG）</div>
                </div>
                <div>
                  <div className="font-mono text-[22px] font-semibold font-tabular text-[#f08a59]">256px</div>
                  <div className="mt-1 text-[12.5px] text-[#8a8f98]">服务端等比最长边</div>
                </div>
              </div>
              <p className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[13px] leading-relaxed text-[#b8bcc4]">
                对比仅为预生成单张样本输出，离线 SOTS 评测指标与在线 CPU 推理规格严格分开计量。
              </p>
              <div className="flex flex-wrap gap-4 text-[13.5px]">
                <a href="assets/sample_hazy.jpg" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-white/90 hover:text-[#f08a59] no-underline">
                  <span>查看原始雾图</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a href="assets/sample_dehazed.png" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-white/90 hover:text-[#f08a59] no-underline">
                  <span>查看原始去雾结果</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Model & Evaluation */}
      <section id="method" className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
        <h2 id="method-title" className="text-[26px] font-semibold text-[var(--ink-primary)] mb-6">
          模型结构与评测
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <SpotlightCard>
            <h3 className="text-[17px] font-semibold text-[var(--ink-primary)]">网络结构</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
              Tiramisu 密集连接 U-Net 生成器 + 70×70 PatchGAN 判别器。
            </p>
          </SpotlightCard>
          <SpotlightCard>
            <h3 className="text-[17px] font-semibold text-[var(--ink-primary)]">联合损失</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
              L1 重建损失 + VGG 感知损失 + 对抗损失加权联合训练。
            </p>
          </SpotlightCard>
          <SpotlightCard>
            <h3 className="text-[17px] font-semibold text-[var(--ink-primary)]">训练与校验</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
              RESIDE 合成雾图与 O-HAZE 真实雾图训练；SOTS 离线 PSNR 28.05 dB / SSIM 0.9707；导出权重逐像素一致性校验。
            </p>
          </SpotlightCard>
        </div>
      </section>

      {/* Delivery Pipeline */}
      <section id="delivery" className="mx-auto max-w-[1160px] px-5 py-8 sm:px-8">
        <h2 id="delivery-title" className="text-[26px] font-semibold text-[var(--ink-primary)] mb-5">
          服务化链路
        </h2>
        <DehazeArchDiagram />
      </section>

      {/* API Contract */}
      <section id="try" className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="demo-title" className="text-[26px] font-semibold text-[var(--ink-primary)]">
            接口契约（冻结）
          </h2>
          <ServiceAction
            serviceKey="DEHAZE_DEMO_URL"
            activeLabel="打开独立演示页"
            pendingLabel="暂未开放"
            variant="pearl"
          />
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] font-mono text-[12px] text-[var(--ink-muted)]">
                <th className="px-4 py-3 font-medium">接口 / 项</th>
                <th className="px-4 py-3 font-medium">规格说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              <tr>
                <td className="px-4 py-3.5 font-mono text-[var(--accent-live)] whitespace-nowrap">GET /health</td>
                <td className="px-4 py-3.5 text-[var(--ink-secondary)]">返回服务健康状态与运行设备（<code className="text-[12.5px]">cuda | cpu</code>）。</td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-mono text-[var(--accent-focal)] whitespace-nowrap">POST /dehaze</td>
                <td className="px-4 py-3.5 text-[var(--ink-secondary)]">
                  <code className="text-[12.5px]">multipart/form-data</code> 字段 <code className="text-[12.5px]">image</code>（PNG / JPG ≤ 128KB）；服务端按最长边 256px 等比缩放推理，返回 PNG 二进制与 <code className="text-[12.5px]">X-Processing-Time</code> 响应头；图片临时使用不留存。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-mono text-[var(--ink-muted)] whitespace-nowrap">异常状态码</td>
                <td className="px-4 py-3.5 text-[var(--ink-secondary)]">
                  <code className="text-[12.5px]">413</code> / <code className="text-[12.5px]">400</code> / <code className="text-[12.5px]">415</code> / <code className="text-[12.5px]">500</code> 附中文 <code className="text-[12.5px]">detail</code> 说明；最小实例数 0 下首次访问可能有冷启动耗时。
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </SiteShell>
  );
}
