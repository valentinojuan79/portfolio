"use client";

import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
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
    <main className="min-h-screen px-6 pb-28 pt-32 sm:px-10 lg:px-16 lg:pt-40">
      <section className="mx-auto max-w-[1500px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm text-foreground/70">
            <span className="text-[var(--accent)]">(03)</span> — Contact
          </p>

          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Let&rsquo;s build something{" "}
            <span className="italic text-[var(--accent)]">useful.</span>
          </h1>

          <p className="mt-8 max-w-xl leading-8 text-foreground/78">
            I&rsquo;m open to junior software engineering roles, collaboration
            opportunities, and meaningful web development projects.
          </p>

          {/* Big email CTA, editorial-style */}
          <a
            href="mailto:valentinojuan46@gmail.com"
            className="group mt-10 flex flex-wrap items-baseline gap-4 border-y border-[var(--hairline)] py-8"
          >
            <span className="font-display text-3xl tracking-tight transition group-hover:text-[var(--accent)] sm:text-5xl">
              valentinojuan46@gmail.com
            </span>
            <span className="text-sm transition group-hover:translate-x-1 group-hover:text-[var(--accent)]">
              →
            </span>
          </a>

          {/* Contact strip */}
          <div className="grid divide-y divide-[var(--hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {contacts.map(({ label, value, href, icon: Icon }, index) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                className="group flex items-center gap-4 py-6 transition sm:px-6 sm:first:pl-0"
              >
                <Icon size={19} className="shrink-0 text-foreground/55" />

                <div>
                  <p className="text-sm uppercase tracking-[0.15em] text-foreground/62">
                    {label}
                  </p>
                  <p className="mt-0.5 font-display text-base transition group-hover:text-[var(--accent)]">
                    {value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[var(--hairline)] px-5 py-3 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Icon size={15} />
                {label}
              </a>
            ))}
          </div>

          {/* Message form — its own section below */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-20 border-t border-[var(--hairline)] pt-14"
          >
            <p className="text-sm text-foreground/70">
              <span className="text-[var(--accent)]">(03.1)</span> — Or send a
              message directly
            </p>

            {status === "success" && (
              <div className="mt-6 border border-[var(--accent)]/30 bg-[var(--accent)]/[0.06] px-4 py-3 text-sm text-[var(--accent)]">
                Message sent successfully. I&rsquo;ll get back to you soon.
              </div>
            )}

            {status === "error" && (
              <div className="mt-6 border border-red-400/40 bg-red-400/[0.06] px-4 py-3 text-sm text-red-500">
                Please fill all fields correctly, or try again later.
              </div>
            )}

            <form onSubmit={sendEmail} className="mt-8 grid max-w-2xl gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-foreground/78">
                    Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    placeholder="Your name"
                    className="w-full border-0 border-b border-[var(--hairline)] bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-foreground/45 focus:border-[var(--accent)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-foreground/78">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                    placeholder="your@email.com"
                    className="w-full border-0 border-b border-[var(--hairline)] bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-foreground/45 focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-foreground/78">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      message: e.target.value,
                    })
                  }
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none border-0 border-b border-[var(--hairline)] bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-foreground/45 focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex w-fit items-center justify-center gap-2 bg-foreground px-6 py-3.5 text-sm font-medium text-background transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
                <ArrowUpRight size={15} />
              </button>
            </form>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
