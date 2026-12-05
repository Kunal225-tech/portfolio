"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/BrandIcons";
import { SectionReveal } from "@/components/SectionReveal";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Something went wrong. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message || "Message received! I will get back to you soon.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error — feel free to email directly using the address on the left.",
      });
    }
  };

  return (
    <section id="contact">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-20">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">
            04 / Let&apos;s Connect
          </p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight text-fg sm:text-5xl">
            Start a <span className="italic text-fg-muted">Conversation</span>
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.08} className="mt-10 grid gap-6 lg:grid-cols-5">
          {/* Contact Details & Links */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 lg:col-span-2">
            <div>
              <p className="text-sm leading-relaxed text-fg-muted">
                {PROFILE.availability}. Reach out for software engineering
                internships, full-stack collaborations, or project inquiries.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-bg/60 p-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-2.5 text-xs text-fg hover:text-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-fg-subtle" />
                    <span className="truncate font-mono">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-fg-muted transition-colors hover:text-fg"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="border-t border-border pt-5">
              <Link
                href="/resume"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface-elevated px-4 py-2.5 font-mono text-xs font-medium text-fg transition-colors hover:bg-fg hover:text-bg"
              >
                <FileDown className="h-4 w-4" />
                <span>Open Printable Resume / Save PDF</span>
              </Link>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-surface p-6 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-fg-subtle"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg/70 px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-fg-subtle"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg/70 px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[11px] uppercase tracking-wider text-fg-subtle"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity / Full-stack project"
                className="mt-1.5 w-full rounded-xl border border-border bg-bg/70 px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-fg-subtle"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or timeline..."
                className="mt-1.5 w-full resize-none rounded-xl border border-border bg-bg/70 px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-subtle focus:border-accent focus:outline-none"
              />
            </div>

            {status.type !== "idle" && status.text && (
              <div
                className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs ${
                  status.type === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                    : "border-red-500/30 bg-red-500/10 text-red-400"
                }`}
              >
                {status.text}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {status.type === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-subtle">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    PROFILE.email
                  )}&su=${encodeURIComponent(
                    subject || "Hello Kunal"
                  )}&body=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-fg"
                >
                  Open in Gmail ↗
                </a>
                <span>·</span>
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    subject || "Hello Kunal"
                  )}${message ? `&body=${encodeURIComponent(message)}` : ""}`}
                  className="transition-colors hover:text-fg"
                >
                  Mail app
                </a>
              </div>
            </div>
          </form>
        </SectionReveal>
      </div>
    </section>
  );
}
