import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected full-stack, frontend, and backend engineering projects built with Next.js, TypeScript, NestJS, PostgreSQL, and Supabase.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Work — Valentino Juan",
    description:
      "Selected full-stack, frontend, and backend engineering projects built with Next.js, TypeScript, NestJS, PostgreSQL, and Supabase.",
    url: "/projects",
  },
};

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}
