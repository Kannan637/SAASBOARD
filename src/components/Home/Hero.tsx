"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { AnimatePresence, motion, useInView, type PanInfo } from "framer-motion";
import {
  Avatar,
  AvatarGroup,
} from "@/components/ui/avatar";
import CardCanvasPattern, {
  CardPatternType,
} from "@/components/ui/card-canvas-pattern";
import SingleClientMarquee from "@/components/Service/SingleClientMarquee";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";

const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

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
  pattern: CardPatternType;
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
    eyebrow: "HIGH-UPTIME BUSINESS BROADBAND",
    headlinePrefix: "Faster speeds.",
    headlineHighlight: "Just for you.",
    subtitle:
      "That's the SASH Fibre Broadband advantage — unlimited data, free installation, and speeds up to 1 Gbps across Thiruvallur & Tamil Nadu.",
    ctaText: "Check Availability",
    ctaHref: "/broadband-services",
    secondaryCtaText: "View All Plans",
    secondaryCtaHref: "/#plans",
    cardGradient:
      "linear-gradient(180deg, #E6CBF8 0%, #C1ABDA 15%, #9287B8 32%, #686193 50%, #444374 68%, #242859 84%, #081141 100%)",
    pattern: "glyph",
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
    ctaHref: "/lease-line",
    secondaryCtaText: "Check Feasibility",
    secondaryCtaHref: "/#contact",
    cardGradient:
      "linear-gradient(180deg, #D4EBFC 0%, #B3D7F7 15%, #7CAFE0 32%, #4F83BE 50%, #2E5C9A 68%, #14376E 84%, #06183B 100%)",
    pattern: "blue-arcs",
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
    secondaryCtaHref: "/#contact",
    cardGradient:
      "linear-gradient(180deg, #D5F6EC 0%, #B2EAD8 15%, #7BCBBA 32%, #4DA59A 50%, #2E7976 68%, #144C51 84%, #06242B 100%)",
    pattern: "glass",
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
    ctaHref: "/cctv",
    secondaryCtaText: "Talk to Engineer",
    secondaryCtaHref: "/#contact",
    cardGradient:
      "linear-gradient(180deg, #FCE0DC 0%, #F6C5BF 15%, #DF9893 32%, #B56B6D 50%, #89464F 68%, #572533 84%, #260C17 100%)",
    pattern: "stripes",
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
    secondaryCtaHref: "/#contact",
    cardGradient:
      "linear-gradient(180deg, #E6CBF8 0%, #C1ABDA 15%, #9287B8 32%, #686193 50%, #444374 68%, #242859 84%, #081141 100%)",
    pattern: "purple-grid",
    ratingScore: "4.9",
    ratingLabel: "enterprise LAN rating",
    imageSrc: "/Hero/intranet.png",
    imageAlt: "Secure Multi-Site Optical Intranet and Private WAN infrastructure",
    imageWidth: 1840,
    imageHeight: 1842,
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [mountedSlides, setMountedSlides] = useState<number[]>([0]);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const currentSlide = HERO_SERVICE_SLIDES[activeIndex];

  const activateSlide = (nextIdx: number, dir: number) => {
    setDirection(dir);
    setActiveIndex(nextIdx);
    setMountedSlides((prev) =>
      prev.includes(nextIdx) ? prev : [...prev, nextIdx]
    );
  };

  // Auto-scroll every 8 seconds only while Hero section is in view (stops when scrolled to another section)
  useEffect(() => {
    if (isPaused || !isInView) return;
    const timer = setInterval(() => {
      const nextIdx =
        activeIndex === HERO_SERVICE_SLIDES.length - 1 ? 0 : activeIndex + 1;
      setDirection(1);
      setActiveIndex(nextIdx);
      setMountedSlides((prev) =>
        prev.includes(nextIdx) ? prev : [...prev, nextIdx]
      );
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused, isInView, activeIndex]);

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

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setIsPaused(false);
    const swipeThreshold = 50;
    const velocityThreshold = 250;

    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      handleNext();
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      handlePrev();
    }
  };

  const textSlideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 24 : -24,
      filter: "blur(3px)",
    }),
    center: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -24 : 24,
      filter: "blur(3px)",
    }),
  };

  const imageSlideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 20 : -20,
      scale: 0.97,
      filter: "blur(3px)",
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      filter: "blur(0px)",
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -20 : 20,
      scale: 0.97,
      filter: "blur(3px)",
    }),
  };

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
        className="relative w-full h-[840px] sm:h-[888px] lg:h-[648px] overflow-hidden select-none font-sans antialiased"
      >
        {/* 5 Distinct Full-Bleed Canvas Background Pattern Layers with Smooth 700ms Cross-Fade */}
        {HERO_SERVICE_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          if (!isCurrent && !mountedSlides.includes(idx)) return null;
          return (
            <div
              key={`canvas-bg-${slide.id}`}
              aria-hidden="true"
              data-pattern={slide.pattern}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out pointer-events-none z-0 ${isCurrent ? "opacity-100" : "opacity-0"
                }`}
            >
              <CardCanvasPattern pattern={slide.pattern} />
              {/* Subtle Content Contrast Scrim for Text Readability without altering the canvas pattern */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/15 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/45 lg:via-black/20 lg:to-transparent pointer-events-none"
              />
            </div>
          );
        })}

        {/* Centered Foreground Content Container Aligned to 12-Column Grid */}
        <div className="container-sash h-full relative">
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragSnapToOrigin
            dragElastic={0.2}
            onDragStart={() => setIsPaused(true)}
            onDragEnd={handleDragEnd}
            className="w-full h-full flex flex-col justify-between lg:grid lg:grid-cols-12 items-stretch relative cursor-grab active:cursor-grabbing touch-pan-y"
          >
            {/* Left Content Column (7 of 12 columns on desktop): Centered on mobile, left-aligned on desktop */}
            <div className="lg:col-span-7 relative z-30 flex flex-col justify-between items-center lg:items-start text-center lg:text-left py-6 px-2 sm:py-8 sm:px-0 lg:py-10 xl:py-12 flex-1 lg:flex-none min-h-0">
                  <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                    <motion.div
                      key={currentSlide.id}
                      custom={direction}
                      variants={textSlideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: HERO_EASE }}
                      className="my-auto max-w-2xl w-full flex flex-col items-center lg:items-start text-center lg:text-left"
                    >
                      {/* Eyebrow Badge: Solid Red Pill with White Text matching reference */}
                      <div className="inline-flex min-h-6 items-center justify-center gap-1.5 rounded-full bg-brand-red px-3.5 py-1 text-xs leading-none font-medium text-white tracking-wide">
                        {currentSlide.eyebrow}
                      </div>

                      {/* Headline: Clean, Crisp White Typography (wrapped & centered on mobile, single line on xl desktop) */}
                      <h1
                        id="hero-heading"
                        className="mt-3 sm:mt-4 text-2xl sm:text-3xl lg:text-[40px] xl:text-[44px] lg:leading-[50px] font-medium tracking-[-0.02em] text-white text-center lg:text-left text-balance xl:whitespace-nowrap"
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
                        <Link
                          href={currentSlide.ctaHref}
                          className="group/cta inline-flex h-10 min-h-[40px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-5 sm:px-6 text-sm font-medium text-white outline-2 -outline-offset-2 outline-white/20 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
                        >
                          <span>{currentSlide.ctaText}</span>
                          <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
                        </Link>

                        <Link
                          href={currentSlide.secondaryCtaHref}
                          className="group/sec inline-flex h-10 min-h-[40px] items-center justify-center gap-1.5 px-2 text-sm font-medium text-white hover:text-white/80 transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
                        >
                          <span>{currentSlide.secondaryCtaText}</span>
                          <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/sec:translate-x-0.5 motion-reduce:transition-none" />
                        </Link>
                      </div>

                      {/* Social Proof Rating Row: Centered on mobile, start-aligned on desktop */}
                      <div className="mt-6 sm:mt-8 flex items-center justify-center lg:justify-start gap-3 w-full">
                        <AvatarGroup className="flex -space-x-1.5 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-white/80">
                          <Avatar size="sm" className="size-6 ring-2 ring-white/80 overflow-hidden shadow-xs bg-red-10">
                            <Image
                              src="/avatars/avatar-1.png"
                              alt="Satisfied SASH broadband customer 1"
                              width={24}
                              height={24}
                              sizes="24px"
                              quality={100}
                              className="size-full rounded-full object-cover"
                            />
                          </Avatar>
                          <Avatar size="sm" className="size-6 ring-2 ring-white/80 overflow-hidden shadow-xs bg-red-10">
                            <Image
                              src="/avatars/avatar-2.png"
                              alt="Satisfied SASH broadband customer 2"
                              width={24}
                              height={24}
                              sizes="24px"
                              quality={100}
                              className="size-full rounded-full object-cover"
                            />
                          </Avatar>
                          <Avatar size="sm" className="size-6 ring-2 ring-white/80 overflow-hidden shadow-xs bg-red-10">
                            <Image
                              src="/avatars/avatar-3.png"
                              alt="Satisfied SASH broadband customer 3"
                              width={24}
                              height={24}
                              sizes="24px"
                              quality={100}
                              className="size-full rounded-full object-cover"
                            />
                          </Avatar>
                        </AvatarGroup>
                        <div className="flex items-center gap-1.5 text-sm font-normal text-white/90">
                          <Star className="size-4 text-amber-400 fill-amber-400" />
                          <span>
                            {currentSlide.ratingScore} {currentSlide.ratingLabel}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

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
                      aria-label="Previous slide"
                      className="size-8 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-[background-color,transform] duration-150 ease-[var(--ease-out)] cursor-pointer backdrop-blur-xs"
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
                      aria-label="Next slide"
                      className="size-8 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-[background-color,transform] duration-150 ease-[var(--ease-out)] cursor-pointer backdrop-blur-xs"
                    >
                      <ChevronRight className="size-4" />
                    </button>

                    {/* Slide Counter */}
                    <span className="text-xs font-mono font-medium text-white/85 tabular-nums ml-1 select-none">
                      0{activeIndex + 1} / 0{HERO_SERVICE_SLIDES.length}
                    </span>
                  </div>
                </div>

            {/* Right Side Column (5 of 12 columns on desktop): Centered on mobile, right-aligned on desktop */}
            <div className="lg:col-span-5 relative z-10 w-full h-[312px] sm:h-[384px] lg:h-full min-h-0 flex items-end justify-center lg:justify-end px-4 pt-2 pb-0 sm:px-6 sm:pt-4 sm:pb-0 lg:p-0 shrink-0">
              <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                <motion.div
                  key={`hero-img-${currentSlide.id}`}
                  custom={direction}
                  variants={imageSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: HERO_EASE }}
                  className="relative w-full max-w-[384px] sm:max-w-[504px] lg:max-w-[624px] xl:max-w-[672px] h-full flex items-end justify-center lg:justify-end pointer-events-none select-none translate-x-0"
                >
                  <Image
                    src={currentSlide.imageSrc}
                    alt={currentSlide.imageAlt}
                    width={currentSlide.imageWidth}
                    height={currentSlide.imageHeight}
                    quality={100}
                    priority={activeIndex === 0}
                    fetchPriority={activeIndex === 0 ? "high" : "auto"}
                    sizes="(max-width: 640px) 312px, (max-width: 1024px) 384px, 648px"
                    className="block w-full h-auto max-h-[312px] sm:max-h-[384px] lg:max-h-[648px] object-contain object-bottom align-bottom mx-auto lg:mx-0"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Magic UI ProgressiveBlur at Hero Bottom (above hero image z-10, below hero text & UI z-30) */}
        <ProgressiveBlur
          position="bottom"
          height="110px"
          blurLevels={[1, 3, 6, 12]}
          className="z-15"
        />
      </section>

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
