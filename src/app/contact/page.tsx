"use client";

import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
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
    <main className="relative min-h-[calc(100svh-56px)] bg-slate-50 px-6 py-14 pb-28 text-slate-950 dark:bg-[#06080f] dark:text-white sm:px-10 lg:pb-14 lg:pl-20 lg:pr-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 dark:bg-[#06080f]" />

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-400/20 blur-[120px] dark:bg-emerald-400/10" />
        <div className="absolute right-0 top-0 h-[34rem] w-[34rem] rounded-full bg-cyan-400/20 blur-[150px] dark:bg-cyan-400/10" />
        <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-emerald-300/15 blur-[140px] dark:bg-emerald-300/10" />

        <div className="absolute right-24 top-24 hidden h-px w-72 rotate-12 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent lg:block" />
        <div className="absolute bottom-32 left-40 hidden h-px w-72 -rotate-12 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent lg:block" />
      </div>

      <section className="relative z-10 mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 lg:grid-cols-[520px_1fr] lg:items-start"
        >
          <div>
            <p className="mb-5 inline-flex rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-emerald-600 dark:border-emerald-300/30 dark:bg-emerald-300/5 dark:text-emerald-300">
              Contact
            </p>

            <h1 className="font-display text-5xl font-black leading-[1.05] tracking-tight lg:text-7xl">
              Let’s build
              <br />
              something{" "}
              <motion.span
                initial={{ backgroundPosition: "0% 50%" }}
                animate={{ backgroundPosition: "100% 50%" }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "linear",
                }}
                className="inline-block bg-[linear-gradient(90deg,#059669,#0891b2,#10b981,#06b6d4)] bg-[length:300%_300%] bg-clip-text text-transparent dark:bg-[linear-gradient(90deg,#6ee7b7,#22d3ee,#a7f3d0,#67e8f9)]"
              >
                useful.
              </motion.span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-9 text-slate-600 dark:text-white/65">
              I’m open to junior software engineering roles, collaboration
              opportunities, and meaningful web development projects.
            </p>

            <div className="mt-10 grid gap-4">
              {contacts.map(({ label, value, href, icon: Icon }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                  className="group rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.035]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-600 dark:text-emerald-300">
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="text-sm text-slate-500 dark:text-white/45">
                        {label}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold">
                        {value}
                      </p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.035] dark:text-white"
                >
                  <Icon size={16} />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:mt-24 rounded-[2rem] border border-slate-200 bg-white/70 p-6 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-600 dark:text-emerald-300">
              <Send size={22} />
            </div>

            <h2 className="font-display text-3xl font-black">
              Send a message
            </h2>

            <p className="mt-3 leading-7 text-slate-600 dark:text-white/55">
              Fill out the form below and your message will be sent directly to
              my email inbox.
            </p>

            {status === "success" && (
              <div className="mt-5 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                Message sent successfully. I’ll get back to you soon.
              </div>
            )}

            {status === "error" && (
              <div className="mt-5 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-semibold text-red-600 dark:text-red-300">
                Please fill all fields correctly, or try again later.
              </div>
            )}

            <form onSubmit={sendEmail} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-600 dark:text-white/60">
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
                  className="w-full rounded-2xl border border-slate-200 bg-white/70 px-5 py-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 dark:border-white/10 dark:bg-white/[0.035] dark:placeholder:text-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-600 dark:text-white/60">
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
                  className="w-full rounded-2xl border border-slate-200 bg-white/70 px-5 py-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 dark:border-white/10 dark:bg-white/[0.035] dark:placeholder:text-white/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-600 dark:text-white/60">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      message: e.target.value,
                    })
                  }
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-white/70 px-5 py-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 dark:border-white/10 dark:bg-white/[0.035] dark:placeholder:text-white/30"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 py-4 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
                <ArrowUpRight size={16} />
              </button>
            </form>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}