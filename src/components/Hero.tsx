"use client";

import { motion } from "framer-motion";
import {
    SiGithub,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const technologies = [
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#000000",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#539E43",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#336791",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    color: "#3ECF8E",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "#181717",
  },
];

const projectPreviews = [
  {
    title: "FinTrack",
    type: "Finance dashboard",
    image: "/projects/project-1.webp",
  },
  {
    title: "MovieHub",
    type: "Movie discovery app",
    image: "/projects/project-2.webp",
  },
];

const stats = [
  { value: "2+", label: "Years Learning" },
  { value: "10+", label: "Projects" },
  { value: "100%", label: "Passion" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden px-6 py-10 sm:px-10 lg:pl-40 lg:pr-16"
    >
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#06080f]" />

      <div className="absolute -left-40 top-20 h-112 w-md rounded-full bg-emerald-400/20 blur-[120px] dark:bg-emerald-400/10" />
      <div className="absolute left-1/2 -top-40 h-152 w-152 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[150px] dark:bg-cyan-400/10" />
      <div className="absolute -bottom-48 -right-32 h-144 w-xl rounded-full bg-emerald-300/20 blur-[140px] dark:bg-emerald-300/10" />
      <div className="hidden lg:block absolute right-24 top-24 h-px w-72 rotate-12 bg-linear-to-r from-transparent via-emerald-400/50 to-transparent" />
      <div className="hidden lg:block absolute bottom-30 left-40 h-px w-72 -rotate-12 bg-linear-to-r from-transparent via-cyan-400/40 to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 flex min-h-screen flex-col justify-center"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-8 inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300">
              Full-Stack Software Engineer
            </p>

            <h1 className="font-display text-6xl font-black leading-[0.95] tracking-tight text-slate-950 dark:text-white sm:text-7xl xl:text-8xl">
              Hi, I&apos;m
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
                className="inline-block bg-[linear-gradient(90deg,#059669,#0891b2,#10b981,#06b6d4)] bg-size-[300%_300%] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(45,212,191,0.18)] dark:bg-[linear-gradient(90deg,#6ee7b7,#22d3ee,#a7f3d0,#67e8f9)]"
              >
                Valentino Juan.
              </motion.span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-600 dark:text-white/65">
              A RevoU Full-Stack Software Engineering graduate focused on
              responsive interfaces, clean code, and user-friendly digital
              products.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">
              <a
                href="#projects"
                className="rounded-2xl bg-emerald-400 px-8 py-4 font-semibold text-slate-950 shadow-lg shadow-emerald-400/20 transition hover:-translate-y-1 hover:bg-emerald-300"
              >
                View Projects
              </a>

              <a
                href="/cv.pdf"
                download
                className="rounded-2xl border border-slate-200 bg-white/70 px-8 py-4 font-semibold text-slate-900 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:text-emerald-600 dark:border-white/10 dark:bg-white/3 dark:text-white dark:hover:border-emerald-300/40 dark:hover:text-emerald-300"
              >
                Download CV
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-14 lg:mt-0"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-linear-to-br from-emerald-300/20 via-cyan-300/10 to-transparent blur-2xl dark:from-emerald-300/10 dark:via-cyan-300/5" />

            <div className="relative rounded-4xl border border-slate-200 bg-white/70 p-6 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/4">
              <div className="mb-5 flex items-end justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-emerald-600 dark:text-emerald-300">
                    Project Overview
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 dark:text-white">
                    Selected work preview.
                  </h2>
                </div>

                <a
                  href="#projects"
                  className="shrink-0 text-sm font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-300 dark:hover:text-emerald-200"
                >
                  View all →
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {projectPreviews.map((project, index) => (
                  <motion.article
                    key={project.title}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 + index * 0.15 }}
                    className="group rounded-3xl border border-slate-200 bg-white/80 p-3 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400/60 dark:border-white/10 dark:bg-black/20 dark:hover:border-emerald-300/35 dark:hover:bg-white/4"
                  >
                    <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-bold text-emerald-600 dark:text-emerald-300">
                        0{index + 1}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-white/50">
                        {project.type}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4">
                {stats.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.65 + index * 0.1 }}
                    className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-center shadow-sm dark:border-white/10 dark:bg-black/20"
                  >
                    <p className="font-display text-3xl font-bold text-emerald-600 dark:text-emerald-300">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-white/50">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-16"
        >
          <div className="mb-6 flex items-center justify-center gap-6">
            <div className="h-px w-24 bg-slate-200 dark:bg-white/10 sm:w-40" />
            <p className="text-center text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:text-emerald-300">
              Technologies That I Used
            </p>
            <div className="h-px w-24 bg-slate-200 dark:bg-white/10 sm:w-40" />
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-5 justify-center gap-8 sm:grid-cols-9">
            {technologies.map(({ name, icon: Icon, color }, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.9 + index * 0.07 }}
                className="group relative flex h-16 items-center justify-center rounded-2xl border border-slate-200 bg-white/70 shadow-sm backdrop-blur-md transition hover:-translate-y-1 hover:border-emerald-400 dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-emerald-300/40"
              >
                <Icon
                size={28}
                style={
                {
                    "--brand-color": color,
                } as React.CSSProperties
                }
                className="text-(--brand-color) transition duration-300 dark:text-white/70 dark:group-hover:text-emerald-300"
                />

                <span className="pointer-events-none absolute top-20 z-20 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 opacity-0 shadow-2xl transition group-hover:translate-y-1 group-hover:opacity-100 dark:border-white/10 dark:bg-[#0b121c] dark:text-white">
                  {name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}