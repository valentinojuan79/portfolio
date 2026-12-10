"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ExhibitionDeck from "./ExhibitionDeck";
import {
  CINEMA_EASE,
  Magnetic,
  MaskedLine,
  ParallaxPortrait,
  ScrollReveal,
} from "./MotionPrimitives";
import TechSandbox from "./TechSandbox";
import { PROFILE } from "@/data/projects";

function LiveWibClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(`${formatter.format(new Date())} WIB`);
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time || "WIB"}</span>;
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [heroScaleKey, setHeroScaleKey] = useState(0);

  useEffect(() => {
    const onPreloaderExit = () => setHeroScaleKey((k) => k + 1);
    window.addEventListener("vj-preloader-exit", onPreloaderExit);
    return () => window.removeEventListener("vj-preloader-exit", onPreloaderExit);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked zoom & rise on the featured portal viewport
  const stageScale = useTransform(scrollYProgress, [0, 1], [0.94, 1.03]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -38]);

  return (
    <div className="bg-obsidian text-ivory">
      {/* ================================================================
          SECTION 01 // MONUMENTAL PORTAL HERO
          ================================================================ */}
      <section
        ref={heroRef}
        id="home"
        aria-labelledby="portal-hero-title"
        className="relative flex min-h-[100svh] flex-col justify-between bg-obsidian px-4 pt-20 pb-8 sm:px-6 sm:pt-24 sm:pb-10 lg:px-10"
      >
        <motion.div
          key={heroScaleKey}
          initial={{ scale: 1.04, opacity: 0.92 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.85, ease: CINEMA_EASE }}
          className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between will-change-transform"
        >
          {/* Edge-to-Edge Monumental Condensed Display Wordmark */}
          <div className="pt-2 text-center sm:pt-4">
            <h1
              id="portal-hero-title"
              className="w-full select-none font-display text-[clamp(4.2rem,15.5vw,17rem)] leading-[0.86] tracking-[-0.01em] text-ivory uppercase"
            >
              <MaskedLine delay={0.04}>VALENTINO JUAN</MaskedLine>
            </h1>
          </div>

          {/* Centered Wide Featured Viewport Stage overlapping lower third of typography */}
          <div className="relative z-10 mx-auto -mt-5 w-full max-w-[960px] sm:-mt-10 md:-mt-14 lg:-mt-20">
            <motion.div
              style={{ scale: stageScale, y: stageY }}
              className="relative will-change-transform"
            >
              <Link
                href="/projects/solvio"
                data-cursor="case"
                aria-label="Explore Solvio — Featured Full-Stack Platform"
                className="group block overflow-hidden rounded-2xl border border-hairline-strong bg-[#141413] p-2.5 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.85)] sm:p-4"
              >
                {/* Minimal browser/device top chrome strip */}
                <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                    <span>FEATURED // SOLVIO</span>
                  </span>
                  <span>FULL-STACK PLATFORM — 2026</span>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-obsidian ring-1 ring-white/10">
                  <Image
                    src="/home/solvio.webp"
                    alt="Solvio home service booking platform"
                    fill
                    priority
                    sizes="(max-width: 1024px) 94vw, 920px"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              {/* Overlapping Bottom-Right Electric Vermilion Circular Magnetic CTA */}
              <div className="absolute -right-2 -bottom-10 z-20 sm:-right-6 sm:-bottom-12 lg:-right-10 lg:-bottom-12">
                <Magnetic strength={12}>
                  <a
                    href="#exhibition-deck"
                    className="group flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full bg-vermilion text-center font-mono text-[10px] font-medium leading-tight tracking-[0.12em] text-ivory uppercase shadow-[0_18px_46px_rgba(255,59,29,0.42)] transition-transform duration-200 hover:scale-[1.05] active:scale-[0.97] sm:h-[128px] sm:w-[128px] sm:text-[11px]"
                  >
                    <span>EXPLORE</span>
                    <span>WORK</span>
                    <ArrowDown
                      size={13}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="mt-1 transition-transform duration-200 group-hover:translate-y-0.5"
                    />
                  </a>
                </Magnetic>
              </div>
            </motion.div>
          </div>

          {/* Flanking Bottom Corners */}
          <div className="mt-14 flex flex-wrap items-end justify-between gap-4 pt-6 font-mono text-[11px] tracking-[0.11em] text-muted uppercase sm:mt-16">
            <div>
              <p className="text-ivory">BASED IN / {PROFILE.location}</p>
              <p className="mt-1 text-muted">
                <LiveWibClock />
              </p>
            </div>

            <a
              href="#exhibition-deck"
              className="group inline-flex items-center gap-2 text-ivory/80 transition-colors duration-200 hover:text-vermilion"
            >
              <span>SCROLL TO ENTER</span>
              <ArrowDown
                size={13}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          SECTION 02 // FULL-SCREEN STICKY STACKING EXHIBITION DECK (01–06)
          ================================================================ */}
      <ExhibitionDeck />

      {/* ================================================================
          SECTION 03 // INTERACTIVE DRAGGABLE TECH SANDBOX
          ================================================================ */}
      <TechSandbox />

      {/* ================================================================
          SECTION 04 // DRAMATIC THEME INVERSION — GALLERY IVORY ABOUT
          ================================================================ */}
      <section
        aria-labelledby="ivory-about-heading"
        className="bg-ivory py-24 text-ink sm:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 5 Cols: Tall Portrait with Scroll Parallax & Clip-Path Wipe */}
            <div className="lg:col-span-5">
              <ParallaxPortrait
                src="/about/about.png"
                alt="Valentino Juan"
                sizes="(max-width: 1024px) 92vw, 38vw"
                lightSurface
              />
            </div>

            {/* Right 7 Cols: Bold Condensed Statement + Max 2 Tight Paragraphs */}
            <ScrollReveal className="lg:col-span-7">
              <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                ABOUT // YOGYAKARTA, ID
              </span>

              <h2
                id="ivory-about-heading"
                className="mt-4 font-display text-[clamp(2.75rem,6.5vw,5.75rem)] leading-[0.9] tracking-[0.01em] text-ink uppercase"
              >
                A NON-TECHNICAL START.
                <br />
                A CURIOSITY THAT STAYED.
              </h2>

              <div className="mt-8 max-w-xl space-y-5 text-base leading-[1.78] text-ink/75 sm:text-lg">
                <p>
                  I came to software engineering out of curiosity about how
                  digital products are designed and engineered. Through RevoU
                  and shipped full-stack projects, I learned to connect sharp
                  interfaces with backend logic, relational databases, and
                  production deployment.
                </p>
                <p>
                  Today I focus on frontend craft with full-stack fluency—turning
                  complex product requirements into clean, fast, maintainable
                  web experiences.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Magnetic strength={7}>
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 font-mono text-xs tracking-[0.1em] text-ivory uppercase transition-colors duration-200 hover:bg-vermilion"
                  >
                    <span>MORE ABOUT ME</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </Magnetic>

                <Magnetic strength={7}>
                  <a
                    href={PROFILE.cvPath}
                    download
                    className="group inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-mono text-xs tracking-[0.1em] text-ink uppercase transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-ivory"
                  >
                    <span>DOWNLOAD CV</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </Magnetic>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
