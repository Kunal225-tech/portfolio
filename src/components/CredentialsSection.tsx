"use client";

import { motion } from "framer-motion";
import { Award, Cpu, GraduationCap, ShieldCheck, Trophy } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { CREDENTIALS, EDUCATION, type CredentialItem } from "@/data/portfolio";

function KindIcon({ kind }: { kind: CredentialItem["kind"] }) {
  switch (kind) {
    case "Patent":
      return <Cpu className="h-4 w-4 text-accent" />;
    case "Achievement":
      return <Trophy className="h-4 w-4 text-amber-400" />;
    case "Training":
      return <Award className="h-4 w-4 text-emerald-400" />;
    default:
      return <ShieldCheck className="h-4 w-4 text-fg-muted" />;
  }
}

export function CredentialsSection() {
  return (
    <section id="highlights" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-20">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">
            03 / Recognition &amp; Foundation
          </p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight text-fg sm:text-5xl">
            Achievements, Patent &amp;{" "}
            <span className="italic text-fg-muted">Education</span>
          </h2>
        </SectionReveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {CREDENTIALS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-fg-muted">
                  <KindIcon kind={item.kind} />
                  {item.kind}
                </span>
                <span className="font-mono text-xs text-fg-subtle">
                  {item.date}
                </span>
              </div>
              <h3 className="mt-3 text-base font-medium text-fg">
                {item.title}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-accent">
                {item.issuer}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Education Timeline */}
        <SectionReveal delay={0.08} className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2 border-b border-border pb-4">
            <GraduationCap className="h-4 w-4 text-accent" />
            <h3 className="text-base font-medium text-fg">Education</h3>
          </div>

          <div className="mt-4 divide-y divide-border">
            {EDUCATION.slice(0, 1).map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-col justify-between gap-2 py-4 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="text-sm font-medium text-fg">
                    {edu.institution}
                  </div>
                  <div className="mt-0.5 text-xs text-fg-muted">
                    {edu.degree}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-subtle sm:text-right">
                  <span className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-fg">
                    {edu.score}
                  </span>
                  <span>{edu.location}</span>
                  <span>{edu.period}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
