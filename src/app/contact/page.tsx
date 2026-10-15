"use client";

import emailjs from "@emailjs/browser";

import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const contacts = [
  {
    label: "Email",
    value: "valentinojuan46@gmail.com",
    href: "mailto:valentinojuan46@gmail.com",
    icon: Mail,
  },
  {
    label: "Location",
    value: "Yogyakarta, Indonesia",
    href: "#",
    icon: MapPin,
  },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: "https://wa.me/6285157443845?text=Hi%20Juan,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.",
    icon: MessageCircle,
  },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/valentinojuan79",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/valentinojuan/",
    icon: FaLinkedinIn,
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }

    try {
      setLoading(true);
      setStatus("idle");

      await emailjs.send(
        "service_vjuan",
        "template_vjuan",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "5y1BjKUva0sGPoOux"
      );

      setStatus("success");
      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="contact-page">
      <header className="page-heading"><div className="studio-wrap"><p className="page-kicker">An open conversation</p><div className="page-heading-grid"><h1>Let’s talk<span>.</span></h1><p>I’m open to junior software engineering roles, collaboration opportunities, and meaningful web development projects.</p></div></div></header>
      <div className="studio-wrap"><a className="contact-email" href="mailto:valentinojuan46@gmail.com"><span>valentinojuan46@gmail.com</span><ArrowUpRight aria-hidden="true"/></a><div className="contact-layout"><aside className="contact-directory"><p className="page-kicker">Find me here</p>{contacts.map(contact=><div className="contact-directory-item" key={contact.label}><p>{contact.label}</p>{contact.href === "#" ? <span>{contact.value}</span> : <a href={contact.href} target={contact.href.startsWith("http") ? "_blank" : undefined} rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}>{contact.value}<ArrowUpRight size={16} aria-hidden="true"/></a>}</div>)}<div className="contact-socials">{socials.map(social=><a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="studio-link">{social.label}<ArrowUpRight size={17} aria-hidden="true"/></a>)}</div><p className="contact-note">Based in Yogyakarta, Indonesia.<br />Open to junior roles and collaborations.</p></aside><section className="contact-form-section" aria-labelledby="message-title"><p className="page-kicker">Or write directly</p><h2 id="message-title">Send a message</h2><p>Tell me about your project or opportunity.</p><div aria-live="polite">{status === "success" && <p className="form-feedback form-success" role="status">Message sent successfully. I’ll get back to you soon.</p>}{status === "error" && <p className="form-feedback form-error" role="alert">Please fill all fields correctly, or try again later.</p>}</div><form onSubmit={sendEmail} className="contact-form" aria-busy={loading}><div className="contact-form-row"><div><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={event=>setForm({...form,name:event.target.value})} placeholder="Your name"/></div><div><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={event=>setForm({...form,email:event.target.value})} placeholder="your@email.com"/></div></div><div><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={6} required value={form.message} onChange={event=>setForm({...form,message:event.target.value})} placeholder="What do you have in mind?"/></div><button type="submit" disabled={loading}>{loading ? "Sending…" : "Send message"}<ArrowUpRight size={20} aria-hidden="true"/></button></form></section></div></div>
    </main>
  );
}
