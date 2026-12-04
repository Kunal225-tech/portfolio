"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Globe,
  Hash,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/BrandIcons";
import { PROFILE, PROJECTS } from "@/data/portfolio";

interface CommandItem {
  id: string;
  group: "Navigate" | "Actions" | "Live Projects" | "Socials";
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleOpen: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onToggleOpen,
  theme,
  onToggleTheme,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const closeAndReset = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (hash: string) => {
      closeAndReset();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/${hash}`);
      }
    };

    const openExternal = (url: string) => {
      closeAndReset();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const projectItems: CommandItem[] = PROJECTS.filter((p) => p.liveUrl).map(
      (project) => ({
        id: `live-${project.id}`,
        group: "Live Projects",
        label: `Open ${project.title}`,
        hint: project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, ""),
        icon: <Globe className="h-4 w-4 text-emerald-400" />,
        run: () => openExternal(project.liveUrl!),
      })
    );

    return [
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Projects & Case Studies",
        hint: "#projects",
        icon: <Hash className="h-4 w-4 text-fg-subtle" />,
        run: () => jumpTo("#projects"),
      },
      {
        id: "nav-stack",
        group: "Navigate",
        label: "Tech Stack & GitHub Activity",
        hint: "#stack",
        icon: <Hash className="h-4 w-4 text-fg-subtle" />,
        run: () => jumpTo("#stack"),
      },
      {
        id: "nav-highlights",
        group: "Navigate",
        label: "Highlights & Education",
        hint: "#highlights",
        icon: <Hash className="h-4 w-4 text-fg-subtle" />,
        run: () => jumpTo("#highlights"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Start a Conversation",
        hint: "#contact",
        icon: <Hash className="h-4 w-4 text-fg-subtle" />,
        run: () => jumpTo("#contact"),
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: copied ? "Copied email!" : "Copy Email Address",
        hint: PROFILE.email,
        icon: copied ? (
          <Check className="h-4 w-4 text-emerald-400" />
        ) : (
          <Copy className="h-4 w-4 text-fg-subtle" />
        ),
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          } catch {
            // Clipboard unavailable
          }
          closeAndReset();
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Printable Resume",
        hint: "/resume",
        icon: <FileDown className="h-4 w-4 text-fg-subtle" />,
        run: () => {
          closeAndReset();
          router.push("/resume");
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label:
          theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Theme",
        icon:
          theme === "dark" ? (
            <Sun className="h-4 w-4 text-fg-subtle" />
          ) : (
            <Moon className="h-4 w-4 text-fg-subtle" />
          ),
        run: () => {
          onToggleTheme();
          closeAndReset();
        },
      },
      ...projectItems,
      {
        id: "soc-github",
        group: "Socials",
        label: "GitHub",
        hint: `@${PROFILE.githubUsername}`,
        icon: <GitHubIcon className="h-4 w-4 text-fg-subtle" />,
        run: () => openExternal(PROFILE.links.github),
      },
      {
        id: "soc-linkedin",
        group: "Socials",
        label: "LinkedIn",
        hint: "kunal-kishore-",
        icon: <LinkedInIcon className="h-4 w-4 text-fg-subtle" />,
        run: () => openExternal(PROFILE.links.linkedin),
      },
      {
        id: "soc-instagram",
        group: "Socials",
        label: "Instagram",
        hint: "@kunal.225_",
        icon: <InstagramIcon className="h-4 w-4 text-fg-subtle" />,
        run: () => openExternal(PROFILE.links.instagram),
      },
    ];
  }, [closeAndReset, copied, onToggleTheme, router, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          closeAndReset();
        } else {
          setQuery("");
          setActiveIndex(0);
          onToggleOpen();
        }
        return;
      }

      if (!open) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeAndReset();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter") {
        const selected = filtered[safeIndex];
        if (selected) {
          e.preventDefault();
          selected.run();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeAndReset, filtered, onToggleOpen, open, safeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAndReset}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Command Palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-fg-subtle" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command or search sections, projects, links..."
                className="w-full bg-transparent text-sm text-fg placeholder:text-fg-subtle focus:outline-none"
              />
              <kbd className="rounded border border-border bg-bg/70 px-1.5 py-0.5 font-mono text-[10px] text-fg-subtle">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-fg-subtle">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
                  const showGroup = item.group !== prevGroup;

                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <div className="px-2.5 pb-1 pt-2 font-mono text-[10px] uppercase tracking-widest text-fg-subtle first:pt-1">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                          isActive
                            ? "bg-surface-elevated text-fg"
                            : "text-fg-muted hover:bg-surface-elevated/60 hover:text-fg"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          {item.icon}
                          <span className="truncate text-sm">{item.label}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-fg-subtle">
                          {item.hint && <span>{item.hint}</span>}
                          {isActive && <ArrowUpRight className="h-3 w-3" />}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-border bg-bg/50 px-4 py-2 font-mono text-[10px] text-fg-subtle">
              <span>↑↓ navigate · ↵ select</span>
              <span>Ctrl+K / ⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
