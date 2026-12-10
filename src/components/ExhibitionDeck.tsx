"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { EXHIBITION_PROJECTS, type ExhibitionProject } from "@/data/projects";

function ExhibitionCard({
  project,
  index,
  total,
  progress,
}: {
  project: ExhibitionProject;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const isLast = index === total - 1;
  const segment = 1 / total;
  const start = index * segment;
  const targetScale = isLast ? 1 : 1 - (total - 1 - index) * 0.015;

  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const scrimOpacity = useTransform(
    progress,
    [start, Math.min(1, start + segment * 1.45)],
    [0, isLast ? 0 : 0.34]
  );

  const totalFormatted = String(total).padStart(2, "0");

  return (
    <div
      className="relative mb-8 last:mb-0 md:sticky md:mb-[11vh]"
      style={{
        // Calibrated 16px step so all 7 cards stack cleanly with breathing room
        top: `calc(72px + ${index * 16}px)`,
        zIndex: index + 10,
      }}
    >
      <motion.article
        style={{
          scale,
          backgroundColor: project.cardBg,
          color: project.textColor,
          borderColor: project.borderColor,
        }}
        className="group relative overflow-hidden rounded-2xl border shadow-[0_-20px_54px_rgba(0,0,0,0.42)] will-change-transform"
      >
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="case"
          className="block p-6 sm:p-10 lg:p-14"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:min-h-[62vh] lg:grid-cols-12 lg:gap-12">
            {/* Left 5 Columns: Giant Index, Condensed Title, 1-line Descriptor, Mono Stack Pill */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:h-full">
              <div className="flex items-center justify-between font-mono text-xs tracking-[0.12em] uppercase">
                <span
                  style={{ color: project.mutedColor }}
                  className="inline-flex items-center gap-2"
                >
                  <span className="text-vermilion">{project.id}</span>
                  <span>/</span>
                  <span>{totalFormatted}</span>
                </span>
                <span style={{ color: project.mutedColor }}>{project.year}</span>
              </div>

              <div className="my-auto py-2 lg:py-6">
                <span
                  style={{ color: project.mutedColor }}
                  className="block font-display text-5xl leading-none tracking-[0.02em] opacity-30 sm:text-6xl"
                  aria-hidden="true"
                >
                  {project.id}
                </span>

                <h3 className="mt-2 font-display text-[clamp(3rem,6.5vw,6.25rem)] leading-[0.88] tracking-[0.01em] uppercase">
                  {project.name}
                </h3>

                <p
                  style={{ color: project.mutedColor }}
                  className="mt-5 max-w-md text-base leading-relaxed sm:text-lg"
                >
                  {project.descriptor}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span
                  style={{
                    borderColor: project.borderColor,
                    color: project.mutedColor,
                  }}
                  className="inline-block rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] uppercase sm:text-[11px]"
                >
                  {project.stackLabel}
                </span>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] uppercase">
                  <span>CASE STUDY</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                  />
                </span>
              </div>
            </div>

            {/* Right 7 Columns: Massive Generously Framed High-Res UI Showcase */}
            <div className="lg:col-span-7">
              <div
                className={`relative overflow-hidden rounded-xl p-3 sm:p-5 ${
                  project.isLightCard
                    ? "bg-black/[0.05] ring-1 ring-black/10"
                    : "bg-white/[0.04] ring-1 ring-white/10"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0D0D0C] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 54vw"
                    className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* GPU-composited darkening scrim as subsequent cards stack over this one */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: scrimOpacity }}
          className="pointer-events-none absolute inset-0 hidden bg-black md:block"
        />
      </motion.article>
    </div>
  );
}

export default function ExhibitionDeck() {
  const deckRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalFormatted = String(EXHIBITION_PROJECTS.length).padStart(2, "0");

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      EXHIBITION_PROJECTS.length - 1,
      Math.max(0, Math.floor(latest * EXHIBITION_PROJECTS.length))
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  return (
    <section
      id="exhibition-deck"
      aria-labelledby="exhibition-heading"
      className="relative bg-obsidian pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-44"
    >
      {/* Section Header */}
      <div className="mx-auto mb-12 flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 sm:mb-16 sm:px-8 lg:px-10">
        <div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
            SELECTED EXHIBITION // 01—{totalFormatted}
          </span>
          <h2
            id="exhibition-heading"
            className="mt-3 font-display text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.86] tracking-[0.01em] text-ivory uppercase"
          >
            SELECTED WORK
          </h2>
        </div>

        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-muted uppercase transition-colors duration-200 hover:text-ivory"
        >
          <span>VIEW FULL ARCHIVE</span>
          <ArrowUpRight
            size={15}
            strokeWidth={1.75}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
          />
        </Link>
      </div>

      {/* Exhibition Container with Far-Left Sticky Desktop Index Rail */}
      <div
        ref={deckRef}
        className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10"
      >
        <div className="relative flex gap-6 xl:gap-10">
          {/* Far-left sticky index indicator (01-07) */}
          <aside
            aria-label="Exhibition index indicator"
            className="hidden shrink-0 xl:block"
          >
            <div className="sticky top-[42vh] flex flex-col gap-3 font-mono text-[11px] tracking-[0.1em]">
              {EXHIBITION_PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={project.slug}
                    className="flex items-center gap-2.5 transition-colors duration-200"
                  >
                    <span
                      className={`h-[1px] transition-all duration-200 ${
                        isActive ? "w-5 bg-vermilion" : "w-2 bg-hairline-strong"
                      }`}
                    />
                    <span
                      className={
                        isActive ? "font-medium text-vermilion" : "text-muted/60"
                      }
                    >
                      {project.id}
                    </span>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Stacking Cards Column */}
          <div className="min-w-0 flex-1">
            {EXHIBITION_PROJECTS.map((project, index) => (
              <ExhibitionCard
                key={project.slug}
                project={project}
                index={index}
                total={EXHIBITION_PROJECTS.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
