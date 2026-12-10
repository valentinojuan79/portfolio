import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "RevoFun",
  description:
    "Multi-page browser gaming studio featuring Number Guessing, Rock Paper Scissors, and Speed Clicker with persistent LocalStorage leaderboards.",
  alternates: {
    canonical: "/projects/revofun",
  },
  openGraph: {
    title: "RevoFun — Valentino Juan",
    description:
      "Multi-page browser gaming studio featuring Number Guessing, Rock Paper Scissors, and Speed Clicker with persistent LocalStorage leaderboards.",
    url: "/projects/revofun",
  },
};

import { SiCss, SiHtml5, SiJavascript, SiTailwindcss } from "react-icons/si";
import { CheckCircle2, Gamepad2, Layers, Target } from "lucide-react";

const screenshots = [
  {
    src: "/projects/revofun/revofun.webp",
    alt: "RevoFun Studio homepage and game library",
    title: "RevoFun Studio",
  },
  {
    src: "/projects/revofun/revofun-rps.webp",
    alt: "RevoFun Rock Paper Scissors game interface",
    title: "Rock Paper Scissors",
  },
  {
    src: "/projects/revofun/revofun-number.webp",
    alt: "RevoFun Number Guessing game interface",
    title: "Number Guessing",
  },
  {
    src: "/projects/revofun/revofun-clicker.webp",
    alt: "RevoFun Speed Clicker game interface",
    title: "Speed Clicker",
  },
];

/*
  Ubah bagian ini sesuai bulan project dibuat.

  Contoh:
  "December 2025"
  "January 2026"
  "Oct – Nov 2025"
*/
const createdMonth = "December 2025";

const summary = [
  {
    title: "Context",
    icon: Gamepad2,
    text: "RevoFun Studio is a web-based gaming platform developed to provide users with quick, engaging entertainment breaks from their daily routines. It offers accessible micro-gaming alternatives to mindless social media scrolling.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "The goal was to build a responsive arcade platform featuring three fully playable web games: Number Guessing, Rock Paper Scissors, and Speed Clicker, inside one unified gaming studio interface.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "The project was structured with HTML5, Tailwind CSS, custom stylesheets, and vanilla JavaScript to handle state variables, randomized algorithms, validation workflows, asynchronous intervals, score tracking, and LocalStorage.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "The final result is a multi-page platform containing a homepage, categorized game library, and three standalone game modes with persistent leaderboard features and interactive gameplay interfaces.",
  },
];

const achievements = [
  "Engineered gameplay mechanics for three interactive web games using vanilla JavaScript event handling.",
  "Implemented persistent score tracking with HTML5 LocalStorage to preserve top-five leaderboard data across sessions.",
  "Designed a responsive mobile-first interface using Tailwind CSS utilities and semantic HTML.",
  "Built robust input validation to prevent invalid entries and duplicate guesses during gameplay.",
  "Managed asynchronous game states using setInterval and setTimeout for timers, countdowns, and interactive feedback.",
  "Structured the application into a maintainable multi-page architecture with reusable styling and categorized game navigation.",
];

const techStack = [
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: SiCss },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "JavaScript", icon: SiJavascript },
];

const methods = [
  "DOM Manipulation",
  "Event Handling",
  "State Management",
  "LocalStorage Persistence",
  "Multi-Page Architecture",
  "Form Validation",
  "Input Constraint Management",
  "Timer and Countdown Logic",
  "Responsive Web Design",
];

const projectDetails = [
  { label: "Role", value: "Frontend Developer" },
  { label: "Type", value: "Web Game Platform" },
  { label: "Created", value: createdMonth },
  { label: "Focus", value: "Game Logic" },
];

export default function RevoFunPage() {
  return <CaseStudy
    name="RevoFun" category="Web Game Platform"
    description={<>A responsive web-based gaming platform featuring three
                  playable micro-games: Number Guessing, Rock Paper Scissors,
                  and Speed Clicker.</>}
    details={projectDetails} links={[{ href: "https://revou-fsse-oct25.github.io/milestone-2-valentinojuan79/index.html", label: "Live Demo" }, { href: "https://github.com/Revou-FSSE-Oct25/milestone-2-valentinojuan79", label: "GitHub Repository" }]}
    hero={screenshots[0]} screenshots={screenshots} summary={summary}
    scope={[{ title: "Game implementation", items: achievements }]} stacks={[{ title: "Tech stack", items: techStack }]} methods={methods}
    next={{ name: "Pola", href: "/projects/pola" }}
  />;
}
