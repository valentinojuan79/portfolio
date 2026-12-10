import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import ImagePreview, { type PreviewImage } from "./ImagePreview";
import { Magnetic, MaskedLine, ScrollReveal } from "./MotionPrimitives";

type StackItem = { name: string };
type Story = { title: string; text: string };
type Person = { name: string; role: string; isMe?: boolean };

type CaseStudyProps = {
  name: string;
  category: string;
  description: ReactNode;
  details: { label: string; value: string }[];
  links: { href: string; label: string }[];
  hero: PreviewImage;
  screenshots: PreviewImage[];
  summary: Story[];
  scope: { title: string; items: string[] }[];
  stacks: { title: string; items: StackItem[] }[];
  methods: string[];
  tooling?: string[];
  problems?: Story[];
  squad?: { backend: Person[]; frontend: Person[] };
  next: { name: string; href: string };
};

const STAGE_TONES = [
  { bg: "#1C1C1A", light: false },
  { bg: "#F3EFE6", light: true },
  { bg: "#1C2127", light: false },
  { bg: "#E5E8EC", light: true },
  { bg: "#EAE2D6", light: true },
];

export default function CaseStudy(props: CaseStudyProps) {
  return (
    <main id="main-content" className="bg-obsidian text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-20 sm:px-8 sm:pt-32 lg:px-10 lg:pt-36">
        {/* Back Link */}
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase transition-colors duration-200 hover:text-ivory"
        >
          <ArrowLeft
            size={14}
            strokeWidth={2}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          <span>BACK TO EXHIBITION</span>
        </Link>

        {/* Case Header */}
        <header className="mt-8 pb-12 sm:pb-16">
          <p className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
            {props.category}
          </p>

          <div className="mt-4 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <h1
              className={`font-display tracking-[0.01em] text-ivory uppercase lg:col-span-7 ${
                props.name.length > 24
                  ? "text-[clamp(2.5rem,5.5vw,5.25rem)] leading-[0.94]"
                  : "text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.86]"
              }`}
            >
              <MaskedLine>{props.name}</MaskedLine>
            </h1>

            <div className="lg:col-span-5">
              <p className="text-base leading-[1.75] text-muted sm:text-lg">
                {props.description}
              </p>

              {props.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {props.links.map((link, idx) => (
                    <Magnetic key={link.href} strength={6}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors duration-200 ${
                          idx === 0
                            ? "bg-vermilion text-ivory hover:bg-vermilion/90"
                            : "border border-hairline-strong bg-surface text-ivory hover:border-ivory"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={13}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Metadata Strip */}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-hairline py-6 sm:grid-cols-4">
            {props.details.map((detail) => (
              <div key={detail.label}>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                  {detail.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-ivory">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Hero Visual */}
        <ScrollReveal className="mb-20 sm:mb-28">
          <ImagePreview
            image={props.hero}
            priority
            sizes="94vw"
            stageBg="#F3EFE6"
            lightStage
          />
        </ScrollReveal>

        {/* Narrative Rows */}
        <section aria-label="Project story" className="space-y-16 sm:space-y-24">
          {props.summary.map((story, index) => {
            const tone = STAGE_TONES[index % STAGE_TONES.length];
            const shot = props.screenshots[index];
            return (
              <ScrollReveal
                key={story.title}
                className="grid grid-cols-1 items-start gap-8 border-t border-hairline pt-10 lg:grid-cols-12 lg:gap-12"
              >
                {shot ? (
                  <>
                    <div className="lg:col-span-5">
                      <span className="font-mono text-xs text-vermilion">
                        0{index + 1}
                      </span>
                      <h2 className="mt-2 font-display text-4xl leading-none tracking-[0.01em] text-ivory uppercase sm:text-5xl">
                        {story.title}
                      </h2>
                      <p className="mt-4 text-base leading-[1.78] text-muted">
                        {story.text}
                      </p>
                    </div>

                    <div className="lg:col-span-7">
                      <ImagePreview
                        image={shot}
                        sizes="(max-width: 1024px) 92vw, 54vw"
                        stageBg={tone.bg}
                        lightStage={tone.light}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="lg:col-span-4">
                      <span className="font-mono text-xs text-vermilion">
                        0{index + 1}
                      </span>
                      <h2 className="mt-2 font-display text-4xl leading-none tracking-[0.01em] text-ivory uppercase sm:text-5xl">
                        {story.title}
                      </h2>
                    </div>

                    <div className="lg:col-span-8">
                      <p className="max-w-2xl text-base leading-[1.82] text-muted sm:text-lg">
                        {story.text}
                      </p>
                    </div>
                  </>
                )}
              </ScrollReveal>
            );
          })}
        </section>

        {/* Problems (Optional) */}
        {props.problems && (
          <ScrollReveal className="mt-24 border-t border-hairline pt-14 sm:mt-32">
            <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
              THE BRIEF
            </span>
            <h2 className="mt-2 font-display text-4xl leading-none tracking-[0.01em] text-ivory uppercase sm:text-6xl">
              THE PROBLEM TO SOLVE
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {props.problems.map((problem, idx) => (
                <article
                  key={problem.title}
                  className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
                >
                  <span className="font-mono text-xs text-vermilion">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-ivory">
                    {problem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-muted">
                    {problem.text}
                  </p>
                </article>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Scope of Work */}
        <ScrollReveal className="mt-24 border-t border-hairline pt-14 sm:mt-32">
          <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
            IMPLEMENTATION
          </span>
          <h2 className="mt-2 font-display text-4xl leading-none tracking-[0.01em] text-ivory uppercase sm:text-6xl">
            SCOPE OF WORK
          </h2>

          <div
            className={`mt-10 grid grid-cols-1 gap-12 ${
              props.scope.length > 1 ? "lg:grid-cols-2" : ""
            }`}
          >
            {props.scope.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-xs tracking-[0.12em] text-muted uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
                  {group.items.map((item, idx) => (
                    <li key={item} className="flex items-baseline gap-4 py-4">
                      <span className="shrink-0 font-mono text-xs text-vermilion">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-[1.75] text-muted">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Tech Stack & Methods */}
        <ScrollReveal className="mt-24 border-t border-hairline pt-14 sm:mt-32">
          <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
            SPECIFICATIONS
          </span>
          <h2 className="mt-2 font-display text-4xl leading-none tracking-[0.01em] text-ivory uppercase sm:text-6xl">
            STACK &amp; METHODS
          </h2>

          <div className="mt-10 divide-y divide-hairline border-y border-hairline">
            {props.stacks.map((stack) => (
              <div
                key={stack.title}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12"
              >
                <h3 className="font-mono text-xs tracking-[0.1em] text-muted uppercase md:col-span-3">
                  {stack.title}
                </h3>
                <p className="font-mono text-xs leading-relaxed text-ivory uppercase md:col-span-9">
                  {stack.items.map((item) => item.name).join(" / ")}
                </p>
              </div>
            ))}

            {props.tooling && (
              <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12">
                <h3 className="font-mono text-xs tracking-[0.1em] text-muted uppercase md:col-span-3">
                  Tooling &amp; Deployment
                </h3>
                <p className="font-mono text-xs leading-relaxed text-ivory uppercase md:col-span-9">
                  {props.tooling.join(" / ")}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12">
              <h3 className="font-mono text-xs tracking-[0.1em] text-muted uppercase md:col-span-3">
                Methods
              </h3>
              <p className="text-sm leading-relaxed text-muted md:col-span-9">
                {props.methods.join(" · ")}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Squad Directory (Optional) */}
        {props.squad && (
          <ScrollReveal className="mt-24 border-t border-hairline pt-14 sm:mt-32">
            <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
              SHARK TANK // 10 DEVELOPERS
            </span>
            <h2 className="mt-2 font-display text-4xl leading-none tracking-[0.01em] text-ivory uppercase sm:text-6xl">
              MEET THE SQUAD
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2">
              {(
                [
                  ["BACKEND — 05", props.squad.backend],
                  ["FRONTEND — 05", props.squad.frontend],
                ] as const
              ).map(([title, people]) => (
                <div key={title}>
                  <h3 className="font-mono text-xs tracking-[0.1em] text-muted uppercase">
                    {title}
                  </h3>
                  <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
                    {people.map((person) => (
                      <li
                        key={person.name}
                        className="flex items-baseline justify-between gap-4 py-3.5"
                      >
                        <span
                          className={`text-sm font-medium ${
                            person.isMe ? "text-vermilion" : "text-ivory"
                          }`}
                        >
                          {person.name}
                          {person.isMe && (
                            <span className="ml-2 font-mono text-[10px] uppercase">
                              [ME]
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-xs text-muted">
                          {person.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Additional Screenshots */}
        {props.screenshots.length > 4 && (
          <ScrollReveal className="mt-24 border-t border-hairline pt-14 sm:mt-32">
            <span className="font-mono text-[11px] tracking-[0.14em] text-vermilion uppercase">
              GALLERY
            </span>
            <h2 className="mt-2 font-display text-4xl leading-none tracking-[0.01em] text-ivory uppercase sm:text-6xl">
              ADDITIONAL VIEWS
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
              {props.screenshots.slice(4).map((image, idx) => {
                const tone = STAGE_TONES[(idx + 1) % STAGE_TONES.length];
                return (
                  <ImagePreview
                    key={image.src}
                    image={image}
                    sizes="(max-width: 768px) 92vw, 45vw"
                    stageBg={tone.bg}
                    lightStage={tone.light}
                  />
                );
              })}
            </div>
          </ScrollReveal>
        )}

        {/* Next Project */}
        <nav
          aria-label="Next project"
          className="mt-24 border-t border-hairline pt-14 sm:mt-32"
        >
          <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
            NEXT EXHIBITION
          </span>
          <Link
            href={props.next.href}
            data-cursor="case"
            className="group mt-4 flex items-center justify-between gap-6 py-4"
          >
            <span className="font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.88] tracking-[0.01em] text-ivory uppercase transition-transform duration-300 group-hover:translate-x-2">
              {props.next.name}
            </span>
            <ArrowUpRight
              size={48}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-vermilion"
            />
          </Link>
        </nav>
      </div>
    </main>
  );
}
