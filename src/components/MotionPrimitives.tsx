"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

export const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;
export const SHUTTER_EASE = [0.76, 0, 0.24, 1] as const;

export function MaskedLine({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.04em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.78, delay, ease: CINEMA_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.68, delay, ease: CINEMA_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({
  children,
  strength = 10,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 300, damping: 20, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 300, damping: 20, mass: 0.45 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, relX)) * strength);
    rawY.set(Math.max(-1, Math.min(1, relY)) * strength);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxPortrait({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 1024px) 92vw, 38vw",
  lightSurface = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  lightSurface?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-26, 26]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ clipPath: "inset(10% 0% 0% 0%)", opacity: 0, y: 24 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: CINEMA_EASE }}
      className={`relative aspect-[4/5] w-full overflow-hidden rounded-2xl ${
        lightSurface
          ? "bg-[#E2DDD2] ring-1 ring-ink/10"
          : "bg-surface ring-1 ring-hairline"
      }`}
    >
      <motion.div
        style={{ y }}
        className="relative -inset-y-8 h-[calc(100%+64px)] w-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
      </motion.div>
    </motion.div>
  );
}

export function GiantMagneticCopyButton({
  email,
  size = "lg",
}: {
  email: string;
  size?: "lg" | "md";
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2100);
    } catch {
      // Fallback ignored when clipboard unavailable
    }
  }

  const dims =
    size === "lg"
      ? "h-32 w-32 sm:h-40 sm:w-40"
      : "h-28 w-28 sm:h-32 sm:w-32";

  return (
    <Magnetic strength={14}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className={`group relative flex cursor-pointer items-center justify-center rounded-full bg-vermilion text-center font-mono text-[11px] font-medium tracking-[0.12em] text-ivory uppercase transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97] ${dims}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.2, ease: CINEMA_EASE }}
              className="flex flex-col items-center gap-1"
            >
              <Check size={18} strokeWidth={2.5} />
              <span>COPIED ✓</span>
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.2, ease: CINEMA_EASE }}
              className="flex flex-col items-center leading-snug"
            >
              <span>COPY</span>
              <span>EMAIL</span>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </Magnetic>
  );
}
