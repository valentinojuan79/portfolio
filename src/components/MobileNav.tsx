"use client";

import { BriefcaseBusiness, Home, Mail, UserRound } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Projects", href: "#projects", icon: BriefcaseBusiness },
  { label: "Contact", href: "#contact", icon: Mail },
];

export default function MobileNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-3xl border border-slate-200 bg-white/85 p-2 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-[#071018]/85 lg:hidden">
      {navItems.map(({ label, href, icon: Icon }, index) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${
            index === 0
              ? "bg-emerald-400/15 text-emerald-500 dark:text-emerald-300"
              : "text-slate-500 hover:text-emerald-500 dark:text-white/55 dark:hover:text-emerald-300"
          }`}
        >
          <Icon size={20} strokeWidth={1.8} />
        </a>
      ))}
    </nav>
  );
}