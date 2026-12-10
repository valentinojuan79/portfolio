"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { MaskedLine, ScrollReveal } from "@/components/MotionPrimitives";
import { EXHIBITION_PROJECTS, type ProjectCategory } from "@/data/projects";

type FilterValue = "ALL" | ProjectCategory;
const FILTERS: FilterValue[] = ["ALL", "Full-Stack", "Frontend", "Backend"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<FilterValue>("ALL");

  const visible =
    filter === "ALL"
      ? EXHIBITION_PROJECTS
      : EXHIBITION_PROJECTS.filter((p) => p.category === filter);

  return (
    <main id="main-content" className="bg-obsidian text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 md:pt-36 lg:px-10 lg:pb-32">
        {/* Header */}
        <header className="pb-12 sm:pb-16">
          <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
            ALL 07 PROJECTS · 2025–2026
          </span>

          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.95] tracking-[0.01em] text-ivory uppercase">
              <MaskedLine>ALL PROJECTS</MaskedLine>
            </h1>

            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTERS.map((item) => {
                const active = filter === item;
                const count =
                  item === "ALL"
                    ? EXHIBITION_PROJECTS.length
                    : EXHIBITION_PROJECTS.filter((p) => p.category === item)
                        .length;

                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={`cursor-pointer rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors duration-200 ${
                      active
                        ? "bg-vermilion text-ivory"
                        : "border border-hairline bg-surface text-muted hover:border-hairline-strong hover:text-ivory"
                    }`}
                  >
                    {item} [0{count}]
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Exhibition Cards List (All 7 Projects Intact) */}
        <section aria-label="Projects archive" className="space-y-8">
          {visible.map((project, idx) => (
            <ScrollReveal key={project.slug}>
              <article
                style={{
                  backgroundColor: project.cardBg,
                  color: project.textColor,
                  borderColor: project.borderColor,
                }}
                className="group overflow-hidden rounded-2xl border shadow-[0_18px_46px_-22px_rgba(0,0,0,0.45)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_26px_64px_-22px_rgba(0,0,0,0.62)]"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="case"
                  className="block cursor-pointer p-6 sm:p-10 lg:p-12"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                      <div className="flex items-center justify-between font-mono text-xs tracking-[0.12em] uppercase">
                        <span
                          style={{ color: project.accentColor }}
                          className="inline-flex items-center gap-2 font-medium"
                        >
                          <span
                            style={{ backgroundColor: project.accentColor }}
                            className="inline-block h-1.5 w-1.5 rounded-full"
                            aria-hidden="true"
                          />
                          <span>{project.id}</span>
                        </span>
                        <span style={{ color: project.mutedColor }}>
                          {project.period}
                        </span>
                      </div>

                      <div>
                        <h2 className="font-display text-[clamp(2.75rem,5.5vw,5rem)] leading-[0.96] tracking-[0.01em] uppercase">
                          {project.name}
                        </h2>
                        <p
                          style={{ color: project.mutedColor }}
                          className="mt-4 text-base leading-relaxed"
                        >
                          {project.descriptor}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <span
                          style={{
                            backgroundColor: project.tagBg,
                            borderColor: project.tagBorder,
                            color: project.textColor,
                          }}
                          className="rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] uppercase opacity-90"
                        >
                          {project.stackLabel}
                        </span>

                        {/* Refined CASE STUDY trigger with sliding underline + dual-arrow diagonal swap */}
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
                              size={15}
                              strokeWidth={2.2}
                              style={{ color: project.accentColor }}
                              className="absolute inset-0 m-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full group-hover:-translate-y-full"
                            />
                            <ArrowUpRight
                              size={15}
                              strokeWidth={2.2}
                              style={{ color: project.accentColor }}
                              className="absolute inset-0 m-auto -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                            />
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <div
                        className={`relative overflow-hidden rounded-xl p-3 transition-[box-shadow,background-color] duration-500 sm:p-4 ${
                          project.isLightCard
                            ? "bg-black/[0.045] ring-1 ring-black/10 group-hover:ring-black/20"
                            : "bg-white/[0.04] ring-1 ring-white/10 group-hover:ring-white/25"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-obsidian shadow-[0_20px_48px_-18px_rgba(0,0,0,0.45)]">
                          <Image
                            src={project.image}
                            alt={project.alt}
                            fill
                            priority={idx === 0}
                            sizes="(max-width: 1024px) 92vw, 54vw"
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
              </article>
            </ScrollReveal>
          ))}
        </section>
      </div>
    </main>
  );
}
