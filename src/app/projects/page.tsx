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
      <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 lg:px-10 lg:pt-36 lg:pb-32">
        {/* Header */}
        <header className="pb-12 sm:pb-16">
          <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
            ARCHIVE // 2025—2026
          </span>

          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.86] tracking-[0.01em] text-ivory uppercase">
              <MaskedLine>SELECTED WORK</MaskedLine>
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

        {/* Exhibition Cards List */}
        <section aria-label="Projects archive" className="space-y-8">
          {visible.map((project, idx) => (
            <ScrollReveal key={project.slug}>
              <article
                style={{
                  backgroundColor: project.cardBg,
                  color: project.textColor,
                  borderColor: project.borderColor,
                }}
                className="group overflow-hidden rounded-2xl border"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="case"
                  className="block p-6 sm:p-10 lg:p-12"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                      <div className="flex items-center justify-between font-mono text-xs tracking-[0.12em] uppercase">
                        <span className="text-vermilion">{project.id}</span>
                        <span style={{ color: project.mutedColor }}>
                          {project.period}
                        </span>
                      </div>

                      <div>
                        <h2 className="font-display text-[clamp(2.75rem,5.5vw,5rem)] leading-[0.88] tracking-[0.01em] uppercase">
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
                            borderColor: project.borderColor,
                            color: project.mutedColor,
                          }}
                          className="rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.08em] uppercase"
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

                    <div className="lg:col-span-7">
                      <div
                        className={`overflow-hidden rounded-xl p-3 sm:p-4 ${
                          project.isLightCard
                            ? "bg-black/[0.05] ring-1 ring-black/10"
                            : "bg-white/[0.04] ring-1 ring-white/10"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-obsidian">
                          <Image
                            src={project.image}
                            alt={project.alt}
                            fill
                            priority={idx === 0}
                            sizes="(max-width: 1024px) 92vw, 54vw"
                            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03]"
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
