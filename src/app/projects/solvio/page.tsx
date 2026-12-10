import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "Solvio",
  description:
    "Full-stack home service booking platform with customer, technician, and admin dashboards plus Midtrans payment integration.",
  alternates: {
    canonical: "/projects/solvio",
  },
  openGraph: {
    title: "Solvio — Valentino Juan",
    description:
      "Full-stack home service booking platform with customer, technician, and admin dashboards plus Midtrans payment integration.",
    url: "/projects/solvio",
  },
};

import { SiNestjs, SiNextdotjs, SiPostman, SiPostgresql, SiPrisma, SiReact, SiSwagger, SiTailwindcss, SiTypescript } from "react-icons/si";
import { CheckCircle2, CreditCard, Layers, Target, Wrench } from "lucide-react";

const screenshots = [
  {
    src: "/projects/solvio/solvio.png",
    alt: "Solvio landing page",
    title: "Landing Page",
  },
  {
    src: "/projects/solvio/solvio-register.png",
    alt: "Solvio account registration page",
    title: "User Registration",
  },
  {
    src: "/projects/solvio/solvio-serv.png",
    alt: "Solvio home service catalog",
    title: "Service Catalog",
  },
  {
    src: "/projects/solvio/solvio-admin.png",
    alt: "Solvio administrator dashboard",
    title: "Admin Dashboard",
  },
  {
    src: "/projects/solvio/solvio-cust.png",
    alt: "Solvio customer dashboard",
    title: "Customer Dashboard",
  },
  {
    src: "/projects/solvio/solvio-tech.png",
    alt: "Solvio technician dashboard",
    title: "Technician Dashboard",
  },
];

const summary = [
  {
    title: "Context",
    icon: Wrench,
    text: "Solvio is a dedicated home service booking web application designed to bridge residential customers with verified local technicians. It serves as a centralized platform to reduce ambiguous pricing, unverified professionals, and fragmented coordination in the Indonesian home maintenance industry.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "The project aims to provide a reliable, efficient, and transparent marketplace ecosystem. It empowers customers with instant booking and tracking, provides technicians with structured tasks, and equips administrators with comprehensive workflow supervision.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "The application was built using Next.js, React, TypeScript, NestJS, Prisma, PostgreSQL, and Midtrans integration. Customer, technician, and administrator journeys were established alongside secure routing, authentication orchestration, dynamic filtering, payment handling, and backend API services.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "The final deliverable is a full-stack home service platform with responsive frontend dashboards, production-ready backend APIs, multi-role access control, checkout workflows, Swagger documentation, database seeding, and deployed production environments.",
  },
];

const frontendAchievements = [
  "Engineered a middleware authentication proxy system using Next.js tokens to dynamically govern multi-role permissions across customer, technician, and admin accounts.",
  "Implemented a transactional checkout flow incorporating Midtrans Snap payment infrastructure to support secure payment operations.",
  "Architected a modular global theme and layout system using utility-first styling for consistent component performance and visual fluidity.",
  "Formulated centralized backend API client connections using asynchronous handlers to safely process data exchanges across dynamic dashboards.",
];

const backendAchievements = [
  "Engineered role-based Passport-JWT security access rules restricting data exposure across three platform groups.",
  "Integrated Midtrans sandbox payment gateway webhooks to ensure synchronous order status updates across application states.",
  "Implemented five-stage status workflow handlers validating booking transitions from initial pending to final completion.",
  "Created automated PostgreSQL database seeding files for core category variants and structural system models.",
];

/*
  Ubah bagian ini jika bulan pengerjaan project berbeda.

  Contoh:
  "February 2026"
  "Feb – Mar 2026"
*/
const createdMonth = "March 2026";

const projectDetails = [
  { label: "Role", value: "Full-Stack Developer" },
  { label: "Type", value: "Home Service App" },
  { label: "Created", value: createdMonth },
  { label: "Focus", value: "Multi-Role System" },
];

const techStack = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Postman", icon: SiPostman },
  { name: "NestJS", icon: SiNestjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Prisma", icon: SiPrisma },
  { name: "Midtrans", icon: CreditCard },
  { name: "Swagger", icon: SiSwagger },
];

const methods = [
  "Multi-Role Authentication",
  "Role-Based Access Control",
  "Protected Routes",
  "Middleware Proxying",
  "JWT Authentication",
  "Context-Driven State Management",
  "Payment Gateway Integration",
  "Centralized HTTP Client",
  "REST API Architecture",
  "Global DTO Validation",
  "Database Migration",
  "Relational Data Modeling",
  "Webhook Verification",
  "Database Seeding",
];

export default function SolvioPage() {
  return <CaseStudy
    name="Solvio" category="Full-Stack Home Service App"
    description={<>A full-stack home service booking platform connecting
                  customers, technicians, and administrators through secure
                  multi-role dashboards, booking workflows, payment
                  integration, and backend service orchestration.</>}
    details={projectDetails} links={[{ href: "https://crack-fe-valentinojuan79.vercel.app/", label: "Live Demo" }, { href: "https://github.com/Revou-FSSE-Oct25/crack-fe-valentinojuan79", label: "GitHub Repository" }]}
    hero={{ src: "/projects/solvio/solvio.png", alt: "Solvio landing page", title: "Solvio / Home service platform" }} screenshots={screenshots} summary={summary}
    scope={[{ title: "Frontend scope", items: frontendAchievements }, { title: "Backend scope", items: backendAchievements }]} stacks={[{ title: "Tech stack", items: techStack }]} methods={methods}
    next={{ name: "RevoBank", href: "/projects/revobank" }}
  />;
}
