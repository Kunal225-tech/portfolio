"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileDown, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { ProbablyListening } from "@/components/ProbablyListening";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative border-b border-border">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3 py-1 font-mono text-xs text-fg-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3 py-1 font-mono text-xs text-fg-muted">
                <span className="text-fg-subtle">role:</span>
                <span className="text-fg">{PROFILE.role}</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-7"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">
                {PROFILE.name}
              </p>
              <h1 className="mt-3 font-serif text-5xl leading-[1.04] tracking-tight text-fg sm:text-6xl">
                {PROFILE.headlinePrefix}{" "}
                <span className="italic text-fg-muted">
                  {PROFILE.headlineItalic}
                </span>{" "}
                {PROFILE.headlineSuffix}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
                {PROFILE.bio}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-surface-elevated"
              >
                <FileDown className="h-4 w-4" />
                <span>Resume / Print PDF</span>
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-5 py-2.5 text-sm text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </a>

              <div className="flex items-center gap-2 pt-1 sm:ml-auto sm:pt-0">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Profile Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-4"
          >
            <div className="mx-auto w-full max-w-[290px] rounded-2xl border border-border-strong bg-surface p-2.5 shadow-xl lg:ml-auto">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface-elevated">
                {!imgFailed ? (
                  <Image
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} profile portrait`}
                    width={500}
                    height={500}
                    unoptimized
                    priority
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover grayscale-[18%] transition-all duration-500 hover:scale-[1.02] hover:grayscale-0"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-bg/60 p-6 text-center">
                    <span className="font-serif text-5xl italic text-fg">
                      KK
                    </span>
                    <span className="mt-2 font-mono text-[11px] text-fg-subtle">
                      Add public/profile.jpg
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1 pb-0.5">
                <div>
                  <div className="text-xs font-medium text-fg">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono text-[11px] text-fg-subtle">
                    @{PROFILE.githubUsername}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/70 px-2 py-0.5 font-mono text-[10px] text-fg-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Online
                </span>
              </div>
            </div>

            <ProbablyListening />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
