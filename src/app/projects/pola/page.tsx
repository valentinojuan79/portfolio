import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "Pola",
  description:
    "Installable mobile-first PWA offering 6 daily deterministic logic puzzles, Canvas 2D share cards, and Supabase global leaderboards.",
  alternates: {
    canonical: "/projects/pola",
  },
  openGraph: {
    title: "Pola — Valentino Juan",
    description:
      "Installable mobile-first PWA offering 6 daily deterministic logic puzzles, Canvas 2D share cards, and Supabase global leaderboards.",
    url: "/projects/pola",
  },
};

const screenshots = [
  {
    src: "/projects/pola/pola-og.png",
    alt: "Pola — Daily Logic Puzzles PWA showcase featuring Queens, Tango, Zip, Mini Sudoku, Patches, and Fold",
    title: "Pola — Daily Logic Puzzles",
  },
];

const summary = [
  {
    title: "Context",
    text: "Pola is an independent, mobile-first Progressive Web App inspired by bite-sized daily puzzle suites, built with a dedicated responsive desktop layout. It brings together six distinct logic games—Queens, Tango, Zip, Mini Sudoku, Patches, and an original glass-folding puzzle called Fold—under one tactile Liquid Glass interface.",
  },
  {
    title: "Goals",
    text: "Deliver instant-loading, genuinely fair logic puzzles that never force trial-and-error guessing, support zero-friction guest play alongside optional username-only accounts, and make sharing daily scores effortless with spoiler-free visual scorecards.",
  },
  {
    title: "Process",
    text: "I separated pure game engines, deterministic date-seeded RNG, solvers, and preset banks under src/lib/games/ from React + Framer Motion board components. On the backend, I designed an idempotent Supabase PostgreSQL schema with Row Level Security, an auto-profile signup trigger, and immutable first-solve daily completion records.",
  },
  {
    title: "Output",
    text: "A live, installable PWA deployed on Vercel featuring synchronized global daily lineups (Monday Easy to Sunday Expert), Unlimited difficulty practice, bilingual English/Indonesian localization, Light & Dark Liquid Glass themes, synthesized Web Audio + haptics, HTML5 Canvas 2D PNG scorecards (Compact 4:5 and 9:16 Story), and live daily leaderboards.",
  },
];

const frontendScope = [
  "Built six distinct tactile puzzle boards (Queens, Tango, Zip, Mini Sudoku, Patches, and Pola Original Fold) using unified Pointer Events, touch-action guards, and Framer Motion spring animations.",
  "Implemented deterministic YYYY-MM-DD seeded daily lineups scaling from Easy (Monday) to Expert (Sunday), plus Unlimited mode with selectable difficulty tiers and randomized board symmetries.",
  "Engineered human-deduction-verified clue removal and solvers (including Queens and Tango Expert) so every generated puzzle is uniquely solvable strictly through logic.",
  "Authored a custom HTML5 Canvas 2D renderer (shareCardRenderer.ts) exporting high-resolution, spoiler-free PNG scorecards in 1080×1350 Compact and 1080×1920 Story formats via Web Share or download.",
  "Crafted dual mobile PWA and responsive desktop experiences (3-column centered nav, 3×2 game hub, live 00:00 UTC reset countdown, keyboard shortcuts, EN/ID localization, and Web Audio + vibration feedback).",
];

const backendScope = [
  "Designed an idempotent Supabase PostgreSQL schema (profiles and daily_completions) with composite leaderboard indexes and Row Level Security policies.",
  "Implemented zero-friction username + password authentication mapped internally to <username>@pola.local, paired with a PostgreSQL handle_new_user trigger that sanitizes and provisions profiles automatically.",
  "Enforced fair-play integrity via immutable daily completion records (INSERT-only RLS with no UPDATE/DELETE), minimum plausible solve-time validation (>= 4s), and per-device daily rank claim locks.",
  "Built one-time guest-to-account progress migration, Supabase cloud hydration on sign-in, clean local reset on sign-out, and graceful local-only fallback when Supabase credentials are absent.",
];

const frontendStack = [
  { name: "Next.js 15" },
  { name: "React 19" },
  { name: "TypeScript 5" },
  { name: "Tailwind CSS v4" },
  { name: "Framer Motion 12" },
  { name: "HTML5 Canvas 2D" },
  { name: "Web Audio API" },
  { name: "next/og" },
];

const backendStack = [
  { name: "Supabase Auth" },
  { name: "PostgreSQL" },
  { name: "Row Level Security" },
  { name: "PL/pgSQL Triggers" },
  { name: "PWA Web Manifest" },
];

const methods = [
  "Deterministic Seeded RNG",
  "Constraint Satisfaction & Logic Solvers",
  "Pointer-Event Gesture Controls",
  "HTML5 Canvas 2D Export",
  "Progressive Web App (PWA)",
  "Username-Only Auth Architecture",
  "PostgreSQL Row Level Security",
  "Guest-to-Account Sync & Hydration",
  "Bilingual Localization (EN / ID)",
  "Procedural Web Audio & Haptics",
];

export default function PolaPage() {
  return (
    <CaseStudy
      name="Pola"
      category="Installable PWA / 6 Daily Logic Puzzles"
      description="A mobile-first Progressive Web App offering six daily deterministic logic puzzles, spoiler-free Canvas 2D scorecards, and Supabase-powered global leaderboards."
      details={[
        { label: "Role", value: "Full-Stack Developer" },
        { label: "Type", value: "Daily Puzzle PWA" },
        { label: "Created", value: "November 2026" },
        { label: "Focus", value: "Game Engines & UX" },
      ]}
      links={[
        { href: "https://playpola.vercel.app", label: "Live Demo" },
        {
          href: "https://github.com/valentinojuan79/pola-game",
          label: "GitHub Repository",
        },
      ]}
      hero={screenshots[0]}
      screenshots={[]}
      summary={summary}
      scope={[
        { title: "Frontend & Game Engines", items: frontendScope },
        { title: "Backend, Auth & Fair Play", items: backendScope },
      ]}
      stacks={[
        { title: "Frontend & Visuals", items: frontendStack },
        { title: "Backend & Platform", items: backendStack },
      ]}
      tooling={["Vercel", "Supabase", "Git & GitHub", "Next.js App Router"]}
      methods={methods}
      next={{ name: "MamaBear", href: "/projects/mamabear" }}
    />
  );
}
