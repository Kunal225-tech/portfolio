"use client";

import { useState } from "react";
import { Disc3, Pause, Play, SkipForward } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { LISTENING_TRACKS } from "@/data/portfolio";

export function ProbablyListening() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  const track = LISTENING_TRACKS[index];

  const nextTrack = () => {
    setIndex((prev) => (prev + 1) % LISTENING_TRACKS.length);
  };

  return (
    <div className="mx-auto mt-3 w-full max-w-[290px] rounded-2xl border border-border bg-surface/95 p-3 lg:ml-auto">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <motion.span
                key={bar}
                animate={
                  playing
                    ? {
                        height: ["4px", bar === 1 ? "12px" : "9px", "5px", "11px"],
                      }
                    : { height: "4px" }
                }
                transition={
                  playing
                    ? {
                        duration: 0.75 + bar * 0.18,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }
                    : { duration: 0.2 }
                }
                className="w-[2px] rounded-full bg-emerald-500"
              />
            ))}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
            Probably Listening
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            aria-label={playing ? "Pause music indicator" : "Play music indicator"}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-bg/60 text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            {playing ? (
              <Pause className="h-2.5 w-2.5" />
            ) : (
              <Play className="h-2.5 w-2.5" />
            )}
          </button>
          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next track"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-bg/60 text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            <SkipForward className="h-2.5 w-2.5" />
          </button>
        </div>
      </div>

      <a
        href={`https://open.spotify.com/search/${encodeURIComponent(
          `${track.title} ${track.artist}`
        )}`}
        target="_blank"
        rel="noreferrer"
        className="group mt-2.5 flex items-center gap-2.5 rounded-xl border border-border bg-bg/60 p-2 transition-colors hover:border-border-strong hover:bg-surface-elevated"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated">
          <Disc3
            className={`h-4 w-4 text-emerald-500 ${
              playing ? "animate-[spin_6s_linear_infinite]" : ""
            }`}
          />
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              <div className="truncate text-xs font-medium text-fg group-hover:text-accent">
                {track.title}
              </div>
              <div className="truncate font-mono text-[10px] text-fg-subtle">
                {track.artist}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </a>
    </div>
  );
}
