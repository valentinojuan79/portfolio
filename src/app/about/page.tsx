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

const timeline = [
  {
    year: "JUN 2026 — PRESENT",
    title: "Building Web Projects",
    description:
      "Shipping production web applications with Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Supabase.",
  },
  {
    year: "OCT 2025 — JUN 2026",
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
      <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-16 sm:px-8 sm:pt-32 lg:px-10 lg:pt-36">
        <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
          ABOUT // YOGYAKARTA, ID
        </span>
        <h1 className="mt-4 font-display text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.86] tracking-[0.01em] text-ivory uppercase">
          <MaskedLine delay={0.04}>A NON-TECHNICAL START.</MaskedLine>
          <MaskedLine delay={0.12}>A CURIOSITY THAT STAYED.</MaskedLine>
        </h1>
      </div>

      {/* Gallery Ivory Editorial Bio Section */}
      <section
        aria-labelledby="about-name"
        className="bg-ivory py-20 text-ink sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ParallaxPortrait
                src="/about/about.png"
                alt="Valentino Juan"
                priority
                sizes="(max-width: 1024px) 92vw, 38vw"
                lightSurface
              />
            </div>

            <ScrollReveal className="lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
                FULL-STACK SOFTWARE ENGINEER
              </p>
              <h2
                id="about-name"
                className="mt-3 font-display text-5xl leading-none tracking-[0.01em] text-ink uppercase sm:text-6xl"
              >
                VALENTINO JUAN
              </h2>

              <div className="mt-6 max-w-xl space-y-5 text-base leading-[1.8] text-ink/75 sm:text-lg">
                <p>
                  Junior Software Engineer passionate about building responsive
                  interfaces, scalable solutions, and user-focused products.
                  Starting from a non-technical background, curiosity about how
                  digital products are built brought me into software
                  engineering.
                </p>
                <p>
                  Through RevoU Full Stack Software Engineering, I learned to
                  take web applications from UI architecture and component
                  systems to backend logic, database modeling, and
                  deployment—keeping code clean enough to maintain.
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
                TIMELINE
              </span>
              <h2 className="mt-2 font-display text-5xl leading-none tracking-[0.01em] text-ivory uppercase">
                THE JOURNEY
              </h2>
            </div>

            <div className="divide-y divide-hairline border-t border-hairline lg:col-span-8 lg:border-t-0">
              {timeline.map((item) => (
                <article
                  key={item.title}
                  className="grid grid-cols-1 gap-3 py-7 first:pt-0 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="font-mono text-xs tracking-[0.08em] text-muted sm:col-span-4">
                    {item.year}
                  </p>
                  <div className="sm:col-span-8">
                    <h3 className="text-xl font-medium tracking-[-0.02em] text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.75] text-muted">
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
      </div>
    </main>
  );
}
