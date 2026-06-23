"use client";

import type React from "react";
import { motion } from "framer-motion";
import {
  SiExpress,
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
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", icon: SiNodedotjs, color: "#539E43" },
  { name: "Express.js", icon: SiExpress, color: "#000000" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  { name: "GitHub", icon: SiGithub, color: "#181717" },
];

const projectPreviews = [
  {
    title: "Solvio",
    type: "Home service web app",
    image: "/home/solvio.webp",
  },
  {
    title: "RevoShop",
    type: "E-commerce web app",
    image: "/home/revoshop.webp",
  },
];

const stats = [
  { value: "1+", label: "Years Building" },
  { value: "4+", label: "Projects" },
  { value: "50+", label: "Features" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 px-6 pb-36 pt-8 text-slate-950 dark:bg-[#06080f] dark:text-white sm:px-10 lg:h-[calc(100svh-56px)] lg:px-12 lg:py-4 lg:pl-20"
    >
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#06080f]" />

      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-400/20 blur-[120px] dark:bg-emerald-400/10" />
      <div className="absolute left-1/2 -top-40 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[150px] dark:bg-cyan-400/10" />
      <div className="absolute -bottom-48 -right-32 h-[32rem] w-[32rem] rounded-full bg-emerald-300/20 blur-[140px] dark:bg-emerald-300/10" />

      <div className="absolute right-24 top-20 hidden h-px w-72 rotate-12 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent lg:block" />
      <div className="absolute bottom-20 left-40 hidden h-px w-72 -rotate-12 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent lg:block" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto flex h-auto max-w-[1500px] flex-col justify-center lg:h-full"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300">
              Full-Stack Software Engineer
            </p>

            <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl">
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
                className="inline-block bg-[linear-gradient(90deg,#059669,#0891b2,#10b981,#06b6d4)] bg-[length:300%_300%] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(45,212,191,0.18)] dark:bg-[linear-gradient(90deg,#6ee7b7,#22d3ee,#a7f3d0,#67e8f9)]"
              >
                Valentino Juan.
              </motion.span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-white/65 xl:text-lg">
              Passionate about creating digital products that solve real problems through thoughtful design, clean code, and seamless user experiences across the full web stack.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/projects"
                className="rounded-2xl bg-emerald-400 px-7 py-3.5 font-semibold text-slate-950 shadow-lg shadow-emerald-400/20 transition hover:-translate-y-1 hover:bg-emerald-300"
              >
                View Projects
              </a>

              <a
                href="/about"
                className="rounded-2xl border border-slate-200 bg-white/70 px-7 py-3.5 font-semibold text-slate-900 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:text-emerald-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:hover:border-emerald-300/40 dark:hover:text-emerald-300"
              >
                About Me
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 lg:mt-20"
          >
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-emerald-300/20 via-cyan-300/10 to-transparent blur-2xl dark:from-emerald-300/10 dark:via-cyan-300/5" />

            <div className="relative rounded-[2rem] border border-slate-200 bg-white/70 p-5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-4 flex items-end justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-emerald-600 dark:text-emerald-300">
                    Project Overview
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold xl:text-3xl">
                    Selected work preview.
                  </h2>
                </div>

                <a
                  href="/projects"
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
                    className="group rounded-3xl border border-slate-200 bg-white/80 p-3 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400/60 dark:border-white/10 dark:bg-black/20 dark:hover:border-emerald-300/35 dark:hover:bg-white/[0.04]"
                  >
                    <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />
                    </div>

                    <div className="mt-3">
                      <p className="text-xs font-bold text-emerald-600 dark:text-emerald-300">
                        0{index + 1}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold xl:text-xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-white/50">
                        {project.type}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4">
                {stats.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.65 + index * 0.1 }}
                    className="rounded-2xl border border-slate-200 bg-white/80 p-3 text-center shadow-sm dark:border-white/10 dark:bg-black/20"
                  >
                    <p className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-300 xl:text-3xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-white/50 xl:text-sm">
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
          className="mt-20"
        >
          <div className="mb-4 flex items-center justify-center gap-5">
            <div className="h-px w-20 bg-slate-200 dark:bg-white/10 sm:w-36" />
            <p className="text-center text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:text-emerald-300">
              Technologies That I Used
            </p>
            <div className="h-px w-20 bg-slate-200 dark:bg-white/10 sm:w-36" />
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-5 justify-center gap-4 sm:grid-cols-10">
            {technologies.map(({ name, icon: Icon, color }, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.9 + index * 0.07 }}
                className="group relative flex flex-col items-center"
              >
                <div className="flex h-14 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white/70 shadow-sm backdrop-blur-md transition hover:-translate-y-1 hover:border-emerald-400 dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-emerald-300/40">
                  <Icon
                    size={26}
                    style={{ "--brand-color": color } as React.CSSProperties}
                    className="text-[var(--brand-color)] transition duration-300 dark:text-white/70 dark:group-hover:text-emerald-300"
                  />
                </div>

                <span className="mt-2 text-[11px] font-semibold text-emerald-600 opacity-0 transition-all duration-300 group-hover:opacity-100 dark:text-emerald-300">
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
