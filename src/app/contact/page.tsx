"use client";

import emailjs from "@emailjs/browser";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  GiantMagneticCopyButton,
  Magnetic,
  MaskedLine,
  ScrollReveal,
} from "@/components/MotionPrimitives";
import { PROFILE } from "@/data/projects";

const contacts = [
  {
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
  },
  {
    label: "Location",
    value: PROFILE.locationFull,
    href: "#",
  },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: PROFILE.whatsapp,
  },
];

const socials = [
  { label: "GitHub", href: PROFILE.github },
  { label: "LinkedIn", href: PROFILE.linkedin },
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
    <main id="main-content" className="bg-obsidian text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 md:pt-36 lg:px-10 lg:pb-32">
        {/* Header */}
        <header className="flex flex-col items-start justify-between gap-8 border-b border-hairline pb-14 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase">
              <span className="text-vermilion">CONTACT</span>
              <span className="text-muted/60">·</span>
              <span className="inline-flex items-center gap-2 text-muted">
                <span
                  className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-vermilion"
                  aria-hidden="true"
                />
                <span>{PROFILE.status}</span>
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.96] tracking-[0.01em] text-ivory uppercase">
              <MaskedLine>LET&apos;S TALK</MaskedLine>
            </h1>
          </div>

          <GiantMagneticCopyButton email={PROFILE.email} size="md" />
        </header>

        {/* Directory + Form Split */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-base leading-[1.78] text-muted sm:text-lg">
              Looking for a developer, have a project in mind, or just want to
              connect? Send a note below or email me directly.
            </p>

            <dl className="mt-10 divide-y divide-hairline border-y border-hairline">
              {contacts.map((contact) => (
                <div key={contact.label} className="py-5">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                    {contact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-ivory">
                    {contact.href === "#" ? (
                      contact.value
                    ) : (
                      <a
                        href={contact.href}
                        target={
                          contact.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          contact.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="group inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-vermilion"
                      >
                        <span className="break-all">{contact.value}</span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-vermilion"
                        />
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex items-center gap-6 font-mono text-xs tracking-[0.1em] text-muted uppercase">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-ivory"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <h2 className="font-display text-4xl leading-none tracking-[0.01em] text-ivory uppercase sm:text-5xl">
              SEND A MESSAGE
            </h2>

            <div aria-live="polite">
              {status === "success" && (
                <p
                  role="status"
                  className="mt-5 rounded-xl border border-hairline-strong bg-surface px-4 py-3.5 text-sm text-ivory"
                >
                  Message sent successfully. I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-vermilion/60 bg-surface px-4 py-3.5 text-sm text-vermilion"
                >
                  Please fill all fields correctly, or try again later.
                </p>
              )}
            </div>

            <form
              onSubmit={sendEmail}
              className="mt-7 space-y-5"
              aria-busy={loading}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.1em] text-muted uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    placeholder="Your name"
                    className="mt-2 block w-full rounded-xl border border-hairline bg-surface px-4 py-3.5 text-sm text-ivory placeholder:text-muted/60 transition-colors duration-200 focus:border-ivory/50 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.1em] text-muted uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      setForm({ ...form, email: event.target.value })
                    }
                    placeholder="your@email.com"
                    className="mt-2 block w-full rounded-xl border border-hairline bg-surface px-4 py-3.5 text-sm text-ivory placeholder:text-muted/60 transition-colors duration-200 focus:border-ivory/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.1em] text-muted uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={(event) =>
                    setForm({ ...form, message: event.target.value })
                  }
                  placeholder="Tell me about your role, team, or project..."
                  className="mt-2 block min-h-[168px] w-full resize-y rounded-xl border border-hairline bg-surface px-4 py-3.5 text-sm text-ivory placeholder:text-muted/60 transition-colors duration-200 focus:border-ivory/50 focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <Magnetic strength={8}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-vermilion px-7 py-3.5 font-mono text-xs tracking-[0.12em] text-ivory uppercase transition-colors duration-200 hover:bg-ivory hover:text-obsidian disabled:cursor-wait disabled:opacity-60"
                  >
                    <span>{loading ? "SENDING…" : "SEND MESSAGE"}</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </Magnetic>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
