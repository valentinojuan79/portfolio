import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import ImagePreview, { type PreviewImage } from "./ImagePreview";

type StackItem = { name: string };
type Story = { title: string; text: string };
type Person = { name: string; role: string; isMe?: boolean };
type CaseStudyProps = {
  name: string;
  category: string;
  description: ReactNode;
  details: { label: string; value: string }[];
  links: { href: string; label: string }[];
  hero: PreviewImage;
  screenshots: PreviewImage[];
  summary: Story[];
  scope: { title: string; items: string[] }[];
  stacks: { title: string; items: StackItem[] }[];
  methods: string[];
  tooling?: string[];
  problems?: Story[];
  squad?: { backend: Person[]; frontend: Person[] };
  next: { name: string; href: string };
};

export default function CaseStudy(props: CaseStudyProps) {
  return (
    <main id="main-content" className="case-page">
      <header className="case-intro"><div className="studio-wrap"><Link href="/projects" className="case-back"><ArrowLeft size={16} aria-hidden="true"/>Back to projects</Link><p className="page-kicker">{props.category}</p><div className="case-heading"><h1 className={props.name.length > 24 ? "case-long-title" : undefined}>{props.name}</h1><div><p className="case-lede">{props.description}</p><div className="case-external-links">{props.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="studio-link">{link.label}<ArrowUpRight size={17} aria-hidden="true"/></a>)}</div></div></div><dl className="case-details">{props.details.map(detail => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}</dl></div></header>
      <div className="studio-wrap case-content"><div className="case-cover"><ImagePreview image={props.hero} priority sizes="90vw" /></div>
        <section aria-label="Project story" className="case-story">{props.summary.map((story,index) => <article className="case-story-row" key={story.title}><div className="case-story-label"><span>0{index+1}</span><h2>{story.title}</h2></div><p className="case-story-text">{story.text}</p>{props.screenshots[index] && <ImagePreview image={props.screenshots[index]} className="case-story-image" sizes="(max-width: 700px) 90vw, 40vw" />}</article>)}</section>
        {props.problems && <section className="case-section"><div className="case-section-title"><span>The brief</span><h2>The problem to solve</h2></div><div className="case-problems">{props.problems.map(problem => <article key={problem.title}><h3>{problem.title}</h3><p>{problem.text}</p></article>)}</div></section>}
        <section className="case-section"><div className="case-section-title"><span>The implementation</span><h2>Scope of work</h2></div><div className="case-scope">{props.scope.map(scope => <div key={scope.title}><h3>{scope.title}</h3><ul>{scope.items.map((item,index) => <li key={item}><span>{String(index+1).padStart(2,"0")}</span><p>{item}</p></li>)}</ul></div>)}</div></section>
        <section className="case-section case-technical"><div className="case-section-title"><span>Under the surface</span><h2>Tools &amp; methods</h2></div><div className="case-stack-groups">{props.stacks.map(stack => <div key={stack.title}><h3>{stack.title}</h3><p>{stack.items.map(item=>item.name).join(" / ")}</p></div>)}{props.tooling && <div><h3>Tooling &amp; deployment</h3><p>{props.tooling.join(" / ")}</p></div>}<div className="case-methods"><h3>Methods</h3><p>{props.methods.join(" / ")}</p></div></div></section>
        {props.squad && <section className="case-section"><div className="case-section-title"><span>SHARK TANK / 10 developers</span><h2>Meet the squad</h2></div><div className="case-squad">{([['Backend — 5',props.squad.backend],['Frontend — 5',props.squad.frontend]] as const).map(([title,people])=><div key={title}><h3>{title}</h3>{people.map(person=><div className={`case-person ${person.isMe ? 'case-person-me' : ''}`} key={person.name}><p>{person.name}{person.isMe && <span> (me)</span>}</p><span>{person.role}</span></div>)}</div>)}</div></section>}
        {props.screenshots.length > 4 && <section className="case-section"><div className="case-section-title"><span>A closer look</span><h2>More from the project</h2></div><div className="case-more-images">{props.screenshots.slice(4).map(image=><ImagePreview key={image.src} image={image} sizes="(max-width: 700px) 90vw, 45vw" />)}</div></section>}
      </div>
      <nav className="case-next" aria-label="Next project"><div className="studio-wrap"><p>Continue exploring</p><Link href={props.next.href}><span>{props.next.name}</span><ArrowUpRight aria-hidden="true"/></Link><Link href="/projects" className="studio-link">All projects<ArrowLeft size={17} aria-hidden="true"/></Link></div></nav>
    </main>
  );
}
