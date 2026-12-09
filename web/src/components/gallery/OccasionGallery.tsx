"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Lightbox } from "@/components/gallery/Lightbox";
import type { GalleryPhoto } from "@/lib/content/gallery";

interface PhotoTileProps {
  photo: GalleryPhoto;
  index: number;
  total: number;
  className: string;
  sizes: string;
  onOpen: (index: number) => void;
}

function PhotoTile({ photo, index, total, className, sizes, onOpen }: PhotoTileProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open photograph ${index + 1} of ${total}: ${photo.alt}`}
      className={cn(
        "group relative block w-full cursor-zoom-in overflow-hidden border border-cement bg-cement focus-visible:outline-none",
        className,
      )}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.02]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-gold/0 transition-colors duration-300 group-hover:border-gold/60 group-focus-visible:border-gold"
      />
    </button>
  );
}

interface OccasionGalleryProps {
  occasionName: string;
  photos: GalleryPhoto[];
}

/**
 * The photographs of one occasion: a lead frame at full width, the rest in a
 * grid beneath it, and the viewer that opens from any of them.
 */
export function OccasionGallery({ occasionName, photos }: OccasionGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((index: number) => {
    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpenIndex(index);
  }, []);

  const close = useCallback(() => setOpenIndex(null), []);

  const returnFocus = useCallback(() => {
    openerRef.current?.focus();
    openerRef.current = null;
  }, []);

  const [lead, ...rest] = photos;

  return (
    <>
      <PhotoTile
        photo={lead}
        index={0}
        total={photos.length}
        className="aspect-[3/2]"
        sizes="(min-width: 1024px) 84vw, 100vw"
        onOpen={open}
      />

      {rest.length > 0 ? (
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((photo, offset) => (
            <PhotoTile
              key={photo.src}
              photo={photo}
              index={offset + 1}
              total={photos.length}
              className="aspect-[4/3]"
              sizes="(min-width: 1024px) 27vw, (min-width: 640px) 45vw, 100vw"
              onOpen={open}
            />
          ))}
        </div>
      ) : null}

      {openIndex !== null ? (
        <Lightbox
          photos={photos}
          occasionName={occasionName}
          index={openIndex}
          onClose={close}
          onIndexChange={setOpenIndex}
          onReturnFocus={returnFocus}
        />
      ) : null}
    </>
  );
}
