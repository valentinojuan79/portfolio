"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { GiantMagneticCopyButton, ScrollReveal } from "./MotionPrimitives";
import { PROFILE } from "@/data/projects";

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const showCurtain = pathname !== "/contact";

  return (
    <footer className="bg-obsidian text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {showCurtain && (
          <ScrollReveal className="relative py-20 sm:py-28 lg:py-36">
            <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              INITIATE CONVERSATION // JUNIOR ROLES &amp; COLLABORATIONS
            </span>

            <div className="relative mt-6 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <h2 className="font-display text-[clamp(3.75rem,12.5vw,12.5rem)] leading-[0.84] tracking-[-0.01em] text-ivory uppercase">
                LET&apos;S BUILD
                <br />
                SOMETHING
              </h2>

              <div className="shrink-0 lg:mb-4">
                <GiantMagneticCopyButton email={PROFILE.email} size="lg" />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs tracking-[0.08em] text-muted">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-ivory transition-colors duration-200 hover:text-vermilion"
              >
                {PROFILE.email}
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 uppercase transition-colors duration-200 hover:text-ivory"
              >
                <span>OPEN CONTACT FORM</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                />
              </Link>
            </div>
          </ScrollReveal>
        )}

        {/* Bottom Legal & Social Strip */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline py-7 font-mono text-[11px] tracking-[0.1em] text-muted uppercase sm:flex-row sm:items-center">
          <p>© {year} VALENTINO JUAN — YOGYAKARTA, ID</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="transition-colors duration-200 hover:text-ivory"
            >
              CONTACT
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-ivory"
            >
              <span>GITHUB</span>
              <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-ivory"
            >
              <span>LINKEDIN</span>
              <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
