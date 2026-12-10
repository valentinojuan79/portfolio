"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { EXHIBITION_PROJECTS, type ExhibitionProject } from "@/data/projects";

const NAVBAR_HEIGHT = 72;
const DECK_TOP_GAP = 16;
const CARD_STACK_STEP = 8;

const FEATURED_PROJECTS = EXHIBITION_PROJECTS.slice(0, 4);
const ARCHIVED_PROJECTS = EXHIBITION_PROJECTS.slice(4);
const DECK_TOTAL = FEATURED_PROJECTS.length + 1; // 4 featured cards + 1 Archive Portal card
const RAIL_NODES = [
  ...FEATURED_PROJECTS.map((p) => ({ key: p.slug, label: p.id })),
  { key: "archive-portal", label: "ALL" },
];

function ExhibitionCard({
  project,
  index,
  featuredCount,
  deckTotal,
  progress,
}: {
  project: ExhibitionProject;
  index: number;
  featuredCount: number;
  deckTotal: number;
  progress: MotionValue<number>;
}) {
  const segment = 1 / deckTotal;
  const start = index * segment;
  const targetScale = 1 - (deckTotal - 1 - index) * 0.015;

  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const scrimOpacity = useTransform(
    progress,
    [start, Math.min(1, start + segment * 1.45)],
    [0, 0.34]
  );

  const featuredFormatted = String(featuredCount).padStart(2, "0");

  return (
    <div
      id={`exhibition-card-${project.id}`}
      className="relative top-auto md:sticky md:top-[var(--card-top)] md:mb-[8vh]"
      style={
        {
          // Dock cleanly beneath navbar (72px) + live sticky header height + 16px gap + 8px peel step (md+ only)
          "--card-top": `calc(${NAVBAR_HEIGHT}px + var(--sticky-header-h, 118px) + ${DECK_TOP_GAP}px + ${index * CARD_STACK_STEP}px)`,
          zIndex: index + 20,
        } as React.CSSProperties
      }
    >
      <motion.article
        style={{
          scale,
          backgroundColor: project.cardBg,
          color: project.textColor,
          borderColor: project.borderColor,
        }}
        className="group relative h-auto overflow-hidden rounded-2xl border shadow-[0_-18px_48px_rgba(0,0,0,0.44)] transition-[box-shadow,border-color] duration-300 hover:shadow-[0_-22px_58px_rgba(0,0,0,0.58)] will-change-transform max-md:!transform-none"
      >
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="case"
          className="block cursor-pointer p-5 sm:p-7 lg:px-9 lg:py-6"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:h-[54vh] lg:min-h-[370px] lg:max-h-[490px] lg:grid-cols-12 lg:gap-8">
            {/* Left 5 Columns: Index, Condensed Title, 1-line Descriptor, Stack Pill & CTA */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5 lg:h-full">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] uppercase">
                <span
                  style={{ color: project.mutedColor }}
                  className="inline-flex items-center gap-2"
                >
                  <span
                    style={{ backgroundColor: project.accentColor }}
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    aria-hidden="true"
                  />
                  <span
                    style={{ color: project.accentColor }}
                    className="font-medium"
                  >
                    {project.id}
                  </span>
                  <span>/</span>
                  <span>{featuredFormatted}</span>
                </span>
                <span style={{ color: project.mutedColor }}>{project.year}</span>
              </div>

              <div className="my-auto py-1 lg:py-2">
                <span
                  style={{ color: project.accentColor }}
                  className="block font-display text-3xl leading-none tracking-[0.02em] opacity-35 sm:text-4xl"
                  aria-hidden="true"
                >
                  {project.id}
                </span>

                <h3 className="mt-1.5 font-display text-[clamp(2.3rem,4.4vw,4.2rem)] leading-[0.95] tracking-[0.01em] uppercase">
                  {project.name}
                </h3>

                <p
                  style={{ color: project.mutedColor }}
                  className="mt-3 max-w-md text-sm leading-relaxed sm:text-[15px]"
                >
                  {project.descriptor}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span
                  style={{
                    backgroundColor: project.tagBg,
                    borderColor: project.tagBorder,
                    color: project.textColor,
                  }}
                  className="inline-block rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.08em] uppercase opacity-90"
                >
                  {project.stackLabel}
                </span>

                {/* Kinetic CASE STUDY trigger: sliding underline + dual-arrow diagonal swap */}
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.1em] uppercase">
                  <span className="relative">
                    CASE STUDY
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: project.accentColor }}
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-4 w-4 overflow-hidden"
                  >
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2.2}
                      style={{ color: project.accentColor }}
                      className="absolute inset-0 m-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full group-hover:-translate-y-full"
                    />
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2.2}
                      style={{ color: project.accentColor }}
                      className="absolute inset-0 m-auto -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                    />
                  </span>
                </span>
              </div>
            </div>

            {/* Right 7 Columns: Proportionally Scaled High-Res UI Showcase with Smooth Zoom & Sheen */}
            <div className="flex items-center justify-center lg:col-span-7 lg:h-full">
              <div
                className={`relative w-full overflow-hidden rounded-xl p-2.5 transition-[box-shadow,background-color] duration-500 sm:p-3.5 lg:max-w-[calc((min(54vh,490px)-72px)*1.6)] ${
                  project.isLightCard
                    ? "bg-black/[0.045] ring-1 ring-black/10 group-hover:ring-black/20"
                    : "bg-white/[0.04] ring-1 ring-white/10 group-hover:ring-white/25"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0D0D0C] shadow-[0_20px_50px_-18px_rgba(0,0,0,0.45)]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 48vw"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.09] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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

function ArchivePortalCard({
  index,
  cardRef,
}: {
  index: number;
  cardRef: React.RefObject<HTMLDivElement | null>;
}) {
  const totalCount = String(EXHIBITION_PROJECTS.length).padStart(2, "0");

  return (
    <div
      ref={cardRef}
      id="exhibition-card-archive"
      className="relative top-auto md:sticky md:top-[var(--card-top)] md:mb-0"
      style={
        {
          "--card-top": `calc(${NAVBAR_HEIGHT}px + var(--sticky-header-h, 118px) + ${DECK_TOP_GAP}px + ${index * CARD_STACK_STEP}px)`,
          zIndex: index + 20,
        } as React.CSSProperties
      }
    >
      <article className="group/portal relative h-auto overflow-hidden rounded-2xl border border-white/15 bg-[#111113] text-ivory shadow-[0_-18px_48px_rgba(0,0,0,0.52)] transition-[border-color,box-shadow] duration-500 hover:border-white/30 hover:shadow-[0_-22px_60px_rgba(0,0,0,0.68)]">
        {/* Subtle dot-grid blueprint texture */}
        <div
          aria-hidden="true"
          className="sandbox-dots pointer-events-none absolute inset-0 opacity-45"
        />

        {/* Ambient vermilion corner radial glow (intensifies smoothly on hover) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_14%,rgba(255,59,29,0.16),transparent_56%)] opacity-70 transition-opacity duration-500 group-hover/portal:opacity-100"
        />

        {/* Full-card background click surface linking cleanly to /projects */}
        <Link
          href="/projects"
          data-cursor="archive"
          aria-label={`Open full archive of all ${EXHIBITION_PROJECTS.length} projects`}
          className="absolute inset-0 z-0 cursor-pointer"
        />

        <div className="relative z-10 pointer-events-none p-5 sm:p-7 lg:px-9 lg:py-7">
          <div className="grid grid-cols-1 items-center gap-8 lg:h-[54vh] lg:min-h-[370px] lg:max-h-[490px] lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Archive Eyebrow, Monumental Heading, Human Subcopy & Glassmorphic Pill CTA */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:h-full">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-vermilion"
                  aria-hidden="true"
                />
                <span className="text-vermilion">FULL ARCHIVE</span>
                <span>{"//"}</span>
                <span>{totalCount} PROJECTS</span>
              </div>

              <div className="my-auto py-1">
                <h3 className="font-display text-[clamp(2.6rem,5.2vw,4.75rem)] leading-[0.96] tracking-[0.01em] text-ivory uppercase">
                  VIEW ALL
                  <br />
                  PROJECTS
                </h3>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
                  There&apos;s more in the archive — {ARCHIVED_PROJECTS.length}{" "}
                  additional builds spanning backend APIs, storefronts, and
                  browser games.
                </p>
              </div>

              <div className="pt-1">
                <Link
                  href="/projects"
                  data-cursor="archive"
                  className="group/cta pointer-events-auto inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-ivory uppercase backdrop-blur-md transition-all duration-200 hover:border-ivory hover:bg-ivory hover:text-obsidian active:scale-[0.98]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-vermilion"
                  />
                  <span>OPEN FULL ARCHIVE ({totalCount})</span>
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-4 w-4 overflow-hidden"
                  >
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2.2}
                      className="absolute inset-0 m-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-full group-hover/cta:-translate-y-full"
                    />
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2.2}
                      className="absolute inset-0 m-auto -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-0 group-hover/cta:translate-y-0"
                    />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive Teaser Index of Archived Projects (05, 06, 07) */}
            <div className="pointer-events-auto flex flex-col justify-center lg:col-span-6 lg:h-full">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-muted/80 uppercase">
                <span>ALSO IN THE ARCHIVE</span>
                <span>05 — {totalCount}</span>
              </div>

              <ul className="divide-y divide-white/10 border-y border-white/10">
                {ARCHIVED_PROJECTS.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      data-cursor="case"
                      className="group/row flex items-center justify-between gap-4 py-4 transition-colors duration-200 hover:bg-white/[0.025] sm:px-2 sm:py-4.5"
                    >
                      <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                        <span
                          style={{ color: project.accentColor }}
                          className="shrink-0 font-mono text-xs font-medium tracking-[0.1em]"
                        >
                          {project.id}
                        </span>

                        {/* Subtle mini thumbnail preview */}
                        <div className="relative hidden h-10 w-16 shrink-0 overflow-hidden rounded-md bg-obsidian ring-1 ring-white/15 transition-all duration-300 group-hover/row:ring-white/35 sm:block">
                          <Image
                            src={project.image}
                            alt={project.alt}
                            fill
                            sizes="64px"
                            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:scale-110"
                          />
                        </div>

                        <div className="min-w-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:translate-x-1">
                          <p className="truncate font-display text-2xl leading-[0.98] tracking-[0.015em] text-ivory/90 uppercase transition-colors duration-200 group-hover/row:text-ivory sm:text-[1.75rem]">
                            {project.name}
                          </p>
                          <p className="mt-1 truncate font-mono text-[10px] tracking-[0.1em] text-muted uppercase">
                            {project.category} · {project.year}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        style={{ color: project.accentColor }}
                        className="shrink-0 opacity-75 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function ExhibitionDeck() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyHeaderRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const lastCardRef = useRef<HTMLDivElement>(null);
  const headerHeightRef = useRef(118);

  const [activeIndex, setActiveIndex] = useState(0);
  const [headerFadedOut, setHeaderFadedOut] = useState(false);

  const featuredFormatted = String(FEATURED_PROJECTS.length).padStart(2, "0");

  // Scroll-linked motion values for sticky header exit fade (1 -> 0 before 5th Archive Portal card overlaps)
  const headerOpacity = useMotionValue(1);
  const headerY = useMotionValue(0);

  const updateHeaderExitFade = useCallback(() => {
    const lastCard = lastCardRef.current;
    const deck = deckRef.current;
    if (!lastCard || !deck) return;

    // Below md (< 768px): disable scroll-linked fade completely; header stays static & opaque
    if (window.innerWidth < 768) {
      headerOpacity.set(1);
      headerY.set(0);
      setHeaderFadedOut((prev) => (prev ? false : prev));
      return;
    }

    const headerBottom = NAVBAR_HEIGHT + headerHeightRef.current;
    let exitProgress = 0;

    // Desktop (md+): 5th card (Archive Portal) docks at headerBottom + dockGap;
    // once it unsticks & moves upward, smoothly fade the entire header to 0 BEFORE it overlaps.
    const dockGap = DECK_TOP_GAP + (DECK_TOTAL - 1) * CARD_STACK_STEP;
    const fadeStartGap = dockGap - 2;
    const fadeEndGap = 6;
    const currentGap = lastCard.getBoundingClientRect().top - headerBottom;

    if (currentGap < fadeStartGap) {
      exitProgress = Math.max(
        0,
        Math.min(1, (fadeStartGap - currentGap) / (fadeStartGap - fadeEndGap))
      );
    }

    const nextOpacity = 1 - exitProgress;
    headerOpacity.set(nextOpacity);
    headerY.set(-20 * exitProgress);

    const isFaded = nextOpacity <= 0.04;
    setHeaderFadedOut((prev) => (prev === isFaded ? prev : isFaded));
  }, [headerOpacity, headerY]);

  // Keep CSS custom property synced with exact rendered sticky header height
  useEffect(() => {
    const section = sectionRef.current;
    const header = stickyHeaderRef.current;
    if (!section || !header) return;

    const updateHeight = () => {
      const h = Math.ceil(header.getBoundingClientRect().height);
      if (h > 0) {
        headerHeightRef.current = h;
        section.style.setProperty("--sticky-header-h", `${h}px`);
      }
      updateHeaderExitFade();
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(header);
    return () => ro.disconnect();
  }, [updateHeaderExitFade]);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", () => {
    updateHeaderExitFade();
  });

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      DECK_TOTAL - 1,
      Math.max(0, Math.floor(latest * DECK_TOTAL))
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  return (
    <section
      ref={sectionRef}
      id="exhibition-deck"
      aria-labelledby="exhibition-heading"
      className="relative z-10 scroll-mt-24 bg-obsidian pt-8 pb-20 sm:pt-12 md:scroll-mt-28 md:pb-14 lg:pt-14 lg:pb-16"
    >
      {/* Strict sticky scope wrapper: static stack on < md; sticky deck on md+ */}
      <div className="relative">
        {/* Section Header: static relative on < md (always opacity 1); sticky beneath 72px navbar on md+ */}
        <motion.div
          ref={stickyHeaderRef}
          style={{ opacity: headerOpacity, y: headerY }}
          aria-hidden={headerFadedOut || undefined}
          className={`relative z-10 border-b border-hairline/70 bg-obsidian/95 backdrop-blur-md will-change-[opacity,transform] max-md:!opacity-100 max-md:!transform-none md:sticky md:top-[72px] ${
            headerFadedOut
              ? "max-md:pointer-events-auto pointer-events-none"
              : "pointer-events-auto"
          }`}
        >
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-4 px-5 py-3 sm:px-8 sm:py-3.5 lg:px-10">
            <div>
              <span className="block font-mono text-[10px] tracking-[0.14em] text-vermilion uppercase sm:text-[11px]">
                FEATURED PROJECTS // 01–{featuredFormatted}
              </span>
              <h2
                id="exhibition-heading"
                className="mt-1 font-display text-[clamp(3.25rem,6.5vw,5.5rem)] leading-[0.94] tracking-[0.01em] text-ivory uppercase"
              >
                SELECTED WORK
              </h2>
            </div>

            <Link
              href="/projects"
              tabIndex={headerFadedOut ? -1 : undefined}
              className="group inline-flex items-center gap-2 pb-1 font-mono text-[11px] tracking-[0.12em] text-muted uppercase transition-colors duration-200 hover:text-ivory sm:text-xs"
            >
              <span>VIEW FULL ARCHIVE</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
              />
            </Link>
          </div>
        </motion.div>

        {/* Exhibition Container with Far-Left Sticky Desktop Index Rail (01-04 + ALL) */}
        <div
          ref={deckRef}
          className="relative z-20 mx-auto mt-5 max-w-[1260px] px-5 sm:mt-6 sm:px-8 lg:px-10"
        >
          <div className="relative flex gap-6 xl:gap-9">
            {/* Far-left sticky index indicator (01-04 + ALL) */}
            <aside
              aria-label="Exhibition index indicator"
              className="hidden shrink-0 xl:block"
            >
              <div
                style={{
                  top: "calc(72px + var(--sticky-header-h, 118px) + 16px + min(17vh, 145px))",
                }}
                className="sticky flex flex-col gap-3 font-mono text-[11px] tracking-[0.1em]"
              >
                {RAIL_NODES.map((node, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={node.key}
                      className="flex items-center gap-2.5 transition-colors duration-200"
                    >
                      <span
                        className={`h-[1px] transition-all duration-200 ${
                          isActive
                            ? "w-5 bg-vermilion"
                            : "w-2 bg-hairline-strong"
                        }`}
                      />
                      <span
                        className={
                          isActive
                            ? "font-medium text-vermilion"
                            : "text-muted/60"
                        }
                      >
                        {node.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Compact Stacking Cards Column (01-04 + 5th Archive Portal Card) */}
            <div className="flex min-w-0 flex-1 flex-col gap-6 md:block">
              {FEATURED_PROJECTS.map((project, index) => (
                <ExhibitionCard
                  key={project.slug}
                  project={project}
                  index={index}
                  featuredCount={FEATURED_PROJECTS.length}
                  deckTotal={DECK_TOTAL}
                  progress={scrollYProgress}
                />
              ))}

              <ArchivePortalCard
                index={FEATURED_PROJECTS.length}
                cardRef={lastCardRef}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
