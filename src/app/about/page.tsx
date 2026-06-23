"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Code2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";

const timeline = [
  {
    year: "2025",
    title: "RevoU Full-Stack Software Engineering",
    description:
      "Completed full-stack software engineering learning path with focus on frontend, backend, database, and deployment workflow.",
  },
  {
    year: "Now",
    title: "Building Web Projects",
    description:
      "Currently improving my portfolio through real projects using Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Supabase.",
  },
];

const facts = [
  { label: "Based in", value: "Yogyakarta, Indonesia", icon: MapPin },
  { label: "Focus", value: "Full-Stack Web Development", icon: Code2 },
  { label: "Education", value: "RevoU FSSE Graduate", icon: GraduationCap },
  { label: "Availability", value: "Open to junior roles", icon: Calendar },
];

export default function AboutPage() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const check = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative min-h-[calc(100svh-56px)] overflow-x-hidden bg-slate-50 px-6 py-14 text-slate-950 dark:bg-[#06080f] dark:text-white sm:px-10 lg:pl-20 lg:pr-16">
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#06080f]" />

      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-400/20 blur-[120px] dark:bg-emerald-400/10" />
      <div className="absolute right-0 top-0 h-[34rem] w-[34rem] rounded-full bg-cyan-400/20 blur-[150px] dark:bg-cyan-400/10" />
      <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-emerald-300/15 blur-[140px] dark:bg-emerald-300/10" />

      <div className="absolute right-24 top-24 hidden h-px w-72 rotate-12 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent lg:block" />
      <div className="absolute bottom-32 left-40 hidden h-px w-72 -rotate-12 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent lg:block" />

      <section className="relative z-10 mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[460px_1fr]"
        >
          <div className="order-1 lg:hidden">
            <p className="mb-5 inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300">
              About Me
            </p>
          </div>

          <aside className="order-2 self-start lg:order-1 lg:sticky lg:top-6">
            <div className="relative">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-emerald-300/20 via-cyan-300/10 to-transparent blur-2xl dark:from-emerald-300/10 dark:via-cyan-300/5" />

              <div className="relative rounded-[2rem] border border-slate-200 bg-white/70 p-4 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-white/5">
                  <img
                    src={isDark ? "/about/about-bw.png" : "/about/about.png"}
                    alt="Valentino Juan"
                    className="h-full w-full object-cover transition-opacity duration-500"
                  />
                </div>

                <div className="p-4">
                  <h1 className="font-display text-4xl font-black tracking-tight">
                    Valentino{" "}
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
                      Juan
                    </motion.span>
                  </h1>

                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-white/55">
                    Junior Software Engineer passionate about building responsive interfaces, scalable solutions, and user-focused products.
                  </p>

                  <a
                    href="/cv/Valentino-Juan-CV.pdf"
                    download
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300"
                  >
                    Download CV <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          <div className="order-3 lg:order-2">
            <p className="mb-5 hidden rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300 lg:inline-flex">
              About Me
            </p>

            <h2 className="font-display text-5xl font-black leading-[1.05] tracking-tight lg:text-6xl">
              From curiosity
              <br />
              into a code,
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
                      className="inline-block bg-[linear-gradient(90deg,#059669,#0891b2,#10b981,#06b6d4)] bg-[length:300%_300%] bg-clip-text text-transparent dark:bg-[linear-gradient(90deg,#6ee7b7,#22d3ee,#a7f3d0,#67e8f9)]"
                    >
                      one project at a time
                    </motion.span>
            </h2>

            <div className="mt-8 space-y-5 text-lg leading-9 text-slate-600 dark:text-white/65">
              <p>
                I started from a non-technical background, but my curiosity
                about how digital products are built led me into software
                engineering.
              </p>

              <p>
                Through RevoU Full-Stack Software Engineering, I learned to
                build web applications from interface implementation to backend
                logic, database integration, and deployment.
              </p>

              <p>
                I enjoy the process of transforming ideas into useful products:
                structuring components, creating responsive layouts, connecting
                APIs, and keeping the code clean enough to maintain.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {facts.map(({ label, value, icon: Icon }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                  className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-600 dark:text-emerald-300">
                    <Icon size={20} />
                  </div>

                  <p className="text-sm text-slate-500 dark:text-white/45">
                    {label}
                  </p>

                  <p className="mt-1 font-display text-lg font-bold">
                    {value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12">
              <h3 className="font-display text-2xl font-bold">Timeline</h3>

              <div className="mt-6 space-y-5">
                {timeline.map((item, index) => (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 + index * 0.1 }}
                    className="relative rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]"
                  >
                    <div className="absolute left-0 top-6 h-10 w-1 rounded-r-full bg-emerald-400" />

                    <p className="text-sm font-bold text-emerald-600 dark:text-emerald-300">
                      {item.year}
                    </p>

                    <h4 className="mt-2 font-display text-xl font-bold">
                      {item.title}
                    </h4>

                    <p className="mt-3 leading-7 text-slate-600 dark:text-white/55">
                      {item.description}
                    </p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}