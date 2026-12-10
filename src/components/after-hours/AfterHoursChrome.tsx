"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

function LiveWibShortClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(`${formatter.format(new Date())} WIB`);
    const rafId = requestAnimationFrame(tick);
    const id = window.setInterval(tick, 15000);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(id);
    };
  }, []);

  return <span className="tabular-nums">{time || "--:-- WIB"}</span>;
}

export function AfterHoursTopBar() {
  return (
    <div className="sticky top-4 z-50 mx-auto w-full max-w-[1440px] px-5 pt-4 sm:px-8 lg:px-10">
      <header className="flex w-full items-center justify-between gap-3 rounded-full border border-black/10 bg-[#FDFCF9]/80 px-3 py-2 shadow-[0_6px_24px_rgba(17,17,18,0.05)] backdrop-blur-md sm:px-4 sm:py-2.5">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.035] px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.05em] text-[#111112] transition-all duration-200 hover:border-[#111112] hover:bg-[#111112] hover:text-[#F5F2EB] sm:px-4 sm:text-[11px]"
        >
          <ArrowLeft
            size={13}
            strokeWidth={2}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          <span className="hidden sm:inline">Back to Professional Space</span>
          <span className="sm:hidden">Portfolio</span>
        </Link>

        <div className="inline-flex items-center gap-2 pr-1 font-mono text-[10px] tracking-[0.1em] text-[#111112]/70 uppercase sm:gap-2.5 sm:text-[11px]">
          <span
            aria-hidden="true"
            className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[#FF3B1D]"
          />
          <span className="hidden font-medium text-[#111112] md:inline">
            AFTER HOURS · YOGYAKARTA, ID
          </span>
          <span className="font-medium text-[#111112] md:hidden">
            AFTER HOURS
          </span>
          <span className="text-black/25" aria-hidden="true">
            ·
          </span>
          <span className="text-[#111112]/70">
            <LiveWibShortClock />
          </span>
        </div>
      </header>
    </div>
  );
}

export function AfterHoursFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1440px] px-5 pb-12 sm:px-8 lg:px-10">
      <div className="flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-8 sm:flex-row sm:items-center">
        <p className="text-sm text-[#111112]/65">
          Thanks for stopping by my personal corner.
        </p>

        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#FDFCF9] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.08em] text-[#111112] uppercase transition-all duration-200 hover:border-[#111112] hover:bg-[#111112] hover:text-[#F5F2EB]"
        >
          <span>Back to Portfolio</span>
          <ArrowRight
            size={13}
            strokeWidth={2}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </footer>
  );
}
