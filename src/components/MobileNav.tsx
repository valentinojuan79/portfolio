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

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: BriefcaseBusiness },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function MobileNav() {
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
    <nav className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-[2rem] border border-slate-200 bg-white/80 p-2 shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#071018]/80 dark:shadow-[0_20px_70px_rgba(0,0,0,0.55)] lg:hidden">
      <div className="flex items-center gap-2">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link
              key={label}
              href={href}
              aria-label={label}
              className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${
                isActive
                  ? "bg-emerald-400/15 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.18)] dark:text-emerald-300"
                  : "text-slate-500 hover:text-emerald-500 dark:text-white/55 dark:hover:text-emerald-300"
              }`}
            >
              <Icon size={20} strokeWidth={1.8} />
            </Link>
          );
        })}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Theme toggle"
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white/80 text-slate-700 shadow-inner transition hover:border-emerald-400 hover:text-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-amber-300"
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
    </nav>
  );
}