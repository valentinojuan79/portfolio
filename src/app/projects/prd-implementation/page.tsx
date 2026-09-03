"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { FaGithub } from "react-icons/fa";
import {
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTypescript,
} from "react-icons/si";

import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  HelpCircle,
  Layers,
  Maximize2,
  RefreshCcw,
  Target,
  Users,
  X,
} from "lucide-react";

/*
  Replace the image paths below with your real screenshots — the files
  aren't included since they weren't uploaded. Save them under
  public/projects/prd-implementation/.
*/
const screenshots = [
  {
    src: "/projects/prd-implementation/prd-1.png",
    alt: "SHARK home page — editorial-style review showcase",
    title: "Home Page",
  },
  {
    src: "/projects/prd-implementation/prd-2.png",
    alt: "Product Detail Page with overall rating and review preview",
    title: "Product Detail Page",
  },
  {
    src: "/projects/prd-implementation/prd-3.png",
    alt: "Submit review form with star rating and comment field",
    title: "Submit Review Form",
  },
  {
    src: "/projects/prd-implementation/prd-4.png",
    alt: "Full review section with infinite scroll",
    title: "Review Section",
  },
];

const createdMonth = "August 2026";

const summary = [
  {
    title: "Context",
    icon: FileText,
    text: "SHARK TANK Squad's capstone at RevoU Software Engineering Bootcamp — a 10-person team (5 frontend, 5 backend) turning the “WeRent” PRD case study into a working Product Review & Rating System, scoped under Epic SCRUM-3.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "Translate the PRD into two fully shipped user stories end-to-end: a trustworthy overall-rating summary on the Product Detail Page, and fast, comprehensive navigation into all reviews — built with clean, maintainable, well-documented code.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "Work was tracked as task cards on a Jira SCRUM board (assignee, Definition of Done, story points) inside an Nx monorepo. As frontend, I reviewed each shipped screen from a real user's point of view and fixed the frontend bugs that surfaced along the way.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "Both user stories (SCRUM-1, SCRUM-2) shipped Done by August 20 — including a round of UI bug fixes (SCRUM-75–78) — and deployed live on Vercel (frontend), Render (backend), and Neon (database).",
  },
];

const problems = [
  {
    title: "Product credibility is hard to judge",
    icon: AlertCircle,
    text: "Buyers had no quick way to see how trustworthy or popular a product was before deciding.",
  },
  {
    title: "Ratings and reviews were scattered",
    icon: HelpCircle,
    text: "There was no prominent overall-rating summary on the PDP — buyers had to piece it together from individual reviews one by one.",
  },
  {
    title: "Review navigation was inefficient",
    icon: RefreshCcw,
    text: "There was no fast path (<2 seconds) to open all of a product's reviews with comfortable pagination.",
  },
  {
    title: "Data felt stale",
    icon: Clock,
    text: "Without real-time updates, the rating shown could drift from the actual state of the latest reviews by the time a buyer checked out.",
  },
];

const achievements = [
  "Shipped the Overall Rating feature on the PDP — star visualization + numeric average (e.g. 4.2/5), computed from all individual ratings and updated near real-time as new reviews come in.",
  "Handled every edge case for that rating summary: zero-review empty state, loading skeleton, and a fallback UI when the fetch fails.",
  "Built the Full Reviews Page navigation — a \"View More\" CTA under 2 seconds, cursor-based infinite scroll, loading indicators, and retry states on failed fetches.",
  "Reviewed every shipped screen from a real user's perspective and fixed the frontend bugs that came out of that review (SCRUM-75–78) before sign-off.",
  "Worked inside an Nx monorepo with a two-layer GitHub Ruleset workflow (required PR review on main, delete/force-push protection) and Conventional Commits with a micro-commit approach.",
];

const frontendStack = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
];

const backendStack = [
  { name: "NestJS", icon: SiNestjs },
  { name: "Prisma ORM v7", icon: SiPrisma },
  { name: "PostgreSQL (Neon)", icon: SiPostgresql },
  { name: "TypeScript", icon: SiTypescript },
];

const tooling = [
  "Nx Monorepo",
  "Git & GitHub (Conventional Commits)",
  "Vercel (FE)",
  "Render (BE)",
  "Jira (SCRUM board)",
  "Swagger (API docs)",
];

const methods = [
  "UI/UX Review",
  "Usability Heuristics",
  "Bug Triage & Fixing",
  "Cursor-Based Pagination",
  "API Contract Validation",
  "Responsive Design",
  "Agile / SCRUM Workflow",
];

const squad = {
  backend: [
    { initials: "FA", name: "Fauzan Akbar Khan", role: "Product Manager" },
    { initials: "BA", name: "Budi Arif", role: "Backend Lead" },
    { initials: "DR", name: "Danu Renmi Wijaya", role: "Backend Engineer" },
    { initials: "Z", name: "Zahratunnisa", role: "Backend Engineer" },
    { initials: "HG", name: "Harits Ghiffari Hanif", role: "Backend Engineer" },
  ],
  frontend: [
    { initials: "RF", name: "Rachmat Febrian", role: "Frontend Lead" },
    {
      initials: "VJ",
      name: "Valentino Juan Agushta",
      role: "Frontend Engineer",
      isMe: true,
    },
    { initials: "TP", name: "Tommy Poernomo", role: "Frontend Engineer" },
    { initials: "AR", name: "Aditya Raafi Yudhatama", role: "Frontend Engineer" },
    {
      initials: "SJ",
      name: "Stephen Joshua Manullang",
      role: "Frontend Engineer",
    },
  ],
};

const projectDetails = [
  { label: "Role", value: "Frontend Engineer" },
  { label: "Type", value: "RevoU Capstone — Team 2" },
  { label: "Created", value: createdMonth },
  { label: "Focus", value: "UI/UX Review & Bug Fixing" },
];

type SelectedImage = {
  src: string;
  alt: string;
  title: string;
} | null;

export default function PrdImplementationPage() {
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
      <main className="min-h-screen px-6 pb-28 pt-32 sm:px-10 lg:px-16 lg:pt-40">
        <section className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-foreground/70 transition-colors hover:text-[var(--accent)]"
            >
              <ArrowLeft size={15} />
              Back to projects
            </Link>

            <div className="mt-10 grid gap-10 lg:grid-cols-[520px_1fr] lg:items-center">
              <div>
                <p className="text-sm text-foreground/70">
                  <span className="text-[var(--accent)]">(P.05)</span> —
                  RevoU Software Engineering Bootcamp · SHARK TANK Squad
                </p>

                <h1 className="mt-4 font-display text-4xl font-medium leading-[1.1] tracking-tight lg:text-6xl">
                  Product Requirement
                  <br />
                  <span className="text-[var(--accent)]">Document</span>{" "}
                  Implementation.
                </h1>

                <p className="mt-6 max-w-xl leading-8 text-foreground/78">
                  Building buyer trust through ratings and reviews that are
                  fast to access on the Product Detail Page — a capstone
                  built from the &ldquo;WeRent&rdquo; PRD case study. My
                  role was frontend: making sure the UI/UX actually felt
                  good to use, and fixing the frontend bugs standing in the
                  way of that.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://shark-prd-implementation.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
                  >
                    Live Demo <ExternalLink size={15} />
                  </a>

                  <a
                    href="https://github.com/khankhanfauzan/shark-prd-implementation"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[var(--hairline)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    GitHub Repository <FaGithub size={15} />
                  </a>

                  <a
                    href="https://shark-prd-implementation.onrender.com/api/docs"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[var(--hairline)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    API Docs (Swagger) <ExternalLink size={15} />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedImage(screenshots[0])}
                aria-label="Open landing page screenshot"
                className="photo-frame group w-full cursor-zoom-in text-left"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-foreground/5">
                  <Image
                    src={screenshots[0].src}
                    alt={screenshots[0].alt}
                    fill
                    priority
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
                    <div className="flex translate-y-2 items-center gap-2 bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Maximize2 size={15} />
                      View full size
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="mt-16 grid divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {projectDetails.map(({ label, value }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                  className="py-5 sm:px-6 sm:first:pl-0"
                >
                  <p className="text-sm uppercase tracking-[0.15em] text-foreground/60">
                    {label}
                  </p>
                  <p className="mt-1.5 font-display text-lg">{value}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {summary.map(({ title, text, icon: Icon }, index) => (
                <motion.article
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
                  className="border-t border-[var(--hairline)] pt-6"
                >
                  <Icon size={20} className="text-foreground/55" />

                  <h2 className="mt-4 font-display text-2xl tracking-tight">
                    {title}
                  </h2>

                  <p className="mt-3 leading-7 text-foreground/78">{text}</p>
                </motion.article>
              ))}
            </div>

            {/* Problem */}
            <section className="mt-20 border-t border-[var(--hairline)] pt-10">
              <p className="text-sm text-foreground/70">The Problem</p>

              <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {problems.map(({ title, text, icon: Icon }, index) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                    className="flex gap-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Icon size={17} />
                    </div>

                    <div>
                      <h3 className="font-display text-lg tracking-tight">
                        {title}
                      </h3>
                      <p className="mt-1.5 leading-6 text-foreground/78">
                        {text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Scope of work */}
            <section className="mt-20 border-t border-[var(--hairline)] pt-10">
              <p className="text-sm text-foreground/70">
                Scope of Work — Frontend
              </p>

              <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {achievements.map((item) => (
                  <div key={item} className="flex gap-3">
                    <CheckCircle2
                      className="mt-1 shrink-0 text-foreground/45"
                      size={16}
                    />
                    <p className="leading-7 text-foreground/78">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Tech stack */}
            <section className="mt-20 border-t border-[var(--hairline)] pt-10">
              <p className="text-sm text-foreground/70">Tech Stack & Methods</p>
              <p className="mt-2 text-sm text-foreground/60">
                Bahasa pemrograman utama: TypeScript (Frontend & Backend)
              </p>

              <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                <div>
                  <p className="mb-4 text-sm uppercase tracking-[0.15em] text-foreground/62">
                    Frontend
                  </p>

                  <div className="flex flex-wrap gap-x-8 gap-y-4">
                    {frontendStack.map(({ name, icon: Icon }) => (
                      <div key={name} className="group flex items-center gap-2.5">
                        <Icon
                          size={18}
                          aria-hidden="true"
                          className="text-foreground/55 transition group-hover:text-[var(--accent)]"
                        />
                        <span className="font-display text-base">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-4 text-sm uppercase tracking-[0.15em] text-foreground/62">
                    Backend
                  </p>

                  <div className="flex flex-wrap gap-x-8 gap-y-4">
                    {backendStack.map(({ name, icon: Icon }) => (
                      <div key={name} className="group flex items-center gap-2.5">
                        <Icon
                          size={18}
                          aria-hidden="true"
                          className="text-foreground/55 transition group-hover:text-[var(--accent)]"
                        />
                        <span className="font-display text-base">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <p className="mb-4 text-sm uppercase tracking-[0.15em] text-foreground/62">
                  Tooling & Deployment
                </p>

                <div className="flex flex-wrap gap-x-2 gap-y-2 text-sm text-foreground/70">
                  {tooling.map((item, index) => (
                    <span key={item}>
                      {item}
                      {index < tooling.length - 1 && (
                        <span className="ml-2 text-foreground/35">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <p className="mb-4 text-sm uppercase tracking-[0.15em] text-foreground/62">
                  Methods
                </p>

                <div className="flex flex-wrap gap-x-2 gap-y-2 text-sm text-foreground/70">
                  {methods.map((method, index) => (
                    <span key={method}>
                      {method}
                      {index < methods.length - 1 && (
                        <span className="ml-2 text-foreground/35">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Squad */}
            <section className="mt-20 border-t border-[var(--hairline)] pt-10">
              <p className="text-sm text-foreground/70">
                <span className="inline-flex items-center gap-2">
                  <Users size={15} />
                  Meet the Squad — SHARK TANK
                </span>
              </p>
              <p className="mt-2 text-sm text-foreground/60">
                10 developers · 5 backend · 5 frontend
              </p>

              <div className="mt-8 grid gap-10 sm:grid-cols-2">
                <div>
                  <p className="mb-4 text-sm uppercase tracking-[0.15em] text-foreground/62">
                    Backend — 5
                  </p>
                  <div className="space-y-3">
                    {squad.backend.map((person) => (
                      <div
                        key={person.name}
                        className="flex items-center gap-3 border border-[var(--hairline)] px-4 py-3"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-xs font-medium">
                          {person.initials}
                        </span>
                        <div>
                          <p className="font-display text-sm">{person.name}</p>
                          <p className="text-xs text-foreground/60">
                            {person.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-4 text-sm uppercase tracking-[0.15em] text-foreground/62">
                    Frontend — 5
                  </p>
                  <div className="space-y-3">
                    {squad.frontend.map((person) => (
                      <div
                        key={person.name}
                        className={`flex items-center gap-3 border px-4 py-3 ${
                          person.isMe
                            ? "border-[var(--accent)]"
                            : "border-[var(--hairline)]"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                            person.isMe
                              ? "bg-[var(--accent)]/15 text-[var(--accent)]"
                              : "bg-foreground/5"
                          }`}
                        >
                          {person.initials}
                        </span>
                        <div>
                          <p className="font-display text-sm">
                            {person.name}
                            {person.isMe && (
                              <span className="ml-2 text-xs text-[var(--accent)]">
                                (me)
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-foreground/60">
                            {person.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Screenshots */}
            <section className="mt-20 border-t border-[var(--hairline)] pt-10">
              <p className="text-sm text-foreground/70">Project Screenshots</p>
              <p className="mt-2 text-sm text-foreground/60">
                Click an image to view it in full size.
              </p>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {screenshots.map((screenshot, index) => (
                  <motion.button
                    key={screenshot.src}
                    type="button"
                    onClick={() => setSelectedImage(screenshot)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
                    aria-label={`Open ${screenshot.title}`}
                    className="photo-frame group cursor-zoom-in text-left"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-foreground/5">
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
                        <div className="flex translate-y-2 items-center gap-2 bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <Maximize2 size={15} />
                          View full size
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 font-display text-base">
                      {screenshot.title}
                    </p>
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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden bg-background"
            >
              <div className="flex items-center justify-between border-b border-[var(--hairline)] px-5 py-4 sm:px-6">
                <div>
                  <p className="font-display text-base sm:text-lg">
                    {selectedImage.title}
                  </p>

                  <p className="mt-1 text-xs text-foreground/60">
                    Press Escape or click outside to close
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close image"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-foreground/78 transition hover:text-foreground"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="overflow-auto p-3 sm:p-5">
                <div className="photo-frame mx-auto max-w-full">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    width={1920}
                    height={1080}
                    className="mx-auto h-auto max-h-[78vh] w-full object-contain"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
