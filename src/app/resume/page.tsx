"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { CREDENTIALS, EDUCATION, PROFILE, PROJECTS } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-bg px-4 py-8 text-fg sm:px-8">
      <div className="no-print mx-auto mb-6 flex max-w-4xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2 text-xs font-medium text-bg transition-opacity hover:opacity-90"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Printable A4 Sheet */}
      <article className="mx-auto max-w-4xl rounded-2xl border border-border bg-white p-8 text-zinc-900 shadow-sm sm:p-12">
        <header className="border-b border-zinc-300 pb-4">
          <h1 className="font-serif text-4xl tracking-tight text-zinc-950">
            {PROFILE.name}
          </h1>
          <div className="mt-2 grid gap-1 text-xs text-zinc-700 sm:grid-cols-2">
            <div>
              <span className="font-semibold">LinkedIn:</span>{" "}
              linkedin.com/in/kunal-kishore-/
            </div>
            <div>
              <span className="font-semibold">Email:</span> {PROFILE.email}
            </div>
            <div>
              <span className="font-semibold">GitHub:</span> github.com/
              {PROFILE.githubUsername}
            </div>
            <div>
              <span className="font-semibold">Mobile:</span> {PROFILE.phone}
            </div>
          </div>
        </header>

        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Skills Summary
          </h2>
          <div className="mt-2 space-y-1 text-xs leading-relaxed text-zinc-800">
            <p>
              <span className="font-semibold">Languages:</span> C, C++, Java,
              Python, JavaScript, TypeScript
            </p>
            <p>
              <span className="font-semibold">Frameworks:</span> HTML, CSS,
              React.js, Next.js, Express.js, Tailwind CSS
            </p>
            <p>
              <span className="font-semibold">Tools / Platforms:</span> Git,
              GitHub, Docker, Postman, MongoDB Compass, Vercel
            </p>
            <p>
              <span className="font-semibold">Backend:</span> Node.js, MySQL,
              MongoDB, Mongoose, REST APIs
            </p>
            <p>
              <span className="font-semibold">Soft Skills:</span>{" "}
              Problem-solving, Time Management, Ownership, Continuous Learning
            </p>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Projects
          </h2>
          <div className="mt-2.5 space-y-4">
            {PROJECTS.filter((p) => p.id !== "inventory-android").map(
              (project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-zinc-950">
                      {project.title} — {project.tagline}
                    </h3>
                    <span className="text-xs text-zinc-600">
                      {project.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-700">
                    <span className="font-semibold">Technologies:</span>{" "}
                    {project.technologies.join(", ")}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-zinc-800">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Training, Certificates &amp; Achievements
          </h2>
          <div className="mt-2 space-y-2 text-xs text-zinc-800">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <span className="font-semibold">{cred.title}</span> —{" "}
                  {cred.issuer}
                </div>
                <span className="text-zinc-600">{cred.date}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Education
          </h2>
          <div className="mt-2 space-y-2 text-xs text-zinc-800">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <span className="font-semibold">{edu.institution}</span> —{" "}
                  {edu.degree} ({edu.score})
                </div>
                <span className="text-zinc-600">
                  {edu.location} · {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
