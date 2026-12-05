"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Globe, Layers, X } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { ProjectCover } from "@/components/ProjectCover";
import { SectionReveal } from "@/components/SectionReveal";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

interface ProjectsSectionProps {
  coverImages?: Record<string, string>;
}

export function ProjectsSection({ coverImages = {} }: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-20">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">
            01 / Selected Work
          </p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight text-fg sm:text-5xl">
            Projects &amp; <span className="italic text-fg-muted">Case Studies</span>
          </h2>
        </SectionReveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className={`group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong ${
                project.featured && idx === 0 && PROJECTS.length % 2 === 1
                  ? "md:col-span-2"
                  : ""
              }`}
            >
                <div>
                  {/* Landing Page Outer Cover */}
                  <div
                    onClick={() => setActiveProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    aria-label={`Open ${project.title} case study`}
                    className="mb-4 cursor-pointer overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                  >
                    <ProjectCover
                      projectId={project.id}
                      title={project.title}
                      liveUrl={project.liveUrl}
                      coverImage={coverImages[project.id]}
                    />
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl tracking-tight text-fg sm:text-3xl">
                      {project.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-fg-subtle">
                      {project.period}
                    </span>
                  </div>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-fg-muted sm:text-sm">
                    {project.summary}
                  </p>

                  {/* Compact Stack pills */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-surface-elevated/70 px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-md border border-border bg-bg/60 px-2 py-0.5 font-mono text-[11px] text-fg-subtle">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
                  >
                    <Layers className="h-4 w-4" />
                    <span>Read Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        <span>Live Site</span>
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors hover:text-fg"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-accent">
                      {activeProject.category}
                    </span>
                    <span className="text-fg-subtle">·</span>
                    <span className="font-mono text-xs text-fg-subtle">
                      {activeProject.period}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-4xl text-fg">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-fg-muted">{activeProject.tagline}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-fg-muted transition-colors hover:text-fg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <ProjectCover
                  projectId={activeProject.id}
                  title={activeProject.title}
                  liveUrl={activeProject.liveUrl}
                  coverImage={coverImages[activeProject.id]}
                  compact
                  interactive
                />

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
                    System Architecture
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {activeProject.architecture.overview}
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {activeProject.architecture.layers.map((layer) => (
                      <div
                        key={layer.title}
                        className="rounded-xl border border-border bg-bg/60 p-4"
                      >
                        <div className="text-sm font-medium text-fg">
                          {layer.title}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                          {layer.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
                    Key Engineering Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-2.5 text-sm leading-relaxed text-fg-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-fg-subtle">
                    Technologies
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-fg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
                <div className="flex items-center gap-2.5">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-xs font-medium text-bg transition-opacity hover:opacity-90"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>Open Live Site</span>
                    </a>
                  )}
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-4 py-2 text-xs font-medium text-fg transition-colors hover:bg-bg"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>View on GitHub</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="font-mono text-xs text-fg-muted hover:text-fg"
                >
                  Close [ESC]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
