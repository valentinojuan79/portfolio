import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Valentino Juan for junior software engineering roles, collaborations, and full-stack web projects.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — Valentino Juan",
    description:
      "Get in touch with Valentino Juan for junior software engineering roles, collaborations, and full-stack web projects.",
    url: "/contact",
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
