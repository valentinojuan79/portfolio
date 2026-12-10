"use client";

import { useState } from "react";
import { getCircuitPath, type FerrariF1Data } from "@/data/after-hours";
import { CountdownDisplay } from "./CountdownDisplay";

export default function FerrariCard({
  data,
  logoSrc,
  leclercSrc,
  hamiltonSrc,
}: {
  data: FerrariF1Data;
  logoSrc: string | null;
  leclercSrc: string | null;
  hamiltonSrc: string | null;
}) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [leclercFailed, setLeclercFailed] = useState(false);
  const [hamiltonFailed, setHamiltonFailed] = useState(false);

  const showLogo = Boolean(logoSrc && !logoFailed);
  const showLeclerc = Boolean(leclercSrc && !leclercFailed);
  const showHamilton = Boolean(hamiltonSrc && !hamiltonFailed);

  const trackPath = getCircuitPath(data.headlineEvent.circuitId);

  const leclerc =
    data.drivers.find((d) => d.code === "LEC" || d.number === "16") ??
    data.drivers[0];
  const hamilton =
    data.drivers.find((d) => d.code === "HAM" || d.number === "44") ??
    data.drivers[1] ??
    data.drivers[0];

  return (
    <article
      style={{ fontFamily: "var(--font-f1-body), sans-serif" }}
      className="relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-3xl border border-[#C81018]/35 bg-gradient-to-b from-[#C81018] via-[#8A060E] to-[#260205] p-6 text-white shadow-[0_24px_60px_-24px_rgba(140,6,14,0.5)] sm:p-8 md:min-h-[560px] lg:col-span-5"
    >
      {/* Razor-thin Giallo Modena top accent stroke */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#FFD400]"
      />

      {/* Clean Header Strip */}
      <div className="relative z-20 flex items-center justify-between gap-3 border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          {showLogo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={logoSrc!}
              alt="Scuderia Ferrari shield"
              onError={() => setLogoFailed(true)}
              className="h-[30px] w-auto shrink-0 object-contain"
            />
          ) : (
            <span
              style={{ fontFamily: "var(--font-f1-display), sans-serif" }}
              className="text-xs font-bold tracking-[0.1em] text-[#FFD400]"
            >
              SF
            </span>
          )}

          <div className="leading-tight">
            <p
              style={{ fontFamily: "var(--font-f1-display), sans-serif" }}
              className="text-[15px] font-bold tracking-[0.06em] text-white uppercase"
            >
              SCUDERIA FERRARI
            </p>
            <p className="mt-0.5 text-[11px] font-semibold tracking-[0.09em] text-white/70 uppercase">
              CONSTRUCTORS P{data.constructors.position} ·{" "}
              {data.constructors.points} PTS
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-bold tracking-[0.11em] text-[#FFD400] uppercase">
          <span
            aria-hidden="true"
            className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[#FFD400]"
          />
          <span>
            {data.mode === "off-season"
              ? "OFF-SEASON"
              : `${data.seasonYear} LIVE`}
          </span>
        </span>
      </div>

      {/* Seamless Dual-Driver Stage — Full Head to Mid-Chest (Zero Clipping, Zero Sub-Boxes) */}
      <div className="relative z-10 flex flex-1 flex-col justify-end pt-2">
        <div className="relative -mx-6 grid h-[215px] grid-cols-2 grid-rows-1 overflow-hidden sm:-mx-8 sm:h-[240px]">
          {/* Oversized Outlined Background Racing Numerals behind outer shoulders */}
          <span
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-f1-display), sans-serif",
              WebkitTextStroke: "1.5px rgba(255, 212, 0, 0.85)",
            }}
            className="pointer-events-none absolute bottom-5 left-2 select-none text-[5.8rem] font-bold leading-none tracking-[-0.04em] text-transparent opacity-20 sm:left-3 sm:text-[6.8rem]"
          >
            16
          </span>
          <span
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-f1-display), sans-serif",
              WebkitTextStroke: "1.5px rgba(255, 212, 0, 0.85)",
            }}
            className="pointer-events-none absolute right-2 bottom-5 select-none text-[5.8rem] font-bold leading-none tracking-[-0.04em] text-transparent opacity-20 sm:right-3 sm:text-[6.8rem]"
          >
            44
          </span>

          {/* Left Driver: Charles Leclerc — Full Head, Shoulders & Ferrari Racing Suit */}
          <div className="relative h-full min-h-0 overflow-hidden">
            {showLeclerc && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={leclercSrc!}
                alt="Charles Leclerc in Scuderia Ferrari racing suit"
                onError={() => setLeclercFailed(true)}
                className="absolute inset-x-0 -top-[6%] z-10 h-[112%] w-full object-cover object-[50%_14%] contrast-[1.05] drop-shadow-[0_14px_24px_rgba(0,0,0,0.4)]"
              />
            )}
          </div>

          {/* Right Driver: Lewis Hamilton — Full Head, Shoulders & Ferrari Racing Suit */}
          <div className="relative h-full min-h-0 overflow-hidden">
            {showHamilton && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={hamiltonSrc!}
                alt="Lewis Hamilton in Scuderia Ferrari racing suit"
                onError={() => setHamiltonFailed(true)}
                className="absolute inset-x-0 -top-[6%] z-10 h-[112%] w-full object-cover object-[50%_14%] contrast-[1.05] drop-shadow-[0_14px_24px_rgba(0,0,0,0.4)]"
              />
            )}
          </div>

          {/* Soft crimson bottom gradient fade blending racing suits seamlessly into the poster */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-[#3F0308] via-[#3F0308]/65 to-transparent"
          />
        </div>

        {/* Single Crisp Hairline Nameplate Row (Titillium Web) */}
        <div className="relative z-20 grid grid-cols-2 gap-3 border-t border-white/15 py-2.5 text-xs tracking-[0.04em] uppercase">
          {leclerc && (
            <div className="truncate">
              <span className="font-black text-[#FFD400]">
                {leclerc.number}
              </span>{" "}
              <span className="font-bold text-white">{leclerc.shortName}</span>{" "}
              <span className="font-semibold text-white/60">
                · {leclerc.points} PTS
              </span>
            </div>
          )}
          {hamilton && (
            <div className="truncate text-right">
              <span className="font-black text-[#FFD400]">
                {hamilton.number}
              </span>{" "}
              <span className="font-bold text-white">{hamilton.shortName}</span>{" "}
              <span className="font-semibold text-white/60">
                · {hamilton.points} PTS
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Race Telemetry & Circuit Strip (Slightly Tightened for Even Row Height) */}
      <div className="relative z-20 border-t border-white/15 pt-3.5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.12em] text-[#FFD400] uppercase">
              NEXT GRAND PRIX
            </p>
            <h2
              style={{ fontFamily: "var(--font-f1-display), sans-serif" }}
              className="mt-0.5 text-[clamp(1.45rem,2.1vw,1.95rem)] font-bold leading-[1.02] tracking-[0.02em] text-white uppercase"
            >
              {data.headlineEvent.title}
            </h2>
            <p className="mt-1 text-xs font-semibold tracking-[0.04em] text-white/70">
              {data.headlineEvent.circuitName.replace(" Circuit", "")} ·{" "}
              {data.headlineEvent.location.split(",")[0]}
            </p>

            <div className="mt-2.5">
              <CountdownDisplay
                targetIso={data.headlineEvent.targetIso}
                variant="compact"
                fontClassName="font-[family-name:var(--font-f1-display)]"
                numberWeightClass="font-bold"
                accentClass="text-white"
                unitClass="text-[#FFD400]"
              />
            </div>
          </div>

          {/* Refined Vector Circuit Outline with Glowing Animated Racing-Line Dot */}
          <svg
            viewBox="0 0 260 110"
            role="img"
            aria-label={`${data.headlineEvent.circuitName} outline`}
            className="h-[54px] w-[124px] shrink-0 self-start sm:self-end"
          >
            <defs>
              <filter
                id="modenaGlow"
                x="-25%"
                y="-25%"
                width="150%"
                height="150%"
              >
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d={trackPath}
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={trackPath}
              fill="none"
              stroke="#FFD400"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle r="3.6" fill="#FFD400" filter="url(#modenaGlow)">
              <animateMotion
                dur="6.8s"
                repeatCount="indefinite"
                path={trackPath}
              />
            </circle>
            <circle r="1.5" fill="#ffffff">
              <animateMotion
                dur="6.8s"
                repeatCount="indefinite"
                path={trackPath}
              />
            </circle>
          </svg>
        </div>

        {/* Ultra-Minimal Footer Baseline (Titillium Web) */}
        <div className="mt-3 flex items-center justify-between border-t border-white/12 pt-2.5 text-[11px] font-bold tracking-[0.12em] uppercase">
          <span className="text-white/55">MARANELLO PIT WALL</span>
          <span className="text-[#FFD400]">{data.tifosiNote}</span>
        </div>
      </div>
    </article>
  );
}
