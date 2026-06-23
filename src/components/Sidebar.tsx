"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  Home,
  Mail,
  Moon,
  Sun,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: BriefcaseBusiness },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function Sidebar() {
  const pathname = usePathname();

  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  function toggleTheme() {
    const nextTheme = !isDark;

    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  }

  return (
    <aside className="fixed left-6 top-6 z-50 hidden h-[calc(100vh-3rem)] w-24 flex-col items-center justify-between overflow-visible rounded-[1.75rem] border border-slate-200 bg-white/80 py-8 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#071018]/80 dark:shadow-[0_0_60px_rgba(45,212,191,0.12)] lg:flex">
      <div className="absolute inset-x-0 top-0 h-32 rounded-t-[1.75rem] bg-gradient-to-b from-emerald-300/20 to-transparent dark:from-emerald-300/10" />

      <Link
        href="/"
        className="relative z-10 font-display text-3xl font-black tracking-tight text-emerald-500 dark:text-emerald-300"
      >
        VJ
      </Link>

      <nav className="relative z-10 flex flex-col gap-3">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname.startsWith(href);

          return (
            <Link
              key={label}
              href={href}
              aria-label={label}
              className={`group relative flex h-12 w-12 items-center justify-center rounded-2xl transition ${
                isActive
                  ? "bg-emerald-400/15 text-emerald-500 shadow-[0_0_24px_rgba(16,185,129,0.18)] dark:text-emerald-300"
                  : "text-slate-500 hover:bg-slate-100 hover:text-emerald-500 dark:text-white/55 dark:hover:bg-white/7 dark:hover:text-emerald-300"
              }`}
            >
              {isActive && (
                <span className="absolute -left-6 h-8 w-1 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(45,212,191,0.8)]" />
              )}

              <Icon size={20} strokeWidth={1.8} />

              <span className="pointer-events-none absolute left-16 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 opacity-0 shadow-2xl transition group-hover:translate-x-1 group-hover:opacity-100 dark:border-white/10 dark:bg-[#0b121c] dark:text-white">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="relative z-10 flex flex-col items-center gap-4">
        <a
          href="https://github.com/valentinojuan79"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white transition hover:border-emerald-400 dark:border-white/10 dark:bg-white/5"
        >
          <FaGithub
            size={19}
            className="text-[#181717] transition dark:text-white/70 dark:hover:text-white"
          />
        </a>

        <a
          href="https://www.linkedin.com/in/valentinojuan/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white transition hover:border-emerald-400 dark:border-white/10 dark:bg-white/5"
        >
          <FaLinkedinIn
            size={18}
            className="text-[#0A66C2] transition dark:text-white/70 dark:hover:text-[#0A66C2]"
          />
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Theme toggle"
          className="mt-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-inner transition hover:border-emerald-400 hover:text-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-amber-300 dark:hover:border-emerald-300/40 dark:hover:text-emerald-300"
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
    </aside>
  );
}