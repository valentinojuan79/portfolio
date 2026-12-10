"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

export function formatWibDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "TBA WIB";
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "";
  return `${get("weekday").toUpperCase()}, ${get("day")} ${get("month").toUpperCase()} · ${get("hour")}:${get("minute")} WIB`;
}

export function CountdownDisplay({
  targetIso,
  variant = "compact",
  accentClass = "text-white",
  unitClass = "text-white/60",
  fontClassName = "font-mono",
  numberWeightClass = "font-medium",
}: {
  targetIso: string;
  variant?: "editorial" | "compact";
  accentClass?: string;
  unitClass?: string;
  fontClassName?: string;
  numberWeightClass?: string;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => setTimeLeft(computeTimeLeft(targetIso));
    rafId = requestAnimationFrame(update);
    const id = window.setInterval(update, 1000);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(id);
    };
  }, [targetIso]);

  if (variant === "editorial") {
    const blocks = [
      { label: "DAYS", value: timeLeft?.days ?? "--" },
      { label: "HRS", value: timeLeft?.hours ?? "--" },
      { label: "MIN", value: timeLeft?.minutes ?? "--" },
      { label: "SEC", value: timeLeft?.seconds ?? "--" },
    ];

    return (
      <div
        aria-live="off"
        className={`inline-flex items-start gap-2.5 tabular-nums sm:gap-3.5 ${fontClassName}`}
      >
        {blocks.map((block, idx) => (
          <div
            key={block.label}
            className="inline-flex items-start gap-2.5 sm:gap-3.5"
          >
            <div className="flex flex-col">
              <span
                className={`text-[1.9rem] leading-none tracking-[-0.03em] sm:text-[2.45rem] ${numberWeightClass} ${accentClass}`}
              >
                {block.value}
              </span>
              <span
                className={`mt-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase ${unitClass}`}
              >
                {block.label}
              </span>
            </div>
            {idx < blocks.length - 1 && (
              <span className="pt-0.5 text-xl font-bold text-white/30 sm:text-2xl">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }

  const segments = [
    { suffix: "d", value: timeLeft?.days ?? "--" },
    { suffix: "h", value: timeLeft?.hours ?? "--" },
    { suffix: "m", value: timeLeft?.minutes ?? "--" },
    { suffix: "s", value: timeLeft?.seconds ?? "--" },
  ];

  return (
    <div
      aria-live="off"
      className={`inline-flex flex-wrap items-baseline gap-x-1.5 gap-y-1 tabular-nums ${fontClassName}`}
    >
      {segments.map((seg, idx) => (
        <span key={seg.suffix} className="inline-flex items-baseline gap-1.5">
          <span
            className={`text-lg leading-none tracking-[-0.01em] sm:text-xl ${numberWeightClass} ${accentClass}`}
          >
            {seg.value}
            <span className={`ml-[1px] text-xs font-semibold ${unitClass}`}>
              {seg.suffix}
            </span>
          </span>
          {idx < segments.length - 1 && (
            <span className="text-sm text-white/35">:</span>
          )}
        </span>
      ))}
    </div>
  );
}
