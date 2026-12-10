"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { GiantMagneticCopyButton, ScrollReveal } from "./MotionPrimitives";
import { PROFILE } from "@/data/projects";

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const showCurtain = pathname !== "/contact";
  const [emailCopied, setEmailCopied] = useState(false);

  // Completely hide professional footer on /after-hours (uses its own relaxed personal footer)
  if (pathname.startsWith("/after-hours")) {
    return null;
  }

  async function handleCopyInlineEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <footer className="relative z-30 bg-obsidian text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {showCurtain && (
          <ScrollReveal className="relative py-20 sm:py-28 lg:py-36">
            <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              GET IN TOUCH // OPEN FOR ROLES &amp; COLLABORATIONS
            </span>

            <div className="relative z-10 mt-6 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <h2 className="font-display text-[clamp(3.75rem,12.5vw,12.5rem)] leading-[0.96] tracking-[-0.01em] text-ivory uppercase">
                LET&apos;S BUILD
                <br />
                SOMETHING
              </h2>

              <div className="shrink-0 lg:mb-3">
                <GiantMagneticCopyButton email={PROFILE.email} size="lg" />
              </div>
            </div>

            <div className="relative z-20 mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-xs tracking-[0.08em] text-muted pointer-events-auto">
              <button
                type="button"
                onClick={handleCopyInlineEmail}
                aria-label={`Copy email address ${PROFILE.email}`}
                className="group relative inline-flex cursor-pointer items-center gap-2 py-1 text-ivory transition-colors duration-200 hover:text-vermilion"
              >
                <span className="relative">
                  {PROFILE.email}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-vermilion transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                </span>
                {emailCopied && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-vermilion/40 bg-vermilion/10 px-2 py-0.5 text-[10px] tracking-[0.1em] text-vermilion uppercase">
                    <span>COPIED</span>
                    <Check size={10} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                )}
              </button>

              <Link
                href="/contact"
                className="group relative z-20 inline-flex cursor-pointer pointer-events-auto items-center gap-1.5 py-1 uppercase text-muted transition-colors duration-200 hover:text-ivory"
              >
                <span className="relative">
                  OPEN CONTACT FORM
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ivory transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                </span>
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
        <div className="relative z-20 flex flex-col items-start justify-between gap-4 border-t border-hairline py-7 font-mono text-[11px] tracking-[0.1em] text-muted uppercase sm:flex-row sm:items-center">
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
