import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return <footer className="site-footer"><div className="site-footer-inner"><p>Valentino Juan. Yogyakarta, Indonesia. © {new Date().getFullYear()}</p><div><a href="https://github.com/valentinojuan79" target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight size={14} aria-hidden="true" /></a><a href="https://www.linkedin.com/in/valentinojuan/" target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight size={14} aria-hidden="true" /></a><Link href="/contact">Contact<ArrowUpRight size={14} aria-hidden="true" /></Link></div></div></footer>;
}
