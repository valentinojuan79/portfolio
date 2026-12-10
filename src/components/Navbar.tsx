"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { CINEMA_EASE, Magnetic } from "./MotionPrimitives";
import { PROFILE } from "@/data/projects";

const emptySubscribe = () => () => {};

const navItems = [
  { label: "WORK", href: "/projects" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Completely hide professional navbar on /after-hours (uses its own custom floating bar)
  if (pathname.startsWith("/after-hours")) {
    return null;
  }

  const mobileDrawerPortal = isClient
    ? createPortal(
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                key="mobile-nav-overlay"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: CINEMA_EASE }}
                className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col justify-between bg-[#0a0a0a] text-ivory md:hidden"
              >
                {/* Top Bar seamlessly aligned with fixed navbar */}
                <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-5">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.11em] text-ivory uppercase"
                  >
                    <span
                      className="pulse-dot inline-block h-2 w-2 rounded-full bg-vermilion"
                      aria-hidden="true"
                    />
                    <span>JUAN</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-ivory transition-colors hover:border-white/35"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Main Condensed Editorial Navigation Rows */}
                <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
                  <nav aria-label="Mobile navigation" className="flex flex-col">
                    {[
                      { label: "HOME", href: "/", badge: null },
                      ...navItems.map((n) => ({ ...n, badge: null })),
                      {
                        label: "AFTER HOURS",
                        href: "/after-hours",
                        badge: "PERSONAL",
                      },
                    ].map((item, idx) => {
                      const isActive =
                        item.href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.href);
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.05 + idx * 0.045,
                            ease: CINEMA_EASE,
                          }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-baseline justify-between gap-3 border-b border-white/10 py-4"
                          >
                            <span className="inline-flex flex-wrap items-baseline gap-2.5">
                              <span
                                className={`font-display text-[2.75rem] leading-none tracking-[0.01em] uppercase transition-colors ${
                                  isActive
                                    ? "text-vermilion"
                                    : item.badge
                                      ? "text-[#f4d8c8] active:text-vermilion"
                                      : "text-ivory active:text-vermilion"
                                }`}
                              >
                                {item.label}
                              </span>
                              {item.badge && (
                                <span className="rounded-full border border-[#f4d8c8]/25 bg-[#f4d8c8]/[0.06] px-2 py-0.5 font-serif text-[10px] tracking-[0.08em] text-[#f4d8c8]/85 italic uppercase">
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            <span className="shrink-0 font-mono text-xs tracking-[0.1em] text-muted">
                              0{idx + 1}
                            </span>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>

                  {/* Glassmorphic CV Pill + Minimal Bottom Footer */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.24,
                      ease: CINEMA_EASE,
                    }}
                    className="mt-8 space-y-6"
                  >
                    <div>
                      <a
                        href={PROFILE.cvPath}
                        download
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.12em] text-ivory uppercase backdrop-blur-md transition-colors hover:border-white/40 hover:bg-ivory hover:text-obsidian"
                      >
                        <span>DOWNLOAD CV</span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="text-vermilion"
                        />
                      </a>
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-5 font-mono text-[10px] tracking-[0.12em] uppercase">
                      <div>
                        <p className="text-ivory/85">{PROFILE.location}</p>
                        <p className="mt-1.5 inline-flex items-center gap-2 text-muted">
                          <span
                            className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-vermilion"
                            aria-hidden="true"
                          />
                          <span>{PROFILE.status}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-5 text-muted">
                        <a
                          href={PROFILE.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 transition-colors hover:text-ivory"
                        >
                          <span>GITHUB</span>
                          <ArrowUpRight
                            size={12}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </a>
                        <a
                          href={PROFILE.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 transition-colors hover:text-ivory"
                        >
                          <span>LINKEDIN</span>
                          <ArrowUpRight
                            size={12}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-hairline bg-obsidian/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Left: Pulsing Vermilion Dot + Mono Identity (no dangling slash on < md) */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.11em] text-ivory uppercase transition-opacity duration-200 hover:opacity-75"
          >
            <span
              className="pulse-dot inline-block h-2 w-2 rounded-full bg-vermilion"
              aria-hidden="true"
            />
            <span>JUAN</span>
            <span className="hidden text-muted md:inline">/</span>
            <span className="hidden text-muted md:inline">
              {PROFILE.status}
            </span>
          </Link>

          {/* Right: Desktop Nav + Outlined CV Pill (100% preserved at md+) */}
          <div className="hidden items-center gap-7 md:flex">
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-7"
            >
              {navItems.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`font-mono text-[11px] tracking-[0.12em] uppercase transition-colors duration-200 ${
                      isActive
                        ? "text-vermilion"
                        : "text-ivory/80 hover:text-ivory"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-white/15"
              />

              <Link
                href="/after-hours"
                aria-current={
                  pathname.startsWith("/after-hours") ? "page" : undefined
                }
                className={`inline-flex items-center gap-1.5 font-serif text-[14px] tracking-[0.02em] italic transition-colors duration-200 ${
                  pathname.startsWith("/after-hours")
                    ? "text-ivory"
                    : "text-[#f4d8c8]/80 hover:text-[#ff5733]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="text-[10px] not-italic text-[#ff5733]/90"
                >
                  ✦
                </span>
                <span>After Hours</span>
              </Link>
            </nav>

            <Magnetic strength={6}>
              <a
                href={PROFILE.cvPath}
                download
                className="group inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-4 py-2 font-mono text-[11px] tracking-[0.12em] text-ivory uppercase transition-colors duration-200 hover:border-ivory hover:bg-ivory hover:text-obsidian"
              >
                <span>CV</span>
                <ArrowUpRight
                  size={13}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Menu Trigger (< md only) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-hairline text-ivory md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {mobileDrawerPortal}
    </>
  );
}
