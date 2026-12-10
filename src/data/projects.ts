export type ProjectCategory = "Full-Stack" | "Frontend" | "Backend";

export type ExhibitionProject = {
  id: string;
  slug: string;
  name: string;
  fullTitle: string;
  context: string;
  role: string;
  descriptor: string;
  year: string;
  period: string;
  category: ProjectCategory;
  description: string;
  image: string;
  alt: string;
  cardBg: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  tagBg: string;
  tagBorder: string;
  borderColor: string;
  isLightCard: boolean;
  stackLabel: string;
  fullTech: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export const EXHIBITION_PROJECTS: ExhibitionProject[] = [
  {
    id: "01",
    slug: "pola",
    name: "Pola",
    fullTitle: "Pola",
    context: "Installable PWA · 6 Daily Logic Puzzles",
    role: "Full-Stack Developer",
    descriptor: "Six daily logic puzzles with procedural solvers & leaderboards.",
    year: "2026",
    period: "November 2026",
    category: "Full-Stack",
    description:
      "An installable mobile-first PWA offering 6 daily deterministic logic puzzles (Queens, Tango, Zip, Mini Sudoku, Patches, and Fold), Canvas 2D share cards, and Supabase global leaderboards.",
    image: "/projects/pola/pola-og.png",
    alt: "Pola daily logic puzzles PWA showcase featuring six games",
    cardBg: "#12161F",
    textColor: "#F4F1EA",
    mutedColor: "#98A4B8",
    accentColor: "#56C2D6",
    tagBg: "rgba(86, 194, 214, 0.09)",
    tagBorder: "rgba(86, 194, 214, 0.26)",
    borderColor: "rgba(244, 241, 234, 0.12)",
    isLightCard: false,
    stackLabel: "NEXT.JS / TYPESCRIPT / FRAMER MOTION / SUPABASE",
    fullTech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Supabase",
      "PostgreSQL",
      "HTML5 Canvas 2D",
    ],
    liveUrl: "https://playpola.vercel.app",
    repoUrl: "https://github.com/valentinojuan79/pola-game",
  },
  {
    id: "02",
    slug: "mamabear",
    name: "MamaBear",
    fullTitle: "MamaBear",
    context: "RevoU × MamaBear Virtual Internship",
    role: "Frontend Developer",
    descriptor: "Chat-assisted storefront, checkout & store administration.",
    year: "2026",
    period: "August–October 2026",
    category: "Frontend",
    description:
      "Completed RevoU × MamaBear team e-commerce storefront with chat-assisted product discovery, customer checkout flows, PDF invoices, and store administration.",
    image: "/projects/mamabear/mamabear-products.png",
    alt: "MamaBear storefront product highlights",
    cardBg: "#F5EFE9",
    textColor: "#23191B",
    mutedColor: "#6B545A",
    accentColor: "#B4476B",
    tagBg: "rgba(180, 71, 107, 0.07)",
    tagBorder: "rgba(180, 71, 107, 0.24)",
    borderColor: "rgba(35, 25, 27, 0.13)",
    isLightCard: true,
    stackLabel: "NEXT.JS / TYPESCRIPT / TAILWIND / NESTJS",
    fullTech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "NestJS",
      "PostgreSQL",
    ],
    liveUrl: "https://mamabear-frontend-theta.vercel.app/",
    repoUrl: "https://github.com/HaritsGH/mamabear-frontend",
  },
  {
    id: "03",
    slug: "prd-implementation",
    name: "Shark",
    fullTitle: "Product Requirement Document Implementation",
    context: "RevoU Capstone — 10-Dev Squad",
    role: "Frontend Engineer",
    descriptor: "Product review & rating system shipped from PRD.",
    year: "2026",
    period: "August 2026",
    category: "Frontend",
    description:
      "A 10-person RevoU bootcamp capstone translating a Product Requirement Document into a Product Review & Rating System inside an Nx monorepo.",
    image: "/projects/prd-implementation/prd-2.png",
    alt: "SHARK product detail page with overall rating and reviews",
    cardBg: "#111C1A",
    textColor: "#F1F4F2",
    mutedColor: "#97ABA4",
    accentColor: "#6BB89A",
    tagBg: "rgba(107, 184, 154, 0.09)",
    tagBorder: "rgba(107, 184, 154, 0.26)",
    borderColor: "rgba(241, 244, 242, 0.12)",
    isLightCard: false,
    stackLabel: "NEXT.JS / TYPESCRIPT / NESTJS / POSTGRESQL",
    fullTech: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Nx"],
    liveUrl: "https://shark-prd-implementation.vercel.app",
    repoUrl: "https://github.com/khankhanfauzan/shark-prd-implementation",
  },
  {
    id: "04",
    slug: "solvio",
    name: "Solvio",
    fullTitle: "Solvio",
    context: "Full-Stack Home Service Platform",
    role: "Full-Stack Developer",
    descriptor: "Booking platform, role-based dashboards & payment flow.",
    year: "2026",
    period: "March 2026",
    category: "Full-Stack",
    description:
      "A full-stack home service platform connecting customers, technicians, and administrators through booking workflows, multi-role dashboards, and payment integration.",
    image: "/home/solvio.webp",
    alt: "Solvio home service booking platform",
    cardBg: "#EFEAE1",
    textColor: "#1A1714",
    mutedColor: "#5E564C",
    accentColor: "#A65732",
    tagBg: "rgba(166, 87, 50, 0.08)",
    tagBorder: "rgba(166, 87, 50, 0.25)",
    borderColor: "rgba(26, 23, 20, 0.14)",
    isLightCard: true,
    stackLabel: "NEXT.JS / TYPESCRIPT / NESTJS / POSTGRESQL",
    fullTech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Midtrans",
    ],
    liveUrl: "https://crack-fe-valentinojuan79.vercel.app/",
    repoUrl: "https://github.com/Revou-FSSE-Oct25/crack-fe-valentinojuan79",
  },
  {
    id: "05",
    slug: "revobank",
    name: "RevoBank",
    fullTitle: "RevoBank",
    context: "Backend Banking API",
    role: "Backend Developer",
    descriptor: "Banking REST API for accounts & atomic transfers.",
    year: "2026",
    period: "February 2026",
    category: "Backend",
    description:
      "A modular banking REST API handling JWT authentication, account lifecycle operations, deposits, withdrawals, atomic transfers, and Swagger documentation.",
    image: "/projects/revobank/revobank.png",
    alt: "RevoBank Swagger banking API documentation",
    cardBg: "#101815",
    textColor: "#EEF3F0",
    mutedColor: "#8FA89C",
    accentColor: "#49BE87",
    tagBg: "rgba(73, 190, 135, 0.09)",
    tagBorder: "rgba(73, 190, 135, 0.26)",
    borderColor: "rgba(238, 243, 240, 0.12)",
    isLightCard: false,
    stackLabel: "NESTJS / TYPESCRIPT / PRISMA / POSTGRESQL",
    fullTech: ["NestJS", "TypeScript", "Prisma", "PostgreSQL", "Swagger"],
    liveUrl:
      "https://milestone-4-valentinojuan79-1-production.up.railway.app/docs",
    repoUrl: "https://github.com/Revou-FSSE-Oct25/milestone-4-valentinojuan79-1",
  },
  {
    id: "06",
    slug: "revoshop",
    name: "RevoShop",
    fullTitle: "RevoShop",
    context: "E-Commerce Platform",
    role: "Frontend Developer",
    descriptor: "Storefront with auth, persistent cart & admin CRUD.",
    year: "2026",
    period: "January 2026",
    category: "Frontend",
    description:
      "A responsive e-commerce application with middleware authentication, role-based route protection, persistent Zustand cart state, and admin product controls.",
    image: "/home/revoshop.webp",
    alt: "RevoShop e-commerce storefront homepage",
    cardBg: "#F2ECE6",
    textColor: "#15161A",
    mutedColor: "#595962",
    accentColor: "#C64A1E",
    tagBg: "rgba(198, 74, 30, 0.07)",
    tagBorder: "rgba(198, 74, 30, 0.24)",
    borderColor: "rgba(21, 22, 26, 0.13)",
    isLightCard: true,
    stackLabel: "NEXT.JS / TYPESCRIPT / TAILWIND / ZUSTAND",
    fullTech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Jest",
    ],
    liveUrl: "https://milestone-3-valentinojuan.vercel.app/",
    repoUrl: "https://github.com/Revou-FSSE-Oct25/milestone-3-valentinojuan79",
  },
  {
    id: "07",
    slug: "revofun",
    name: "RevoFun",
    fullTitle: "RevoFun",
    context: "Web Game Platform",
    role: "Frontend Developer",
    descriptor: "Three browser micro-games & persistent leaderboards.",
    year: "2025",
    period: "December 2025",
    category: "Frontend",
    description:
      "A responsive multi-page web gaming studio featuring Number Guessing, Rock Paper Scissors, and Speed Clicker with persistent LocalStorage leaderboards.",
    image: "/projects/revofun/revofun.webp",
    alt: "RevoFun web game studio homepage",
    cardBg: "#141926",
    textColor: "#F3F2EE",
    mutedColor: "#9BA4BA",
    accentColor: "#E5953B",
    tagBg: "rgba(229, 149, 59, 0.09)",
    tagBorder: "rgba(229, 149, 59, 0.26)",
    borderColor: "rgba(243, 242, 238, 0.12)",
    isLightCard: false,
    stackLabel: "HTML5 / JAVASCRIPT / TAILWIND CSS",
    fullTech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    liveUrl:
      "https://revou-fsse-oct25.github.io/milestone-2-valentinojuan79/index.html",
    repoUrl: "https://github.com/Revou-FSSE-Oct25/milestone-2-valentinojuan79",
  },
];

export const TOOLKIT_PILLS = [
  { name: "JavaScript", x: 4, y: 16, rotate: -4, accent: false },
  { name: "TypeScript", x: 24, y: 10, rotate: 3, accent: true },
  { name: "React", x: 47, y: 18, rotate: -2, accent: false },
  { name: "Next.js", x: 66, y: 12, rotate: 4, accent: false },
  { name: "Tailwind CSS", x: 10, y: 54, rotate: 2, accent: false },
  { name: "Node.js", x: 35, y: 58, rotate: -3, accent: false },
  { name: "Express.js", x: 54, y: 50, rotate: 3, accent: false },
  { name: "PostgreSQL", x: 73, y: 56, rotate: -2, accent: false },
  { name: "Supabase", x: 26, y: 34, rotate: 1, accent: false },
];

export const PROFILE = {
  name: "Valentino Juan",
  role: "Full-Stack Software Engineer",
  location: "Yogyakarta, ID",
  locationFull: "Yogyakarta, Indonesia",
  status: "AVAILABLE FOR WORK",
  email: "valentinojuan46@gmail.com",
  github: "https://github.com/valentinojuan79",
  linkedin: "https://www.linkedin.com/in/valentinojuan/",
  whatsapp:
    "https://wa.me/6285157443845?text=Hi%20Juan,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.",
  cvPath: "/cv/Valentino-Juan-CV.pdf",
};
