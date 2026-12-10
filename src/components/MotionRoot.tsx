"use client";

import {
  MotionConfig,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, type ReactNode } from "react";

function CircularViewCursor() {
  const rawX = useMotionValue(-140);
  const rawY = useMotionValue(-140);
  const rawOpacity = useMotionValue(0);
  const rawScale = useMotionValue(0.5);

  const x = useSpring(rawX, { stiffness: 440, damping: 34, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 440, damping: 34, mass: 0.4 });
  const opacity = useSpring(rawOpacity, { stiffness: 360, damping: 30 });
  const scale = useSpring(rawScale, { stiffness: 420, damping: 28 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      // Center the 92px circular badge directly on the pointer
      rawX.set(e.clientX - 46);
      rawY.set(e.clientY - 46);

      const target = e.target as HTMLElement | null;
      const isOverCard = Boolean(target?.closest("[data-cursor='case']"));
      rawOpacity.set(isOverCard ? 1 : 0);
      rawScale.set(isOverCard ? 1 : 0.5);
    };

    const handlePointerLeave = () => {
      rawOpacity.set(0);
      rawScale.set(0.5);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [rawOpacity, rawScale, rawX, rawY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, opacity, scale }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden h-[92px] w-[92px] flex-col items-center justify-center rounded-full bg-vermilion text-center font-mono text-[10px] font-medium leading-tight tracking-[0.12em] text-ivory uppercase shadow-[0_14px_38px_rgba(255,59,29,0.35)] will-change-transform [@media(pointer:fine)]:flex"
    >
      <span>VIEW</span>
      <span>CASE</span>
    </motion.div>
  );
}

export default function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <CircularViewCursor />
    </MotionConfig>
  );
}
