"use client";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const socials = [
  { label: "GitHub", href: "https://github.com/valentinojuan79", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/valentinojuan/",
    icon: FaLinkedinIn,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--hairline)]">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-6 py-10 text-sm text-foreground/70 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
        <p>Valentino Juan. Yogyakarta, Indonesia. © {new Date().getFullYear()}</p>

        <div className="flex items-center gap-5">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-line flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
            >
              <Icon size={14} />
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
