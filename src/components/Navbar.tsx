"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CINEMA_EASE, Magnetic } from "./MotionPrimitives";
import { PROFILE } from "@/data/projects";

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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-hairline bg-obsidian/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Pulsing Vermilion Dot + Mono Identity */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.11em] text-ivory uppercase transition-opacity duration-200 hover:opacity-75"
        >
          <span
            className="pulse-dot inline-block h-2 w-2 rounded-full bg-vermilion"
            aria-hidden="true"
          />
          <span>JUAN</span>
          <span className="text-muted">/</span>
          <span className="hidden text-muted sm:inline">
            {PROFILE.status}
          </span>
        </Link>

        {/* Right: Desktop Nav + Outlined CV Pill */}
        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-7">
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

        {/* Mobile Menu Trigger */}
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

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: CINEMA_EASE }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col justify-between bg-obsidian px-6 py-10 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {[{ label: "HOME", href: "/" }, ...navItems].map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between border-b border-hairline py-5"
                  >
                    <span
                      className={`font-display text-5xl tracking-[0.01em] uppercase ${
                        isActive ? "text-vermilion" : "text-ivory"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center justify-between pt-6">
              <a
                href={PROFILE.cvPath}
                download
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-vermilion px-5 py-3 font-mono text-xs tracking-[0.1em] text-ivory uppercase"
              >
                <span>DOWNLOAD CV</span>
                <ArrowUpRight size={14} strokeWidth={2} />
              </a>
              <span className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                YOGYAKARTA, ID
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
