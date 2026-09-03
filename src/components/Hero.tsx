"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  SiExpress,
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
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Supabase", icon: SiSupabase },
];

const stats = [
  { value: "1+", label: "Years building software" },
  { value: "4+", label: "Projects shipped end to end" },
  { value: "50+", label: "Features designed and built" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/valentinojuan79", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/valentinojuan/",
    icon: FaLinkedinIn,
  },
];

const featuredProjects = [
  {
    index: "01",
    title: "Solvio",
    type: "Full-Stack Home Service App",
    description:
      "A booking platform connecting customers, technicians, and admins through secure multi-role dashboards, payments, and backend orchestration.",
    image: "/home/solvio.webp",
    href: "/projects/solvio",
  },
  {
    index: "02",
    title: "RevoBank",
    type: "Backend Banking API",
    description:
      "A banking REST API handling authentication, account management, deposits, withdrawals, transfers, and database transactions.",
    image: "/projects/revobank/revobank.png",
    href: "/projects/revobank",
  },
];

function SectionLabel({ index, text }: { index: string; text: string }) {
  return (
    <p className="text-sm uppercase tracking-[0.15em] text-foreground/70">
      <span className="text-[var(--accent)]">{index}</span> — {text}
    </p>
  );
}

export default function Hero() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const check = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    check();

    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero — identity + heading + CTA, stats, and tech, filling one screen */}
      <section
        id="home"
        className="relative flex min-h-screen flex-col justify-center px-6 pt-28 pb-10 sm:px-10 sm:pt-32 lg:px-16"
      >
        <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-5"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-foreground/5 ring-1 ring-[var(--hairline)] sm:h-20 sm:w-20">
              <Image
                src={isDark ? "/about/about-bw.png" : "/about/about.png"}
                alt="Valentino Juan"
                fill
                priority
                className="object-cover transition-opacity duration-500"
              />
            </div>

            <div className="flex flex-col gap-1 text-sm text-foreground/70">
              <span className="text-foreground/85">
                Full-Stack Software Engineer
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={12} />
                Yogyakarta, Indonesia
                <span className="text-foreground/35">·</span>
                Open to junior roles
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-4xl font-display text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&rsquo;m{" "}
            <span className="font-accent font-bold text-[var(--accent)]">
              Valentino Juan
            </span>{" "}
            — turning ideas into products people actually enjoy using.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            <p className="text-sm uppercase tracking-[0.15em] text-foreground/70">
              Technologies
            </p>

            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
              {technologies.map(({ name, icon: Icon }) => (
                <span
                  key={name}
                  className="group flex items-center gap-2.5 text-foreground/80 transition-colors hover:text-[var(--accent)]"
                >
                  <Icon
                    size={18}
                    className="text-foreground/55 transition-colors group-hover:text-[var(--accent)]"
                  />
                  <span className="hover-line text-base">{name}</span>
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col items-start gap-8 border-t border-[var(--hairline)] pt-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <p className="max-w-lg leading-7 text-foreground/75">
              Passionate about creating digital products that solve real
              problems through thoughtful design, clean code, and seamless
              user experiences across the full web stack.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
              >
                View Projects
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[var(--hairline)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Get in Touch
              </Link>

              <div className="ml-1 flex items-center gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center border border-[var(--hairline)] text-foreground/75 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* (00) — The record */}
          <div className="border-y border-[var(--hairline)] py-8">
            <SectionLabel index="(00)" text="The record" />

            <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {stats.map((item) => (
                <div key={item.label} className="py-4 sm:px-8 sm:py-0 sm:first:pl-0">
                  <p className="font-display text-3xl font-bold text-[var(--accent)] sm:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-1.5 max-w-[16rem] text-sm text-foreground/70">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* (01) — Featured projects, two up, with a link to the full list */}
      <section className="border-t border-[var(--hairline)] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionLabel index="(01)" text="Featured work" />

            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              View all projects
              <ArrowUpRight
                size={15}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:gap-12">
            {featuredProjects.map((project) => (
              <Link key={project.title} href={project.href} className="group">
                <div className="photo-frame overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <span className="text-sm text-[var(--accent)]">
                    {project.index}
                  </span>

                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-xs uppercase tracking-[0.15em] text-foreground/70">
                    {project.type}
                  </p>

                  <p className="mt-3 max-w-md leading-6 text-sm text-foreground/75">
                    {project.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium transition group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                    View case study
                    <ArrowUpRight
                      size={14}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* (02) — Short contact teaser, full details live on /contact */}
      <section className="border-t border-[var(--hairline)] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel index="(02)" text="Contact" />

          <div className="mt-5 flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl font-display text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
              Let&rsquo;s build something{" "}
              <span className="font-accent font-bold text-[var(--accent)]">
                useful.
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:valentinojuan46@gmail.com"
                className="inline-flex items-center gap-2 bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
              >
                <Mail size={15} />
                valentinojuan46@gmail.com
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[var(--hairline)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Contact page
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
