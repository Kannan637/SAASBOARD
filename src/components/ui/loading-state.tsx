"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/* ─────────────────────────────────────────────────────────
 * LOADING STATE — pixel-grid loader for long-running work
 *
 * Variants:
 *   Drive  — square cells, chevron wavefront driving right;
 *            the 650ms cycle is shorter than the sweep, so
 *            two fronts are always in flight
 *   Dots   — same wavefront, circular cells
 *   Orbit  — a comet lapping the grid perimeter
 *   Surfer — the Drive loader paired with a meme video below
 *
 * Paired with a shimmering label and a live elapsed timer
 * in mono tabular figures. Reduced motion freezes the grid
 * to its dim state; the timer still ticks.
 * ───────────────────────────────────────────────────────── */

const chevron = Array.from({ length: 9 }, (_, i) => {
  const r = Math.floor(i / 3),
    c = i % 3;
  return (c + Math.abs(r - 1)) * 90;
});

const ORBIT_ORDER = [0, 1, 2, 5, 8, 7, 6, 3];
const orbit = Array.from({ length: 9 }, (_, i) => {
  const k = ORBIT_ORDER.indexOf(i);
  return k === -1 ? null : k * 110;
});

const PATTERNS: Record<
  string,
  { delays: (number | null)[]; dur: number; round: boolean }
> = {
  Drive: { delays: chevron, dur: 650, round: false },
  Dots: { delays: chevron, dur: 650, round: true },
  Orbit: { delays: orbit, dur: 950, round: false },
};

export type LoadingStateTone = "default" | "inverted";

export function LoaderGrid({
  delays,
  dur,
  round,
  tone = "default",
}: {
  delays: (number | null)[];
  dur: number;
  round: boolean;
  tone?: LoadingStateTone;
}) {
  const isInverted = tone === "inverted";
  const keyframe = isInverted ? "pixel-on-inverted" : "pixel-on";

  return (
    <span
      aria-hidden="true"
      className={
        isInverted
          ? "grid shrink-0 grid-cols-[repeat(3,4.5px)] gap-[1.5px]"
          : "grid shrink-0 grid-cols-[repeat(3,4px)] gap-[1.5px]"
      }
    >
      {delays.map((delay, index) => (
        <span
          key={index}
          className={`loading-state-cell motion-reduce:animate-none ${
            isInverted ? "size-[4.5px] bg-white" : "size-[4px] bg-ink"
          } ${round ? "rounded-full" : "rounded-[1px]"}`}
          style={{
            opacity:
              delay === null
                ? isInverted
                  ? 0.14
                  : 0.07
                : isInverted
                  ? 0.25
                  : 0.15,
            animation:
              delay === null
                ? "none"
                : `${keyframe} ${dur}ms ease-in-out ${delay}ms infinite`,
          }}
        />
      ))}
    </span>
  );
}

export default function LoadingState({
  label,
  variant = "Drive",
  tone = "default",
  labelClassName,
  /** the meme feed for the Surfer variant; hosted on Vercel Blob so it plays in
   *  production (the local /public/subway-surfers.mp4 stays gitignored).
   *  Heavily compressed (288px, 20fps, no audio → ~265 KB, from 1.1 MB) to keep
   *  Blob data transfer down. */
  videoSrc = "https://95dnc2a95qgwt9ff.public.blob.vercel-storage.com/subway-surfers-min.mp4",
}: {
  label?: string;
  variant?: string;
  tone?: LoadingStateTone;
  labelClassName?: string;
  videoSrc?: string;
}) {
  const surfer = variant === "Surfer";
  const isInverted = tone === "inverted";
  const resolvedLabel = label ?? (surfer ? "Subway surfing" : "Churning");
  const [videoOk, setVideoOk] = useState(true);
  const { delays, dur, round } = PATTERNS[variant] ?? PATTERNS.Drive;

  const labelEl = (
    <span
      className={`loading-state-label bg-clip-text font-medium text-transparent motion-reduce:animate-none ${
        isInverted ? "motion-reduce:text-white" : "motion-reduce:text-ink"
      } ${labelClassName ?? "text-[13px]"}`}
      style={{
        backgroundImage: isInverted
          ? "linear-gradient(90deg, rgba(255,255,255,0.68) 35%, #FFFFFF 50%, rgba(255,255,255,0.68) 65%)"
          : "linear-gradient(90deg, var(--ink-3) 35%, var(--ink) 50%, var(--ink-3) 65%)",
        backgroundSize: "200% 100%",
        animation: "shimmer-text 1.4s linear infinite",
      }}
    >
      {resolvedLabel}
    </span>
  );

  if (surfer) {
    return (
      <div role="status" className="flex w-fit flex-col items-start">
        <div className="flex items-center gap-2.5">
          <LoaderGrid {...PATTERNS.Drive} tone={tone} />
          {labelEl}
        </div>

        {/* the context card follows the status text it is illustrating */}
        <div
          className="mt-2 w-56 overflow-hidden rounded-[10px] shadow-overlay"
          style={{
            animation: "pop-in 200ms cubic-bezier(0.16,1,0.3,1) both",
            transformOrigin: "top left",
          }}
        >
          <div
            className="relative aspect-video w-full"
            style={{ background: "var(--tooltip-bg)" }}
          >
            {videoOk ? (
              <video
                src={videoSrc}
                autoPlay
                muted
                loop
                playsInline
                onError={() => setVideoOk(false)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1.5">
                <LoaderGrid {...PATTERNS.Drive} tone={tone} />
                <span
                  className="px-3 text-center font-mono text-[10px]"
                  style={{ color: "var(--tooltip-muted)" }}
                >
                  Video unavailable
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <span role="status" className="inline-flex w-fit items-center gap-2.5">
      <LoaderGrid delays={delays} dur={dur} round={round} tone={tone} />
      {labelEl}
    </span>
  );
}

/**
 * Global slow-navigation indicator.
 * Returns `null` during normal loads without mounting hidden animated DOM trees
 * or scheduling eager timers/rAF callbacks during initial hydration.
 * Only activates when an internal client-side route transition takes >450ms.
 */
export function SlowConnectionLoader() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const [slowReason, setSlowReason] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let navShowTimer: number | null = null;
    let navVerySlowTimer: number | null = null;
    let navAutoDismissTimer: number | null = null;
    let settleRaf: number | null = null;

    const clearNavTimers = () => {
      if (navShowTimer !== null) {
        window.clearTimeout(navShowTimer);
        navShowTimer = null;
      }
      if (navVerySlowTimer !== null) {
        window.clearTimeout(navVerySlowTimer);
        navVerySlowTimer = null;
      }
      if (navAutoDismissTimer !== null) {
        window.clearTimeout(navAutoDismissTimer);
        navAutoDismissTimer = null;
      }
    };

    const resetLoader = () => {
      clearNavTimers();
      setSlowReason(null);
    };

    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      settleRaf = window.requestAnimationFrame(() => {
        settleRaf = null;
        resetLoader();
      });
    }

    const handleLinkClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor =
        e.target instanceof Element ? e.target.closest("a") : null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      try {
        const targetUrl = new URL(href, window.location.origin);
        if (targetUrl.origin !== window.location.origin) return;
        if (targetUrl.pathname === pathname) return;
      } catch {
        return;
      }

      clearNavTimers();
      navShowTimer = window.setTimeout(() => {
        setSlowReason("Loading page...");
      }, 450);
      navVerySlowTimer = window.setTimeout(() => {
        setSlowReason("Still loading — slow connection");
      }, 3500);
      navAutoDismissTimer = window.setTimeout(() => {
        setSlowReason(null);
      }, 10000);
    };

    document.addEventListener("click", handleLinkClick);
    window.addEventListener("pageshow", resetLoader);
    window.addEventListener("pagehide", resetLoader);
    window.addEventListener("popstate", resetLoader);
    window.addEventListener("beforeunload", resetLoader);

    return () => {
      if (settleRaf !== null) {
        window.cancelAnimationFrame(settleRaf);
      }
      clearNavTimers();
      document.removeEventListener("click", handleLinkClick);
      window.removeEventListener("pageshow", resetLoader);
      window.removeEventListener("pagehide", resetLoader);
      window.removeEventListener("popstate", resetLoader);
      window.removeEventListener("beforeunload", resetLoader);
    };
  }, [pathname]);

  if (!slowReason) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
    >
      <div
        className="pointer-events-auto"
        style={{
          animation: "pop-in 200ms cubic-bezier(0.16,1,0.3,1) both",
        }}
      >
        <LoadingState variant="Drive" label={slowReason} />
      </div>
    </div>
  );
}

