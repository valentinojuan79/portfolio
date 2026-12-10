"use client";

import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export type PreviewImage = { src: string; alt: string; title: string };

export default function ImagePreview({
  image,
  priority = false,
  sizes = "(max-width: 700px) 92vw, 65vw",
  className = "",
  caption = true,
  stageBg = "#1C1C1A",
  lightStage = false,
}: {
  image: PreviewImage;
  priority?: boolean;
  sizes?: string;
  className?: string;
  caption?: boolean;
  stageBg?: string;
  lightStage?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog?.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <figure className={`min-w-0 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Inspect ${image.title}`}
        style={{ backgroundColor: stageBg }}
        className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl p-3 text-left sm:p-5 lg:p-7 ${
          lightStage ? "ring-1 ring-ink/10" : "ring-1 ring-hairline"
        }`}
      >
        <div className="relative overflow-hidden rounded-xl bg-obsidian shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
          <Image
            src={image.src}
            alt={image.alt}
            width={1920}
            height={1080}
            priority={priority}
            sizes={sizes}
            className="block h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.02]"
          />
          <span
            className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-obsidian/85 text-ivory transition-colors duration-200 group-hover:bg-vermilion"
            aria-hidden="true"
          >
            <Maximize2 size={14} strokeWidth={2} />
          </span>
        </div>
      </button>

      {caption && (
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
          <span>{image.title}</span>
          <span className="opacity-70">CLICK TO ENLARGE</span>
        </figcaption>
      )}

      <dialog
        ref={dialogRef}
        className="exhibition-lightbox"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-6">
            <h2
              id={titleId}
              className="font-mono text-xs tracking-[0.1em] text-ivory uppercase"
            >
              {image.title}
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close image preview"
              autoFocus
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline text-ivory transition-colors duration-200 hover:border-vermilion hover:bg-vermilion"
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>
          <div className="bg-obsidian p-4 sm:p-6">
            <Image
              src={image.src}
              alt={image.alt}
              width={1920}
              height={1080}
              sizes="94vw"
              className="mx-auto block h-auto max-h-[72dvh] w-auto max-w-full rounded-xl object-contain"
            />
          </div>
          <div className="flex items-center justify-between border-t border-hairline px-5 py-3 font-mono text-[11px] tracking-[0.06em] text-muted uppercase sm:px-6">
            <span className="truncate">{image.alt}</span>
            <span className="shrink-0">ESC TO CLOSE</span>
          </div>
        </div>
      </dialog>
    </figure>
  );
}
