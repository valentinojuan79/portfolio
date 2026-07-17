"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Gamepad2,
  Landmark,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import {
  SiJavascript,
  SiNestjs,
  SiHtml5,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const projects = [
  {
    title: "Solvio",
    slug: "solvio",
    type: "Full-Stack Home Service App",
    created: "March 2026",
    description:
      "A full-stack home service platform connecting customers, technicians, and administrators through booking workflows, multi-role dashboards, and payment integration.",
    image: "/projects/solvio/solvio.png",
    icon: Wrench,
    tech: [
      {
        name: "Next.js",
        icon: SiNextdotjs,
        iconClassName: "text-black dark:text-white",
      },
      {
        name: "NestJS",
        icon: SiNestjs,
        iconClassName: "text-[#E0234E] dark:text-white",
      },
      {
        name: "React",
        icon: SiReact,
        iconClassName: "text-[#61DAFB] dark:text-white",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        iconClassName: "text-[#06B6D4] dark:text-white",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        iconClassName: "text-[#4169E1] dark:text-white",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        iconClassName: "text-[#3178C6] dark:text-white",
      },
    ],
  },
  {
    title: "RevoBank",
    slug: "revobank",
    type: "Backend Banking API",
    created: "February 2026",
    description:
      "A banking REST API built to handle authentication, account management, deposits, withdrawals, transfers, database transactions, and API documentation.",
    image: "/projects/revobank/revobank.png",
    icon: Landmark,
    tech: [
      {
        name: "NestJS",
        icon: SiNestjs,
        iconClassName: "text-[#E0234E] dark:text-white",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        iconClassName: "text-[#3178C6] dark:text-white",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        iconClassName: "text-[#4169E1] dark:text-white",
      },
    ],
  },
  {
    title: "RevoShop",
    slug: "revoshop",
    type: "E-Commerce Platform",
    created: "January 2026",
    description:
      "A responsive e-commerce application featuring authentication, product discovery, persistent cart state, checkout workflows, and administrative product controls.",
    image: "/projects/revoshop/revoshop.png",
    icon: ShoppingBag,
    tech: [
      {
        name: "Next.js",
        icon: SiNextdotjs,
        iconClassName: "text-black dark:text-white",
      },
      {
        name: "React",
        icon: SiReact,
        iconClassName: "text-[#61DAFB] dark:text-white",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        iconClassName: "text-[#3178C6] dark:text-white",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        iconClassName: "text-[#06B6D4] dark:text-white",
      },
    ],
  },
  {
    title: "RevoFun",
    slug: "revofun",
    type: "Simple Web Game",
    created: "December 2025",
    description:
      "A responsive web-based gaming platform featuring Number Guessing, Rock Paper Scissors, and Speed Clicker with persistent leaderboard data.",
    image: "/projects/revofun/revofun.webp",
    icon: Gamepad2,
    tech: [
      {
        name: "HTML5",
        icon: SiHtml5,
        iconClassName: "text-[#E34F26] dark:text-white",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        iconClassName: "text-[#F7DF1E] dark:text-white",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        iconClassName: "text-[#06B6D4] dark:text-white",
      },
    ],
  },
];

export default function ProjectsPage() {
  return (
    <main className="relative min-h-[calc(100svh-56px)] bg-slate-50 px-6 py-14 pb-28 text-slate-950 dark:bg-[#06080f] dark:text-white sm:px-10 lg:pb-14 lg:pl-20 lg:pr-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 dark:bg-[#06080f]" />

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-400/20 blur-[120px] dark:bg-emerald-400/10" />
        <div className="absolute right-0 top-0 h-[34rem] w-[34rem] rounded-full bg-cyan-400/20 blur-[150px] dark:bg-cyan-400/10" />
        <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-emerald-300/15 blur-[140px] dark:bg-emerald-300/10" />

        <div className="absolute right-24 top-24 hidden h-px w-72 rotate-12 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent lg:block" />
        <div className="absolute bottom-32 left-40 hidden h-px w-72 -rotate-12 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent lg:block" />
      </div>

      <section className="relative z-10 mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300">
            Projects
          </p>

          <div className="grid gap-8 lg:grid-cols-[520px_1fr] lg:items-end">
            <div>
              <h1 className="font-display text-5xl font-black leading-[1.05] tracking-tight lg:text-6xl">
                Projects built
                <br />
                through learning,
                <br />
                practice, and
                <br />
                <motion.span
                  initial={{ backgroundPosition: "0% 50%" }}
                  animate={{ backgroundPosition: "100% 50%" }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "linear",
                  }}
                  className="inline-block bg-[linear-gradient(90deg,#059669,#0891b2,#10b981,#06b6d4)] bg-[length:300%_300%] bg-clip-text text-transparent dark:bg-[linear-gradient(90deg,#6ee7b7,#22d3ee,#a7f3d0,#67e8f9)]"
                >
                  real execution.
                </motion.span>
              </h1>
            </div>

            <p className="max-w-2xl text-lg leading-9 text-slate-600 dark:text-white/65">
              A collection of projects I built while learning full-stack
              software engineering, ordered from the most recent work to the
              earliest.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => {
              const ProjectIcon = project.icon;

              return (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.15 + index * 0.08,
                  }}
                  className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white/70 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.035]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-white/5">
                    <Image
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-emerald-600 shadow-sm backdrop-blur-xl dark:bg-black/40 dark:text-emerald-300">
                      <ProjectIcon size={22} />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-4 flex items-start justify-between gap-5">
                      <div>
                        <p className="text-sm font-bold text-emerald-600 dark:text-emerald-300">
                          {project.type}
                        </p>

                        <h2 className="mt-2 font-display text-3xl font-black tracking-tight">
                          {project.title}
                        </h2>

                        <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-white/45">
                          <CalendarDays size={16} />
                          <span>{project.created}</span>
                        </div>
                      </div>

                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`View ${project.title} detail`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:-translate-y-1 hover:bg-emerald-400 hover:text-slate-950 dark:border-white/10 dark:text-white/70 dark:hover:bg-emerald-300 dark:hover:text-slate-950"
                      >
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>

                    <p className="min-h-[84px] text-sm leading-7 text-slate-600 dark:text-white/55">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map(
                        ({ name, icon: TechIcon, iconClassName }) => (
                          <div
                            key={name}
                            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3 py-2 text-xs font-semibold text-slate-700 transition group-hover:border-emerald-400/30 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/65"
                          >
                            <TechIcon
                              size={15}
                              aria-hidden="true"
                              className={iconClassName}
                            />
                            <span>{name}</span>
                          </div>
                        ),
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-slate-950 transition hover:gap-3 dark:text-white"
                    >
                      View project detail
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </section>
    </main>
  );
}