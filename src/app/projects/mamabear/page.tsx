import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "MamaBear",
  description:
    "Completed RevoU × MamaBear e-commerce storefront with chat-assisted product discovery, checkout flows, PDF invoices, and store administration.",
  alternates: {
    canonical: "/projects/mamabear",
  },
  openGraph: {
    title: "MamaBear — Valentino Juan",
    description:
      "Completed RevoU × MamaBear e-commerce storefront with chat-assisted product discovery, checkout flows, PDF invoices, and store administration.",
    url: "/projects/mamabear",
  },
};

const screenshots = [
  { src: "/projects/mamabear/mamabear-products.png", alt: "MamaBear team demo showing highlighted products, pricing, and cart controls", title: "MamaBear — product highlights" },
  { src: "/projects/mamabear/mamabear.png", alt: "MamaBear storefront with product search, shopping cart, and promotional carousel", title: "MamaBear — storefront" },
];

const summary = [
  {
    title: "Context",
    text: "MamaBear is an e-commerce platform for pregnancy, birth preparation, breastfeeding, and postpartum care. I worked as a Frontend Developer in the RevoU × MamaBear Virtual Internship, extending an existing Next.js storefront backed by a NestJS REST API. The project was completed between August and October 2026.",
  },
  {
    title: "Goals",
    text: "Improve the existing shopping experience and help customers find products suited to their needs through AI-assisted product discovery. The program also called for bug fixing, application documentation, and deployment, with a clear boundary against medical advice and a requirement to direct medical questions to MamaBear’s WhatsApp team.",
  },
  {
    title: "Process",
    text: "The eight-week program followed four biweekly sprints: codebase onboarding and bug fixing; discovery and the foundation of an AI-powered feature; feature refinement; and documentation and deployment. The frontend uses feature-based modules, shared API services, role-protected routes, and client-side state management to connect customer and admin experiences to the backend.",
  },
  {
    title: "Output",
    text: "The completed team project includes a deployed customer storefront with product browsing and search, chat-assisted recommendations, account management, cart, checkout, payment, order history, and PDF invoices. An administration interface supports catalog, promotions, orders, customers, reports, and store settings, alongside searchable user and developer documentation. My role was frontend development; the backend scope below describes the team's supporting API.",
  },
];

const frontendScope = [
  "Customer storefront with homepage merchandising, category browsing, product filtering, search, and product detail pages.",
  "Chat-assisted product discovery with product recommendation cards.",
  "Registration, email verification, login, password recovery, token refresh, and protected account routes.",
  "Cart and mini-cart state, promo codes, shipping selection, checkout, payment, and order confirmation flows.",
  "Customer profiles, saved addresses, order history, order details, and PDF invoice downloads.",
  "Role-protected administration for products, categories, promotions, orders, customers, reports, settings, and administrator accounts.",
  "Searchable user and developer documentation with Fumadocs, plus Jest and Testing Library test suites.",
];

const backendScope = [
  "NestJS REST API with JWT authentication, refresh tokens, email verification, password recovery, and role guards.",
  "Product catalog, categories, variants, reviews, search, and administration endpoints.",
  "Cart, addresses, shipping-cost calculation, promotions, orders, and invoice endpoints.",
  "Midtrans payment integration and payment notification handling.",
  "AI chat services using OpenRouter, with message classification for medical, store-service, off-topic, and product queries.",
  "PostgreSQL persistence through Prisma, Cloudinary image uploads, and email services.",
  "Reporting, store settings, customer and administrator management, Swagger API documentation, and automated API tests.",
];

const techStack = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Zustand", "NextAuth", "React Hook Form", "Recharts", "Fumadocs",
  "NestJS", "Prisma", "PostgreSQL", "OpenRouter", "Midtrans", "Cloudinary", "Swagger",
].map(name => ({ name }));

const methods = [
  "Biweekly Sprint Development", "Feature-Based Architecture", "REST API Integration", "Generated OpenAPI Types", "Client-Side State Management",
  "Role-Based Access Control", "JWT Authentication & Token Refresh", "Form Validation", "AI-Assisted Product Discovery", "AI Message Classification",
  "Payment Integration", "Relational Data Modeling", "Automated Testing", "User & Developer Documentation",
];

export default function MamaBearPage() {
  return <CaseStudy
    name="MamaBear" category="RevoU × MamaBear / Virtual Internship Program"
    description="A completed e-commerce team project with chat-assisted product discovery, customer shopping flows, and store administration."
    details={[
      { label: "Role", value: "Frontend Developer" },
      { label: "Period", value: "August–October 2026" },
      { label: "Status", value: "Completed" },
      { label: "Program", value: "8 weeks / 4 biweekly sprints" },
    ]}
    links={[
      { href: "https://mamabear-frontend-theta.vercel.app/", label: "Live Demo" },
      { href: "https://github.com/HaritsGH/mamabear-frontend", label: "Frontend Repository" },
      { href: "https://github.com/DodyRokyImmanuelN/mamabear-backend", label: "Backend Repository" },
    ]}
    hero={screenshots[0]} screenshots={screenshots} summary={summary}
    scope={[{ title: "Frontend scope", items: frontendScope }, { title: "Backend scope", items: backendScope }]}
    stacks={[{ title: "Tech stack", items: techStack }]} methods={methods}
    tooling={["Jest", "Testing Library", "Bruno", "Postman", "Vercel (frontend)"]}
    next={{ name: "SHARK", href: "/projects/prd-implementation" }}
  />;
}
