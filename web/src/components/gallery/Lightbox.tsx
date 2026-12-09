import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { GalleryPhoto } from "@/lib/content/gallery";

interface LightboxProps {
  photos: GalleryPhoto[];
  occasionName: string;
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  onReturnFocus: () => void;
}

/**
 * Full-size viewer for one occasion. Opens over the page without changing the
 * URL, cycles within the occasion, and hands focus back to the photograph that
 * opened it when it closes.
 */
export function Lightbox({
  photos,
  occasionName,
  index,
  onClose,
  onIndexChange,
  onReturnFocus,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);
  const photo = photos[index];
  const total = photos.length;

  const go = useCallback(
    (delta: number) => {
      onIndexChange((index + delta + total) % total);
    },
    [index, onIndexChange, total],
  );

  const close = useCallback(() => {
    onClose();
    onReturnFocus();
  }, [onClose, onReturnFocus]);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])",
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [close, go]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${occasionName} — photograph viewer`}
      data-surface="dark"
      className="fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-limestone/15 px-5 py-3 sm:px-8">
        <p className="min-w-0 truncate font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-limestone/60">
          {occasionName}
        </p>
        <div className="flex items-center gap-5">
          <p
            aria-live="polite"
            className="font-mono text-[0.625rem] tracking-[0.16em] text-gold"
          >
            {index + 1} / {total}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close viewer"
            className="flex h-11 w-11 items-center justify-center border border-limestone/25 font-mono text-[0.875rem] leading-none text-limestone transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:border-gold focus-visible:outline-none"
          >
            <span aria-hidden="true">&#10005;</span>
          </button>
        </div>
      </div>

      <div
        className="relative min-h-0 flex-1"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          className="pointer-events-none object-contain p-2 sm:p-6"
        />

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photograph"
          className="absolute inset-y-0 left-0 flex w-12 items-center justify-center text-limestone/70 transition-colors duration-200 hover:text-gold focus-visible:text-gold focus-visible:outline-none sm:w-16"
        >
          <span aria-hidden="true" className="text-[1.5rem] leading-none">
            &#8592;
          </span>
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photograph"
          className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-limestone/70 transition-colors duration-200 hover:text-gold focus-visible:text-gold focus-visible:outline-none sm:w-16"
        >
          <span aria-hidden="true" className="text-[1.5rem] leading-none">
            &#8594;
          </span>
        </button>
      </div>

      <div
        className="border-t border-limestone/15 px-5 py-4 sm:px-8"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const end = event.changedTouches[0]?.clientX ?? null;
          touchStart.current = null;
          if (start === null || end === null) return;
          const delta = end - start;
          if (Math.abs(delta) < 40) return;
          go(delta < 0 ? 1 : -1);
        }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          {photo.caption ? (
            <p className="max-w-2xl text-[0.875rem] leading-[1.7] text-limestone/80">
              {photo.caption}
            </p>
          ) : null}
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-limestone/40">
            &#8592; &#8594; to move · Esc to close
          </p>
        </div>
      </div>
    </div>
  );
}
