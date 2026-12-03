import { useEffect } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";

export interface LightboxSlide {
  src: string;
  caption: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ slides, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null && slides[index] !== undefined;

  useEffect(() => {
    if (!isOpen || index === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onNavigate((index - 1 + slides.length) % slides.length);
      else if (e.key === "ArrowRight") onNavigate((index + 1) % slides.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, index, slides.length, onClose, onNavigate]);

  if (!isOpen || index === null) return null;
  const current = slides[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[70] flex flex-col justify-between bg-black/94 p-4 sm:p-6 text-[#f7f8f8] backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-4">
        <span className="font-mono text-[12px] text-[#8a8f98]">
          {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-2">
          <a
            href={current.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 text-[12.5px] text-white no-underline hover:bg-white/20"
          >
            <span>原图</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭灯箱"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white cursor-pointer hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-4 min-h-0">
        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((index - 1 + slides.length) % slides.length)}
            aria-label="上一张"
            className="absolute left-0 sm:left-2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white cursor-pointer hover:bg-white/20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.caption}
          className="max-h-[75vh] max-w-[92vw] sm:max-w-[82vw] rounded-xl object-contain shadow-2xl"
        />

        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((index + 1) % slides.length)}
            aria-label="下一张"
            className="absolute right-0 sm:right-2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white cursor-pointer hover:bg-white/20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-4 text-[13.5px] text-[#d2d4d9]">
        <span>{current.caption}</span>
        <span className="hidden sm:inline font-mono text-[11.5px] text-[#8a8f98]">
          ← / → 切换 · ESC 关闭
        </span>
      </div>
    </div>
  );
}
