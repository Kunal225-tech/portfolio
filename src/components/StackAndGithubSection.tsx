"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowUpRight, GitBranch, Star } from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcons";
import { SectionReveal } from "@/components/SectionReveal";
import type { GithubActivityResponse } from "@/app/api/github/route";

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-surface-elevated border-border/50",
  1: "bg-emerald-950/90 border-emerald-900/60 light:bg-emerald-100",
  2: "bg-emerald-800/80 border-emerald-700/60 light:bg-emerald-300",
  3: "bg-emerald-600 border-emerald-500/70 light:bg-emerald-500",
  4: "bg-emerald-400 border-emerald-300 light:bg-emerald-700",
};

export function StackAndGithubSection() {
  const [github, setGithub] = useState<GithubActivityResponse | null>(null);
  const [hoveredDay, setHoveredDay] = useState<{
    date: string;
    count: number;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => res.json())
      .then((data: GithubActivityResponse) => {
        if (active) setGithub(data);
      })
      .catch(() => {
        // Fallback handled gracefully by API; keep null if aborted
      });
    return () => {
      active = false;
    };
  }, []);

  const weeks = useMemo(() => {
    if (!github?.contributions) return [];
    const cols: typeof github.contributions[] = [];
    for (let i = 0; i < github.contributions.length; i += 7) {
      cols.push(github.contributions.slice(i, i + 7));
    }
    return cols;
  }, [github]);

  return (
    <section id="stack" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-20">
        <SectionReveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">
            02 / Stack &amp; Engineering
          </p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight text-fg sm:text-5xl">
            Tech Stack &amp;{" "}
            <span className="italic text-fg-muted">GitHub Activity</span>
          </h2>
        </SectionReveal>

        {/* Compact Flowing Tech Stack */}
        <SectionReveal delay={0.06}>
          <div className="tech-marquee-wrapper mt-8 overflow-hidden rounded-2xl border border-border bg-surface py-3">
            <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="tech-marquee-track items-center">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex shrink-0 items-center gap-2.5 pr-2.5"
                  >
                    {TECH_STACK.map((tech, idx) => (
                      <div
                        key={`${dup}-${tech.name}-${idx}`}
                        title={`${tech.name} — ${tech.note}`}
                        className="group flex shrink-0 items-center gap-2 rounded-full border border-border bg-bg/70 px-3.5 py-1.5 transition-colors hover:border-border-strong hover:bg-surface-elevated"
                      >
                        <TechIcon
                          name={tech.name}
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                        />
                        <span className="whitespace-nowrap text-xs font-medium text-fg sm:text-sm">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Live GitHub Activity Graph */}
        <SectionReveal delay={0.12} className="mt-6 rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-elevated">
                <Activity className="h-4 w-4 text-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-medium text-fg">
                    GitHub Contributions
                  </h3>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      github?.source === "live"
                        ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border border-border bg-surface-elevated text-fg-subtle"
                    }`}
                  >
                    {github
                      ? github.source === "live"
                        ? "Live"
                        : "Offline Snapshot"
                      : "Loading..."}
                  </span>
                </div>
                <p className="font-mono text-xs text-fg-muted">
                  @{github?.username ?? "Kunal225-tech"} ·{" "}
                  {github
                    ? `${github.totalContributions.toLocaleString()} contributions in the last year`
                    : "Fetching contribution calendar"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {github && (
                <div className="hidden items-center gap-4 font-mono text-xs text-fg-muted sm:flex">
                  <span>{github.publicRepos} public repos</span>
                  <span>{github.followers} followers</span>
                </div>
              )}
              <a
                href={github?.profileUrl ?? "https://github.com/Kunal225-tech"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3.5 py-1.5 font-mono text-xs text-fg transition-colors hover:border-border-strong"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Heatmap Grid */}
          <div className="mt-5 overflow-x-auto pb-2">
            {weeks.length > 0 ? (
              <div className="inline-flex gap-1">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {week.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        onMouseEnter={() =>
                          setHoveredDay({ date: day.date, count: day.count })
                        }
                        onFocus={() =>
                          setHoveredDay({ date: day.date, count: day.count })
                        }
                        aria-label={`${day.count} contributions on ${day.date}`}
                        className={`h-2.5 w-2.5 rounded-[2px] border transition-transform hover:scale-125 ${LEVEL_CLASSES[day.level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-24 animate-pulse rounded-xl bg-surface-elevated" />
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 font-mono text-[11px] text-fg-subtle">
            <div>
              {hoveredDay
                ? `${hoveredDay.count} contributions on ${hoveredDay.date}`
                : "Hover any cell to inspect daily commits"}
            </div>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  className={`inline-block h-2.5 w-2.5 rounded-[2px] border ${LEVEL_CLASSES[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>

          {/* Recent Repositories */}
          {github?.repos && github.repos.length > 0 && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {github.repos.slice(0, 4).map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-bg/50 p-3.5 transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-fg group-hover:text-accent">
                      <GitBranch className="h-3.5 w-3.5 shrink-0 text-fg-subtle" />
                      <span className="truncate">{repo.name}</span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-fg-muted">
                      {repo.description || "Repository on GitHub"}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-fg-subtle">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="inline-flex items-center gap-0.5">
                      <Star className="h-3 w-3" />
                      {repo.stars}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </SectionReveal>
      </div>
    </section>
  );
}
