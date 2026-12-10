import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "RevoShop",
  description:
    "Responsive Next.js e-commerce storefront with middleware auth, role-based route protection, persistent Zustand cart state, and admin CRUD.",
  alternates: {
    canonical: "/projects/revoshop",
  },
  openGraph: {
    title: "RevoShop — Valentino Juan",
    description:
      "Responsive Next.js e-commerce storefront with middleware auth, role-based route protection, persistent Zustand cart state, and admin CRUD.",
    url: "/projects/revoshop",
  },
};

import { SiJest, SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";

import { CheckCircle2, Layers, ShoppingBag, Target } from "lucide-react";

const screenshots = [
  {
    src: "/projects/revoshop/revoshop.png",
    alt: "RevoShop homepage screenshot",
    title: "Homepage",
  },
  {
    src: "/projects/revoshop/revoshop-login.png",
    alt: "RevoShop login page screenshot",
    title: "Authentication",
  },
  {
    src: "/projects/revoshop/revoshop-products.png",
    alt: "RevoShop product catalog screenshot",
    title: "Product Catalog",
  },
  {
    src: "/projects/revoshop/revoshop-cart.png",
    alt: "RevoShop shopping cart screenshot",
    title: "Shopping Cart",
  },
  {
    src: "/projects/revoshop/revoshop-checkout.png",
    alt: "RevoShop checkout page screenshot",
    title: "Checkout",
  },
  {
    src: "/projects/revoshop/revoshop-admin.png",
    alt: "RevoShop admin dashboard screenshot",
    title: "Admin Dashboard",
  },
];

/*
  Ubah kalau bulan pengerjaannya berbeda.
  Contoh:
  "January 2026"
  "Jan – Feb 2026"
*/
const createdMonth = "January 2026";

const summary = [
  {
    title: "Context",
    icon: ShoppingBag,
    text: "RevoShop is a modern e-commerce web platform developed as a milestone project for the RevoU Software Engineering Bootcamp. The application provides customers with a responsive shopping experience while supporting administrative product management through role-based access.",
  },
  {
    title: "Goals",
    icon: Target,
    text: "The project aimed to build a functional e-commerce client with authentication, product discovery, cart and checkout workflows, persistent application state, protected administrative routes, and integration with an external REST API.",
  },
  {
    title: "Process",
    icon: Layers,
    text: "The application was developed using Next.js, React, TypeScript, Tailwind CSS, and Zustand. Middleware and token-based authorization were used to protect restricted routes, while reusable components and centralized state supported consistent shopping workflows.",
  },
  {
    title: "Output",
    icon: CheckCircle2,
    text: "The final result is a responsive multi-role e-commerce application featuring authentication, product browsing and filtering, persistent cart management, checkout workflows, administrative product controls, and automated unit testing.",
  },
];

const achievements = [
  "Developed a responsive e-commerce application using Next.js, React, TypeScript, and Tailwind CSS.",
  "Integrated an external REST API to support product retrieval, filtering, creation, updating, and deletion.",
  "Implemented authentication and role-based route protection for customer and administrative workflows.",
  "Managed persistent cart and checkout state with Zustand to preserve shopping selections across page navigation and browser reloads.",
  "Built reusable product, navigation, form, and shopping components to maintain a consistent interface across the application.",
  "Created automated unit tests with Jest and React Testing Library to validate essential shopping behavior and user interactions.",
];

const techStack = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Jest", icon: SiJest },
];

const textOnlyStack = ["Zustand"];

const methods = [
  "REST API Integration",
  "Authentication",
  "Role-Based Access Control",
  "Protected Routes",
  "Middleware",
  "Global State Management",
  "Persistent Cart State",
  "Product CRUD",
  "Form Validation",
  "Unit Testing",
  "Mobile-First Design",
];

const projectDetails = [
  { label: "Role", value: "Frontend Developer" },
  { label: "Type", value: "E-Commerce Platform" },
  { label: "Created", value: createdMonth },
  { label: "Focus", value: "Auth & State" },
];

export default function RevoShopPage() {
  return <CaseStudy
    name="RevoShop" category="E-Commerce Platform"
    description={<>A responsive e-commerce web application featuring
                  authentication, product discovery, persistent cart
                  management, checkout workflows, and administrative product
                  controls.</>}
    details={projectDetails} links={[{ href: "https://milestone-3-valentinojuan.vercel.app/", label: "Live Demo" }, { href: "https://github.com/Revou-FSSE-Oct25/milestone-3-valentinojuan79", label: "GitHub Repository" }]}
    hero={screenshots[0]} screenshots={screenshots} summary={summary}
    scope={[{ title: "Frontend implementation", items: achievements }]} stacks={[{ title: "Tech stack", items: [...techStack, ...textOnlyStack.map(name => ({ name }))] }]} methods={methods}
    next={{ name: "RevoFun", href: "/projects/revofun" }}
  />;
}
