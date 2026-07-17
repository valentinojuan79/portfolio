"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import {
  SiNestjs,
  SiNextdotjs,
  SiPostman,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Layers,
  Maximize2,
  ShieldCheck,
  Target,
  Wrench,
  X,
} from "lucide-react";

const screenshots = [
  {
    src: "/projects/solvio/solvio.png",
    alt: "Solvio landing page",
    title: "Landing Page",
  },
  {
    src: "/projects/solvio/solvio-register.png",
    alt: "Solvio account registration page",
    title: "User Registration",
  },
  {
    src: "/projects/solvio/solvio-serv.png",
    alt: "Solvio home service catalog",
    title: "Service Catalog",
  },
  {
    src: "/projects/solvio/solvio-admin.png",
    alt: "Solvio administrator dashboard",
    title: "Admin Dashboard",
  },
  {
    src: "/projects/solvio/solvio-cust.png",
    alt: "Solvio customer dashboard",
    title: "Customer Dashboard",
  },
  {
    src: "/projects/solvio/solvio-tech.png",
    alt: "Solvio technician dashboard",
    title: "Technician Dashboard",
  },
];

const summary = [
  {
    title: "Context",
    icon: Wrench,
    text: "Solvio is a dedicated home service booking web application designed to bridge residential customers with verified local technicians. It serves as a centralized platform to reduce ambiguous pricing, unverified professionals, and fragmented coordination in the Indonesian home maintenance industry.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "The project aims to provide a reliable, efficient, and transparent marketplace ecosystem. It empowers customers with instant booking and tracking, provides technicians with structured tasks, and equips administrators with comprehensive workflow supervision.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "The application was built using Next.js, React, TypeScript, NestJS, Prisma, PostgreSQL, and Midtrans integration. Customer, technician, and administrator journeys were established alongside secure routing, authentication orchestration, dynamic filtering, payment handling, and backend API services.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "The final deliverable is a full-stack home service platform with responsive frontend dashboards, production-ready backend APIs, multi-role access control, checkout workflows, Swagger documentation, database seeding, and deployed production environments.",
  },
];

const frontendAchievements = [
  "Engineered a middleware authentication proxy system using Next.js tokens to dynamically govern multi-role permissions across customer, technician, and admin accounts.",
  "Implemented a transactional checkout flow incorporating Midtrans Snap payment infrastructure to support secure payment operations.",
  "Architected a modular global theme and layout system using utility-first styling for consistent component performance and visual fluidity.",
  "Formulated centralized backend API client connections using asynchronous handlers to safely process data exchanges across dynamic dashboards.",
];

const backendAchievements = [
  "Engineered role-based Passport-JWT security access rules restricting data exposure across three platform groups.",
  "Integrated Midtrans sandbox payment gateway webhooks to ensure synchronous order status updates across application states.",
  "Implemented five-stage status workflow handlers validating booking transitions from initial pending to final completion.",
  "Created automated PostgreSQL database seeding files for core category variants and structural system models.",
];

/*
  Ubah bagian ini jika bulan pengerjaan project berbeda.

  Contoh:
  "February 2026"
  "Feb – Mar 2026"
*/
const createdMonth = "March 2026";

const projectDetails = [
  {
    label: "Role",
    value: "Full-Stack Developer",
  },
  {
    label: "Type",
    value: "Home Service App",
  },
  {
    label: "Created",
    value: createdMonth,
  },
  {
    label: "Focus",
    value: "Multi-Role System",
  },
];

const techStack = [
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
  {
    name: "Postman",
    icon: SiPostman,
    iconClassName: "text-[#FF6C37] dark:text-white",
  },
  {
    name: "NestJS",
    icon: SiNestjs,
    iconClassName: "text-[#E0234E] dark:text-white",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    iconClassName: "text-[#4169E1] dark:text-white",
  },
  {
    name: "Prisma",
    icon: SiPrisma,
    iconClassName: "text-[#2D3748] dark:text-white",
  },
  {
    name: "Midtrans",
    icon: CreditCard,
    iconClassName: "text-[#0B9ED9] dark:text-white",
  },
  {
    name: "Swagger",
    icon: SiSwagger,
    iconClassName: "text-[#85EA2D] dark:text-white",
  },
];

const methods = [
  "Multi-Role Authentication",
  "Role-Based Access Control",
  "Protected Routes",
  "Middleware Proxying",
  "JWT Authentication",
  "Context-Driven State Management",
  "Payment Gateway Integration",
  "Centralized HTTP Client",
  "REST API Architecture",
  "Global DTO Validation",
  "Database Migration",
  "Relational Data Modeling",
  "Webhook Verification",
  "Database Seeding",
];

type SelectedImage = {
  src: string;
  alt: string;
  title: string;
} | null;

export default function SolvioPage() {
  const [selectedImage, setSelectedImage] = useState<SelectedImage>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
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
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-emerald-600 dark:text-white/60 dark:hover:text-emerald-300"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>

          <div className="mt-14 grid gap-10 lg:grid-cols-[520px_1fr] lg:items-center">
            <div>
              <span className="mb-5 inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300">
                Full-Stack Home Service App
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
                  Solvio
                </motion.span>
                <br />
                <span className="text-slate-950 dark:text-white">
                  Home Services.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-9 text-slate-600 dark:text-white/65">
                A full-stack home service booking platform connecting customers,
                technicians, and administrators through secure multi-role
                dashboards, booking workflows, payment integration, and backend
                service orchestration.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://crack-fe-valentinojuan79.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300"
                >
                  Live Demo <ExternalLink size={16} />
                </a>

                <a
                  href="https://github.com/Revou-FSSE-Oct25/crack-fe-valentinojuan79"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.035] dark:text-white"
                >
                  GitHub Repository <FaGithub size={16} />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedImage({
                  src: "/projects/solvio/solvio.png",
                  alt: "Solvio landing page screenshot",
                  title: "Solvio Landing Page",
                })
              }
              aria-label="Open Solvio landing page image"
              className="group w-full cursor-zoom-in rounded-[2rem] border border-slate-200 bg-white/70 p-4 text-left shadow-xl backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-white/5">
                <Image
                  src="/projects/solvio/solvio.png"
                  alt="Solvio landing page screenshot"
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

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectDetails.map(({ label, value }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]"
              >
                <p className="text-sm text-slate-500 dark:text-white/45">
                  {label}
                </p>
                <p className="mt-2 font-display text-lg font-bold">{value}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {summary.map(({ title, text, icon: Icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
                className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-600 dark:text-emerald-300">
                  <Icon size={22} />
                </div>

                <h2 className="font-display text-2xl font-bold">{title}</h2>

                <p className="mt-4 leading-8 text-slate-600 dark:text-white/55">
                  {text}
                </p>
              </motion.article>
            ))}
          </div>

          <section className="mt-16 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]">
              <h2 className="font-display text-3xl font-black">
                Frontend Scope
              </h2>

              <div className="mt-6 space-y-4">
                {frontendAchievements.map((item) => (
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

            <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]">
              <h2 className="font-display text-3xl font-black">
                Backend Scope
              </h2>

              <div className="mt-6 space-y-4">
                {backendAchievements.map((item) => (
                  <div key={item} className="flex gap-3">
                    <ShieldCheck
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
          </section>

          <section className="mt-16 rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]">
            <h2 className="font-display text-3xl font-black">
              Tech Stack & Methods
            </h2>

            <div className="mt-6">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-300">
                Tech Stack
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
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
          </section>

          <section className="mt-16">
            <h2 className="font-display text-3xl font-black">
              Project Screenshots
            </h2>

            <p className="mt-3 text-sm text-slate-500 dark:text-white/45">
              Click an image to view it in full size.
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