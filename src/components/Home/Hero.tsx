"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { CAvatar10 } from "@/components/reui/c-avatar-10";
import { openLeadPopup } from "@/components/ui/lead-popup-modal";
import CardCanvasPattern, {
  CardPatternType,
} from "@/components/ui/card-canvas-pattern";
import SingleClientMarquee from "@/components/Service/SingleClientMarquee";
import HeroHighlightStrip from "@/components/Home/HeroHighlightStrip";

interface ServiceHeroSlide {
  id: string;
  serviceLabel: string;
  eyebrow: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
  cardGradient: string;
  bottomTintRgb: string;
  pattern: CardPatternType;
  backgroundImageSrc?: string;
  backgroundImageClassName?: string;
  hideForegroundImage?: boolean;
  ratingScore: string;
  ratingLabel: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

const HERO_SERVICE_SLIDES: ServiceHeroSlide[] = [
  {
    id: "broadband",
    serviceLabel: "Home Fibre Broadband",
    eyebrow: "FIBER BROADBAND ACROSS TAMIL NADU",
    headlinePrefix: "High-Speed Broadband Services",
    headlineHighlight: "Across Tamil Nadu",
    subtitle:
      "Unlimited FTTH fiber broadband plans, free installation, and reliable home & business connectivity across Tamil Nadu. Head office in Tiruvallur.",
    ctaText: "Check Availability",
    ctaHref: "/contact",
    secondaryCtaText: "View All Plans",
    secondaryCtaHref: "/#plans",
    cardGradient:
      "linear-gradient(180deg, #1B4F43 0%, #123931 50%, #09201B 100%)",
    bottomTintRgb: "9, 32, 27",
    pattern: "glyph",
    backgroundImageSrc: "/Hero/broadband-hero-v2.png",
    backgroundImageClassName: "object-[72%_45%]",
    hideForegroundImage: true,
    ratingScore: "4.6",
    ratingLabel: "rating in google",
    imageSrc: "/Hero/Hand Holding Broadband Dashboard Smartphone.png",
    imageAlt: "SASH Broadband ultra-speed network dashboard on smartphone",
    imageWidth: 1247,
    imageHeight: 1261,
  },
  {
    id: "leased-line",
    serviceLabel: "1:1 Internet Leased Line",
    eyebrow: "DEDICATED ENTERPRISE CONNECTIVITY",
    headlinePrefix: "1:1 Dedicated",
    headlineHighlight: "Leased Lines.",
    subtitle:
      "That's the Enterprise advantage — uncontended symmetrical fibre with SLA-backed 99.99% uptime and static IP routing.",
    ctaText: "Get Leased Line Quote",
    ctaHref: "/contact",
    secondaryCtaText: "Check Feasibility",
    secondaryCtaHref: "/contact",
    cardGradient:
      "linear-gradient(180deg, #2C1E18 0%, #1C1410 50%, #0F0A08 100%)",
    bottomTintRgb: "15, 10, 8",
    pattern: "blue-arcs",
    backgroundImageSrc: "/Hero/Right-framed cinematic webcam lifestyle photo (1).png",
    backgroundImageClassName: "object-[72%_25%]",
    hideForegroundImage: true,
    ratingScore: "4.9",
    ratingLabel: "enterprise rating",
    imageSrc: "/Hero/1to1.png",
    imageAlt: "1:1 Enterprise Dedicated Optical Leased Line infrastructure",
    imageWidth: 1856,
    imageHeight: 2304,
  },
  {
    id: "sme-internet",
    serviceLabel: "SME Business Internet",
    eyebrow: "SME BUSINESS BROADBAND",
    headlinePrefix: "Built for growing",
    headlineHighlight: "businesses.",
    subtitle:
      "That's the SME Internet advantage — priority routing, symmetrical bandwidth, and price lock for offices & retail.",
    ctaText: "Explore SME Plans",
    ctaHref: "/sme-internet",
    secondaryCtaText: "Request Callback",
    secondaryCtaHref: "/contact",
    cardGradient:
      "linear-gradient(180deg, #D5F6EC 0%, #B2EAD8 15%, #7BCBBA 32%, #4DA59A 50%, #2E7976 68%, #144C51 84%, #06242B 100%)",
    bottomTintRgb: "38, 28, 22",
    pattern: "glass",
    backgroundImageSrc: "/Hero/Gemini_Generated_Image_tq0ml1tq0ml1tq0m.png",
    backgroundImageClassName: "object-[72%_top]",
    hideForegroundImage: true,
    ratingScore: "4.8",
    ratingLabel: "business rating",
    imageSrc: "/Hero/Business.png",
    imageAlt: "High-speed SME business optical fibre internet setup",
    imageWidth: 1792,
    imageHeight: 2106,
  },
  {
    id: "cctv",
    serviceLabel: "HD IP CCTV Surveillance",
    eyebrow: "SMART PREMISES SURVEILLANCE",
    headlinePrefix: "24/7 Smart",
    headlineHighlight: "CCTV Security.",
    subtitle:
      "That's the SASH Surveillance advantage — live HD mobile viewing and end-to-end IP camera installation.",
    ctaText: "Book Free Site Survey",
    ctaHref: "/contact",
    secondaryCtaText: "Talk to Engineer",
    secondaryCtaHref: "/contact",
    cardGradient:
      "linear-gradient(180deg, #1E242B 0%, #14181D 50%, #0A0C0F 100%)",
    bottomTintRgb: "10, 12, 15",
    pattern: "stripes",
    backgroundImageSrc: "/Hero/Gemini_Generated_Image_ocxib7ocxib7ocxi-clean.png",
    backgroundImageClassName: "object-[75%_center]",
    hideForegroundImage: true,
    ratingScore: "4.7",
    ratingLabel: "security rating",
    imageSrc: "/Hero/cctv.png",
    imageAlt: "24/7 Smart HD IP CCTV premises surveillance monitoring",
    imageWidth: 1792,
    imageHeight: 2070,
  },
  {
    id: "intranet",
    serviceLabel: "Intranet Solutions",
    eyebrow: "MULTI-BRANCH OPTICAL LAN & WAN",
    headlinePrefix: "Secure Multi-Site",
    headlineHighlight: "Intranet.",
    subtitle:
      "That's the Private Network advantage — secure optical LAN interconnecting offices, warehouses, and campuses across Tamil Nadu.",
    ctaText: "Explore Intranet",
    ctaHref: "/intranet",
    secondaryCtaText: "Check Coverage",
    secondaryCtaHref: "/contact",
    cardGradient:
      "linear-gradient(180deg, #1E3A5F 0%, #102442 50%, #081124 100%)",
    bottomTintRgb: "8, 17, 36",
    pattern: "purple-grid",
    backgroundImageSrc: "/Hero/Gemini_Generated_Image_ce00rsce00rsce00-clean.png",
    backgroundImageClassName: "object-[70%_55%]",
    hideForegroundImage: true,
    ratingScore: "4.9",
    ratingLabel: "enterprise LAN rating",
    imageSrc: "/Hero/intranet.png",
    imageAlt: "Secure Multi-Site Optical Intranet and Private WAN infrastructure",
    imageWidth: 1840,
    imageHeight: 1842,
  },
];

export interface HeroOverride {
  eyebrow?: string;
  headlinePrefix?: string;
  headlineHighlight?: string;
  subtitle?: string;
  ctaText?: string;
  secondaryCtaText?: string;
}

export default function Hero({
  initialSlideOverride,
}: {
  initialSlideOverride?: HeroOverride;
} = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mountedSlides, setMountedSlides] = useState<number[]>([0]);
  const [direction, setDirection] = useState(1);
  const [hasTransitioned, setHasTransitioned] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const baseSlide = HERO_SERVICE_SLIDES[activeIndex];
  const currentSlide =
    activeIndex === 0 && initialSlideOverride
      ? { ...baseSlide, ...initialSlideOverride }
      : baseSlide;

  const prewarmSlide = (idx: number) => {
    setMountedSlides((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const activateSlide = (nextIdx: number, dir: number) => {
    setHasTransitioned(true);
    setDirection(dir);
    setActiveIndex(nextIdx);
    setMountedSlides((prev) =>
      prev.includes(nextIdx) ? prev : [...prev, nextIdx]
    );
  };

  // Track Hero visibility with native IntersectionObserver (zero Framer Motion overhead)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause auto-advance & pre-warm when browser tab is hidden so returning never jumps mid-frame
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Pre-warm the next slide's canvas pattern & image 5.5s after active slide loads (2.5s before auto-advance)
  // Keeps Slide 0 as the only mounted slide during initial load / Lighthouse measurement
  useEffect(() => {
    if (!isInView || isTabHidden) return;
    const nextIdx = (activeIndex + 1) % HERO_SERVICE_SLIDES.length;
    if (mountedSlides.includes(nextIdx)) return;

    const prewarmTimer = setTimeout(() => {
      setMountedSlides((prev) =>
        prev.includes(nextIdx) ? prev : [...prev, nextIdx]
      );
    }, 5500);

    return () => clearTimeout(prewarmTimer);
  }, [activeIndex, isInView, isTabHidden, mountedSlides]);

  // Auto-scroll every 8 seconds only while Hero section is in view, unpaused, and tab is visible
  useEffect(() => {
    if (isPaused || !isInView || isTabHidden) return;
    const timer = setTimeout(() => {
      const nextIdx = (activeIndex + 1) % HERO_SERVICE_SLIDES.length;
      setHasTransitioned(true);
      setDirection(1);
      setActiveIndex(nextIdx);
      setMountedSlides((prev) =>
        prev.includes(nextIdx) ? prev : [...prev, nextIdx]
      );
    }, 8000);
    return () => clearTimeout(timer);
  }, [isPaused, isInView, isTabHidden, activeIndex]);

  const goToSlide = (idx: number) => {
    if (idx === activeIndex) return;
    activateSlide(idx, idx > activeIndex ? 1 : -1);
  };

  const handlePrev = () => {
    const nextIdx =
      activeIndex === 0 ? HERO_SERVICE_SLIDES.length - 1 : activeIndex - 1;
    activateSlide(nextIdx, -1);
  };

  const handleNext = () => {
    const nextIdx =
      activeIndex === HERO_SERVICE_SLIDES.length - 1 ? 0 : activeIndex + 1;
    activateSlide(nextIdx, 1);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    setIsPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    setIsPaused(false);
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handlePointerCancel = () => {
    pointerStartRef.current = null;
    setIsPaused(false);
  };

  const prevSlideIdx =
    activeIndex === 0 ? HERO_SERVICE_SLIDES.length - 1 : activeIndex - 1;
  const nextSlideIdx = (activeIndex + 1) % HERO_SERVICE_SLIDES.length;

  return (
    <>
      {/* 1. Full-Width Hero Section with 5 Distinct Canvas Pattern Backgrounds */}
      <section
        ref={sectionRef}
        data-apple-manual="true"
        aria-labelledby="hero-heading"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        data-pattern={currentSlide.pattern}
        style={{
          backgroundImage: currentSlide.cardGradient,
          backgroundColor: "#081141",
        }}
        className="relative w-full min-h-[680px] sm:min-h-[700px] md:min-h-[700px] lg:min-h-0 lg:h-[620px] xl:h-[648px] flex flex-col overflow-hidden select-none font-sans antialiased"
      >
        {/* 5 Distinct Full-Bleed Canvas Background Pattern Layers with Smooth 700ms GPU Cross-Fade */}
        {HERO_SERVICE_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          if (!isCurrent && !mountedSlides.includes(idx)) return null;
          return (
            <div
              key={`canvas-bg-${slide.id}`}
              aria-hidden="true"
              data-pattern={slide.pattern}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-700 ease-in-out pointer-events-none contain-paint transform-gpu will-change-[opacity] z-0 ${isCurrent ? "opacity-100" : "opacity-0"
                }`}
            >
              {slide.backgroundImageSrc ? (
                <>
                  <Image
                    src={slide.backgroundImageSrc}
                    alt=""
                    fill
                    quality={75}
                    priority={idx === 0}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1440px) 1280px, 1600px"
                    decoding={idx === 0 ? "sync" : "async"}
                    className={`object-cover select-none opacity-75 lg:opacity-100 ${slide.backgroundImageClassName ?? "object-center"}`}
                  />
                  {/* Mobile Darkening Scrim + Subtle Desktop Left-Edge Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/45 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/35 lg:via-transparent lg:to-transparent pointer-events-none"
                  />
                </>
              ) : (
                <>
                  <CardCanvasPattern pattern={slide.pattern} />
                  {/* Subtle Content Contrast Scrim for Text Readability without altering the canvas pattern */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/15 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/45 lg:via-black/20 lg:to-transparent pointer-events-none"
                  />
                </>
              )}
            </div>
          );
        })}

        {/* Centered Foreground Content Container Aligned to 12-Column Grid */}
        <div className="container-sash flex-1 flex flex-col lg:block lg:h-full relative">
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            className="w-full flex-1 lg:h-full flex flex-col justify-between lg:grid lg:grid-cols-12 items-stretch relative cursor-grab active:cursor-grabbing touch-pan-y"
          >
            {/* Left Content Column (7 of 12 columns on desktop): Centered on mobile, left-aligned on desktop */}
            <div className="lg:col-span-7 relative z-30 flex flex-col justify-between items-center lg:items-start text-center lg:text-left py-10 px-2 sm:py-12 sm:px-0 md:py-14 lg:py-10 xl:py-12 flex-1 lg:flex-none min-h-0">
              <div
                key={currentSlide.id}
                className={`my-auto max-w-2xl w-full flex flex-col items-center lg:items-start text-center lg:text-left ${hasTransitioned
                    ? direction >= 0
                      ? "animate-hero-slide-in-next"
                      : "animate-hero-slide-in-prev"
                    : ""
                  }`}
              >
                {/* Eyebrow Badge: Solid Red Pill with White Text matching reference */}
                <div className="inline-flex min-h-6 items-center justify-center gap-1.5 rounded-full bg-brand-red px-3.5 py-1 text-xs leading-none font-medium text-white tracking-wide">
                  {currentSlide.eyebrow}
                </div>

                {/* Headline: Clean, Crisp White Typography */}
                <h1
                  id="hero-heading"
                  className="mt-3 sm:mt-4 text-2xl sm:text-3xl lg:text-[40px] xl:text-[44px] leading-[1.08] font-normal tracking-[-0.035em] text-white text-center lg:text-left text-balance"
                >
                  <span>{currentSlide.headlinePrefix} </span>
                  <span>{currentSlide.headlineHighlight}</span>
                </h1>

                {/* Subtitle Description: Centered on mobile, formatted cleanly without hiding */}
                <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-snug sm:leading-relaxed font-normal text-white/85 tracking-[-0.05px] text-center lg:text-left line-clamp-3 sm:line-clamp-2">
                  {currentSlide.subtitle}
                </p>

                {/* Action Buttons: Centered on mobile, start-aligned on desktop */}
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full cursor-default"
                >
                  {currentSlide.ctaHref === "/contact" ? (
                    <button
                      type="button"
                      onClick={() =>
                        openLeadPopup({
                          customerType:
                            currentSlide.id === "broadband"
                              ? "home"
                              : "company",
                          selectedPlan: currentSlide.serviceLabel,
                        })
                      }
                      className="group/cta inline-flex h-10 min-h-[40px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-5 sm:px-6 text-sm font-medium text-white outline-2 -outline-offset-2 outline-white/20 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none cursor-pointer"
                    >
                      <span>{currentSlide.ctaText}</span>
                      <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
                    </button>
                  ) : (
                    <Link
                      href={currentSlide.ctaHref}
                      className="group/cta inline-flex h-10 min-h-[40px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-5 sm:px-6 text-sm font-medium text-white outline-2 -outline-offset-2 outline-white/20 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
                    >
                      <span>{currentSlide.ctaText}</span>
                      <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
                    </Link>
                  )}

                  {currentSlide.secondaryCtaHref === "/contact" ? (
                    <button
                      type="button"
                      onClick={() =>
                        openLeadPopup({
                          customerType:
                            currentSlide.id === "broadband"
                              ? "home"
                              : "company",
                          selectedPlan: currentSlide.serviceLabel,
                        })
                      }
                      className="group/sec inline-flex h-10 min-h-[40px] items-center justify-center gap-1.5 px-2 text-sm font-medium text-white hover:text-white/80 transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none cursor-pointer"
                    >
                      <span>{currentSlide.secondaryCtaText}</span>
                      <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/sec:translate-x-0.5 motion-reduce:transition-none" />
                    </button>
                  ) : (
                    <Link
                      href={currentSlide.secondaryCtaHref}
                      className="group/sec inline-flex h-10 min-h-[40px] items-center justify-center gap-1.5 px-2 text-sm font-medium text-white hover:text-white/80 transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
                    >
                      <span>{currentSlide.secondaryCtaText}</span>
                      <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/sec:translate-x-0.5 motion-reduce:transition-none" />
                    </Link>
                  )}
                </div>

                {/* Social Proof Rating Row: Centered on mobile, start-aligned on desktop */}
                <div className="mt-6 sm:mt-8 flex items-center justify-center lg:justify-start gap-3 w-full">
                  <CAvatar10 />
                  <div className="flex items-center gap-1.5 text-sm font-normal text-white/90">
                    <Star className="size-4 text-amber-400 fill-amber-400" />
                    <span>
                      {currentSlide.ratingScore} {currentSlide.ratingLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Carousel Controls: Centered on mobile, start-aligned on desktop */}
              <div
                onPointerDown={(e) => e.stopPropagation()}
                className="flex items-center justify-center lg:justify-start gap-2.5 pt-6 sm:pt-7 w-full cursor-default"
                aria-label="Hero carousel controls"
              >
                {/* Previous Button */}
                <button
                  type="button"
                  onClick={handlePrev}
                  onMouseEnter={() => prewarmSlide(prevSlideIdx)}
                  onFocus={() => prewarmSlide(prevSlideIdx)}
                  aria-label="Previous slide"
                  className="size-8 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 text-white flex items-center justify-center transition-[background-color,transform] duration-150 ease-[var(--ease-out)] cursor-pointer"
                >
                  <ChevronLeft className="size-4" />
                </button>

                {/* 5 Slides Carousel Indicators */}
                <div className="flex items-center gap-0.5" aria-label="Slide indicators">
                  {HERO_SERVICE_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      onMouseEnter={() => prewarmSlide(idx)}
                      onFocus={() => prewarmSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}: ${slide.serviceLabel}`}
                      aria-current={idx === activeIndex ? "true" : undefined}
                      className="group/dot min-w-6 min-h-6 flex items-center justify-center cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className={`transition-[width,background-color] duration-200 ease-[var(--ease-out)] rounded-full ${idx === activeIndex
                            ? "w-6 sm:w-7 h-1.5 bg-white"
                            : "w-1.5 h-1.5 bg-white/45 group-hover/dot:bg-white/75"
                          }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={handleNext}
                  onMouseEnter={() => prewarmSlide(nextSlideIdx)}
                  onFocus={() => prewarmSlide(nextSlideIdx)}
                  aria-label="Next slide"
                  className="size-8 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 text-white flex items-center justify-center transition-[background-color,transform] duration-150 ease-[var(--ease-out)] cursor-pointer"
                >
                  <ChevronRight className="size-4" />
                </button>

                {/* Slide Counter */}
                <span className="text-xs font-mono font-medium text-white/85 tabular-nums ml-1 select-none">
                  0{activeIndex + 1} / 0{HERO_SERVICE_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Right Side Column (5 of 12 columns on desktop): Pure-CSS GPU-stacked mounted slide images */}
            <div className="lg:col-span-5 relative z-10 w-full h-[312px] sm:h-[384px] lg:h-full min-h-0 hidden lg:flex items-end justify-center lg:justify-end px-4 pt-2 pb-0 sm:px-6 sm:pt-4 sm:pb-0 lg:p-0 shrink-0">
              <div className="relative w-full max-w-[384px] sm:max-w-[504px] lg:max-w-[624px] xl:max-w-[672px] h-full pointer-events-none select-none">
                {HERO_SERVICE_SLIDES.map((slide, idx) => {
                  if (slide.hideForegroundImage) return null;
                  const isCurrent = idx === activeIndex;
                  if (!isCurrent && !mountedSlides.includes(idx)) return null;
                  return (
                    <div
                      key={`hero-img-${slide.id}`}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 flex items-end justify-center lg:justify-end transition-[opacity,transform] duration-300 ease-[var(--ease-out)] will-change-[opacity,transform] motion-reduce:transition-none ${isCurrent
                          ? "opacity-100 translate-x-0 scale-100 z-10"
                          : "opacity-0 translate-x-3 scale-[0.985] pointer-events-none z-0"
                        }`}
                    >
                      <Image
                        src={slide.imageSrc}
                        alt={slide.imageAlt}
                        width={slide.imageWidth}
                        height={slide.imageHeight}
                        quality={100}
                        priority={idx === 0}
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        decoding={idx === 0 ? "sync" : "async"}
                        sizes="(max-width: 640px) 312px, (max-width: 1024px) 384px, 648px"
                        className="block w-full h-auto max-h-[312px] sm:max-h-[384px] lg:max-h-[620px] xl:max-h-[648px] object-contain object-bottom align-bottom mx-auto lg:mx-0"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Zero-cost GPU CSS Bottom Blend Scrim (canvas pattern slides only; keeps photo backgrounds crisp edge-to-edge) */}
        {!currentSlide.backgroundImageSrc && (
          <div
            aria-hidden="true"
            style={{
              backgroundImage: `linear-gradient(to top, rgba(${currentSlide.bottomTintRgb}, 0.68) 0%, rgba(${currentSlide.bottomTintRgb}, 0.22) 55%, rgba(${currentSlide.bottomTintRgb}, 0) 100%)`,
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-15"
          />
        )}
      </section>

      {/* 1.5. Three-Card Fibre Highlights Strip (Below Hero, Above Client Logos) */}
      <HeroHighlightStrip />

      {/* 2. Trusted Company Logos Grid */}
      <SingleClientMarquee
        heading="Trusted by leading companies and institutions across Tamil Nadu"
        headingClassName="text-center text-xs sm:text-sm font-normal text-neutral-600 tracking-[-0.05px]"
        variant="grid"
        className="border-b border-black/[0.05] py-10 sm:py-14"
      />
    </>
  );
}
