"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Theme = "dark" | "light";
let fallbackTheme: Theme = "dark";
function readTheme(): Theme {
  try { return localStorage.getItem("theme") === "light" ? "light" : "dark"; }
  catch { return fallbackTheme; }
}
function subscribeTheme(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("portfolio-theme", notify);
  return () => { window.removeEventListener("storage", notify); window.removeEventListener("portfolio-theme", notify); };
}
function serverTheme(): Theme { return "dark"; }

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  // A stable server snapshot keeps the first client render identical to SSR.
  const theme = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [previousPath, setPreviousPath] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  if (pathname !== previousPath) { setPreviousPath(pathname); setMenuOpen(false); }

  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const content = document.getElementById("site-content");
    document.body.style.overflow = "hidden";
    if (content) content.inert = true;
    firstMobileLinkRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") { setMenuOpen(false); return; }
      if (event.key !== "Tab") return;
      const controls = Array.from(headerRef.current?.querySelectorAll<HTMLElement>('a, button') ?? []).filter(element => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    function onResize() { if (window.matchMedia("(min-width: 1024px)").matches) setMenuOpen(false); }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (content) content.inert = false;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    fallbackTheme = nextTheme;
    try { localStorage.setItem("theme", nextTheme); } catch { /* Session-only theme when storage is unavailable. */ }
    window.dispatchEvent(new Event("portfolio-theme"));
  }

  return (
    <header className="site-header" ref={headerRef}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="site-nav-inner">
        <Link href="/" className="site-brand" aria-label="Valentino Juan — home" onClick={() => setMenuOpen(false)}>
          <svg viewBox="0 0 68 50" aria-hidden="true" className="vj-logo"><path fill="currentColor" d="M2 5h11l9 27 9-27h11L27 45H17Z"/><path fill="currentColor" d="M43 5h22v27c0 10-6 15-16 15h-7V37h6c5 0 7-2 7-7V15H43Z"/><path fill="#e17c55" d="M2 42h7v5H2Z"/></svg>
        </Link>
        <div className="site-nav-controls">
          <nav aria-label="Main navigation" className="site-desktop-nav">{navItems.map(({label,href}) => <Link key={href} href={href} aria-current={(href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "page" : undefined}>{label}</Link>)}</nav>
          <button type="button" onClick={toggleTheme} aria-label="Theme toggle" aria-pressed={theme === "light"} className="site-icon-button">{theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}</button>
          <button ref={menuButtonRef} type="button" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="site-icon-button site-menu-button">{menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
        </div>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" className="site-mobile-nav" hidden={!menuOpen}>{navItems.map(({label,href}, index) => <Link ref={index === 0 ? firstMobileLinkRef : undefined} key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={(href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "page" : undefined}><span>0{index + 1}</span>{label}</Link>)}<p>Valentino Juan / Yogyakarta, Indonesia</p></nav>
    </header>
  );
}
