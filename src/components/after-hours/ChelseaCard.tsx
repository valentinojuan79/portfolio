"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  CHELSEA_STARTING_XI,
  type ChelseaMatchData,
  type FormResult,
  type PitchPlayer,
} from "@/data/after-hours";
import { CountdownDisplay, formatWibDateTime } from "./CountdownDisplay";

function formCircleClass(result: FormResult): string {
  if (result === "W") {
    return "border-emerald-300/40 bg-emerald-400/15 text-emerald-200";
  }
  if (result === "D") {
    return "border-white/25 bg-white/10 text-white/80";
  }
  return "border-rose-300/40 bg-rose-400/15 text-rose-200";
}

function ordinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}TH`;
  const mod10 = n % 10;
  if (mod10 === 1) return `${n}ST`;
  if (mod10 === 2) return `${n}ND`;
  if (mod10 === 3) return `${n}RD`;
  return `${n}TH`;
}

export default function ChelseaCard({
  data,
  logoSrc,
  playerSrc,
}: {
  data: ChelseaMatchData;
  logoSrc: string | null;
  playerSrc: string | null;
}) {
  const [tab, setTab] = useState<"matchday" | "xi">("matchday");
  const [logoFailed, setLogoFailed] = useState(false);
  const [playerFailed, setPlayerFailed] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<PitchPlayer>(
    CHELSEA_STARTING_XI.find((p) => p.number === 20) ?? CHELSEA_STARTING_XI[0]
  );

  const showLogo = Boolean(logoSrc && !logoFailed);
  const showPlayer = Boolean(playerSrc && !playerFailed);
  const kickoffWib = formatWibDateTime(data.nextMatch.kickoffIso);
  const stadiumShort = data.nextMatch.stadium.split(",")[0].trim();

  return (
    <article
      style={{ fontFamily: "var(--font-pl), sans-serif" }}
      className="relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-3xl border border-[#06388A]/35 bg-gradient-to-br from-[#06388A] via-[#03235C] to-[#021233] p-6 text-white shadow-[0_24px_60px_-24px_rgba(3,35,92,0.5)] sm:p-8 md:min-h-[560px] lg:col-span-7"
    >
      {/* Subtle vertical editorial grid lines (opacity 0.06) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-4 opacity-[0.06]"
      >
        <div className="border-r border-white" />
        <div className="border-r border-white" />
        <div className="border-r border-white" />
        <div />
      </div>

      {/* Full-bleed right-side cutout anchored to bottom-right edge (MATCHDAY view) */}
      {tab === "matchday" && showPlayer && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[52%] md:block"
        >
          {/* Soft royal-blue atmospheric rim glow behind shoulders */}
          <div className="absolute right-6 bottom-12 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.34)_0%,rgba(229,185,75,0.1)_48%,transparent_72%)] blur-2xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={playerSrc!}
            alt="Chelsea FC featured portrait"
            onError={() => setPlayerFailed(true)}
            className="absolute right-0 bottom-0 h-[92%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_20px_32px_rgba(0,0,0,0.45)]"
          />
          {/* Smooth bottom gradient scrim for bottom telemetry legibility */}
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#021233] via-[#021233]/85 to-transparent" />
        </div>
      )}

      {/* Subtle bottom legibility gradient across full width */}
      {tab === "matchday" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-32 bg-gradient-to-t from-[#021233] via-[#021233]/75 to-transparent"
        />
      )}

      {/* Single Clean Header Strip */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
        <div className="flex items-center gap-3">
          {showLogo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={logoSrc!}
              alt="Chelsea FC crest"
              onError={() => setLogoFailed(true)}
              className="h-8 w-8 shrink-0 object-contain"
            />
          ) : (
            <span className="text-xs font-extrabold tracking-[0.1em] text-[#E5B94B]">
              CFC
            </span>
          )}

          <div className="leading-tight">
            <p className="text-[15px] font-extrabold tracking-[-0.02em] text-white uppercase">
              CHELSEA FC
            </p>
            <p className="mt-0.5 text-[10px] font-semibold tracking-[0.12em] text-white/60 uppercase">
              PREMIER LEAGUE
            </p>
          </div>
        </div>

        {/* Minimal Razor-Sharp Segmented Switch */}
        <div
          role="tablist"
          aria-label="Chelsea view mode"
          className="relative inline-flex rounded-full border border-white/15 bg-black/20 p-0.5"
        >
          {(
            [
              { id: "matchday", label: "MATCHDAY" },
              { id: "xi", label: "STARTING XI" },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${
                  active ? "text-[#021233]" : "text-white/70 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="chelsea-active-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Poster Body */}
      {tab === "matchday" ? (
        <>
          <div className="relative z-20 flex flex-1 flex-col justify-center py-8 md:max-w-[58%] md:py-10">
            {/* Crisp Outfit Semibold Eyebrow with Tiny Gold Dot */}
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] text-white/80 uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#E5B94B]"
              />
              <span>NEXT FIXTURE · {stadiumShort}</span>
            </p>

            {/* Premier League Broadcast Heavy Display Headline */}
            <h2 className="mt-3 text-[clamp(2.9rem,4.9vw,4.75rem)] font-black leading-[0.92] tracking-[-0.025em] text-white uppercase">
              VS {data.nextMatch.opponent}
            </h2>

            {/* Clean Kickoff Line */}
            <p className="mt-3 text-xs font-semibold tracking-[0.11em] text-white/70 uppercase">
              {kickoffWib}
            </p>

            {/* Precision Editorial Countdown — Outfit Extrabold Tabular */}
            <div className="mt-8">
              <CountdownDisplay
                targetIso={data.nextMatch.kickoffIso}
                variant="editorial"
                fontClassName="font-[family-name:var(--font-pl)]"
                numberWeightClass="font-extrabold"
                accentClass="text-white"
                unitClass="text-[#E5B94B]/85"
              />
            </div>

            {/* Mobile-only clean player cutout below copy */}
            {showPlayer && (
              <div className="relative mt-6 flex h-[220px] items-end justify-center overflow-hidden md:hidden">
                <div className="pointer-events-none absolute bottom-4 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.34),transparent_70%)] blur-xl" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={playerSrc!}
                  alt="Chelsea FC featured portrait"
                  onError={() => setPlayerFailed(true)}
                  className="relative z-10 h-full w-auto object-contain object-bottom"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-[#021233] to-transparent" />
              </div>
            )}
          </div>

          {/* Bottom Telemetry Bar — Single 1px Hairline, 3 Clean Columns */}
          <div className="relative z-20 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-4 sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-white/55 uppercase">
                TABLE
              </p>
              <p className="mt-1 text-base font-extrabold tracking-[-0.02em] text-white tabular-nums">
                {ordinal(data.standings.position)}{" "}
                <span className="text-xs font-semibold tracking-[0.04em] text-[#E5B94B]">
                  ({data.standings.points} PTS)
                </span>
              </p>
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-white/55 uppercase">
                VENUE
              </p>
              <p className="mt-1 truncate text-sm font-bold tracking-[0.01em] text-white uppercase">
                {stadiumShort}
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 sm:text-right">
              <p className="text-[10px] font-semibold tracking-[0.12em] text-white/55 uppercase">
                LAST 5
              </p>
              <div className="mt-1.5 flex items-center gap-1.5 sm:justify-end">
                {data.form.map((res, idx) => (
                  <span
                    key={`${res}-${idx}`}
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold ${formCircleClass(res)}`}
                  >
                    {res}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Architectural Blueprint Pitch (4-2-3-1) */
        <div className="relative z-20 mt-6 grid flex-1 grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="relative mx-auto aspect-[10/11] w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/15 bg-[#031B4A]/70">
              <svg
                viewBox="0 0 200 220"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <rect
                  x="8"
                  y="8"
                  width="184"
                  height="204"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1"
                />
                <line
                  x1="8"
                  y1="110"
                  x2="192"
                  y2="110"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <circle
                  cx="100"
                  cy="110"
                  r="22"
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <circle cx="100" cy="110" r="1.8" fill="rgba(255,255,255,0.4)" />
                <rect
                  x="48"
                  y="8"
                  width="104"
                  height="32"
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <rect
                  x="72"
                  y="8"
                  width="56"
                  height="12"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="1"
                />
                <rect
                  x="48"
                  y="180"
                  width="104"
                  height="32"
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <rect
                  x="72"
                  y="200"
                  width="56"
                  height="12"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="1"
                />
              </svg>

              {CHELSEA_STARTING_XI.map((player) => {
                const isSelected = selectedPlayer.number === player.number;
                return (
                  <button
                    key={player.number}
                    type="button"
                    onMouseEnter={() => setSelectedPlayer(player)}
                    onFocus={() => setSelectedPlayer(player)}
                    onClick={() => setSelectedPlayer(player)}
                    aria-label={`${player.fullName}, #${player.number}, ${player.role}`}
                    style={{ left: `${player.x}%`, top: `${player.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                  >
                    <span className="flex flex-col items-center gap-0.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-bold tabular-nums transition-all duration-200 ${
                          isSelected
                            ? "scale-110 border-[#E5B94B] bg-[#E5B94B] text-[#021233]"
                            : "border-white/50 bg-[#03235C] text-white group-hover:border-[#E5B94B]"
                        }`}
                      >
                        {player.number}
                      </span>
                      <span
                        className={`text-[9px] font-semibold tracking-[0.02em] whitespace-nowrap transition-colors ${
                          isSelected ? "text-[#E5B94B]" : "text-white/85"
                        }`}
                      >
                        {player.shortName}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-white/15 pt-5 md:col-span-5 md:h-full md:border-t-0 md:border-l md:pt-0 md:pl-6">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#E5B94B] uppercase">
                BLUEPRINT · 4–2–3–1
              </p>
              <p className="mt-4 text-4xl font-black tracking-[-0.03em] text-[#E5B94B] tabular-nums">
                #{selectedPlayer.number}
              </p>
              <h3 className="mt-1 text-3xl font-extrabold leading-[0.96] tracking-[-0.02em] text-white uppercase">
                {selectedPlayer.fullName}
              </h3>
              <p className="mt-2 text-xs font-semibold tracking-[0.1em] text-white/65 uppercase">
                {selectedPlayer.role}
              </p>
            </div>

            <p className="border-t border-white/12 pt-4 text-[11px] font-medium leading-relaxed text-white/60">
              Select any marker on the pitch to inspect my preferred matchday
              XI.
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
