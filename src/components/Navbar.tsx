"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("theme") !== "light";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function toggleTheme() {
    const nextTheme = !isDark;

    setIsDark(nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-[var(--navbar-line)] bg-[var(--navbar-bg)]">
        <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between px-6 sm:px-10 lg:px-16">
          <Link
            href="/"
            className="font-display text-base font-bold uppercase tracking-wide transition-colors hover:text-[var(--accent)]"
          >
            Valentino Juan
          </Link>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-6 lg:flex">
              {navItems.map(({ label, href }) => {
                const isActive =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);

                return (
                  <Link
                    key={label}
                    href={href}
                    className={`relative py-1 text-xs uppercase tracking-wide transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "hover-line text-foreground/70 hover:text-[var(--accent)]"
                    }`}
                  >
                    {label}
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-0 h-px w-full bg-[var(--accent)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Theme toggle"
                className="flex h-7 w-7 items-center justify-center text-foreground/78 transition-colors hover:text-[var(--accent)]"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                className="flex h-7 w-7 items-center justify-center text-foreground/70 transition hover:text-foreground lg:hidden"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-background transition-opacity duration-300 lg:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-8">
          {navItems.map(({ label, href }, i) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={label}
                href={href}
                className={`group border-b border-[var(--hairline)] py-5 transition hover:border-[var(--accent-line)] ${
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{
                  transitionDelay: menuOpen ? `${i * 60}ms` : "0ms",
                  transitionProperty: "transform, opacity",
                  transitionDuration: "400ms",
                }}
              >
                <span
                  className={`font-display text-4xl uppercase tracking-tight transition-colors ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-foreground group-hover:text-[var(--accent)]"
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
