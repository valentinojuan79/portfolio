"use client";

import {
  MotionConfig,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

function EditorialViewCursor() {
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const rawOpacity = useMotionValue(0);
  const rawScale = useMotionValue(0.84);
  const [cursorLabel, setCursorLabel] = useState<"VIEW CASE" | "VIEW ARCHIVE">(
    "VIEW CASE"
  );

  const x = useSpring(rawX, { stiffness: 480, damping: 34, mass: 0.32 });
  const y = useSpring(rawY, { stiffness: 480, damping: 34, mass: 0.32 });
  const opacity = useSpring(rawOpacity, { stiffness: 360, damping: 30 });
  const scale = useSpring(rawScale, { stiffness: 420, damping: 28 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!canHover.matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX + 16);
      rawY.set(e.clientY + 16);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      const mode = cursorEl?.dataset.cursor;

      if (mode === "case" || mode === "archive") {
        const nextLabel = mode === "archive" ? "VIEW ARCHIVE" : "VIEW CASE";
        setCursorLabel((prev) => (prev === nextLabel ? prev : nextLabel));
        rawOpacity.set(1);
        rawScale.set(1);
      } else {
        rawOpacity.set(0);
        rawScale.set(0.84);
      }
    };

    const handleHide = () => {
      rawOpacity.set(0);
      rawScale.set(0.84);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", handleHide);
    document.addEventListener("pointerleave", handleHide);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", handleHide);
      document.removeEventListener("pointerleave", handleHide);
    };
  }, [rawOpacity, rawScale, rawX, rawY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, opacity, scale }}
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden items-center gap-2 rounded-full border border-white/20 bg-[#0d0d0d]/90 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-ivory uppercase shadow-[0_14px_36px_rgba(0,0,0,0.6)] backdrop-blur-md will-change-transform [@media(hover:hover)_and_(pointer:fine)]:inline-flex"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
      <span>{cursorLabel}</span>
      <ArrowUpRight size={13} strokeWidth={2.2} className="text-ivory/85" />
    </motion.div>
  );
}

export default function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <EditorialViewCursor />
    </MotionConfig>
  );
}
