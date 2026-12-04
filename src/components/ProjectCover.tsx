"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, Package, Play } from "lucide-react";

interface ProjectCoverProps {
  projectId: string;
  title: string;
  liveUrl?: string;
  coverImage?: string;
  compact?: boolean;
  interactive?: boolean;
}

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 800;

export function ProjectCover({
  projectId,
  title,
  liveUrl,
  coverImage,
  compact = false,
  interactive = false,
}: ProjectCoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);
  // Show real screenshot when available; otherwise fall back to the real live site (no fake mockups)
  const [iframeEnabled, setIframeEnabled] = useState(
    interactive || !coverImage
  );
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const showIframe = Boolean(liveUrl && iframeEnabled);

  useEffect(() => {
    if (!showIframe) return;
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / DESKTOP_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [showIframe]);

  if (!liveUrl && !coverImage) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-border bg-[#0b0e0d] text-zinc-100 ${
          compact ? "h-44" : "aspect-[16/10]"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
            <Package className="h-3 w-3 text-amber-400" />
            <span>{title} · Android</span>
          </div>
          <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] text-amber-300">
            Kotlin + XML
          </span>
        </div>

        <div className="flex h-[calc(100%-33px)] flex-col items-center justify-center p-6 text-center">
          <Package className="h-8 w-8 text-amber-400/80" />
          <div className="mt-3 font-serif text-2xl text-white">{title}</div>
          <p className="mt-1 font-mono text-[11px] text-zinc-400">
            Add screenshot at public/projects/{projectId}.png
          </p>
        </div>
      </div>
    );
  }

  const hostname = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${projectId}.app`;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-[#0b0d12] text-zinc-100">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
        </div>

        <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
          <Globe className="h-2.5 w-2.5 shrink-0 text-emerald-400" />
          <span className="truncate">{hostname}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {liveUrl && coverImage && !interactive && !iframeEnabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIframeEnabled(true);
              }}
              className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200 transition-colors hover:bg-white/20"
            >
              <Play className="h-2.5 w-2.5" />
              <span>Preview</span>
            </button>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200 transition-colors hover:bg-white/20"
            >
              <span>Live</span>
              <ArrowUpRight className="h-2.5 w-2.5" />
            </a>
          )}
        </div>
      </div>

      {/* Real Screenshot Layer (when present in public/projects/) or Live Site Preview */}
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden bg-[#09090b] ${
          compact ? "aspect-[16/9]" : "aspect-[16/10]"
        }`}
      >
        {coverImage && (
          <Image
            src={coverImage}
            alt={`${title} screenshot`}
            fill
            unoptimized
            className="object-cover object-top"
          />
        )}

        {showIframe && (
          <>
            {!iframeLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface/90 p-4 text-center">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-border-strong border-t-accent" />
                <span className="font-mono text-[11px] text-fg-muted">
                  Loading {hostname}...
                </span>
              </div>
            )}
            <iframe
              src={liveUrl}
              title={`${title} live landing page preview`}
              loading="lazy"
              onLoad={() => setIframeLoaded(true)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              style={{
                width: `${DESKTOP_WIDTH}px`,
                height: `${DESKTOP_HEIGHT}px`,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
              className={`absolute inset-0 border-0 bg-white transition-opacity duration-300 ${
                iframeLoaded ? "opacity-100" : "opacity-0"
              } ${interactive ? "pointer-events-auto" : "pointer-events-none"}`}
            />
          </>
        )}
      </div>
    </div>
  );
}
