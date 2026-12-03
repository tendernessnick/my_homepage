import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Music } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Lightbox, type LightboxSlide } from "@/components/Lightbox";
import { LIFE_PHOTOS, MEDIA_SHELF, PLAYLIST, PORTRAIT_SHOTS } from "@/data/life";
import { cn } from "@/lib/cn";

type MediaFilter = "all" | "film" | "series" | "book";

const TICKS = [
  { id: "gallery", label: "12 帧摄影" },
  { id: "places", label: "拍摄途中" },
  { id: "friend", label: "日常兴趣" },
  { id: "media", label: "片单书架" },
  { id: "listening", label: "歌单" },
];

export function LifePage() {
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("all");
  const [slides, setSlides] = useState<LightboxSlide[]>([]);
  const [slideIdx, setSlideIdx] = useState<number | null>(null);

  const visibleMedia = MEDIA_SHELF.filter(
    (m) => mediaFilter === "all" || m.category === mediaFilter
  );

  const openGallery = (idx: number) => {
    setSlides(LIFE_PHOTOS.map((p) => ({ src: p.src, caption: `#${p.id} · ${p.caption}` })));
    setSlideIdx(idx);
  };

  return (
    <SiteShell
      activePage="life"
      ticks={TICKS}
      prevPage={{ label: "简历", href: "cv.html" }}
      nextPage={{ label: "联系", href: "contact.html" }}
    >
      {/* Hero Banner */}
      <section className="mx-auto max-w-[1160px] px-5 pt-4 pb-10 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-[36px] sm:text-[46px] font-semibold tracking-tight text-[var(--ink-primary)]">
            生活与影像
          </h1>
          <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">
            网球 · 摄影 · 剪辑
          </span>
        </div>
        <figure className="mt-6 m-0 w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] h-[230px] sm:h-[340px] lg:h-[420px]">
          <img
            src="assets/intro-hero.jpg"
            alt="上海外滩蓝调时刻"
            width={1920}
            height={1200}
            loading="eager"
            className="h-full w-full object-cover object-[center_42%]"
          />
        </figure>
      </section>

      {/* 12 Photos Contact Sheet */}
      <section id="gallery" className="mx-auto max-w-[1160px] px-5 pb-16 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 id="photos-title" className="text-[26px] sm:text-[30px] font-semibold text-[var(--ink-primary)]">
            摄影接触印样 (12)
          </h2>
          <span className="font-mono text-[12px] text-[var(--ink-muted)]">
            点击任意一帧进入暗房灯箱（支持 ← / → 切换）
          </span>
        </div>

        <div id="shots" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LIFE_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openGallery(idx)}
              className="spotlight-card group flex flex-col overflow-hidden rounded-2xl p-0 text-left cursor-zoom-in hover:-translate-y-0.5"
            >
              <span className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-panel)]">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_22%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-[12.5px] text-[var(--ink-secondary)]">
                <span className="truncate">{photo.caption}</span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">#{photo.id}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Portrait Shots */}
      <section id="places" className="border-y border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 id="places-title" className="text-[26px] font-semibold text-[var(--ink-primary)] mb-6">
            拍摄途中
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {PORTRAIT_SHOTS.map((shot) => (
              <div
                key={shot.src}
                className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] aspect-[3/4]"
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={675}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Interests */}
      <section id="friend" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8">
        <h2 id="daily-title" className="text-[26px] font-semibold text-[var(--ink-primary)] mb-6">
          日常兴趣
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <SpotlightCard as="article" className="flex flex-col gap-3">
            <h3 className="text-[18px] font-semibold text-[var(--ink-primary)]">网球</h3>
            <p className="text-[14px] text-[var(--ink-secondary)]">
              曾任校网球协会社长，组织训练并参与校级比赛执裁。
            </p>
            <div className="mt-auto pt-2">
              <a href="works.html#weather-helper" className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--accent-focal)] no-underline hover:underline">
                <span>网球天气助手</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>

          <SpotlightCard as="article" className="flex flex-col gap-3">
            <h3 className="text-[18px] font-semibold text-[var(--ink-primary)]">摄影与剪辑</h3>
            <p className="text-[14px] text-[var(--ink-secondary)]">
              PR / 剪映视频剪辑、Lightroom / Photoshop 修图，曾任学院新闻部部长。
            </p>
            <div className="mt-auto pt-2">
              <a href="works.html#wx" className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--accent-focal)] no-underline hover:underline">
                <span>代表推文</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>

          <SpotlightCard as="article" className="flex flex-col gap-3">
            <h3 className="text-[18px] font-semibold text-[var(--ink-primary)]">交流</h3>
            <p className="text-[14px] text-[var(--ink-secondary)]">
              上海出发，现于深圳实习；英语可作交流语言（雅思 7.0）。
            </p>
            <div className="mt-auto pt-2">
              <a href="contact.html" className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--accent-focal)] no-underline hover:underline">
                <span>联系我</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Media Shelf + Playlist */}
      <section id="media" className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]/50 py-14 sm:py-18">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <h2 id="shelf-title" className="text-[26px] font-semibold text-[var(--ink-primary)]">
              片单与书架
            </h2>
            <div role="group" aria-label="筛选书影音" className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: "全部" },
                  { id: "film", label: "电影" },
                  { id: "series", label: "番剧" },
                  { id: "book", label: "书籍" },
                ] as const
              ).map((tab) => {
                const active = mediaFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMediaFilter(tab.id)}
                    className={cn(
                      "relative h-9 rounded-lg px-3.5 text-[13px] font-medium cursor-pointer transition-colors",
                      active ? "text-[var(--ink-primary)]" : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="media-filter-pill"
                        className="absolute inset-0 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)]"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {visibleMedia.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col"
              >
                <div className="aspect-[2/3] overflow-hidden bg-[var(--bg-panel)]">
                  <img
                    src={item.poster}
                    alt={`${item.title}封面`}
                    width={480}
                    height={720}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3 space-y-0.5">
                  <div className="text-[13.5px] font-semibold text-[var(--ink-primary)] leading-snug">
                    {item.title}
                  </div>
                  <div className="text-[11.5px] text-[var(--ink-muted)]">{item.sub}</div>
                </div>
              </article>
            ))}
          </div>

          {/* Playlist */}
          <div id="listening" className="mt-14">
            <h3 id="listening-title" className="flex items-center gap-2 text-[20px] font-semibold text-[var(--ink-primary)] mb-5">
              <Music className="h-4 w-4 text-[var(--accent-focal)]" />
              <span>歌单</span>
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PLAYLIST.map((song) => (
                <SpotlightCard key={song.title} as="article" className="flex items-center gap-4 p-4">
                  <img
                    src={song.cover}
                    alt={`${song.title} 封面`}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-[15px] font-semibold text-[var(--ink-primary)]">
                      {song.title}
                    </div>
                    <div className="text-[12.5px] text-[var(--ink-muted)]">{song.artist}</div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        slides={slides}
        index={slideIdx}
        onClose={() => setSlideIdx(null)}
        onNavigate={setSlideIdx}
      />
    </SiteShell>
  );
}
