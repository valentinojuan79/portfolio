"use client";

import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { CINEMA_EASE, ScrollReveal } from "./MotionPrimitives";
import { TOOLKIT_PILLS } from "@/data/projects";

export default function TechSandbox() {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [resetKey, setResetKey] = useState(0);

  return (
    <section
      aria-labelledby="toolkit-heading"
      className="bg-obsidian pb-24 sm:pb-32 lg:pb-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          {/* Header Row */}
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                INTERACTIVE SANDBOX
              </span>
              <h2
                id="toolkit-heading"
                className="mt-2 font-display text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.88] tracking-[0.01em] text-ivory uppercase"
              >
                THE TOOLKIT — DRAG &amp; PLAY
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setResetKey((k) => k + 1)}
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-hairline-strong bg-surface px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-ivory uppercase transition-colors duration-200 hover:border-vermilion hover:text-vermilion md:inline-flex"
            >
              <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
              <span>RESET</span>
            </button>
          </div>

          {/* Desktop Interactive Draggable Arena */}
          <div
            ref={arenaRef}
            className="sandbox-dots relative hidden h-[340px] w-full overflow-hidden rounded-2xl border border-hairline bg-surface md:block"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-5 bottom-4 font-mono text-[10px] tracking-[0.12em] text-muted/70 uppercase"
            >
              GRAB &amp; TOSS TOKENS INSIDE ARENA
            </div>

            {TOOLKIT_PILLS.map((pill, idx) => (
              <motion.div
                key={`${pill.name}-${resetKey}`}
                drag
                dragConstraints={arenaRef}
                dragElastic={0.2}
                dragTransition={{ bounceStiffness: 320, bounceDamping: 22 }}
                initial={{ opacity: 0, scale: 0.85, rotate: pill.rotate }}
                animate={{ opacity: 1, scale: 1, rotate: pill.rotate }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.04,
                  ease: CINEMA_EASE,
                }}
                whileHover={{ scale: 1.05 }}
                whileDrag={{ scale: 1.08, cursor: "grabbing", zIndex: 30 }}
                style={{
                  left: `${pill.x}%`,
                  top: `${pill.y}%`,
                }}
                className={`absolute cursor-grab select-none rounded-full border px-7 py-3.5 text-lg font-medium tracking-[-0.02em] shadow-[0_14px_34px_rgba(0,0,0,0.45)] will-change-transform lg:px-8 lg:py-4 lg:text-xl ${
                  pill.accent
                    ? "border-vermilion/60 bg-vermilion text-ivory"
                    : "border-hairline-strong bg-obsidian text-ivory hover:border-ivory/50"
                }`}
              >
                {pill.name}
              </motion.div>
            ))}
          </div>

          {/* Mobile Clean Static Tactile Grid Fallback */}
          <div className="sandbox-dots flex flex-wrap gap-3 rounded-2xl border border-hairline bg-surface p-6 md:hidden">
            {TOOLKIT_PILLS.map((pill) => (
              <span
                key={pill.name}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium tracking-[-0.01em] ${
                  pill.accent
                    ? "border-vermilion bg-vermilion text-ivory"
                    : "border-hairline-strong bg-obsidian text-ivory"
                }`}
              >
                {pill.name}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
