"use client";

import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ExhibitionDeck from "./ExhibitionDeck";
import {
  CINEMA_EASE,
  Magnetic,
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

  return <span className="tabular-nums">{time || "--:--:-- WIB"}</span>;
}

const HERO_WORDS = [
  { text: "VALENTINO", offset: 0 },
  { text: "JUAN", offset: 10 },
] as const;

const MANIFESTO_TEXT =
  "I like building web apps that feel fast, look sharp, and actually work well under the hood — from the first pixel on screen down to the database.";

const MANIFESTO_WORDS = MANIFESTO_TEXT.split(" ");

const CAPABILITIES = [
  {
    index: "01",
    title: "FRONTEND",
    description:
      "Clean layouts, responsive UI, and interactions that feel natural instead of forced.",
  },
  {
    index: "02",
    title: "BACKEND & DATA",
    description:
      "Straightforward APIs, relational databases, and logic that holds up in production.",
  },
  {
    index: "03",
    title: "FULL-STACK SHIPPING",
    description:
      "Taking ideas from rough prototypes to live, deployed products end-to-end.",
  },
] as const;

function KineticLetter({
  char,
  delay,
}: {
  char: string;
  delay: number;
}) {
  const rawY = useMotionValue(0);
  const y = useSpring(rawY, { stiffness: 420, damping: 24, mass: 0.35 });
  const [hovered, setHovered] = useState(false);

  return (
    <span className="inline-block overflow-hidden py-[0.08em] -my-[0.08em]">
      <motion.span
        className="inline-block will-change-transform"
        initial={{ y: "112%", opacity: 0.15 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.82, delay, ease: CINEMA_EASE }}
      >
        <motion.span
          style={{ y }}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            setHovered(true);
            rawY.set(-8);
          }}
          onPointerLeave={() => {
            setHovered(false);
            rawY.set(0);
          }}
          className={`inline-block cursor-default transition-colors duration-200 will-change-transform ${
            hovered ? "text-vermilion" : "text-ivory"
          }`}
        >
          {char}
        </motion.span>
      </motion.span>
    </span>
  );
}

function ManifestoWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.24);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block text-[#f4f1ea] will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);
  const [heroScaleKey, setHeroScaleKey] = useState(0);

  // Subtle cursor-following radial spotlight behind dark hero canvas
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotOpacity = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.6 });
  const smoothSpotOpacity = useSpring(spotOpacity, {
    stiffness: 160,
    damping: 26,
  });
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(255, 59, 29, 0.068), rgba(244, 241, 234, 0.022) 38%, transparent 72%)`;

  useEffect(() => {
    const onPreloaderExit = () => setHeroScaleKey((k) => k + 1);
    window.addEventListener("vj-preloader-exit", onPreloaderExit);
    return () => window.removeEventListener("vj-preloader-exit", onPreloaderExit);
  }, []);

  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 86%", "center 44%"],
  });

  function handleHeroPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    spotOpacity.set(1);
  }

  function handleHeroPointerLeave() {
    spotOpacity.set(0);
  }

  function handleAnchorScroll(
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) {
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    const offset = window.innerWidth < 768 ? 96 : 104;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - offset
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="bg-obsidian text-ivory">
      {/* ================================================================
          SECTION 01 // FULL 100SVH STANDALONE EDITORIAL HERO
          ================================================================ */}
      <section
        ref={heroRef}
        id="home"
        aria-labelledby="portal-hero-title"
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-obsidian px-5 pt-20 pb-8 md:px-6 md:pt-[72px] md:pb-0 lg:h-[100svh] lg:px-10"
      >
        {/* Faint cursor-following radial spotlight behind dark canvas (desktop fine pointer) */}
        <motion.div
          aria-hidden="true"
          style={{
            background: spotlightBg,
            opacity: smoothSpotOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-0 hidden [@media(pointer:fine)]:block"
        />

        {/* Subtle Swiss-editorial hairline grid framing (desktop md+ preserved) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 mx-auto hidden max-w-[1440px] px-6 md:block lg:px-10"
        >
          <div className="relative h-full w-full border-x border-hairline/40">
            <div className="absolute inset-y-0 left-1/3 w-px bg-hairline/25" />
            <div className="absolute inset-y-0 left-2/3 w-px bg-hairline/25" />
          </div>
        </div>

        {/* Main 100svh Editorial Frame */}
        <motion.div
          key={heroScaleKey}
          initial={{ opacity: 0.94 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: CINEMA_EASE }}
          className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between"
        >
          {/* Mobile-Only Top Meta Bar (< 768px) */}
          <div className="flex items-center justify-between border-y border-white/10 py-2.5 font-mono text-[10px] tracking-[0.13em] uppercase md:hidden">
            <span className="text-muted">PORTFOLIO // 2026</span>
            <span className="inline-flex items-center gap-2 text-ivory">
              <span
                className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-vermilion"
                aria-hidden="true"
              />
              <span>{PROFILE.status}</span>
            </span>
          </div>

          {/* Centered Monumental Display Wordmark (2-line Swiss poster on < md; 1-line edge-to-edge on md+) */}
          <div className="relative flex flex-1 flex-col items-center justify-center py-8 md:py-12">
            {/* Mobile-Only Ambient Warm-Vermilion Glow (< 768px) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,59,29,0.14)_0%,rgba(244,241,234,0.03)_42%,transparent_72%)] blur-2xl md:hidden"
            />

            <h1
              id="portal-hero-title"
              aria-label="VALENTINO JUAN"
              className="flex w-full select-none flex-col items-center justify-center gap-y-1 text-center font-display text-[20vw] leading-[0.84] tracking-tight text-ivory uppercase sm:text-[18vw] md:flex-row md:flex-nowrap md:gap-x-[0.22em] md:gap-y-2 md:text-[clamp(4.1rem,14.5vw,15.8rem)] md:leading-[0.86] md:tracking-[-0.015em]"
            >
              {HERO_WORDS.map((word) => (
                <span
                  key={word.text}
                  aria-hidden="true"
                  className="inline-flex items-baseline"
                >
                  {word.text.split("").map((char, idx) => (
                    <KineticLetter
                      key={`${word.text}-${idx}`}
                      char={char}
                      delay={0.05 + (word.offset + idx) * 0.026}
                    />
                  ))}
                </span>
              ))}
            </h1>
          </div>

          {/* Mobile-Only Structured Bottom Block (< 768px) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: CINEMA_EASE }}
            className="space-y-5 border-t border-white/10 pt-5 md:hidden"
          >
            {/* 1. Role Label + Concise Tagline */}
            <div>
              <p className="font-mono text-[11px] tracking-[0.13em] text-ivory uppercase">
                {PROFILE.role}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                Building fast, sharp web apps from UI to database.
              </p>
            </div>

            {/* 2. Compact Action Row: Glassmorphic CTA + Vertical Scroll Indicator */}
            <div className="flex items-center justify-between gap-4">
              <a
                href="#exhibition-deck"
                onClick={(e) => handleAnchorScroll(e, "exhibition-deck")}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-ivory uppercase backdrop-blur-md transition-colors hover:border-white/40 active:scale-[0.98]"
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-vermilion"
                  aria-hidden="true"
                />
                <span>EXPLORE WORK</span>
                <ArrowDown
                  size={13}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="text-ivory/80"
                />
              </a>

              <a
                href="#manifesto"
                onClick={(e) => handleAnchorScroll(e, "manifesto")}
                aria-label="Scroll to explore"
                className="inline-flex items-center gap-2.5"
              >
                <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  SCROLL
                </span>
                <span
                  aria-hidden="true"
                  className="relative block h-8 w-px overflow-hidden bg-hairline-strong"
                >
                  <span className="scroll-dot-glide absolute top-0 left-1/2 h-1.5 w-1.5 rounded-full bg-vermilion" />
                </span>
              </a>
            </div>

            {/* 3. Crisp Bottom Metadata Strip */}
            <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3.5 font-mono text-[10px] tracking-[0.11em] uppercase">
              <p className="inline-flex items-center gap-2 text-ivory/90">
                <span
                  className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-vermilion"
                  aria-hidden="true"
                />
                <span>
                  {PROFILE.location} — <LiveWibClock />
                </span>
              </p>
              <span className="shrink-0 text-muted">EST. 2026</span>
            </div>
          </motion.div>

          {/* Desktop-Only Minimal 3-Column Editorial Footer Bar (100% preserved at md+) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: CINEMA_EASE }}
            className="hidden grid-cols-3 items-end gap-5 border-t border-hairline py-6 md:grid"
          >
            {/* Left: Monospace Role Label + Crisp 1-line Value Statement */}
            <div className="text-left">
              <p className="font-mono text-[11px] tracking-[0.13em] text-ivory uppercase">
                {PROFILE.role}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Building expressive interfaces &amp; scalable web systems.
              </p>
            </div>

            {/* Center: Minimal Animated Scroll Cue */}
            <div className="flex justify-center">
              <a
                href="#manifesto"
                onClick={(e) => handleAnchorScroll(e, "manifesto")}
                className="group inline-flex flex-col items-center gap-2"
              >
                <span
                  aria-hidden="true"
                  className="relative block h-8 w-px overflow-hidden bg-hairline-strong"
                >
                  <span className="scroll-dot-glide absolute top-0 left-1/2 h-1.5 w-1.5 rounded-full bg-vermilion" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.15em] text-muted uppercase transition-colors duration-200 group-hover:text-ivory">
                  SCROLL TO EXPLORE
                </span>
              </a>
            </div>

            {/* Right: Live Local Time with Pulsing Dot + EST. 2026 */}
            <div className="flex flex-col items-end text-right">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.11em] text-ivory uppercase">
                <span
                  className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-vermilion"
                  aria-hidden="true"
                />
                <span>
                  {PROFILE.location} — <LiveWibClock />
                </span>
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                EST. 2026
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ================================================================
          SECTION 01B // EDITORIAL STATEMENT & CAPABILITIES STRIP
          ================================================================ */}
      <section
        ref={manifestoRef}
        id="manifesto"
        aria-label="Engineering Statement and Capabilities"
        className="relative scroll-mt-24 border-t border-white/10 bg-obsidian px-5 py-24 sm:px-8 sm:py-32 md:scroll-mt-28 lg:px-10 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px]">
          {/* Top Block: Scroll-Reveal Manifesto */}
          <div className="max-w-5xl">
            <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
              HOW I WORK
            </span>

            <p
              aria-label={MANIFESTO_TEXT}
              className="mt-6 flex flex-wrap gap-x-[0.28em] gap-y-[0.1em] text-[clamp(1.7rem,3.6vw,3.35rem)] font-medium leading-[1.2] tracking-[-0.025em]"
            >
              {MANIFESTO_WORDS.map((word, idx) => (
                <ManifestoWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={MANIFESTO_WORDS.length}
                  progress={manifestoProgress}
                />
              ))}
            </p>
          </div>

          {/* Bottom Block: 3-Column Hairline Capabilities Index */}
          <div className="mt-16 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.index}
                className="py-7 md:px-8 md:py-9 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.13em] uppercase">
                  <span className="text-vermilion">{cap.index}</span>
                  <span className="text-muted/60">{"//"}</span>
                  <span className="text-ivory">{cap.title}</span>
                </div>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 02 // FULL-SCREEN STICKY STACKING EXHIBITION DECK (01–07)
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
        className="relative z-30 bg-ivory py-16 text-ink md:py-32 lg:py-40"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-7 md:gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 5 Cols: Interactive B&W-to-Color Portrait with Scroll Parallax */}
            <div className="lg:col-span-5">
              <ParallaxPortrait
                src="/about/about.png"
                bwSrc="/about/about-bw.png"
                alt="Valentino Juan"
                sizes="(max-width: 768px) 58vw, 38vw"
                lightSurface
              />
            </div>

            {/* Right 7 Cols: Bold Condensed Statement + Max 2 Tight Paragraphs */}
            <ScrollReveal className="lg:col-span-7">
              <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                ABOUT ME
              </span>

              <h2
                id="ivory-about-heading"
                className="mt-3 font-display text-[clamp(2.5rem,6.5vw,5.75rem)] leading-[0.95] tracking-[0.01em] text-ink uppercase md:mt-4"
              >
                A NON-TECHNICAL START.
                <br />
                A CURIOSITY THAT STAYED.
              </h2>

              <div className="mt-5 max-w-xl space-y-5 text-base leading-[1.78] text-ink/75 sm:text-lg md:mt-8">
                <p>
                  I got into software engineering out of curiosity about how
                  digital products are actually built. Through RevoU and
                  shipping full-stack projects, I learned how to connect clean
                  interfaces with backend APIs, relational databases, and
                  production deployments.
                </p>
                <p>
                  Today I focus mostly on frontend while staying comfortable
                  across the whole stack — turning real product needs into
                  clean, reliable web apps.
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
