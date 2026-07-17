"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { FaGithub } from "react-icons/fa";
import {
  SiCss,
  SiHtml5,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Gamepad2,
  Layers,
  Maximize2,
  Target,
  X,
} from "lucide-react";

const screenshots = [
  {
    src: "/projects/revofun/revofun.webp",
    alt: "RevoFun Studio homepage and game library",
    title: "RevoFun Studio",
  },
  {
    src: "/projects/revofun/revofun-rps.webp",
    alt: "RevoFun Rock Paper Scissors game interface",
    title: "Rock Paper Scissors",
  },
  {
    src: "/projects/revofun/revofun-number.webp",
    alt: "RevoFun Number Guessing game interface",
    title: "Number Guessing",
  },
  {
    src: "/projects/revofun/revofun-clicker.webp",
    alt: "RevoFun Speed Clicker game interface",
    title: "Speed Clicker",
  },
];

/*
  Ubah bagian ini sesuai bulan project dibuat.

  Contoh:
  "December 2025"
  "January 2026"
  "Oct – Nov 2025"
*/
const createdMonth = "December 2025";

const summary = [
  {
    title: "Context",
    icon: Gamepad2,
    text: "RevoFun Studio is a web-based gaming platform developed to provide users with quick, engaging entertainment breaks from their daily routines. It offers accessible micro-gaming alternatives to mindless social media scrolling.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "The goal was to build a responsive arcade platform featuring three fully playable web games: Number Guessing, Rock Paper Scissors, and Speed Clicker, inside one unified gaming studio interface.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "The project was structured with HTML5, Tailwind CSS, custom stylesheets, and vanilla JavaScript to handle state variables, randomized algorithms, validation workflows, asynchronous intervals, score tracking, and LocalStorage.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "The final result is a multi-page platform containing a homepage, categorized game library, and three standalone game modes with persistent leaderboard features and interactive gameplay interfaces.",
  },
];

const achievements = [
  "Engineered gameplay mechanics for three interactive web games using vanilla JavaScript event handling.",
  "Implemented persistent score tracking with HTML5 LocalStorage to preserve top-five leaderboard data across sessions.",
  "Designed a responsive mobile-first interface using Tailwind CSS utilities and semantic HTML.",
  "Built robust input validation to prevent invalid entries and duplicate guesses during gameplay.",
  "Managed asynchronous game states using setInterval and setTimeout for timers, countdowns, and interactive feedback.",
  "Structured the application into a maintainable multi-page architecture with reusable styling and categorized game navigation.",
];

/*
  Light mode:
  Ikon menggunakan warna brand aslinya.

  Dark mode:
  Semua ikon berubah menjadi putih/monokrom melalui dark:text-white.
*/
const techStack = [
  {
    name: "HTML5",
    icon: SiHtml5,
    iconClassName: "text-[#E34F26] dark:text-white",
  },
  {
    name: "CSS3",
    icon: SiCss,
    iconClassName: "text-[#1572B6] dark:text-white",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    iconClassName: "text-[#06B6D4] dark:text-white",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    iconClassName: "text-[#F7DF1E] dark:text-white",
  },
];

const methods = [
  "DOM Manipulation",
  "Event Handling",
  "State Management",
  "LocalStorage Persistence",
  "Multi-Page Architecture",
  "Form Validation",
  "Input Constraint Management",
  "Timer and Countdown Logic",
  "Responsive Web Design",
];

const projectDetails = [
  {
    label: "Role",
    value: "Frontend Developer",
  },
  {
    label: "Type",
    value: "Web Game Platform",
  },
  {
    label: "Created",
    value: createdMonth,
  },
  {
    label: "Focus",
    value: "Game Logic",
  },
];

type SelectedImage = {
  src: string;
  alt: string;
  title: string;
} | null;

export default function RevoFunPage() {
  const [selectedImage, setSelectedImage] = useState<SelectedImage>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    if (selectedImage) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);
  return (
    <>
      <main className="relative min-h-screen bg-slate-50 px-6 py-14 pb-28 text-slate-950 dark:bg-[#06080f] dark:text-white sm:px-10 lg:pb-10 lg:pl-20 lg:pr-10">
      {/* Background */}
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
          {/* Back button */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-emerald-600 dark:text-white/60 dark:hover:text-emerald-300"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>

          {/* Hero */}
          <div className="mt-14 grid gap-10 lg:grid-cols-[520px_1fr] lg:items-center">
            <div>
              <span className="mb-5 inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300">
                Simple Web Game
              </span>

              <h1 className="font-display text-5xl font-black leading-[1.05] tracking-tight lg:text-7xl">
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
                  RevoFun
                </motion.span>

                <br />

                <span className="text-slate-950 dark:text-white">
                  Studio.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-9 text-slate-600 dark:text-white/65">
                A responsive web-based gaming platform featuring three playable
                micro-games: Number Guessing, Rock Paper Scissors, and Speed
                Clicker.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://revou-fsse-oct25.github.io/milestone-2-valentinojuan79/index.html"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300"
                >
                  Live Demo
                  <ExternalLink size={16} />
                </a>

                <a
                  href="https://github.com/Revou-FSSE-Oct25/milestone-2-valentinojuan79"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.035] dark:text-white"
                >
                  GitHub Repository
                  <FaGithub size={16} />
                </a>
              </div>
            </div>

            {/* Main screenshot */}
            <button
              type="button"
              onClick={() => setSelectedImage(screenshots[0])}
              aria-label="Open RevoFun Studio screenshot"
              className="group w-full cursor-zoom-in rounded-[2rem] border border-slate-200 bg-white/70 p-4 text-left shadow-xl backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-white/5">
                <Image
                  src="/projects/revofun/revofun.webp"
                  alt="RevoFun Studio homepage and game library"
                  fill
                  priority
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/25">
                  <div className="flex translate-y-2 items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-sm font-bold text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 size={16} />
                    View image
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Project details */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectDetails.map(({ label, value }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + index * 0.08,
                }}
                className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]"
              >
                <p className="text-sm text-slate-500 dark:text-white/45">
                  {label}
                </p>

                <p className="mt-2 font-display text-lg font-bold">
                  {value}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Summary cards */}
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {summary.map(({ title, text, icon: Icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.25 + index * 0.08,
                }}
                className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-600 dark:text-emerald-300">
                  <Icon size={22} />
                </div>

                <h2 className="font-display text-2xl font-bold">
                  {title}
                </h2>

                <p className="mt-4 leading-8 text-slate-600 dark:text-white/55">
                  {text}
                </p>
              </motion.article>
            ))}
          </div>

          {/* Scope and tech stack */}
          <section className="mt-16 grid gap-6 lg:grid-cols-2">
            {/* Scope of work */}
            <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]">
              <h2 className="font-display text-3xl font-black">
                Scope of Work
              </h2>

              <div className="mt-6 space-y-4">
                {achievements.map((item) => (
                  <div key={item} className="flex gap-3">
                    <CheckCircle2
                      className="mt-1 shrink-0 text-emerald-600 dark:text-emerald-300"
                      size={18}
                    />

                    <p className="leading-7 text-slate-600 dark:text-white/55">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech stack and methods */}
            <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]">
              <h2 className="font-display text-3xl font-black">
                Tech Stack & Methods
              </h2>

              {/* Tech stack */}
              <div className="mt-6">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-300">
                  Tech Stack
                </h3>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-2">
                  {techStack.map(
                    ({ name, icon: Icon, iconClassName }) => (
                      <div
                        key={name}
                        className="group flex min-h-24 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white/60 px-3 py-4 text-center transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-emerald-300/30"
                      >
                        <Icon
                          size={30}
                          aria-hidden="true"
                          className={`${iconClassName} transition duration-300 group-hover:scale-110`}
                        />

                        <span className="text-xs font-bold text-slate-700 dark:text-white/70">
                          {name}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* Methods */}
              <div className="mt-8">
                <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-300">
                  Methods
                </h3>

                <div className="flex flex-wrap gap-2">
                  {methods.map((method) => (
                    <span
                      key={method}
                      className="rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/60"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Screenshots */}
          <section className="mt-16">
            <h2 className="font-display text-3xl font-black">
              Project Screenshots
            </h2>

            <p className="mt-3 text-sm text-slate-500 dark:text-white/45">
              Click an image to view the screenshot in full size.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {screenshots.map((screenshot, index) => (
                <motion.button
                  key={screenshot.src}
                  type="button"
                  onClick={() => setSelectedImage(screenshot)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + index * 0.08,
                  }}
                  aria-label={`Open ${screenshot.title}`}
                  className="group cursor-zoom-in overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-3 text-left shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-emerald-300/30"
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[1.3rem] bg-slate-100 dark:bg-white/5">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
                      <div className="flex translate-y-2 items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-sm font-bold text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <Maximize2 size={16} />
                        View full size
                      </div>
                    </div>
                  </div>

                  <div className="px-2 pb-1 pt-4">
                    <p className="font-display text-base font-bold text-slate-800 dark:text-white">
                      {screenshot.title}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        </motion.div>
      </section>
      </main>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedImage(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[92vh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0b0e16] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                <div>
                  <p className="font-display text-base font-bold text-white sm:text-lg">
                    {selectedImage.title}
                  </p>

                  <p className="mt-1 text-xs text-white/45">
                    Press Escape or click outside to close
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close image"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/15"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="overflow-auto p-3 sm:p-5">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  width={1920}
                  height={1080}
                  className="mx-auto h-auto max-h-[78vh] w-full rounded-2xl object-contain"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}