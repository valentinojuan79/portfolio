"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  Code2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const timeline = [
  {
    year: "Jun 2026 - Present",
    title: "Building Web Projects",
    description:
      "Currently improving my portfolio through real projects using Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Supabase.",
  },
  {
    year: "Oct 2025 - Jun 2026",
    title: "RevoU Full Stack Software Engineering Bootcamp",
    description:
      "Completed a full-stack software engineering learning path with a focus on frontend, backend, database, and deployment workflows.",
  },
];

const facts = [
  {
    label: "Based in",
    value: "Yogyakarta, Indonesia",
    icon: MapPin,
  },
  {
    label: "Focus",
    value: "Front End Development",
    icon: Code2,
  },
  {
    label: "Education",
    value: "RevoU Full Stack Software Engineering Bootcamp Graduate",
    icon: GraduationCap,
  },
  {
    label: "Availability",
    value: "Open to junior roles",
    icon: Calendar,
  },
];

const certifications = [
  {
    title: "Certificate of Achievement - Full Stack Software Engineering",
    issuer: "RevoU",
    issued: "03 June 2026",
    image: "/about/certificate-revou.webp",
    credentialUrl:
      "https://certificates.revou.tech/?id=FSSE-2026-06-164662945494&name=Valentino%20Juan%20Agushta",
  },
];

type SelectedCertificate = {
  title: string;
  issuer: string;
  image: string;
} | null;

type CertificationsSectionProps = {
  onSelectCertificate: (certificate: {
    title: string;
    issuer: string;
    image: string;
  }) => void;
};

function CertificationsSection({
  onSelectCertificate,
}: CertificationsSectionProps) {
  return (
    <section className="mt-12">
      <h3 className="font-display text-2xl font-bold">Certifications</h3>

      <div className="mt-5 space-y-5">
        {certifications.map((certificate, index) => (
          <motion.article
            key={certificate.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.35 + index * 0.1,
            }}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white/70 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.035]"
          >
            <button
              type="button"
              onClick={() =>
                onSelectCertificate({
                  title: certificate.title,
                  issuer: certificate.issuer,
                  image: certificate.image,
                })
              }
              aria-label={`Preview ${certificate.title}`}
              className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-slate-100 text-left dark:bg-white/5"
            >
              <Image
                src={certificate.image}
                alt={`${certificate.title} from ${certificate.issuer}`}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/30">
                <div className="flex translate-y-2 items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-sm font-bold text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Maximize2 size={16} />
                  Preview
                </div>
              </div>
            </button>

            <div className="p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-600 dark:text-emerald-300">
                  <Award size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-emerald-600 dark:text-emerald-300">
                    {certificate.issuer}
                  </p>

                  <h4 className="mt-1 font-display text-lg font-bold">
                    {certificate.title}
                  </h4>

                  <p className="mt-1 text-sm text-slate-500 dark:text-white/45">
                    Issued {certificate.issued}
                  </p>
                </div>
              </div>

              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-950 transition hover:gap-3 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-300"
              >
                View credential
                <ExternalLink size={15} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default function AboutPage() {
  const [isDark, setIsDark] = useState(true);
  const [selectedCertificate, setSelectedCertificate] =
    useState<SelectedCertificate>(null);

  useEffect(() => {
    const check = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    check();

    const observer = new MutationObserver(check);

    observer.observe(document.documentElement, {
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    if (selectedCertificate) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCertificate]);

  return (
    <>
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
            {/* About Me label khusus mobile */}
            <div className="order-1 lg:hidden">
              <p className="mb-5 inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300">
                About Me
              </p>
            </div>

            {/* Kolom foto */}
            <aside className="order-2 self-start lg:order-1">
              <div className="relative">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-emerald-300/20 via-cyan-300/10 to-transparent blur-2xl dark:from-emerald-300/10 dark:via-cyan-300/5" />

                <div className="relative rounded-[2rem] border border-slate-200 bg-white/70 p-4 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="relative aspect-[5/7] overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-white/5">
                    <Image
                      src={
                        isDark
                          ? "/about/about-bw.png"
                          : "/about/about.png"
                      }
                      alt="Valentino Juan"
                      fill
                      className="object-cover transition-opacity duration-500"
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
                      Junior Software Engineer passionate about building
                      responsive interfaces, scalable solutions, and
                      user-focused products.
                    </p>

                    <a
                      href="/cv/Valentino-Juan-CV.pdf"
                      download
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300"
                    >
                      Download CV
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Certifications hanya tampil di desktop */}
              <div className="hidden lg:block">
                <CertificationsSection
                  onSelectCertificate={setSelectedCertificate}
                />
              </div>
            </aside>

            {/* Konten utama */}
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
                  Through RevoU Full Stack Software Engineering, I learned to
                  build web applications from interface implementation to
                  backend logic, database integration, and deployment.
                </p>

                <p>
                  I enjoy the process of transforming ideas into useful
                  products: structuring components, creating responsive
                  layouts, connecting APIs, and keeping the code clean enough
                  to maintain.
                </p>
              </div>

              {/* Facts */}
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {facts.map(({ label, value, icon: Icon }, index) => (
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

              {/* Timeline */}
              <section className="mt-12">
                <h3 className="font-display text-2xl font-bold">Timeline</h3>

                <div className="mt-6 space-y-5">
                  {timeline.map((item, index) => (
                    <motion.article
                      key={item.title}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.35 + index * 0.1,
                      }}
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
              </section>

              {/* Certifications paling bawah khusus mobile */}
              <div className="lg:hidden">
                <CertificationsSection
                  onSelectCertificate={setSelectedCertificate}
                />
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Certificate preview modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedCertificate(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0b0e16] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
                <div>
                  <p className="font-display text-base font-bold text-white sm:text-lg">
                    {selectedCertificate.title}
                  </p>

                  <p className="mt-1 text-xs text-white/45">
                    {selectedCertificate.issuer}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  aria-label="Close certificate preview"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/15"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="overflow-auto p-3 sm:p-5">
                <div className="relative mx-auto h-[78vh] w-full max-w-[1200px] overflow-hidden rounded-2xl">
                  <Image
                    src={selectedCertificate.image}
                    alt={`${selectedCertificate.title} from ${selectedCertificate.issuer}`}
                    fill
                    className="object-contain"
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