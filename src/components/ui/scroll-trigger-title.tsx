"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ScrollTriggerTitleProps {
  text: string;
  /** Optional substring inside `text` to highlight (e.g. brand-red accent words) */
  highlight?: string;
  highlightClassName?: string;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
}

interface WordToken {
  word: string;
  highlighted: boolean;
}

function tokenizeWords(text: string, highlight?: string): WordToken[] {
  const trimmed = text.trim();
  if (!highlight) {
    return trimmed
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, highlighted: false }));
  }

  const idx = trimmed.indexOf(highlight);
  if (idx === -1) {
    return trimmed
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, highlighted: false }));
  }

  const before = trimmed.slice(0, idx).trim();
  const match = highlight.trim();
  const after = trimmed.slice(idx + highlight.length).trim();

  const tokens: WordToken[] = [];
  if (before) {
    for (const w of before.split(/\s+/)) {
      if (w) tokens.push({ word: w, highlighted: false });
    }
  }
  for (const w of match.split(/\s+/)) {
    if (w) tokens.push({ word: w, highlighted: true });
  }
  if (after) {
    for (const w of after.split(/\s+/)) {
      if (w) tokens.push({ word: w, highlighted: false });
    }
  }
  return tokens;
}

/**
 * GSAP ScrollTrigger masked word-by-word reveal for display headings.
 * - Lazy-imports `gsap` + `gsap/ScrollTrigger` (shared chunk, zero initial LCP cost)
 * - Defaults to Geist display style: regular weight (400), -0.035em tracking, 1.02em line-height
 * - Uses overflow-hidden word masks with descender padding safe for 1.02em line-height
 * - Respects `prefers-reduced-motion: reduce`
 * - Accessible: preserves full heading text via `aria-label`
 */
export function ScrollTriggerTitle({
  text,
  highlight,
  highlightClassName = "text-brand-red",
  as: Tag = "h2",
  id,
  className,
}: ScrollTriggerTitleProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const tokens = tokenizeWords(text, highlight);

  useEffect(() => {
    const el = headingRef.current;
    if (!el || typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let revertCtx: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([gsapMod, stMod]) => {
        if (cancelled || !headingRef.current) return;
        const gsap = gsapMod.default;
        const { ScrollTrigger } = stMod;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          const wordEls = headingRef.current?.querySelectorAll("[data-st-word]");
          if (!wordEls || wordEls.length === 0) return;

          gsap.fromTo(
            wordEls,
            {
              yPercent: 112,
              opacity: 0,
            },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.055,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: headingRef.current,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }, headingRef);

        revertCtx = () => ctx.revert();
      })
      .catch(() => {
        // Fail safely: leave heading visible
      });

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [text]);

  return (
    <Tag
      ref={headingRef}
      id={id}
      aria-label={text}
      className={cn(
        "font-normal tracking-[-0.035em] leading-[1.02em]",
        className
      )}
    >
      {tokens.map((token, idx) => (
        <span
          key={`${token.word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] mr-[0.26em] last:mr-0"
        >
          <span
            data-st-word
            className={cn(
              "inline-block will-change-transform",
              token.highlighted && highlightClassName
            )}
          >
            {token.word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
