"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
  Target,
} from "lucide-react";

const screenshots = [
  "/projects/revobank/revobank-diagram.png",
  "/projects/revobank/revobank-1.png",
  "/projects/revobank/revobank-2.png",
  "/projects/revobank/revobank-3.png",
];

const summary = [
  {
    title: "Context",
    icon: Database,
    text: "Revobank is a modern, robust banking backend system designed to handle core financial operations securely. Built to prevent unauthorized access and protect data integrity, the system serves as scalable backend infrastructure for managing multiple bank accounts and reliable banking transactions.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "The project aims to provide a reliable, highly secure, and validated transactional REST API. It focuses on enforcing strict business logic constraints, securing user information through encryption and session tokens, automating account management, and executing balance changes without partial database execution.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "The system was structured using NestJS, TypeScript, Prisma, PostgreSQL, Bcrypt hashing, JWT authorization guards, DTO validation, global validation pipes, transactional queries, and automated testing suites to verify business logic and integration flows.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "The final deliverable is a production-deployed banking API featuring authentication, account lifecycle management, deposit, withdrawal, and transfer endpoints, Swagger documentation, automated tests, coverage support, and Railway cloud deployment.",
  },
];

const achievements = [
  "Engineered secure authentication for users utilizing JWT strategy and Bcrypt password hashing to protect endpoints with authorization guards.",
  "Developed transactional banking modules managing deposits, withdrawals, and peer-to-peer transfers with full validation through Prisma database transactions.",
  "Implemented global validation pipes and custom DTO classes to sanitize inbound payload attributes and prevent unexpected system data errors.",
  "Constructed functional automated testing suites featuring Unit and E2E scripts with Jest to ensure logical validity across endpoints.",
];

const tools = [
  "NestJS",
  "Prisma ORM",
  "PostgreSQL",
  "Supabase",
  "Passport JWT",
  "BcryptJS",
  "Jest",
  "Supertest",
  "Swagger UI Express",
  "TypeScript",
];

const methods = [
  "REST API Design",
  "Database Migration",
  "JWT Authentication Flow",
  "Route Guards",
  "ACID Database Transactions",
  "Prisma $transaction",
  "ValidationPipe",
  "DTO Validation",
  "Unit Testing",
  "E2E Testing",
];

export default function RevoBankPage() {
  return (
    <main className="relative min-h-screen bg-slate-50 px-6 py-14 pb-28 text-slate-950 dark:bg-[#06080f] dark:text-white sm:px-10 lg:pb-14 lg:pl-40 lg:pr-10">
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
                Backend Banking API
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
                  RevoBank
                </motion.span>
                <br />
                <span className="text-slate-950 dark:text-white">
                  Core Banking API.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-9 text-slate-600 dark:text-white/65">
                A production-ready banking backend system built with NestJS,
                PostgreSQL, Prisma, and JWT authentication to manage secure
                financial transactions, account operations, and API-driven
                banking services.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://milestone-4-valentinojuan79-1-production.up.railway.app/docs"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300"
                >
                  Live API <ExternalLink size={16} />
                </a>

                <a
                  href="https://github.com/Revou-FSSE-Oct25/milestone-4-valentinojuan79-1"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.035] dark:text-white"
                >
                  GitHub Repository <FaGithub size={16} />
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white/70 p-4 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-white/5">
                <Image
                  src="/projects/revobank/revobank.png"
                  alt="RevoBank backend swagger docs"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Role", "Backend Developer"],
              ["Type", "Banking API"],
              ["Stack", "NestJS, Prisma"],
              ["Focus", "Transactions"],
            ].map(([label, value], index) => (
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
                Scope of Work
              </h2>

              <div className="mt-6 space-y-4">
                {achievements.map((item) => (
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

            <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]">
              <h2 className="font-display text-3xl font-black">
                Tools & Methods
              </h2>

              <div className="mt-6">
                <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-300">
                  Tools
                </h3>

                <div className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-300/20 dark:bg-emerald-300/5 dark:text-emerald-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7">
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

          <section className="mt-16">
            <h2 className="font-display text-3xl font-black">
              Technical Documentation
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {screenshots.map((src, index) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[1.3rem] bg-slate-100 dark:bg-white/5">
                    <Image
                      src={src}
                      alt={`RevoBank technical documentation ${index + 1}`}
                      fill
                      className="object-cover transition duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </motion.div>
      </section>
    </main>
  );
}