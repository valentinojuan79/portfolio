import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ImagePreview from "@/components/ImagePreview";
import {
  Magnetic,
  MaskedLine,
  ParallaxPortrait,
  ScrollReveal,
} from "@/components/MotionPrimitives";
import { PROFILE } from "@/data/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, engineering journey, and RevoU Full Stack Software Engineering credentials of Valentino Juan in Yogyakarta, Indonesia.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — Valentino Juan",
    description:
      "Background, engineering journey, and RevoU Full Stack Software Engineering credentials of Valentino Juan in Yogyakarta, Indonesia.",
    url: "/about",
  },
};

const timeline = [
  {
    year: "JUN 2026 — PRESENT",
    active: true,
    title: "Building Web Projects",
    description:
      "Shipping production web applications with Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Supabase.",
  },
  {
    year: "OCT 2025 — JUN 2026",
    active: false,
    title: "RevoU Full Stack Software Engineering Bootcamp",
    description:
      "Completed an intensive full-stack engineering curriculum spanning frontend architecture, backend APIs, relational databases, and deployment.",
  },
];

const facts = [
  { label: "Based in", value: "Yogyakarta, Indonesia" },
  { label: "Focus", value: "Front End Development" },
  { label: "Education", value: "RevoU FSSE Bootcamp Graduate" },
  { label: "Availability", value: "Open to junior roles" },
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

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-obsidian text-ivory">
      {/* Dark Header */}
      <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-10 sm:px-8 sm:pt-32 md:pt-36 md:pb-16 lg:px-10">
        <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
          ABOUT ME
        </span>
        <h1 className="mt-4 space-y-1.5 font-display text-[clamp(3.15rem,9vw,8.5rem)] leading-[0.95] tracking-[0.01em] text-ivory uppercase">
          <MaskedLine delay={0.04}>A NON-TECHNICAL START.</MaskedLine>
          <MaskedLine delay={0.12}>A CURIOSITY THAT STAYED.</MaskedLine>
        </h1>
      </div>

      {/* Gallery Ivory Editorial Bio Section */}
      <section
        aria-labelledby="about-name"
        className="bg-ivory py-12 text-ink md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-7 md:gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ParallaxPortrait
                src="/about/about.png"
                bwSrc="/about/about-bw.png"
                alt="Valentino Juan"
                priority
                sizes="(max-width: 768px) 58vw, 38vw"
                lightSurface
              />
            </div>

            <ScrollReveal className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                FULL-STACK SOFTWARE ENGINEER
              </p>
              <h2
                id="about-name"
                className="mt-2.5 font-display text-5xl leading-[0.95] tracking-[0.01em] text-ink uppercase sm:text-6xl md:mt-3"
              >
                VALENTINO JUAN
              </h2>

              <div className="mt-6 max-w-xl space-y-5 text-base leading-[1.8] text-ink/75 sm:text-lg">
                <p>
                  I started from a non-technical background, driven by simple
                  curiosity about how digital products actually work behind the
                  screen. That curiosity stuck, and it led me into software
                  engineering.
                </p>
                <p>
                  Through RevoU Full Stack Software Engineering and shipping my
                  own projects, I learned how to take web apps from UI layout
                  and state management down to backend APIs, database modeling,
                  and deployment. Today I focus mostly on frontend while staying
                  comfortable across the whole stack — turning real product
                  needs into clean, reliable web apps.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Magnetic strength={7}>
                  <a
                    href={PROFILE.cvPath}
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-mono text-xs tracking-[0.1em] text-ivory uppercase transition-colors duration-200 hover:bg-vermilion"
                  >
                    <span>DOWNLOAD CV</span>
                    <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                </Magnetic>

                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-mono text-xs tracking-[0.1em] text-ink uppercase transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <span>EXPLORE WORK</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-ink/15 pt-8">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[10px] tracking-[0.12em] text-ink/55 uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Dark Obsidian Timeline & Credentials */}
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                BACKGROUND
              </span>
              <h2 className="mt-2 font-display text-5xl leading-none tracking-[0.01em] text-ivory uppercase">
                SO FAR
              </h2>
            </div>

            <div className="border-t border-white/10 lg:col-span-8">
              {timeline.map((item) => (
                <article
                  key={item.title}
                  className="grid grid-cols-1 border-b border-white/10 py-7 sm:grid-cols-12 sm:gap-6 md:py-9"
                >
                  <p className="mb-2 flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-muted sm:col-span-4 sm:mb-0 sm:self-start sm:pt-1">
                    <span
                      aria-hidden="true"
                      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
                        item.active
                          ? "pulse-dot bg-vermilion"
                          : "bg-white/30"
                      }`}
                    />
                    <span>{item.year}</span>
                  </p>
                  <div className="sm:col-span-8">
                    <h3 className="mb-2.5 text-xl font-medium tracking-[-0.02em] text-ivory">
                      {item.title}
                    </h3>
                    <p className="mb-0 text-sm leading-relaxed text-white/65">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-20 border-t border-hairline pt-16 sm:mt-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                CREDENTIALS
              </span>
              <h2 className="mt-2 font-display text-5xl leading-none tracking-[0.01em] text-ivory uppercase">
                CERTIFICATION
              </h2>
            </div>

            <div className="lg:col-span-8">
              {certifications.map((certificate) => (
                <article
                  key={certificate.title}
                  className="grid grid-cols-1 items-center gap-8 md:grid-cols-12"
                >
                  <div className="md:col-span-6">
                    <ImagePreview
                      image={{
                        src: certificate.image,
                        alt: `${certificate.title} from ${certificate.issuer}`,
                        title: certificate.title,
                      }}
                      sizes="(max-width: 768px) 92vw, 32vw"
                      caption={false}
                      stageBg="#F3EFE6"
                      lightStage
                    />
                  </div>
                  <div className="md:col-span-6">
                    <p className="font-mono text-xs tracking-[0.08em] text-muted uppercase">
                      {certificate.issuer} · {certificate.issued}
                    </p>
                    <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em] text-ivory">
                      {certificate.title}
                    </h3>
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-6 inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-surface px-5 py-2.5 font-mono text-[11px] tracking-[0.1em] text-ivory uppercase transition-colors duration-200 hover:border-vermilion hover:bg-vermilion"
                    >
                      <span>VERIFY CREDENTIAL</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Minimal Cross-Link to Personal Space */}
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20">
          <Link
            href="/after-hours"
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-muted transition-colors duration-200 hover:text-ivory"
          >
            <span>Off the clock?</span>
            <span className="font-serif text-[15px] tracking-[0.01em] text-[#f4d8c8]/85 italic transition-colors duration-200 group-hover:text-vermilion">
              Visit After Hours
            </span>
            <ArrowUpRight
              size={14}
              strokeWidth={2}
              aria-hidden="true"
              className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
            />
          </Link>
        </div>
      </div>
    </main>
  );
}
