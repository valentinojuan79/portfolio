import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "RevoBank",
  description:
    "Modular banking REST API built with NestJS, Prisma, and PostgreSQL for JWT authentication, account lifecycle operations, and atomic transfers.",
  alternates: {
    canonical: "/projects/revobank",
  },
  openGraph: {
    title: "RevoBank — Valentino Juan",
    description:
      "Modular banking REST API built with NestJS, Prisma, and PostgreSQL for JWT authentication, account lifecycle operations, and atomic transfers.",
    url: "/projects/revobank",
  },
};

import { SiPostman, SiNestjs, SiPostgresql, SiPrisma, SiSwagger, SiTypescript } from "react-icons/si";

import { CheckCircle2, Database, Layers, Target } from "lucide-react";

const screenshots = [
  {
    src: "/projects/revobank/revobank-diagram.png",
    alt: "RevoBank database relationship diagram",
    title: "Database Diagram",
  },
  {
    src: "/projects/revobank/revobank-1.png",
    alt: "RevoBank Swagger authentication documentation",
    title: "Authentication Endpoints",
  },
  {
    src: "/projects/revobank/revobank-2.png",
    alt: "RevoBank Swagger account documentation",
    title: "Account Endpoints",
  },
  {
    src: "/projects/revobank/revobank-3.png",
    alt: "RevoBank Swagger transaction documentation",
    title: "Transaction Endpoints",
  },
];

const createdMonth = "February 2026";

const summary = [
  {
    title: "Context",
    icon: Database,
    text: "RevoBank is a banking backend system developed to handle user accounts and core financial operations through a secure REST API. The system protects sensitive information, enforces transaction rules, and maintains data consistency across banking operations.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "The project aimed to build a secure and validated banking API featuring user authentication, account lifecycle management, balance operations, transactional transfers, protected routes, and reliable database processing.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "The backend was structured using NestJS, TypeScript, Prisma, and PostgreSQL. Authentication was implemented with JWT and password hashing, while DTO validation, route guards, database transactions, and automated tests were used to protect application integrity.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "The final result is a deployed banking REST API supporting registration, authentication, account management, deposits, withdrawals, transfers, user profile operations, automated testing, and interactive Swagger documentation.",
  },
];

const achievements = [
  "Developed a modular banking REST API using NestJS, TypeScript, Prisma, and PostgreSQL.",
  "Implemented JWT authentication, password hashing, route guards, DTO validation, and global validation pipes to secure API access and validate requests.",
  "Built account lifecycle services with deposit, withdrawal, and peer-to-peer transfer operations, including balance, ownership, and transaction validation.",
  "Applied Prisma database transactions to ensure atomic balance updates and maintain financial data consistency.",
  "Created unit and end-to-end tests using Jest and Supertest to verify service logic, API behavior, and system reliability.",
];

const techStack = [
  { name: "NestJS", icon: SiNestjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Prisma", icon: SiPrisma },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Postman", icon: SiPostman },
  { name: "Swagger", icon: SiSwagger },
];

const methods = [
  "REST API Design",
  "JWT Authentication",
  "Business Logic Transactions",
  "Password Hashing",
  "Route Guards",
  "DTO Validation",
  "Global Validation Pipe",
  "Database Migration",
  "ACID Transactions",
  "Prisma Transactions",
  "Unit Testing",
  "E2E Testing",
  "API Documentation",
];

const projectDetails = [
  { label: "Role", value: "Backend Developer" },
  { label: "Type", value: "Banking REST API" },
  { label: "Created", value: createdMonth },
  { label: "Focus", value: "Secure Transactions" },
];

export default function RevoBankPage() {
  return <CaseStudy
    name="RevoBank" category="Backend Banking API"
    description={<>A secure banking backend system supporting authentication,
                  account management, deposits, withdrawals, transfers,
                  transactional database operations, and documented REST API
                  endpoints.</>}
    details={projectDetails} links={[{ href: "https://milestone-4-valentinojuan79-1-production.up.railway.app/docs", label: "Live API" }, { href: "https://github.com/Revou-FSSE-Oct25/milestone-4-valentinojuan79-1", label: "GitHub Repository" }]}
    hero={{ src: "/projects/revobank/revobank.png", alt: "RevoBank Swagger API documentation", title: "RevoBank / API documentation" }} screenshots={screenshots} summary={summary}
    scope={[{ title: "Backend implementation", items: achievements }]} stacks={[{ title: "Tech stack", items: techStack }]} methods={methods}
    next={{ name: "RevoShop", href: "/projects/revoshop" }}
  />;
}
