"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  FileText,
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
    title: "Product Requirement Document Implementation",
    slug: "prd-implementation",
    type: "RevoU Capstone — Review & Rating System",
    created: "August 2026",
    description:
      "A RevoU Software Engineering Bootcamp capstone: a 10-person squad turning a Product Requirement Document into a working Product Review & Rating System, with my role focused on reviewing the UI/UX from a real user's perspective and fixing frontend bugs.",
    image: "/projects/prd-implementation/prd-1.png",
    icon: FileText,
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
        name: "TypeScript",
        icon: SiTypescript,
        iconClassName: "text-[#3178C6] dark:text-white",
      },
    ],
  },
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
    <main className="min-h-screen px-6 pb-28 pt-32 sm:px-10 lg:px-16 lg:pt-40">
      <section className="mx-auto max-w-[1500px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm text-foreground/70">
            <span className="text-[var(--accent)]">(02)</span> — Projects
          </p>

          <div className="mt-5 grid gap-8 lg:grid-cols-[520px_1fr] lg:items-end">
            <h1 className="font-display text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              Projects built through{" "}
              <span className="italic text-[var(--accent)]">
                learning, practice, and real execution.
              </span>
            </h1>

            <p className="max-w-2xl leading-8 text-foreground/78">
              A collection of projects I built while learning full-stack
              software engineering, ordered from the most recent work to the
              earliest.
            </p>
          </div>

          <div className="mt-20 flex flex-col divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
            {projects.map((project, index) => {
              const ProjectIcon = project.icon;
              const reversed = index % 2 === 1;

              return (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + index * 0.08,
                  }}
                  className="group grid gap-8 py-14 lg:grid-cols-2 lg:items-center lg:gap-16"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`photo-frame relative overflow-hidden transition duration-300 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`${project.title} project screenshot`}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />

                      <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center bg-background/90 text-foreground">
                        <ProjectIcon size={19} />
                      </div>
                    </div>
                  </Link>

                  <div className={reversed ? "lg:order-1" : ""}>
                    <span className="font-display text-6xl text-foreground/10">
                      0{index + 1}
                    </span>

                    <p className="-mt-1 text-sm uppercase tracking-[0.15em] text-foreground/62">
                      {project.type}
                    </p>

                    <Link href={`/projects/${project.slug}`}>
                      <h2 className="mt-2 font-display text-4xl tracking-tight transition group-hover:text-[var(--accent)] sm:text-5xl">
                        {project.title}
                      </h2>
                    </Link>

                    <div className="mt-3 flex items-center gap-2 text-sm text-foreground/62">
                      <CalendarDays size={15} />
                      <span>{project.created}</span>
                    </div>

                    <p className="mt-5 max-w-lg leading-7 text-foreground/78">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                      {project.tech.map(({ name }) => (
                        <span
                          key={name}
                          className="text-sm text-foreground/70"
                        >
                          {name}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-7 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium transition group-hover:gap-3 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                    >
                      View project detail
                      <ArrowUpRight size={15} />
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