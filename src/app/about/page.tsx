"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Code2,
  ExternalLink,
  GraduationCap,
  Maximize2,
  MapPin,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const timeline = [
  {
    year: "Jun 2026 — Present",
    title: "Building Web Projects",
    description:
      "Currently improving my portfolio through real projects using Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Supabase.",
  },
  {
    year: "Oct 2025 — Jun 2026",
    title: "RevoU Full Stack Software Engineering Bootcamp",
    description:
      "Completed a full-stack software engineering learning path with a focus on frontend, backend, database, and deployment workflows.",
  },
];

const facts = [
  { label: "Based in", value: "Yogyakarta, Indonesia", icon: MapPin },
  { label: "Focus", value: "Front End Development", icon: Code2 },
  {
    label: "Education",
    value: "RevoU Full Stack Software Engineering Bootcamp Graduate",
    icon: GraduationCap,
  },
  { label: "Availability", value: "Open to junior roles", icon: Calendar },
];

const certifications = [
  {
    title: "Certificate of Achievement — Full Stack Software Engineering",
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
    <section className="mt-16">
      <p className="text-sm text-foreground/70">
        <span className="text-[var(--accent)]">(01.2)</span> — Certifications
      </p>

      <div className="mt-6 space-y-8">
        {certifications.map((certificate, index) => (
          <motion.article
            key={certificate.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            className="group grid gap-5 border-t border-[var(--hairline)] pt-6 sm:grid-cols-[180px_1fr] sm:items-center"
          >
            <div className="photo-frame">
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
                className="group/img relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-foreground/5 text-left"
              >
                <Image
                  src={certificate.image}
                  alt={`${certificate.title} from ${certificate.issuer}`}
                  fill
                  className="object-cover transition duration-500 group-hover/img:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover/img:bg-black/30">
                  <Maximize2
                    size={18}
                    className="text-white opacity-0 transition duration-300 group-hover/img:opacity-100"
                  />
                </div>
              </button>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.15em] text-foreground/62">
                {certificate.issuer} · {certificate.issued}
              </p>

              <h4 className="mt-2 font-display text-xl tracking-tight">
                {certificate.title}
              </h4>

              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium transition hover:gap-3 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                View credential
                <ExternalLink size={14} />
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
      <main className="min-h-screen px-6 pb-28 pt-32 sm:px-10 lg:px-16 lg:pt-40">
        <section className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="grid gap-12 lg:grid-cols-[420px_1fr] lg:gap-16"
          >
            {/* Label khusus mobile */}
            <p className="text-sm text-foreground/70 lg:hidden">
              <span className="text-[var(--accent)]">(01)</span> — About me
            </p>

            {/* Kolom foto */}
            <aside className="self-start">
              <div className="photo-frame">
                <div className="relative aspect-[5/6] w-full overflow-hidden bg-foreground/5">
                  <Image
                    src={isDark ? "/about/about-bw.png" : "/about/about.png"}
                    alt="Valentino Juan"
                    fill
                    className="object-cover transition-opacity duration-500"
                  />
                </div>
              </div>

              <div className="mt-6">
                <h1 className="font-display text-3xl tracking-tight">
                  Valentino Juan
                </h1>

                <p className="mt-3 max-w-sm leading-7 text-foreground/78">
                  Junior Software Engineer passionate about building
                  responsive interfaces, scalable solutions, and
                  user-focused products.
                </p>

                <a
                  href="/cv/Valentino-Juan-CV.pdf"
                  download
                  className="mt-6 inline-flex items-center gap-2 bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-80"
                >
                  Download CV
                  <ArrowUpRight size={15} />
                </a>
              </div>

              {/* Certifications hanya tampil di desktop */}
              <div className="hidden lg:block">
                <CertificationsSection
                  onSelectCertificate={setSelectedCertificate}
                />
              </div>
            </aside>

            {/* Konten utama */}
            <div>
              <p className="hidden text-sm text-foreground/70 lg:block">
                <span className="text-[var(--accent)]">(01)</span> — About me
              </p>

              <h2 className="mt-4 font-display text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl">
                From curiosity into code,{" "}
                <span className="italic text-[var(--accent)]">
                  one project at a time.
                </span>
              </h2>

              <div className="mt-8 max-w-2xl space-y-5 leading-8 text-foreground/78">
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
              <div className="mt-12 grid divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {facts.map(({ label, value, icon: Icon }, index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                    className="group flex items-start gap-4 py-6 sm:px-6 sm:first:pl-0"
                  >
                    <Icon size={18} className="mt-0.5 text-foreground/55 transition-colors group-hover:text-[var(--accent)]" />

                    <div>
                      <p className="text-sm uppercase tracking-[0.15em] text-foreground/62">
                        {label}
                      </p>
                      <p className="mt-1 font-display text-lg">{value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Timeline */}
              <section className="mt-16">
                <p className="text-sm text-foreground/70">
                  <span className="text-[var(--accent)]">(01.1)</span> —
                  Timeline
                </p>

                <div className="relative mt-8 space-y-10 border-l border-[var(--hairline)] pl-8">
                  {timeline.map((item, index) => (
                    <motion.article
                      key={item.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="relative"
                    >
                      <span className="absolute -left-[calc(2rem+3.5px)] top-1.5 h-[7px] w-[7px] rounded-full bg-[var(--accent)]" />

                      <p className="text-sm uppercase tracking-[0.15em] text-foreground/62">
                        {item.year}
                      </p>

                      <h4 className="mt-2 font-display text-xl tracking-tight">
                        {item.title}
                      </h4>

                      <p className="mt-3 max-w-xl leading-7 text-foreground/78">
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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden bg-background"
            >
              <div className="flex items-center justify-between border-b border-[var(--hairline)] px-5 py-4 sm:px-6">
                <div>
                  <p className="font-display text-base sm:text-lg">
                    {selectedCertificate.title}
                  </p>

                  <p className="mt-1 text-xs text-foreground/62">
                    {selectedCertificate.issuer}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center text-foreground/78 transition hover:text-foreground"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="overflow-auto p-3 sm:p-5">
                <div className="photo-frame mx-auto max-w-[1100px]">
                  <div className="relative h-[75vh] w-full overflow-hidden">
                    <Image
                      src={selectedCertificate.image}
                      alt={`${selectedCertificate.title} from ${selectedCertificate.issuer}`}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
