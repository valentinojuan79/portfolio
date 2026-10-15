"use client";

import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export type PreviewImage = { src: string; alt: string; title: string };

export default function ImagePreview({ image, priority = false, sizes = "(max-width: 700px) 90vw, 65vw", className = "", caption = true }: { image: PreviewImage; priority?: boolean; sizes?: string; className?: string; caption?: boolean }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => { if (dialog?.open) dialog.close(); document.body.style.overflow = previousOverflow; };
  }, [open]);
  return (
    <figure className={`image-preview ${className}`}>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Open ${image.title}`} className="image-preview-trigger"><Image src={image.src} alt={image.alt} width={1920} height={1080} priority={priority} sizes={sizes} /><span className="image-preview-expand" aria-hidden="true"><Maximize2 size={20} /></span></button>
      {caption && <figcaption>{image.title}<span>Click to enlarge</span></figcaption>}
      <dialog ref={dialogRef} className="studio-dialog" aria-labelledby={titleId} onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className="studio-dialog-content"><div className="studio-dialog-heading"><h2 id={titleId}>{image.title}</h2><button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close image preview" autoFocus><X size={22} /></button></div><div className="studio-dialog-image"><Image src={image.src} alt={image.alt} width={1920} height={1080} sizes="95vw" /></div><p>Press Escape or click outside to close</p></div>
      </dialog>
    </figure>
  );
}
