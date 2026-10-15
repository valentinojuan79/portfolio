import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, Gamepad2, Landmark, ShoppingBag, Wrench } from "lucide-react";
import { SiJavascript, SiNestjs, SiHtml5, SiNextdotjs, SiPostgresql, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";

const projects = [
  {
    title: "MamaBear",
    slug: "mamabear",
    type: "RevoU × MamaBear — Virtual Internship",
    created: "August–October 2026",
    sortDate: "2026-10",
    description: "A completed RevoU × MamaBear team project with chat-assisted product discovery, customer shopping flows, and store administration. My role focused on frontend development.",
    image: "/projects/mamabear/mamabear-products.png",
    icon: ShoppingBag,
    tech: [{ name: "Next.js", icon: SiNextdotjs, iconClassName: "text-black dark:text-white" }, { name: "React", icon: SiReact }, { name: "TypeScript", icon: SiTypescript }, { name: "Tailwind CSS", icon: SiTailwindcss }, { name: "NestJS", icon: SiNestjs }, { name: "PostgreSQL", icon: SiPostgresql }],
  },
  {
    title: "Product Requirement Document Implementation",
    slug: "prd-implementation",
    type: "RevoU Capstone — Review & Rating System",
    created: "August 2026",
    sortDate: "2026-08",
    description:
      "A RevoU Software Engineering Bootcamp capstone: a 10-person squad turning a Product Requirement Document into a working Product Review & Rating System, with my role focused on reviewing the UI/UX from a real user's perspective and fixing frontend bugs.",
    image: "/projects/prd-implementation/prd-1.png",
    icon: FileText,
    tech: [
      {
        name: "Next.js",
        icon: SiNextdotjs,
        iconClassName: "text-black dark:text-white",
      },
      {
        name: "React",
        icon: SiReact,
        iconClassName: "text-[#61DAFB] dark:text-white",
      },
      {
        name: "NestJS",
        icon: SiNestjs,
        iconClassName: "text-[#E0234E] dark:text-white",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        iconClassName: "text-[#4169E1] dark:text-white",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        iconClassName: "text-[#3178C6] dark:text-white",
      },
    ],
  },
  {
    title: "Solvio",
    slug: "solvio",
    type: "Full-Stack Home Service App",
    created: "March 2026",
    sortDate: "2026-03",
    description:
      "A full-stack home service platform connecting customers, technicians, and administrators through booking workflows, multi-role dashboards, and payment integration.",
    image: "/projects/solvio/solvio.png",
    icon: Wrench,
    tech: [
      {
        name: "Next.js",
        icon: SiNextdotjs,
        iconClassName: "text-black dark:text-white",
      },
      {
        name: "NestJS",
        icon: SiNestjs,
        iconClassName: "text-[#E0234E] dark:text-white",
      },
      {
        name: "React",
        icon: SiReact,
        iconClassName: "text-[#61DAFB] dark:text-white",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        iconClassName: "text-[#06B6D4] dark:text-white",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        iconClassName: "text-[#4169E1] dark:text-white",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        iconClassName: "text-[#3178C6] dark:text-white",
      },
    ],
  },
  {
    title: "RevoBank",
    slug: "revobank",
    type: "Backend Banking API",
    created: "February 2026",
    sortDate: "2026-02",
    description:
      "A banking REST API built to handle authentication, account management, deposits, withdrawals, transfers, database transactions, and API documentation.",
    image: "/projects/revobank/revobank.png",
    icon: Landmark,
    tech: [
      {
        name: "NestJS",
        icon: SiNestjs,
        iconClassName: "text-[#E0234E] dark:text-white",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        iconClassName: "text-[#3178C6] dark:text-white",
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        iconClassName: "text-[#4169E1] dark:text-white",
      },
    ],
  },
  {
    title: "RevoShop",
    slug: "revoshop",
    type: "E-Commerce Platform",
    created: "January 2026",
    sortDate: "2026-01",
    description:
      "A responsive e-commerce application featuring authentication, product discovery, persistent cart state, checkout workflows, and administrative product controls.",
    image: "/projects/revoshop/revoshop.png",
    icon: ShoppingBag,
    tech: [
      {
        name: "Next.js",
        icon: SiNextdotjs,
        iconClassName: "text-black dark:text-white",
      },
      {
        name: "React",
        icon: SiReact,
        iconClassName: "text-[#61DAFB] dark:text-white",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        iconClassName: "text-[#3178C6] dark:text-white",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        iconClassName: "text-[#06B6D4] dark:text-white",
      },
    ],
  },
  {
    title: "RevoFun",
    slug: "revofun",
    type: "Simple Web Game",
    created: "December 2025",
    sortDate: "2025-12",
    description:
      "A responsive web-based gaming platform featuring Number Guessing, Rock Paper Scissors, and Speed Clicker with persistent leaderboard data.",
    image: "/projects/revofun/revofun.webp",
    icon: Gamepad2,
    tech: [
      {
        name: "HTML5",
        icon: SiHtml5,
        iconClassName: "text-[#E34F26] dark:text-white",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        iconClassName: "text-[#F7DF1E] dark:text-white",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        iconClassName: "text-[#06B6D4] dark:text-white",
      },
    ],
  },
];

export default function ProjectsPage() {
  const selected = [...projects].sort((a, b) => b.sortDate.localeCompare(a.sortDate));

  return (
    <main id="main-content" className="projects-page">
      <header className="page-heading">
        <div className="studio-wrap">
          <p className="page-kicker">A collection of things I’ve built</p>
          <div className="page-heading-grid">
            <h1>Selected work<span>.</span></h1>
            <p>Projects built through learning, practice, and real execution. From full-stack applications to frontend interfaces and backend systems.</p>
          </div>
        </div>
      </header>

      <div className="studio-wrap projects-collection">
        {selected.map((project, index) => (
          <article key={project.slug} className="collection-project" aria-labelledby={project.slug + "-title"}>
            <div className="collection-project-top">
              <span>{String(index + 1).padStart(2, "0")} / {project.type}</span>
              <span>{project.created}</span>
            </div>
            <Link href={"/projects/" + project.slug} className="collection-image" aria-label={"Explore " + project.title}>
              <Image src={project.image} alt={project.title + " project screenshot"} width={1920} height={1080} priority={index === 0} sizes="(max-width: 700px) 90vw, 50vw" />
              <span aria-hidden="true"><ArrowUpRight size={26} /></span>
            </Link>
            <div className="collection-project-copy">
              <h2 id={project.slug + "-title"}><Link href={"/projects/" + project.slug}>{project.title}</Link></h2>
              <p>{project.description}</p>
              <p className="collection-tech">{project.tech.map(tech => tech.name).join(" / ")}</p>
              <Link href={"/projects/" + project.slug} className="studio-link">View case study<ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </div>

      <section className="page-invitation">
        <div className="studio-wrap">
          <p>Have a role or a project in mind?</p>
          <Link href="/contact">Let’s talk<ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
