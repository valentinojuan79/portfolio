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
  { label: "Role", value: "Full-Stack Developer" },
  { label: "Type", value: "Home Service App" },
  { label: "Created", value: createdMonth },
  { label: "Focus", value: "Multi-Role System" },
];

const techStack = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Postman", icon: SiPostman },
  { name: "NestJS", icon: SiNestjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Prisma", icon: SiPrisma },
  { name: "Midtrans", icon: CreditCard },
  { name: "Swagger", icon: SiSwagger },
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
      <main className="min-h-screen px-6 pb-28 pt-32 sm:px-10 lg:px-16 lg:pt-40">
        <section className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-[var(--accent)]"
            >
              <ArrowLeft size={15} />
              Back to projects
            </Link>

            <div className="mt-10 grid gap-10 lg:grid-cols-[520px_1fr] lg:items-center">
              <div>
                <p className="text-sm text-foreground/50">
                  <span className="text-[var(--accent)]">(P.01)</span> —
                  Full-Stack Home Service App
                </p>

                <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] tracking-tight lg:text-7xl">
                  <span className="italic text-[var(--accent)]">Solvio</span>
                  <br />
                  Home Services.
                </h1>

                <p className="mt-6 max-w-xl leading-8 text-foreground/60">
                  A full-stack home service booking platform connecting
                  customers, technicians, and administrators through secure
                  multi-role dashboards, booking workflows, payment
                  integration, and backend service orchestration.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://crack-fe-valentinojuan79.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
                  >
                    Live Demo <ExternalLink size={15} />
                  </a>

                  <a
                    href="https://github.com/Revou-FSSE-Oct25/crack-fe-valentinojuan79"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[var(--hairline)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    GitHub Repository <FaGithub size={15} />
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
                className="photo-frame group w-full cursor-zoom-in text-left"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src="/projects/solvio/solvio.png"
                    alt="Solvio landing page screenshot"
                    fill
                    priority
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/25">
                    <div className="flex translate-y-2 items-center gap-2 bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Maximize2 size={15} />
                      View image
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
                  <p className="text-sm uppercase tracking-[0.15em] text-foreground/45">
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
                  <Icon size={20} className="text-foreground/40" />

                  <h2 className="mt-4 font-display text-2xl tracking-tight">
                    {title}
                  </h2>

                  <p className="mt-3 leading-7 text-foreground/60">{text}</p>
                </motion.article>
              ))}
            </div>

            <section className="mt-20 grid gap-12 lg:grid-cols-2">
              <div>
                <p className="text-sm text-foreground/50">Frontend Scope</p>

                <div className="mt-6 space-y-4">
                  {frontendAchievements.map((item) => (
                    <div key={item} className="flex gap-3">
                      <CheckCircle2
                        className="mt-1 shrink-0 text-foreground/35"
                        size={16}
                      />
                      <p className="leading-7 text-foreground/60">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-foreground/50">Backend Scope</p>

                <div className="mt-6 space-y-4">
                  {backendAchievements.map((item) => (
                    <div key={item} className="flex gap-3">
                      <ShieldCheck
                        className="mt-1 shrink-0 text-foreground/35"
                        size={16}
                      />
                      <p className="leading-7 text-foreground/60">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="mt-20 border-t border-[var(--hairline)] pt-10">
              <p className="text-sm text-foreground/50">Tech Stack & Methods</p>

              <div className="mt-8">
                <p className="mb-4 text-sm uppercase tracking-[0.15em] text-foreground/45">
                  Tech Stack
                </p>

                <div className="flex flex-wrap gap-x-8 gap-y-4">
                  {techStack.map(({ name, icon: Icon }) => (
                    <div
                      key={name}
                      className="group flex items-center gap-2.5"
                    >
                      <Icon
                        size={18}
                        aria-hidden="true"
                        className="text-foreground/40 transition group-hover:text-[var(--accent)]"
                      />
                      <span className="font-display text-base">{name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <p className="mb-4 text-sm uppercase tracking-[0.15em] text-foreground/45">
                  Methods
                </p>

                <div className="flex flex-wrap gap-x-2 gap-y-2 text-sm text-foreground/55">
                  {methods.map((method, index) => (
                    <span key={method}>
                      {method}
                      {index < methods.length - 1 && (
                        <span className="ml-2 text-foreground/25">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section className="mt-20 border-t border-[var(--hairline)] pt-10">
              <p className="text-sm text-foreground/50">Project Screenshots</p>
              <p className="mt-2 text-sm text-foreground/45">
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
                    <div className="relative aspect-[16/9] overflow-hidden">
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

                  <p className="mt-1 text-xs text-foreground/45">
                    Press Escape or click outside to close
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close image"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-foreground/60 transition hover:text-foreground"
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
