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
import { useEffect, useRef, useState, type ReactNode } from "react";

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
    <span className={`block overflow-hidden py-[0.06em] -my-[0.06em] ${className}`}>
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

class HorizontalCurtainController {
  private frame: HTMLDivElement;
  private colorLayer: HTMLDivElement;
  private onToggleAria: (isColor: boolean) => void;

  private curLeft = 0;
  private curRight = 0;
  private targetLeft = 0;
  private targetRight = 0;

  private entrySide: "left" | "right" = "left";
  private hovering = false;
  private dragging = false;
  private touchLocked = false;
  private startX = 0;
  private startY = 0;
  private movedHorizontally = false;
  private reducedMotion = false;

  private rafId = 0;
  private lastTime = 0;
  private needsPaint = true;

  constructor(opts: {
    frame: HTMLDivElement;
    colorLayer: HTMLDivElement;
    onToggleAria: (isColor: boolean) => void;
  }) {
    this.frame = opts.frame;
    this.colorLayer = opts.colorLayer;
    this.onToggleAria = opts.onToggleAria;
    this.reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    this.applyMask();
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  public destroy() {
    cancelAnimationFrame(this.rafId);
  }

  private getXPct(clientX: number): number {
    const rect = this.frame.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
  }

  public handleMouseEnter(clientX: number) {
    const xPct = this.getXPct(clientX);
    this.hovering = true;
    this.touchLocked = false;

    const isRetracted = Math.abs(this.curRight - this.curLeft) < 1;

    if (xPct >= 50) {
      this.entrySide = "right";
      if (isRetracted) {
        this.curLeft = 100;
        this.curRight = 100;
      }
      this.targetLeft = xPct;
      this.targetRight = 100;
    } else {
      this.entrySide = "left";
      if (isRetracted) {
        this.curLeft = 0;
        this.curRight = 0;
      }
      this.targetLeft = 0;
      this.targetRight = xPct;
    }

    this.needsPaint = true;
  }

  public handleMouseMove(clientX: number) {
    if (!this.hovering) {
      this.handleMouseEnter(clientX);
      return;
    }
    const xPct = this.getXPct(clientX);
    if (this.entrySide === "right") {
      this.targetRight = 100;
      this.targetLeft = xPct;
    } else {
      this.targetLeft = 0;
      this.targetRight = xPct;
    }
    this.needsPaint = true;
  }

  public handleMouseLeave(clientX: number) {
    this.hovering = false;
    const xPct = this.getXPct(clientX);
    if (xPct >= 50) {
      this.targetLeft = 100;
      this.targetRight = 100;
    } else {
      this.targetLeft = 0;
      this.targetRight = 0;
    }
    this.needsPaint = true;
  }

  public handleTouchDown(clientX: number, clientY: number) {
    this.startX = clientX;
    this.startY = clientY;
    this.movedHorizontally = false;
    this.dragging = true;
  }

  public handleTouchMove(clientX: number, clientY: number) {
    if (!this.dragging) return;
    const dx = Math.abs(clientX - this.startX);
    const dy = Math.abs(clientY - this.startY);

    if (!this.movedHorizontally && dx > 8 && dx > dy) {
      this.movedHorizontally = true;
      this.touchLocked = false;
      const startPct = this.getXPct(this.startX);
      const isRetracted = Math.abs(this.curRight - this.curLeft) < 1;

      if (startPct >= 50) {
        this.entrySide = "right";
        if (isRetracted) {
          this.curLeft = 100;
          this.curRight = 100;
        }
      } else {
        this.entrySide = "left";
        if (isRetracted) {
          this.curLeft = 0;
          this.curRight = 0;
        }
      }
    }

    if (this.movedHorizontally) {
      const xPct = this.getXPct(clientX);
      if (this.entrySide === "right") {
        this.targetRight = 100;
        this.targetLeft = xPct;
      } else {
        this.targetLeft = 0;
        this.targetRight = xPct;
      }
      this.needsPaint = true;
    }
  }

  public handleTouchUp(clientX: number, clientY: number) {
    const dx = Math.abs(clientX - this.startX);
    const dy = Math.abs(clientY - this.startY);
    this.dragging = false;

    if (!this.movedHorizontally && dx <= 10 && dy <= 10) {
      this.toggleFullColor();
      return;
    }

    if (this.movedHorizontally) {
      const span = this.curRight - this.curLeft;
      if (span >= 45) {
        this.touchLocked = true;
        this.targetLeft = 0;
        this.targetRight = 100;
      } else {
        this.touchLocked = false;
        if (this.entrySide === "right") {
          this.targetLeft = 100;
          this.targetRight = 100;
        } else {
          this.targetLeft = 0;
          this.targetRight = 0;
        }
      }
      this.onToggleAria(this.touchLocked);
      this.needsPaint = true;
    }
  }

  public handleTouchCancel() {
    this.dragging = false;
    if (!this.touchLocked) {
      this.targetLeft = 0;
      this.targetRight = 0;
      this.needsPaint = true;
    }
  }

  public toggleFullColor() {
    this.touchLocked = !this.touchLocked;
    if (this.touchLocked) {
      if (Math.abs(this.curRight - this.curLeft) < 1) {
        this.curLeft = 0;
        this.curRight = 0;
      }
      this.targetLeft = 0;
      this.targetRight = 100;
    } else {
      this.targetLeft = 0;
      this.targetRight = 0;
    }
    this.onToggleAria(this.touchLocked);
    this.needsPaint = true;
  }

  private applyMask() {
    const span = this.curRight - this.curLeft;
    if (span < 0.2) {
      this.colorLayer.style.opacity = "0";
      return;
    }

    const feather = Math.min(10, span * 0.5);
    const leftSoft = this.curLeft <= 0.5 ? 0 : feather;
    const rightSoft = this.curRight >= 99.5 ? 0 : feather;

    const p0 = Math.max(0, this.curLeft - leftSoft).toFixed(2);
    const p1 = this.curLeft.toFixed(2);
    const p2 = this.curRight.toFixed(2);
    const p3 = Math.min(100, this.curRight + rightSoft).toFixed(2);

    const mask = `linear-gradient(to right, transparent ${p0}%, black ${p1}%, black ${p2}%, transparent ${p3}%)`;
    this.colorLayer.style.maskImage = mask;
    this.colorLayer.style.webkitMaskImage = mask;
    this.colorLayer.style.opacity = "1";
  }

  private tick = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    const baseLerp = this.hovering || this.dragging ? 0.12 : 0.09;
    const alpha = this.reducedMotion ? 1 : 1 - Math.pow(1 - baseLerp, dt * 60);

    const dl = this.targetLeft - this.curLeft;
    const dr = this.targetRight - this.curRight;

    if (Math.abs(dl) > 0.03 || Math.abs(dr) > 0.03) {
      this.curLeft += dl * alpha;
      this.curRight += dr * alpha;
      this.applyMask();
    } else if (
      this.needsPaint ||
      this.curLeft !== this.targetLeft ||
      this.curRight !== this.targetRight
    ) {
      this.curLeft = this.targetLeft;
      this.curRight = this.targetRight;
      this.applyMask();
      this.needsPaint = false;
    }

    this.rafId = requestAnimationFrame(this.tick);
  };
}

export function ParallaxPortrait({
  src,
  bwSrc = "/about/about-bw.png",
  alt,
  priority = false,
  sizes = "(max-width: 768px) 58vw, 38vw",
  lightSurface = false,
}: {
  src: string;
  bwSrc?: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  lightSurface?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const colorLayerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<HorizontalCurtainController | null>(null);
  const [isColorAria, setIsColorAria] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-26, 26]);

  useEffect(() => {
    const frame = containerRef.current;
    const colorLayer = colorLayerRef.current;
    if (!frame || !colorLayer) return;

    const controller = new HorizontalCurtainController({
      frame,
      colorLayer,
      onToggleAria: setIsColorAria,
    });
    controllerRef.current = controller;

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
  }, []);

  return (
    <div className="flex items-stretch md:block">
      {/* Left Column on Mobile (57% width); Full Column on Desktop (md+) */}
      <div className="w-[57%] shrink-0 md:w-full">
        <motion.div
          ref={containerRef}
          role="button"
          tabIndex={0}
          aria-pressed={isColorAria}
          aria-label={`${alt} portrait — swipe across or tap to reveal color`}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            controllerRef.current?.handleMouseEnter(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") {
              controllerRef.current?.handleMouseMove(e.clientX);
            } else {
              controllerRef.current?.handleTouchMove(e.clientX, e.clientY);
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== "mouse") return;
            controllerRef.current?.handleMouseLeave(e.clientX);
          }}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse") return;
            controllerRef.current?.handleTouchDown(e.clientX, e.clientY);
          }}
          onPointerUp={(e) => {
            if (e.pointerType === "mouse") return;
            controllerRef.current?.handleTouchUp(e.clientX, e.clientY);
          }}
          onPointerCancel={(e) => {
            if (e.pointerType === "mouse") return;
            controllerRef.current?.handleTouchCancel();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              controllerRef.current?.toggleFullColor();
            }
          }}
          initial={{ clipPath: "inset(10% 0% 0% 0%)", opacity: 0, y: 24 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: CINEMA_EASE }}
          className={`relative aspect-[4/4.6] w-full touch-pan-y cursor-ew-resize select-none overflow-hidden rounded-2xl border md:aspect-[4/5] ${
            lightSurface
              ? "border-black/10 bg-[#E2DDD2]"
              : "border-white/10 bg-surface"
          }`}
        >
          {/* Base Layer: Default Monochrome Portrait */}
          <motion.div
            style={{ y }}
            className="relative -inset-y-8 h-[calc(100%+64px)] w-full will-change-transform"
          >
            <Image
              src={bwSrc}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover object-top"
            />
          </motion.div>

          {/* Top Layer: Exact-Aligned Color Portrait Driven by 60fps rAF Lerp Curtain */}
          <div
            ref={colorLayerRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0"
          >
            <motion.div
              style={{ y }}
              className="relative -inset-y-8 h-[calc(100%+64px)] w-full will-change-transform"
            >
              <Image
                src={src}
                alt=""
                fill
                priority={priority}
                sizes={sizes}
                className="object-cover object-top"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Mobile-Only Asymmetric Side Info Stack (< 768px) */}
      <dl
        className={`flex flex-1 flex-col justify-between pl-4 md:hidden ${
          lightSurface ? "text-ink" : "text-ivory"
        }`}
      >
        <div className="border-t border-current/10 pt-2.5">
          <dt className="font-mono text-[10px] tracking-[0.13em] uppercase opacity-55">
            BASED IN
          </dt>
          <dd className="mt-1 text-xs font-medium tracking-[-0.01em]">
            Yogyakarta, ID
          </dd>
        </div>

        <div className="border-t border-current/10 pt-2.5">
          <dt className="font-mono text-[10px] tracking-[0.13em] uppercase opacity-55">
            FOCUS
          </dt>
          <dd className="mt-1 text-xs font-medium tracking-[-0.01em]">
            Full-Stack Web
          </dd>
        </div>

        <div className="border-t border-current/10 pt-2.5">
          <dt className="font-mono text-[10px] tracking-[0.13em] uppercase opacity-55">
            STATUS
          </dt>
          <dd className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium tracking-[-0.01em]">
            <span
              aria-hidden="true"
              className="pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion"
            />
            <span>Open to work</span>
          </dd>
        </div>
      </dl>
    </div>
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

  const padding = size === "lg" ? "px-6 py-3" : "px-5 py-2.5";

  return (
    <Magnetic strength={6}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className={`group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] font-mono text-[11px] font-medium tracking-[0.12em] text-ivory uppercase backdrop-blur-md transition-all duration-200 hover:border-white/40 hover:bg-ivory hover:text-obsidian active:scale-[0.98] ${padding}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18, ease: CINEMA_EASE }}
              className="inline-flex items-center gap-2"
            >
              <Check
                size={13}
                strokeWidth={2.4}
                aria-hidden="true"
                className="text-vermilion"
              />
              <span>COPIED</span>
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18, ease: CINEMA_EASE }}
              className="inline-flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-vermilion transition-transform duration-200 group-hover:scale-110"
              />
              <span>COPY EMAIL</span>
              <span
                aria-hidden="true"
                className="text-ivory/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-obsidian"
              >
                ↗
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </Magnetic>
  );
}
