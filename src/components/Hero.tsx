import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiExpress, SiJavascript, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiSupabase, SiTailwindcss, SiTypescript } from "react-icons/si";

const technologies = [
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Supabase", icon: SiSupabase },
];

const selectedProjects = [
  { name: "MamaBear", slug: "mamabear", image: "/projects/mamabear/mamabear-products.png", alt: "MamaBear product highlights in the team demo", description: "RevoU × MamaBear / Frontend Developer", date: "August–October 2026" },
  { name: "Shark", slug: "prd-implementation", image: "/projects/prd-implementation/prd-2.png", alt: "SHARK product review and rating interface", description: "Product Requirement Document Implementation", date: "August 2026" },
  { name: "Solvio", slug: "solvio", image: "/home/solvio.webp", alt: "Solvio home service platform", description: "Booking, role-based dashboards & payments", date: "March 2026" },
  { name: "RevoBank", slug: "revobank", image: "/projects/revobank/revobank.png", alt: "RevoBank banking API documentation", description: "Authentication, accounts & transfers", date: "February 2026" },
  { name: "RevoShop", slug: "revoshop", image: "/home/revoshop.webp", alt: "RevoShop e-commerce homepage", description: "Authentication, cart state & checkout", date: "January 2026" },
  { name: "RevoFun", slug: "revofun", image: "/projects/revofun/revofun.webp", alt: "RevoFun web game platform", description: "Three web games & persistent leaderboards", date: "December 2025" },
];

function ProjectLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="studio-link">{children}<ArrowUpRight size={19} aria-hidden="true" /></Link>;
}

export default function Hero() {
  return (
    <div className="studio">
      <section id="home" className="studio-hero" aria-labelledby="studio-name">
        <div className="studio-wrap">
          <div className="studio-topline"><span>Independent developer</span><span>Yogyakarta, Indonesia</span></div>
          <div className="studio-hero-grid">
            <div className="studio-hero-identity">
              <h1 id="studio-name">Valentino<br /><span>Juan</span><span className="studio-name-dot" aria-hidden="true">.</span></h1>
              <div className="studio-intro"><p>I’m Juan, a full-stack software engineer.<br />I build web interfaces and the systems behind them.</p><a href="#selected-work" className="studio-jump">Discover the work<ArrowDown size={19} aria-hidden="true" /></a></div>
            </div>
            <figure className="studio-hero-project">
              <Link href="/projects/solvio" className="studio-hero-project-image" aria-label="Explore Solvio, a full-stack home service platform"><Image src="/home/solvio.webp" alt="Solvio home service platform landing page" width={1895} height={938} priority sizes="(max-width: 700px) 90vw, 38vw" /></Link>
              <figcaption><div><span>Featured work / 01</span><p>Solvio</p></div><Link href="/projects/solvio" aria-label="View Solvio case study"><ArrowUpRight size={40} strokeWidth={1.5} aria-hidden="true" /></Link></figcaption>
            </figure>
          </div>
          <div className="studio-hero-tech">
            <p>Tech stack</p>
            <ul aria-label="Technologies">{technologies.map(({ name, icon: Icon }) => <li key={name}><Icon size={18} aria-hidden="true" /><span>{name}</span></li>)}</ul>
          </div>
          <div className="studio-hero-footer"><p>Frontend focus. Full-stack perspective.</p><p><span className="studio-status-dot" aria-hidden="true" />Open to junior roles</p><ProjectLink href="/contact">Get in touch</ProjectLink></div>
        </div>
      </section>

      <section id="selected-work" className="studio-work studio-wrap" aria-labelledby="studio-work-title">
        <div className="studio-section-title"><h2 id="studio-work-title">Selected projects<span> / 01—06</span></h2><ProjectLink href="/projects">All projects</ProjectLink></div>
        <div className="studio-archive studio-selected-list" aria-label="Selected projects">
          {selectedProjects.map((project, index) => (
            <Link key={project.slug} href={"/projects/" + project.slug} className="studio-archive-row">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <Image src={project.image} alt={project.alt} width={320} height={180} sizes="(max-width: 700px) 60px, 110px" />
              <div><h3>{project.name}</h3><p>{project.description}</p></div>
              <span className="studio-archive-date">{project.date}</span>
              <ArrowUpRight size={28} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="studio-personal" aria-labelledby="studio-about-title"><div className="studio-wrap studio-personal-grid"><div className="studio-personal-label"><span>The person behind the work</span><figure><Image src="/about/about.png" alt="Valentino Juan" width={300} height={360} sizes="(max-width: 700px) 120px, 180px" /></figure><p>Valentino Juan<br />Yogyakarta, Indonesia</p></div><div><h2 id="studio-about-title">A non-technical start.<br /><em>A curiosity that stayed.</em></h2><p className="studio-body">I came to software engineering through curiosity about how digital products are built. Through RevoU, I learned to connect interfaces, backend logic, databases, and deployment. I’m continuing that work through web projects, with a focus on frontend development.</p><div className="studio-personal-links"><ProjectLink href="/about">More about me</ProjectLink><a href="/cv/Valentino-Juan-CV.pdf" download className="studio-link">Download CV<ArrowDown size={19} aria-hidden="true" /></a></div><details className="studio-record"><summary>Tools &amp; the record<span aria-hidden="true">+</span></summary><p>{technologies.map(technology => technology.name).join(" / ")}</p><ul><li>1+ years building software</li><li>4+ projects shipped end to end</li><li>50+ features designed and built</li></ul></details></div></div></section>

      <section className="studio-contact" aria-labelledby="studio-contact-title"><div className="studio-wrap"><div className="studio-contact-top"><p>Have a role or a project in mind?</p><span>Junior roles / Collaborations / Web projects</span></div><h2 id="studio-contact-title"><Link href="/contact">Let’s talk<ArrowUpRight aria-hidden="true" strokeWidth={1.3} /></Link></h2><div className="studio-contact-bottom"><a href="mailto:valentinojuan46@gmail.com">valentinojuan46@gmail.com</a><div><ProjectLink href="/contact">Send a message</ProjectLink><a href="https://github.com/valentinojuan79" target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight size={16} aria-hidden="true" /></a><a href="https://www.linkedin.com/in/valentinojuan/" target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={16} aria-hidden="true" /></a></div></div></div></section>
    </div>
  );
}
