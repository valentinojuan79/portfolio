import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Calendar, Code2, GraduationCap, MapPin } from "lucide-react";
import ImagePreview from "@/components/ImagePreview";
const timeline = [
  {
    year: "Jun 2026 — Present",
    title: "Building Web Projects",
    description:
      "Currently improving my portfolio through real projects using Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Supabase.",
  },
  {
    year: "Oct 2025 — Jun 2026",
    title: "RevoU Full Stack Software Engineering Bootcamp",
    description:
      "Completed a full-stack software engineering learning path with a focus on frontend, backend, database, and deployment workflows.",
  },
];

const facts = [
  { label: "Based in", value: "Yogyakarta, Indonesia", icon: MapPin },
  { label: "Focus", value: "Front End Development", icon: Code2 },
  {
    label: "Education",
    value: "RevoU Full Stack Software Engineering Bootcamp Graduate",
    icon: GraduationCap,
  },
  { label: "Availability", value: "Open to junior roles", icon: Calendar },
];

const certifications = [
  {
    title: "Certificate of Achievement — Full Stack Software Engineering",
    issuer: "RevoU",
    issued: "03 June 2026",
    image: "/about/certificate-revou.webp",
    credentialUrl:
      "https://certificates.revou.tech/?id=FSSE-2026-06-164662945494&name=Valentino%20Juan%20Agushta",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <header className="page-heading"><div className="studio-wrap"><p className="page-kicker">The person behind the work</p><div className="page-heading-grid"><h1>About Juan<span>.</span></h1><p>A non-technical start.<br />A curiosity that stayed.</p></div></div></header>
      <div className="studio-wrap">
        <section className="about-intro" aria-labelledby="about-name"><div className="about-portrait"><Image src="/about/about.png" alt="Valentino Juan" width={600} height={720} priority sizes="(max-width: 700px) 90vw, 35vw"/><p>Yogyakarta, Indonesia / Open to junior roles</p></div><div className="about-story"><p className="page-kicker">Full-Stack Software Engineer</p><h2 id="about-name">Valentino Juan</h2><p className="about-standfirst">From curiosity into code,<br />one project at a time.</p><p>Junior Software Engineer passionate about building responsive interfaces, scalable solutions, and user-focused products.</p><p>I started from a non-technical background, but my curiosity about how digital products are built led me into software engineering.</p><p>Through RevoU Full Stack Software Engineering, I learned to build web applications from interface implementation to backend logic, database integration, and deployment.</p><p>I enjoy the process of transforming ideas into useful products: structuring components, creating responsive layouts, connecting APIs, and keeping the code clean enough to maintain.</p><div className="about-links"><a href="/cv/Valentino-Juan-CV.pdf" download className="studio-link">Download CV<ArrowDown size={18} aria-hidden="true"/></a><Link href="/projects" className="studio-link">Explore my work<ArrowUpRight size={18} aria-hidden="true"/></Link></div></div></section>
        <dl className="about-facts">{facts.map(fact=><div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
        <section className="about-journey" aria-labelledby="journey-title"><div className="section-side-title"><p className="page-kicker">A continuing practice</p><h2 id="journey-title">The journey</h2></div><div className="journey-entries">{timeline.map(item=><article key={item.title}><p className="journey-date">{item.year}</p><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></section>
        <section className="about-credentials" aria-labelledby="credential-title"><div className="section-side-title"><p className="page-kicker">Learning, documented</p><h2 id="credential-title">Credentials</h2></div><div>{certifications.map(certificate=><article key={certificate.title} className="credential-entry"><ImagePreview image={{src:certificate.image,alt:`${certificate.title} from ${certificate.issuer}`,title:certificate.title}} sizes="(max-width: 700px) 90vw, 30vw" caption={false}/><div><p className="page-kicker">{certificate.issuer} / {certificate.issued}</p><h3>{certificate.title}</h3><a href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer" className="studio-link">View credential<ArrowUpRight size={18} aria-hidden="true"/></a></div></article>)}</div></section>
      </div>
      <section className="page-invitation"><div className="studio-wrap"><p>Open to junior software engineering roles.</p><Link href="/contact">Let’s talk<ArrowUpRight aria-hidden="true"/></Link></div></section>
    </main>
  );
}
