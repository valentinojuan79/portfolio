"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SHUTTER_EASE } from "./MotionPrimitives";

const STORAGE_KEY = "vj-cinema-preloader-v1";

export default function CinemaPreloader() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let rafId = 0;
    let closeTimeout = 0;

    // Defer state activation to animation frame so React Compiler & hydration remain clean
    rafId = requestAnimationFrame(() => {
      setVisible(true);

      const step = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / duration);
        // Smooth ease-out cubic counter progression
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * 100);
        setCount(value);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          closeTimeout = window.setTimeout(() => {
            window.dispatchEvent(new Event("vj-preloader-exit"));
            setVisible(false);
          }, 110);
        }
      };

      rafId = requestAnimationFrame(step);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinema-shutter"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: SHUTTER_EASE }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-obsidian px-6 py-8 text-ivory will-change-transform sm:px-10 sm:py-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            <span>VALENTINO JUAN</span>
            <span>EXHIBITION // 2026</span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                INITIALIZING PORTFOLIO
              </p>
              <p className="mt-2 font-display text-4xl leading-none tracking-[0.02em] text-ivory uppercase sm:text-6xl">
                VALENTINO JUAN
              </p>
            </div>

            <span className="font-mono text-[clamp(3.5rem,11vw,8.5rem)] leading-none font-medium tracking-[-0.04em] tabular-nums text-ivory">
              {String(count).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
