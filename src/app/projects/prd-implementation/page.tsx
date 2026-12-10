import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "Shark — PRD Implementation",
  description:
    "10-person RevoU bootcamp capstone translating a Product Requirement Document into a Product Review & Rating System inside an Nx monorepo.",
  alternates: {
    canonical: "/projects/prd-implementation",
  },
  openGraph: {
    title: "Shark — PRD Implementation — Valentino Juan",
    description:
      "10-person RevoU bootcamp capstone translating a Product Requirement Document into a Product Review & Rating System inside an Nx monorepo.",
    url: "/projects/prd-implementation",
  },
};

import { SiNestjs, SiNextdotjs, SiPostgresql, SiPrisma, SiReact, SiTypescript } from "react-icons/si";

import { AlertCircle, CheckCircle2, Clock, FileText, HelpCircle, Layers, RefreshCcw, Target } from "lucide-react";

/*
  Replace the image paths below with your real screenshots — the files
  aren't included since they weren't uploaded. Save them under
  public/projects/prd-implementation/.
*/
const screenshots = [
  {
    src: "/projects/prd-implementation/prd-1.png",
    alt: "SHARK home page — editorial-style review showcase",
    title: "Home Page",
  },
  {
    src: "/projects/prd-implementation/prd-2.png",
    alt: "Product Detail Page with overall rating and review preview",
    title: "Product Detail Page",
  },
  {
    src: "/projects/prd-implementation/prd-3.png",
    alt: "Submit review form with star rating and comment field",
    title: "Submit Review Form",
  },
  {
    src: "/projects/prd-implementation/prd-4.png",
    alt: "Full review section with infinite scroll",
    title: "Review Section",
  },
];

const createdMonth = "August 2026";

const summary = [
  {
    title: "Context",
    icon: FileText,
    text: "SHARK TANK Squad's capstone at RevoU Software Engineering Bootcamp — a 10-person team (5 frontend, 5 backend) turning the “WeRent” PRD case study into a working Product Review & Rating System, scoped under Epic SCRUM-3.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "Translate the PRD into two fully shipped user stories end-to-end: a trustworthy overall-rating summary on the Product Detail Page, and fast, comprehensive navigation into all reviews — built with clean, maintainable, well-documented code.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "Work was tracked as task cards on a Jira SCRUM board (assignee, Definition of Done, story points) inside an Nx monorepo. As frontend, I reviewed each shipped screen from a real user's point of view and fixed the frontend bugs that surfaced along the way.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "Both user stories (SCRUM-1, SCRUM-2) shipped Done by August 20 — including a round of UI bug fixes (SCRUM-75–78) — and deployed live on Vercel (frontend), Render (backend), and Neon (database).",
  },
];

const problems = [
  {
    title: "Product credibility is hard to judge",
    icon: AlertCircle,
    text: "Buyers had no quick way to see how trustworthy or popular a product was before deciding.",
  },
  {
    title: "Ratings and reviews were scattered",
    icon: HelpCircle,
    text: "There was no prominent overall-rating summary on the PDP — buyers had to piece it together from individual reviews one by one.",
  },
  {
    title: "Review navigation was inefficient",
    icon: RefreshCcw,
    text: "There was no fast path (<2 seconds) to open all of a product's reviews with comfortable pagination.",
  },
  {
    title: "Data felt stale",
    icon: Clock,
    text: "Without real-time updates, the rating shown could drift from the actual state of the latest reviews by the time a buyer checked out.",
  },
];

const achievements = [
  "Shipped the Overall Rating feature on the PDP — star visualization + numeric average (e.g. 4.2/5), computed from all individual ratings and updated near real-time as new reviews come in.",
  "Handled every edge case for that rating summary: zero-review empty state, loading skeleton, and a fallback UI when the fetch fails.",
  "Built the Full Reviews Page navigation — a \"View More\" CTA under 2 seconds, cursor-based infinite scroll, loading indicators, and retry states on failed fetches.",
  "Reviewed every shipped screen from a real user's perspective and fixed the frontend bugs that came out of that review (SCRUM-75–78) before sign-off.",
  "Worked inside an Nx monorepo with a two-layer GitHub Ruleset workflow (required PR review on main, delete/force-push protection) and Conventional Commits with a micro-commit approach.",
];

const frontendStack = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
];

const backendStack = [
  { name: "NestJS", icon: SiNestjs },
  { name: "Prisma ORM v7", icon: SiPrisma },
  { name: "PostgreSQL (Neon)", icon: SiPostgresql },
  { name: "TypeScript", icon: SiTypescript },
];

const tooling = [
  "Nx Monorepo",
  "Git & GitHub (Conventional Commits)",
  "Vercel (FE)",
  "Render (BE)",
  "Jira (SCRUM board)",
  "Swagger (API docs)",
];

const methods = [
  "UI/UX Review",
  "Usability Heuristics",
  "Bug Triage & Fixing",
  "Cursor-Based Pagination",
  "API Contract Validation",
  "Responsive Design",
  "Agile / SCRUM Workflow",
];

const squad = {
  backend: [
    { initials: "FA", name: "Fauzan Akbar Khan", role: "Product Manager" },
    { initials: "BA", name: "Budi Arif", role: "Backend Lead" },
    { initials: "DR", name: "Danu Renmi Wijaya", role: "Backend Engineer" },
    { initials: "Z", name: "Zahratunnisa", role: "Backend Engineer" },
    { initials: "HG", name: "Harits Ghiffari Hanif", role: "Backend Engineer" },
  ],
  frontend: [
    { initials: "RF", name: "Rachmat Febrian", role: "Frontend Lead" },
    {
      initials: "VJ",
      name: "Valentino Juan Agushta",
      role: "Frontend Engineer",
      isMe: true,
    },
    { initials: "TP", name: "Tommy Poernomo", role: "Frontend Engineer" },
    { initials: "AR", name: "Aditya Raafi Yudhatama", role: "Frontend Engineer" },
    {
      initials: "SJ",
      name: "Stephen Joshua Manullang",
      role: "Frontend Engineer",
    },
  ],
};

const projectDetails = [
  { label: "Role", value: "Frontend Engineer" },
  { label: "Type", value: "RevoU Capstone — Team 2" },
  { label: "Created", value: createdMonth },
  { label: "Focus", value: "UI/UX Review & Bug Fixing" },
];

export default function PrdImplementationPage() {
  return <CaseStudy
    name="Product Requirement Document Implementation" category="RevoU Capstone / SHARK TANK Squad"
    description={<>Building buyer trust through ratings and reviews that are
                  fast to access on the Product Detail Page — a capstone
                  built from the &ldquo;WeRent&rdquo; PRD case study. My
                  role was frontend: making sure the UI/UX actually felt
                  good to use, and fixing the frontend bugs standing in the
                  way of that.</>}
    details={projectDetails} links={[{ href: "https://shark-prd-implementation.vercel.app", label: "Live Demo" }, { href: "https://github.com/khankhanfauzan/shark-prd-implementation", label: "GitHub Repository" }, { href: "https://shark-prd-implementation.onrender.com/api/docs", label: "API Docs (Swagger)" }]}
    hero={screenshots[0]} screenshots={screenshots} summary={summary}
    scope={[{ title: "Frontend scope", items: achievements }]} stacks={[{ title: "Frontend", items: frontendStack }, { title: "Backend", items: backendStack }]} methods={methods} tooling={tooling} problems={problems} squad={squad}
    next={{ name: "Solvio", href: "/projects/solvio" }}
  />;
}
