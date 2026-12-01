"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const TOTAL_LOGOS = 34;

const ALL_MARQUEE_LOGOS = Array.from({ length: TOTAL_LOGOS }, (_, index) => {
  const num = index + 1;
  return {
    id: `partner-logo-${num}`,
    src: `/Marquee/${num}.jpg`,
    alt: `SASH Broadband enterprise & institutional partner ${num}`,
  };
});

// Split logos cleanly across the two opposing marquee rows
const TOP_ROW_LOGOS = ALL_MARQUEE_LOGOS.slice(0, 17);
const BOTTOM_ROW_LOGOS = ALL_MARQUEE_LOGOS.slice(17);

interface LogoRowProps {
  logos: typeof ALL_MARQUEE_LOGOS;
  direction: "rtl" | "ltr";
  durationSeconds?: number;
  label: string;
  isVisible: boolean;
  prefersReducedMotion: boolean;
}

function MarqueeLogoTrack({
  logos,
  direction,
  durationSeconds = 40,
  label,
  isVisible,
  prefersReducedMotion,
}: LogoRowProps) {
  const [isHovered, setIsHovered] = useState(false);

  const renderGroup = (isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate ? "true" : undefined}
      className="flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5"
    >
      {logos.map((logo) => (
        <div
          key={`${isDuplicate ? "dup" : "orig"}-${logo.id}`}
          className="h-20 w-40 sm:h-22 sm:w-44 shrink-0 rounded-xl bg-white px-4 py-3 flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5"
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            aria-hidden={isDuplicate ? true : undefined}
            width={128}
            height={52}
            sizes="(max-width: 640px) 96px, 128px"
            quality={100}
            loading="lazy"
            decoding="async"
            className="max-h-12 sm:max-h-14 w-auto max-w-full object-contain select-none pointer-events-none"
          />
        </div>
      ))}
    </div>
  );

  const isRunning = isVisible && !isHovered && !prefersReducedMotion;

  return (
    <div
      role="region"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full overflow-hidden py-1"
    >
      <div
        className="flex w-max items-center"
        style={{
          animationName: prefersReducedMotion ? "none" : "sash-logo-marquee",
          animationDuration: `${durationSeconds}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDirection: direction === "ltr" ? "reverse" : "normal",
          animationPlayState: isRunning ? "running" : "paused",
          willChange: isVisible && !prefersReducedMotion ? "transform" : "auto",
        }}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

export default function Marquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return () => {
        mediaQuery.removeEventListener("change", updateMotionPreference);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(Boolean(entry?.isIntersecting));
      },
      { rootMargin: "100px 0px", threshold: 0.01 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-apple-manual="true"
      aria-label="Partner and client logos"
      className="bg-white text-brand-navy py-12 md:py-16 overflow-hidden"
    >
      {/* Full-width two-row counter-scrolling marquee stage with soft side fades */}
      <div className="relative mx-auto max-w-[1440px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-white via-white/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-white via-white/85 to-transparent"
        />

        <div className="space-y-4 sm:space-y-5">
          {/* Top Marquee Row: Right to Left */}
          <MarqueeLogoTrack
            logos={TOP_ROW_LOGOS}
            direction="rtl"
            durationSeconds={42}
            label="Partner and client logos scrolling right to left"
            isVisible={isVisible}
            prefersReducedMotion={prefersReducedMotion}
          />

          {/* Bottom Marquee Row: Left to Right */}
          <MarqueeLogoTrack
            logos={BOTTOM_ROW_LOGOS}
            direction="ltr"
            durationSeconds={46}
            label="Partner and client logos scrolling left to right"
            isVisible={isVisible}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </div>
    </section>
  );
}
