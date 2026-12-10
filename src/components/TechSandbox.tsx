"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Check, Radio, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiExpress,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { CINEMA_EASE, ScrollReveal } from "./MotionPrimitives";
import { TOOLKIT_PILLS } from "@/data/projects";
import {
  SYNERGIES,
  SandboxPhysicsEngine,
  type SynergyEventPayload,
} from "@/lib/sandboxPhysics";

const TECH_ICONS: Record<string, IconType> = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
};

export default function TechSandbox() {
  const arenaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pillElsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const engineRef = useRef<SandboxPhysicsEngine | null>(null);

  const [gravityOn, setGravityOn] = useState(false);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [activeSynergy, setActiveSynergy] = useState<{
    label: string;
    count: number;
    key: number;
  } | null>(null);
  const [ready, setReady] = useState(false);

  const allUnlocked = discoveredIds.length === SYNERGIES.length;

  useEffect(() => {
    const arena = arenaRef.current;
    const canvas = canvasRef.current;
    if (!arena || !canvas) return;

    const engine = new SandboxPhysicsEngine({
      arena,
      canvas,
      getPillEls: () => pillElsRef.current,
      onReady: () => setReady(true),
      onSynergy: (payload: SynergyEventPayload) => {
        setDiscoveredIds(payload.discoveredIds);
        setActiveSynergy({
          label: payload.label,
          count: payload.count,
          key: payload.timestamp,
        });
      },
    });
    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const handleToggleGravity = () => {
    const next = !gravityOn;
    setGravityOn(next);
    engineRef.current?.setGravity(next);
  };

  const handlePulse = () => {
    engineRef.current?.pulseCenter();
  };

  const handleReset = () => {
    engineRef.current?.reset();
  };

  const handlePillPointerDown = (
    idx: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    engineRef.current?.startDrag(idx, e.pointerId, e.clientX, e.clientY);
  };

  const handlePillPointerMove = (
    idx: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    engineRef.current?.moveDrag(idx, e.pointerId, e.clientX, e.clientY);
  };

  const handlePillPointerRelease = (
    idx: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    engineRef.current?.endDrag(idx, e.pointerId);
  };

  const handleArenaPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("[data-toolkit-pill='true']")) return;
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    engineRef.current?.emitShockwave(
      e.clientX - rect.left,
      e.clientY - rect.top,
      820,
      340
    );
  };

  return (
    <section
      aria-labelledby="toolkit-heading"
      className="relative z-30 border-t border-white/10 bg-[#0d0d0d] pt-24 pb-24 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          {/* Header Row with Sleek Arena Controls */}
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                TECH STACK
              </span>
              <h2
                id="toolkit-heading"
                className="mt-2 font-display text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.95] tracking-[0.01em] text-ivory uppercase"
              >
                THE TOOLKIT — DRAG &amp; PLAY
              </h2>
            </div>

            {/* Minimal Monospace Controls: GRAVITY, PULSE, RESET */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleGravity}
                aria-pressed={gravityOn}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] tracking-[0.11em] uppercase transition-colors duration-200 sm:px-4 sm:text-[11px] ${
                  gravityOn
                    ? "border-vermilion bg-vermilion/15 text-ivory"
                    : "border-hairline-strong bg-surface text-ivory/85 hover:border-ivory/50 hover:text-ivory"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-1.5 w-1.5 rounded-full transition-colors ${
                    gravityOn ? "bg-vermilion" : "bg-muted/60"
                  }`}
                />
                <ArrowDown size={12} strokeWidth={2} aria-hidden="true" />
                <span>GRAVITY: {gravityOn ? "ON" : "OFF"}</span>
              </button>

              <button
                type="button"
                onClick={handlePulse}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-3.5 py-2 font-mono text-[10px] tracking-[0.11em] text-ivory/85 uppercase transition-colors duration-200 hover:border-vermilion hover:text-vermilion sm:px-4 sm:text-[11px]"
              >
                <Radio size={12} strokeWidth={2} aria-hidden="true" />
                <span>PULSE</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline-strong bg-surface px-3.5 py-2 font-mono text-[10px] tracking-[0.11em] text-ivory/85 uppercase transition-colors duration-200 hover:border-vermilion hover:text-vermilion sm:px-4 sm:text-[11px]"
              >
                <RotateCcw size={12} strokeWidth={2} aria-hidden="true" />
                <span>RESET</span>
              </button>
            </div>
          </div>

          {/* Interactive Physics Arena Frame */}
          <div className="overflow-hidden rounded-2xl border border-hairline bg-surface">
            {/* Dot-Grid Physics Stage */}
            <div
              ref={arenaRef}
              onPointerDown={handleArenaPointerDown}
              className="sandbox-dots relative h-[410px] w-full touch-pan-y select-none overflow-hidden md:h-[390px] lg:h-[420px]"
            >
              {/* Subtle Ripple & Synergy Spark Canvas Layer */}
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
              />

              {/* Physics-Driven Tech Stack Tokens */}
              {TOOLKIT_PILLS.map((pill, idx) => {
                const Icon = TECH_ICONS[pill.name];
                return (
                  <button
                    key={pill.name}
                    ref={(el) => {
                      pillElsRef.current[idx] = el;
                    }}
                    type="button"
                    data-toolkit-pill="true"
                    data-state="idle"
                    onPointerDown={(e) => handlePillPointerDown(idx, e)}
                    onPointerMove={(e) => handlePillPointerMove(idx, e)}
                    onPointerUp={(e) => handlePillPointerRelease(idx, e)}
                    onPointerCancel={(e) => handlePillPointerRelease(idx, e)}
                    style={{
                      opacity: ready ? 1 : 0,
                      transition:
                        "opacity 0.35s ease, border-color 0.16s ease, box-shadow 0.18s ease, background-color 0.16s ease",
                    }}
                    className={`group absolute top-0 left-0 inline-flex touch-none cursor-grab items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium tracking-[-0.015em] shadow-[0_14px_32px_rgba(0,0,0,0.48)] will-change-transform active:cursor-grabbing sm:gap-3 sm:px-6 sm:py-3 sm:text-base lg:px-7 lg:py-3.5 lg:text-lg ${
                      pill.accent
                        ? "border-vermilion/80 bg-vermilion text-ivory data-[state=drag]:border-ivory data-[state=drag]:shadow-[0_18px_40px_rgba(255,59,29,0.5)] data-[state=impact]:border-ivory/80 data-[state=synergy]:border-ivory data-[state=synergy]:shadow-[0_0_28px_rgba(255,59,29,0.65)]"
                        : "border-hairline-strong bg-obsidian text-ivory hover:border-ivory/50 data-[state=drag]:border-vermilion data-[state=drag]:shadow-[0_18px_40px_rgba(255,59,29,0.28)] data-[state=impact]:border-vermilion/70 data-[state=synergy]:border-vermilion data-[state=synergy]:shadow-[0_0_28px_rgba(255,59,29,0.42)]"
                    }`}
                  >
                    {Icon && (
                      <Icon
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 transition-colors duration-150 sm:h-[18px] sm:w-[18px] lg:h-5 lg:w-5 ${
                          pill.accent
                            ? "text-ivory"
                            : "text-ivory/85 group-hover:text-ivory group-data-[state=drag]:text-vermilion group-data-[state=impact]:text-vermilion group-data-[state=synergy]:text-vermilion"
                        }`}
                      />
                    )}
                    <span className="whitespace-nowrap">{pill.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Integrated Minimal Status Bar: Synergy Ticker (Left) + Hint (Right) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline/70 bg-[#10100F] px-4 py-2.5 font-mono text-[10px] tracking-[0.12em] uppercase sm:px-5">
              {/* Left: Stack Synergy Status Ticker & Full-Stack Unlocked Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <AnimatePresence mode="wait" initial={false}>
                  {activeSynergy ? (
                    <motion.span
                      key={activeSynergy.key}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: CINEMA_EASE }}
                      className="inline-flex items-center gap-2 text-ivory"
                    >
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full bg-vermilion"
                        aria-hidden="true"
                      />
                      <span className="text-vermilion">
                        SYNERGY [{activeSynergy.count}/{SYNERGIES.length}]:
                      </span>
                      <span>{activeSynergy.label}</span>
                    </motion.span>
                  ) : (
                    <span
                      key="idle-ticker"
                      className="inline-flex items-center gap-2 text-muted/80"
                    >
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full bg-hairline-strong"
                        aria-hidden="true"
                      />
                      <span>
                        SYNERGY [0/{SYNERGIES.length}] — COLLIDE PAIRED STACKS
                      </span>
                    </span>
                  )}
                </AnimatePresence>

                {allUnlocked && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: CINEMA_EASE }}
                    className="inline-flex items-center gap-1 rounded-full border border-vermilion/60 bg-vermilion/15 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.11em] text-vermilion"
                  >
                    <span>FULL-STACK UNLOCKED</span>
                    <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                  </motion.span>
                )}
              </div>

              {/* Right: Subtle Interaction Hint */}
              <span aria-hidden="true" className="text-muted/70">
                GRAB &amp; TOSS TOKENS
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
