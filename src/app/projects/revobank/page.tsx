"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { FaGithub } from "react-icons/fa";
import {
  SiPostman,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiSwagger,
  SiTypescript,
} from "react-icons/si";

import {
  ArrowLeft,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Maximize2,
  ShieldCheck,
  Target,
  X,
} from "lucide-react";

const screenshots = [
  {
    src: "/projects/revobank/revobank-diagram.png",
    alt: "RevoBank database relationship diagram",
    title: "Database Diagram",
  },
  {
    src: "/projects/revobank/revobank-1.png",
    alt: "RevoBank Swagger authentication documentation",
    title: "Authentication Endpoints",
  },
  {
    src: "/projects/revobank/revobank-2.png",
    alt: "RevoBank Swagger account documentation",
    title: "Account Endpoints",
  },
  {
    src: "/projects/revobank/revobank-3.png",
    alt: "RevoBank Swagger transaction documentation",
    title: "Transaction Endpoints",
  },
];

const createdMonth = "February 2026";

const summary = [
  {
    title: "Context",
    icon: Database,
    text: "RevoBank is a banking backend system developed to handle user accounts and core financial operations through a secure REST API. The system protects sensitive information, enforces transaction rules, and maintains data consistency across banking operations.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "The project aimed to build a secure and validated banking API featuring user authentication, account lifecycle management, balance operations, transactional transfers, protected routes, and reliable database processing.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "The backend was structured using NestJS, TypeScript, Prisma, and PostgreSQL. Authentication was implemented with JWT and password hashing, while DTO validation, route guards, database transactions, and automated tests were used to protect application integrity.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "The final result is a deployed banking REST API supporting registration, authentication, account management, deposits, withdrawals, transfers, user profile operations, automated testing, and interactive Swagger documentation.",
  },
];

const achievements = [
  "Developed a modular banking REST API using NestJS, TypeScript, Prisma, and PostgreSQL.",
  "Implemented JWT authentication, password hashing, route guards, DTO validation, and global validation pipes to secure API access and validate requests.",
  "Built account lifecycle services with deposit, withdrawal, and peer-to-peer transfer operations, including balance, ownership, and transaction validation.",
  "Applied Prisma database transactions to ensure atomic balance updates and maintain financial data consistency.",
  "Created unit and end-to-end tests using Jest and Supertest to verify service logic, API behavior, and system reliability.",
];

const techStack = [
  { name: "NestJS", icon: SiNestjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Prisma", icon: SiPrisma },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Postman", icon: SiPostman },
  { name: "Swagger", icon: SiSwagger },
];

const methods = [
  "REST API Design",
  "JWT Authentication",
  "Business Logic Transactions",
  "Password Hashing",
  "Route Guards",
  "DTO Validation",
  "Global Validation Pipe",
  "Database Migration",
  "ACID Transactions",
  "Prisma Transactions",
  "Unit Testing",
  "E2E Testing",
  "API Documentation",
];

const projectDetails = [
  { label: "Role", value: "Backend Developer" },
  { label: "Type", value: "Banking REST API" },
  { label: "Created", value: createdMonth },
  { label: "Focus", value: "Secure Transactions" },
];

type SelectedImage = {
  src: string;
  alt: string;
  title: string;
} | null;

export default function RevoBankPage() {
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
                  <span className="text-[var(--accent)]">(P.02)</span> —
                  Backend Banking API
                </p>

                <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] tracking-tight lg:text-7xl">
                  <span className="italic text-[var(--accent)]">
                    RevoBank
                  </span>
                  <br />
                  Core Banking API.
                </h1>

                <p className="mt-6 max-w-xl leading-8 text-foreground/60">
                  A secure banking backend system supporting authentication,
                  account management, deposits, withdrawals, transfers,
                  transactional database operations, and documented REST API
                  endpoints.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://milestone-4-valentinojuan79-1-production.up.railway.app/docs"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
                  >
                    Live API <ExternalLink size={15} />
                  </a>

                  <a
                    href="https://github.com/Revou-FSSE-Oct25/milestone-4-valentinojuan79-1"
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
                    src: "/projects/revobank/revobank.png",
                    alt: "RevoBank Swagger API documentation",
                    title: "RevoBank API Documentation",
                  })
                }
                aria-label="Open RevoBank API documentation image"
                className="photo-frame group w-full cursor-zoom-in text-left"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src="/projects/revobank/revobank.png"
                    alt="RevoBank Swagger API documentation"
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

            <section className="mt-20 border-t border-[var(--hairline)] pt-10">
              <p className="text-sm text-foreground/50">Scope of Work</p>

              <div className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {achievements.map((item) => (
                  <div key={item} className="flex gap-3">
                    <ShieldCheck
                      className="mt-1 shrink-0 text-foreground/35"
                      size={16}
                    />
                    <p className="leading-7 text-foreground/60">{item}</p>
                  </div>
                ))}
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
              <p className="text-sm text-foreground/50">
                Technical Documentation
              </p>
              <p className="mt-2 text-sm text-foreground/45">
                Click an image to view the documentation in full size.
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
                    className="mx-auto h-auto max-h-[78vh] w-auto max-w-full object-contain"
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
