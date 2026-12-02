"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ScrollTriggerTitle } from "@/components/ui/scroll-trigger-title";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  BatteryFull,
  Globe,
  Headphones,
  RotateCcw,
  Router,
  Signal,
  Wifi,
  Zap,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import type { StickerMarker } from "@/components/ui/cobe-globe-stickers";

const GlobeStickers = dynamic(
  () =>
    import("@/components/ui/cobe-globe-stickers").then(
      (mod) => mod.GlobeStickers
    ),
  { ssr: false }
);

const LazyGauge = dynamic(
  () => import("@/components/charts/gauge").then((mod) => mod.Gauge),
  { ssr: false }
);
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { HexagonPattern } from "@/components/ui/hexagon-pattern";
import { DotPattern } from "@/components/ui/dot-pattern";
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern";
import { StripedPattern } from "@/components/magicui/striped-pattern";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface FeatureCardTheme {
  solidPastelBg: string;
  borderColor: string;
  cardShadow: string;
  mediaGradient: string;
  mediaInnerShadow: string;
  bottomBridgeGradient: string;
  titleAreaGradient: string;
  titleAreaInnerShadow: string;
  eyebrowColor: string;
}

export const FEATURE_CARD_THEMES: Record<string, FeatureCardTheme> = {
  // Card 1: Minimal Pastel Rose-Pink + Soft Crimson Inner Shadow
  fibre: {
    solidPastelBg: "#FFF0F3",
    borderColor: "rgba(225, 29, 72, 0.10)",
    cardShadow:
      "inset 0 0 18px rgba(225, 29, 72, 0.04), 0 8px 24px rgba(15, 27, 61, 0.04)",
    mediaGradient:
      "linear-gradient(145deg, #FFF5F6 0%, #FEE9EC 40%, #FDD5DA 75%, #FCC3CB 100%)",
    mediaInnerShadow:
      "inset 0 0 32px rgba(225, 29, 72, 0.10), inset 0 6px 16px rgba(251, 113, 133, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.8)",
    bottomBridgeGradient:
      "linear-gradient(180deg, rgba(254,213,218,0) 0%, rgba(255,240,243,0.7) 50%, #FFF0F3 100%)",
    titleAreaGradient:
      "linear-gradient(180deg, #FFF0F3 0%, #FFF5F7 60%, #FFFFFF 100%)",
    titleAreaInnerShadow:
      "inset 0 -8px 18px rgba(225, 29, 72, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
    eyebrowColor: "text-rose-700",
  },
  // Card 2: Minimal Pastel Sky-Blue + Soft Cobalt Inner Shadow
  router: {
    solidPastelBg: "#F0F9FF",
    borderColor: "rgba(2, 132, 199, 0.10)",
    cardShadow:
      "inset 0 0 18px rgba(2, 132, 199, 0.04), 0 8px 24px rgba(15, 27, 61, 0.04)",
    mediaGradient:
      "linear-gradient(145deg, #F0F9FF 0%, #E0F2FE 40%, #BAE6FD 75%, #93C5FD 100%)",
    mediaInnerShadow:
      "inset 0 0 32px rgba(2, 132, 199, 0.10), inset 0 6px 16px rgba(56, 189, 248, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.8)",
    bottomBridgeGradient:
      "linear-gradient(180deg, rgba(186,230,253,0) 0%, rgba(240,249,255,0.7) 50%, #F0F9FF 100%)",
    titleAreaGradient:
      "linear-gradient(180deg, #F0F9FF 0%, #F5FAFF 60%, #FFFFFF 100%)",
    titleAreaInnerShadow:
      "inset 0 -8px 18px rgba(2, 132, 199, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
    eyebrowColor: "text-sky-700",
  },
  // Card 3: Minimal Pastel Lavender-Violet + Soft Amethyst Inner Shadow
  isp: {
    solidPastelBg: "#FAF5FF",
    borderColor: "rgba(124, 58, 237, 0.10)",
    cardShadow:
      "inset 0 0 18px rgba(124, 58, 237, 0.04), 0 8px 24px rgba(15, 27, 61, 0.04)",
    mediaGradient:
      "linear-gradient(145deg, #FAF5FF 0%, #F3E8FF 40%, #E9D5FF 75%, #D8B4FE 100%)",
    mediaInnerShadow:
      "inset 0 0 32px rgba(124, 58, 237, 0.10), inset 0 6px 16px rgba(168, 85, 247, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.8)",
    bottomBridgeGradient:
      "linear-gradient(180deg, rgba(233,213,255,0) 0%, rgba(250,245,255,0.7) 50%, #FAF5FF 100%)",
    titleAreaGradient:
      "linear-gradient(180deg, #FAF5FF 0%, #FCF9FF 60%, #FFFFFF 100%)",
    titleAreaInnerShadow:
      "inset 0 -8px 18px rgba(124, 58, 237, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
    eyebrowColor: "text-purple-700",
  },
  // Card 4: Minimal Pastel Peach-Amber + Soft Tangerine Inner Shadow
  support: {
    solidPastelBg: "#FFF7ED",
    borderColor: "rgba(234, 88, 12, 0.10)",
    cardShadow:
      "inset 0 0 18px rgba(234, 88, 12, 0.04), 0 8px 24px rgba(15, 27, 61, 0.04)",
    mediaGradient:
      "linear-gradient(145deg, #FFF7ED 0%, #FFEDD5 40%, #FED7AA 75%, #FDBA74 100%)",
    mediaInnerShadow:
      "inset 0 0 32px rgba(234, 88, 12, 0.10), inset 0 6px 16px rgba(251, 146, 60, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.8)",
    bottomBridgeGradient:
      "linear-gradient(180deg, rgba(254,215,170,0) 0%, rgba(255,247,237,0.7) 50%, #FFF7ED 100%)",
    titleAreaGradient:
      "linear-gradient(180deg, #FFF7ED 0%, #FFFAF5 60%, #FFFFFF 100%)",
    titleAreaInnerShadow:
      "inset 0 -8px 18px rgba(234, 88, 12, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
    eyebrowColor: "text-orange-700",
  },
};

const CARD_BG_GRADIENT =
  "bg-[linear-gradient(145deg,#FFF8F8_0%,#FEEBEA_40%,#FDD7D5_75%,#FCC7C3_100%)]";

const CARD_BOTTOM_BLEND =
  "pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.45)_40%,rgba(255,255,255,0.85)_75%,#FFFFFF_100%)]";

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

export interface FlippableFeatureCardProps {
  className?: string;
  ariaLabel: string;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  autoFlip?: boolean;
  theme?: FeatureCardTheme;
}

/**
 * 3D Flippable Feature Card:
 * Flips 180deg on desktop hover or mobile tap to reveal full description and feature points.
 * Front face shows visual stage + title only with matching pastel border & inner shadow.
 * Back face remains clean white with no inner shadow.
 */
export function FlippableFeatureCard({
  className = "",
  ariaLabel,
  frontContent,
  backContent,
  autoFlip = false,
  theme,
}: FlippableFeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const hasUserInteracted = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!autoFlip || hasUserInteracted.current) return;
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let flipTimer: ReturnType<typeof setTimeout> | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          flipTimer = setTimeout(() => {
            if (!hasUserInteracted.current) {
              setIsFlipped(true);
            }
          }, 500);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (flipTimer) clearTimeout(flipTimer);
    };
  }, [autoFlip]);

  const handleCardClick = (e: React.MouseEvent) => {
    // If the click originated from an interactive link or CTA inside, let it navigate
    const target = e.target as HTMLElement;
    if (target.closest("a") || target.closest("button:not([data-flip-trigger])")) {
      return;
    }
    hasUserInteracted.current = true;
    setIsFlipped((prev) => !prev);
  };

  return (
    <motion.article
      ref={cardRef}
      variants={cardItemVariants}
      className={`group/flip relative h-full min-h-[440px] min-[360px]:min-h-[460px] sm:min-h-[480px] [perspective:1200px] select-none cursor-pointer ${className}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          hasUserInteracted.current = true;
          setIsFlipped((prev) => !prev);
        }
      }}
      aria-expanded={isFlipped}
      aria-label={ariaLabel}
    >
      <div
        className="relative w-full h-full transition-transform duration-450 ease-[var(--ease-out)]"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped && !shouldReduceMotion ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front Face: Visual Stage + Title with Matching Pastel Border & Inner Shadow */}
        <div
          className="w-full h-full flex flex-col justify-between text-brand-navy border rounded-[28px] overflow-hidden"
          style={{
            backgroundColor: theme?.solidPastelBg || "#FFFFFF",
            borderColor: theme?.borderColor || "rgba(0, 0, 0, 0.08)",
            boxShadow: theme?.cardShadow || "none",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {frontContent}
        </div>

        {/* Back Face: Solid pastel color matching front */}
        <div
          className="absolute inset-0 w-full h-full flex flex-col justify-between text-brand-navy border rounded-[28px] shadow-none overflow-hidden p-7 sm:p-8 lg:p-9 z-20"
          style={{
            backgroundColor: theme?.solidPastelBg || "#FFFFFF",
            borderColor: theme?.borderColor || "rgba(0, 0, 0, 0.08)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {backContent}
        </div>
      </div>
    </motion.article>
  );
}

export function FeatureCard({
  className = "",
  cardClassName = "",
  ariaLabel,
  children,
}: {
  className?: string;
  cardClassName?: string;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <motion.article
      variants={cardItemVariants}
      className={`group relative h-full ${className}`}
      role="region"
      aria-label={ariaLabel}
    >
      <Card
        className={`relative h-full border border-black/[0.08] bg-white text-brand-navy rounded-[28px] shadow-none ${cardClassName}`}
      >
        {children}
      </Card>
    </motion.article>
  );
}

const SPEED_ANIMATION_STEPS = [
  { value: 75, mbps: 780 },
  { value: 90, mbps: 940 },
  { value: 100, mbps: 1000 },
  { value: 82, mbps: 860 },
  { value: 95, mbps: 990 },
] as const;

/**
 * Card 01 — 100% Optical Fibre (Top-Left Wide Hero Bento: 8 of 12 columns on desktop)
 * Top: 45% Visible iPhone on Gradient Background with Animated Bklit Studio Gauge
 * Below: Title & Description
 */
export function FibreSpeedCard() {
  const gaugeRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gaugeRef, { once: false, amount: 0.2 });
  const hasEnteredGauge = useInView(gaugeRef, {
    once: true,
    margin: "200px 0px",
  });
  const shouldReduceMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const theme = FEATURE_CARD_THEMES.fibre;

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % SPEED_ANIMATION_STEPS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isInView, shouldReduceMotion]);

  const activeStep = SPEED_ANIMATION_STEPS[stepIndex];
  const gaugeValue = !isInView ? 0 : isHovered ? 100 : activeStep.value;
  const gaugeCenterValue = !isInView ? 0 : isHovered ? 1000 : activeStep.mbps;

  return (
    <FlippableFeatureCard
      autoFlip={false}
      ariaLabel="100% Optical Fibre — Up to 1 Gbps"
      className="col-span-12 md:col-span-6"
      theme={theme}
      frontContent={
        <CardContent
          ref={gaugeRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative z-10 p-0 flex-1 flex flex-col justify-between overflow-hidden h-full"
        >
          {/* Top iPhone Section with Pastel Gradient Background (Edge-to-Edge) */}
          <div
            className="relative w-full flex-1 min-h-[260px] min-[360px]:min-h-[285px] sm:min-h-[310px] overflow-hidden pt-3 min-[360px]:pt-4 sm:pt-6 px-3 flex flex-col justify-end items-center"
            style={{ background: theme.mediaGradient }}
          >
            {/* Magic UI HexagonPattern in Existing Rose-Pink Color */}
            <HexagonPattern
              radius={26}
              gap={2}
              className="z-0 stroke-rose-500/20 fill-rose-500/10"
            />

            {/* Colored Inner Shadow Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{ boxShadow: theme.mediaInnerShadow }}
            />

            {/* Smooth Blend into Bottom Title Area */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 z-20"
              style={{ background: theme.bottomBridgeGradient }}
            />

            {/* iPhone Hardware Mockup (Top-Center Aligned Speed Meter) */}
            <div className="relative z-10 mx-auto w-[270px] min-[360px]:w-[300px] sm:w-[340px] shrink-0 flex flex-col justify-end">
              {/* Visible Viewport Window */}
              <div className="relative h-[250px] min-[360px]:h-[275px] sm:h-[305px] w-full overflow-hidden">
                {/* Full iPhone Container */}
                <div className="relative h-[530px] min-[360px]:h-[590px] sm:h-[665px] w-full">
                  {/* Inner iOS Screen — Remains White */}
                  <div className="absolute left-[2.9%] right-[2.9%] top-[1.4%] bottom-[1.4%] z-10 overflow-hidden rounded-[38px] min-[360px]:rounded-[46px] sm:rounded-[52px] bg-white flex flex-col items-center">
                    {/* iOS Status Bar */}
                    <div className="w-full shrink-0 flex h-[34px] min-[360px]:h-[38px] sm:h-[44px] items-center justify-between px-5 min-[360px]:px-7 sm:px-8 pt-1.5 min-[360px]:pt-2">
                      <span className="text-[11px] min-[360px]:text-[12px] sm:text-[13px] font-medium text-brand-navy">
                        9:41
                      </span>
                      <div className="flex items-center gap-1.5 text-brand-navy">
                        <Signal size={13} />
                        <Wifi size={13} />
                        <BatteryFull size={15} />
                      </div>
                    </div>

                    {/* Bklit Studio Gauge Chart Aligned in Top Center of Phone Screen */}
                    <div className="w-full flex items-center justify-center pt-0.5 sm:pt-1 px-3 min-[360px]:px-4 sm:px-6">
                      <div className="w-full aspect-square max-w-[205px] min-[360px]:max-w-[230px] sm:max-w-[270px] mx-auto flex items-center justify-center">
                        {hasEnteredGauge ? (
                          <LazyGauge
                            value={gaugeValue}
                            centerValue={gaugeCenterValue}
                            defaultLabel="Peak FTTH Speed"
                            suffix=" Mbps"
                            startAngle={135}
                            endAngle={405}
                            totalNotches={40}
                            spacing={25}
                            notchCornerRadius={0}
                            notchLengthPercent={100}
                            useGradient={false}
                            inactiveFillOpacity={0.4}
                            activeFillOpacity={1}
                            enterTransition={{
                              type: "tween",
                              duration: 1.1,
                              ease: [0.85, 0, 0.15, 1],
                            }}
                            enterStaggerScale={1.0}
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center text-center select-none">
                            <span className="text-2xl sm:text-3xl font-semibold tabular-nums text-brand-navy">
                              780 Mbps
                            </span>
                            <span className="mt-1 text-xs font-medium text-neutral-600">
                              Peak FTTH Speed
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Hardware iPhone Frame Overlay (/Frame/Iphone Frame.png) */}
                  <Image
                    src="/Frame/Iphone%20Frame.png"
                    alt=""
                    aria-hidden="true"
                    width={484}
                    height={876}
                    sizes="(max-width: 640px) 640px, 1080px"
                    quality={100}
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none select-none absolute left-[-126.45%] top-[-3.2%] w-[352.48%] h-[105.25%] max-w-none z-20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Front Bottom: Title Area with Matching Pastel Gradient & Inner Shadow */}
          <div
            className="relative z-20 px-5 min-[360px]:px-6 sm:px-7 pt-4 pb-5 sm:pb-6 mt-auto w-full flex items-center justify-between"
            style={{
              background: theme.titleAreaGradient,
              boxShadow: theme.titleAreaInnerShadow,
            }}
          >
            <div>
              <p className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${theme.eyebrowColor}`}>
                100% Optical Fibre
              </p>
              <CardTitle className="text-brand-navy !text-lg min-[360px]:!text-xl sm:!text-2xl font-semibold tracking-normal">
                Up to 1 Gbps
              </CardTitle>
            </div>
            <svg
              data-flip-trigger="true"
              aria-hidden="true"
              className="size-9 sm:size-10 shrink-0 cursor-pointer select-none"
              viewBox="0 0 40 40"
              fill="none"
            >
              <mask id="plus-mask-fibre">
                <rect width="40" height="40" rx="14" fill="white" />
                <path
                  d="M20 11v18M11 20h18"
                  stroke="black"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </mask>
              <rect
                width="40"
                height="40"
                rx="14"
                fill="#000000"
                mask="url(#plus-mask-fibre)"
              />
            </svg>
          </div>
        </CardContent>
      }
      backContent={
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6 sm:mb-7">
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white/90 border border-brand-red/25 text-brand-red flex items-center justify-center shrink-0 shadow-xs">
                <Zap className="size-6 sm:size-7" />
              </div>
              <span className="text-neutral-600 hover:text-brand-navy text-xs font-medium inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 hover:bg-white border border-black/5 transition-colors">
                <RotateCcw className="size-3" />
                <span className="hidden min-[400px]:inline">Flip back</span>
              </span>
            </div>

            <h3 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-tight leading-[1.28] mb-5 sm:mb-6">
              Up to 1 Gbps Ultra-Speed FTTH Pure Optical Fibre
            </h3>

            <ul className="space-y-3 sm:space-y-3.5">
              {[
                "Symmetrical 1:1 upload & download bandwidth up to 1000 Mbps",
                "Ultra-low latency (<5ms) engineered for 4K streaming and pro gaming",
                "Dedicated GPON optical fiber directly routed to your premise",
                "True unlimited data with zero peak-time speed throttling",
              ].map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-neutral-800 text-sm sm:text-[15px] leading-relaxed">
                  <span className="size-1.5 rounded-full bg-neutral-900 shrink-0 mt-2" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      }
    />
  );
}

/**
 * Card 02 — Free Router & Setup (Top-Right: 6 of 12 columns on desktop)
 */
export function RouterSetupCard() {
  const theme = FEATURE_CARD_THEMES.router;

  return (
    <FlippableFeatureCard
      ariaLabel="Free router and setup — ₹0 Setup Cost"
      className="col-span-12 md:col-span-6"
      theme={theme}
      frontContent={
        <CardContent className="relative z-10 p-0 flex-1 flex flex-col justify-between overflow-hidden h-full">
          {/* Top Visual Stage with Pastel Gradient Background (Edge-to-Edge) */}
          <div
            className="relative w-full flex-1 min-h-[260px] min-[360px]:min-h-[285px] sm:min-h-[310px] overflow-hidden flex flex-col justify-between p-3 min-[360px]:p-3.5 sm:p-4 select-none group/router"
            style={{ background: theme.mediaGradient }}
          >
            {/* Magic UI DotPattern in Existing Sky-Blue Color */}
            <DotPattern
              width={18}
              height={18}
              cr={1.25}
              className="z-0 text-sky-600/25"
            />

            {/* Colored Inner Shadow Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{ boxShadow: theme.mediaInnerShadow }}
            />

            {/* Smooth Blend into Bottom Title Area */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 z-20"
              style={{ background: theme.bottomBridgeGradient }}
            />

            {/* Top Badges Bar: ₹0 Setup Cost */}
            <div className="relative z-30 w-full flex items-center justify-between gap-2">
              <span className="inline-flex min-h-6 items-center gap-1.5 rounded-full bg-brand-navy px-2.5 font-mono text-[10px] min-[360px]:text-[11px] font-semibold uppercase tracking-wider text-white shadow-xs border border-white/20">
                <Router className="w-3.5 h-3.5" aria-hidden="true" />
                <span>₹0 Setup Cost</span>
              </span>
            </div>

            {/* Centered Router Product Visual */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto py-1">
              <div className="relative w-36 h-36 min-[360px]:w-44 min-[360px]:h-44 sm:w-52 sm:h-52 flex items-center justify-center drop-shadow-[0_16px_32px_rgba(1,13,59,0.26)] transition-transform duration-300 ease-out group-hover/router:scale-[1.06]">
                <Image
                  src="/Service/BroadBand.webp"
                  alt="Pre-configured dual-band Wi-Fi router"
                  width={208}
                  height={208}
                  sizes="(max-width: 640px) 176px, 208px"
                  quality={100}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain select-none"
                />
              </div>
            </div>
          </div>

          {/* Front Bottom: Title Area with Matching Pastel Gradient & Inner Shadow */}
          <div
            className="relative z-20 px-5 min-[360px]:px-6 sm:px-7 pt-4 pb-5 sm:pb-6 mt-auto w-full flex items-center justify-between"
            style={{
              background: theme.titleAreaGradient,
              boxShadow: theme.titleAreaInnerShadow,
            }}
          >
            <div>
              <p className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${theme.eyebrowColor}`}>
                Hardware & Setup
              </p>
              <CardTitle className="text-brand-navy !text-lg min-[360px]:!text-xl sm:!text-2xl font-semibold tracking-normal">
                Free router and setup
              </CardTitle>
            </div>
            <svg
              data-flip-trigger="true"
              aria-hidden="true"
              className="size-9 sm:size-10 shrink-0 cursor-pointer select-none"
              viewBox="0 0 40 40"
              fill="none"
            >
              <mask id="plus-mask-router">
                <rect width="40" height="40" rx="14" fill="white" />
                <path
                  d="M20 11v18M11 20h18"
                  stroke="black"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </mask>
              <rect
                width="40"
                height="40"
                rx="14"
                fill="#000000"
                mask="url(#plus-mask-router)"
              />
            </svg>
          </div>
        </CardContent>
      }
      backContent={
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6 sm:mb-7">
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white/90 border border-sky-400/25 text-sky-600 flex items-center justify-center shrink-0 shadow-xs">
                <Router className="size-6 sm:size-7" />
              </div>
              <span className="text-neutral-600 hover:text-brand-navy text-xs font-medium inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 hover:bg-white border border-black/5 transition-colors">
                <RotateCcw className="size-3" />
                <span className="hidden min-[400px]:inline">Flip back</span>
              </span>
            </div>

            <h3 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-tight leading-[1.28] mb-5 sm:mb-6">
              Free Dual-Band Gigabit Wi-Fi Router & Setup
            </h3>

            <ul className="space-y-3 sm:space-y-3.5">
              {[
                "Complimentary Gigabit dual-band (2.4 GHz + 5 GHz) Wi-Fi router",
                "Free doorstep professional optical fiber cabling & termination",
                "Fast same-day or 24-48h activation with on-site technician test",
                "Pre-configured WPA3 security with instant plug-and-play setup",
              ].map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-neutral-800 text-sm sm:text-[15px] leading-relaxed">
                  <span className="size-1.5 rounded-full bg-neutral-900 shrink-0 mt-2" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      }
    />
  );
}

const TAMIL_NADU_ONLY_MARKER: StickerMarker[] = [
  {
    id: "tamilnadu",
    location: [13.0827, 80.2707],
    size: 0.12,
    sticker: (
      <div className="flex flex-col items-center pointer-events-none select-none">
        <span className="text-2xl filter drop-shadow-[0_2px_8px_rgba(1,13,59,0.6)]">
          📍
        </span>
        <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-brand-navy px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white uppercase tracking-wider shadow-lg border border-white/40">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-ping" />
          Tamil Nadu
        </span>
      </div>
    ),
  },
];

/**
 * Card 03 — Licensed ISP (Bottom-Left: 6 of 12 columns on desktop)
 * Top features a dramatic 45% close-up 3D Cobe Globe highlighting Tamil Nadu alone.
 */
export function LicensedISPCARD() {
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: false, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();
  const theme = FEATURE_CARD_THEMES.isp;

  return (
    <FlippableFeatureCard
      ariaLabel="Licensed ISP serving Tamil Nadu"
      className="col-span-12 md:col-span-6"
      theme={theme}
      frontContent={
        <CardContent className="relative z-10 p-0 flex-1 flex flex-col justify-between overflow-hidden h-full">
          {/* Top Globe Visual Stage: Tamil Nadu Clearly Visible on Pastel Gradient (Edge-to-Edge) */}
          <div
            ref={stageRef}
            className={`relative w-full flex-1 min-h-[260px] min-[360px]:min-h-[285px] sm:min-h-[310px] overflow-hidden flex flex-col justify-between p-3 min-[360px]:p-3.5 sm:p-4 select-none group/globe ${
              !isInView || shouldReduceMotion
                ? "[&_.animate-ping]:[animation-play-state:paused] [&_.animate-pulse]:[animation-play-state:paused]"
                : ""
            }`}
            style={{ background: theme.mediaGradient }}
          >
            {/* Magic UI InteractiveGridPattern in Existing Lavender-Purple Color */}
            <InteractiveGridPattern
              width={32}
              height={32}
              squares={[24, 14]}
              className="z-0 text-purple-500/20"
              squaresClassName="stroke-purple-500/20 hover:fill-purple-500/15"
            />

            {/* Colored Inner Shadow Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{ boxShadow: theme.mediaInnerShadow }}
            />

            {/* Smooth Blend at the Meeting Point */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 z-20"
              style={{ background: theme.bottomBridgeGradient }}
            />

            {/* Top Badges Bar: Tamil Nadu Circle */}
            <div className="relative z-30 w-full flex items-center justify-between gap-2 pointer-events-none">
              <span className="inline-flex min-h-6 items-center gap-1.5 rounded-full bg-brand-navy px-2.5 font-mono text-[10px] min-[360px]:text-[11px] font-semibold uppercase tracking-wider text-white shadow-xs border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                <span>Tamil Nadu Circle</span>
              </span>
            </div>

            {/* 3D Cobe Globe: Rotating Light-Theme Globe Matched to Card Gradient */}
            <div className="pointer-events-auto absolute -bottom-[80px] min-[360px]:-bottom-[90px] sm:-bottom-[100px] left-1/2 -translate-x-1/2 w-[340px] h-[340px] min-[360px]:w-[380px] min-[360px]:h-[380px] sm:w-[410px] sm:h-[410px] flex items-center justify-center z-10">
              <GlobeStickers
                markers={TAMIL_NADU_ONLY_MARKER}
                initialPhi={3.36}
                initialTheta={0.05}
                speed={shouldReduceMotion ? 0 : 0.0022}
                active={isInView && !shouldReduceMotion}
                dark={0}
                baseColor={[0.94, 0.96, 1]}
                markerColor={[0.871, 0.012, 0.008]}
                glowColor={[1, 1, 1]}
                diffuse={1.2}
                mapBrightness={6}
                scale={1.04}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Front Bottom: Title Area with Matching Pastel Gradient & Inner Shadow */}
          <div
            className="relative z-20 px-5 min-[360px]:px-6 sm:px-7 pt-4 pb-5 sm:pb-6 mt-auto w-full flex items-center justify-between"
            style={{
              background: theme.titleAreaGradient,
              boxShadow: theme.titleAreaInnerShadow,
            }}
          >
            <div>
              <p className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${theme.eyebrowColor}`}>
                Telecom Compliance
              </p>
              <CardTitle className="text-brand-navy !text-lg min-[360px]:!text-xl sm:!text-2xl font-semibold tracking-normal">
                Licensed ISP serving Tamil Nadu
              </CardTitle>
            </div>
            <svg
              data-flip-trigger="true"
              aria-hidden="true"
              className="size-9 sm:size-10 shrink-0 cursor-pointer select-none"
              viewBox="0 0 40 40"
              fill="none"
            >
              <mask id="plus-mask-tamilnadu">
                <rect width="40" height="40" rx="14" fill="white" />
                <path
                  d="M20 11v18M11 20h18"
                  stroke="black"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </mask>
              <rect
                width="40"
                height="40"
                rx="14"
                fill="#000000"
                mask="url(#plus-mask-tamilnadu)"
              />
            </svg>
          </div>
        </CardContent>
      }
      backContent={
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6 sm:mb-7">
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white/90 border border-purple-400/25 text-purple-600 flex items-center justify-center shrink-0 shadow-xs">
                <Globe className="size-6 sm:size-7" />
              </div>
              <span className="text-neutral-600 hover:text-brand-navy text-xs font-medium inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 hover:bg-white border border-black/5 transition-colors">
                <RotateCcw className="size-3" />
                <span className="hidden min-[400px]:inline">Flip back</span>
              </span>
            </div>

            <h3 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-tight leading-[1.28] mb-5 sm:mb-6">
              Licensed Class-B ISP Serving Tamil Nadu
            </h3>

            <ul className="space-y-3 sm:space-y-3.5">
              {[
                "DoT & TRAI licensed Class-B ISP with full regulatory compliance",
                "Tier-1 BGP upstream peering for low-ping global and domestic routing",
                "Multi-ring redundant optical path ensuring uninterrupted uptime",
                "Trusted by 10,000+ homes and enterprises across Tamil Nadu",
              ].map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-neutral-800 text-sm sm:text-[15px] leading-relaxed">
                  <span className="size-1.5 rounded-full bg-neutral-900 shrink-0 mt-2" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      }
    />
  );
}

function WhatsAppOrbitIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="#25D366" aria-hidden="true">
      <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.257.589 4.46 1.708 6.404L3.092 28.8l6.556-1.72c1.883 1.028 4.004 1.57 6.356 1.57h.006c7.066 0 12.796-5.732 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054C22.638 4.532 19.422 3.2 16.004 3.2zm0 23.29h-.005c-1.994 0-3.95-.536-5.656-1.548l-.406-.24-4.212 1.105 1.124-4.106-.264-.42c-1.112-1.768-1.7-3.812-1.7-5.914 0-5.876 4.782-10.658 10.664-10.658 2.848 0 5.524 1.11 7.538 3.124 2.012 2.014 3.12 4.692 3.12 7.54 0 5.878-4.782 10.66-10.203 10.66zm5.848-7.984c-.32-.16-1.896-.936-2.19-1.042-.294-.108-.508-.16-.722.16-.214.32-.828 1.042-1.016 1.256-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.848-1.594-1.898-1.782-2.218-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.562.16-.186.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.738-.988-2.38-.26-.624-.526-.54-.722-.55-.186-.008-.4-.01-.614-.01-.214 0-.562.08-.856.4-.294.32-1.122 1.096-1.122 2.674s1.15 3.102 1.31 3.316c.16.214 2.262 3.454 5.48 4.844.766.33 1.364.528 1.83.676.768.244 1.468.21 2.02.128.616-.092 1.896-.776 2.164-1.524.268-.748.268-1.39.188-1.524-.08-.134-.294-.214-.614-.374z" />
    </svg>
  );
}

function MessengerOrbitIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.2 5.42 3.15 7.2.16.15.26.36.27.58l.05 1.82c.02.58.62.95 1.15.71l2.03-.9c.17-.08.37-.1.56-.05.88.24 1.82.37 2.79.37 5.64 0 10-4.13 10-9.73C22 6.13 17.64 2 12 2z"
        fill="#0084FF"
      />
      <path
        d="M6.3 14.55l2.94-4.66c.47-.74 1.47-.93 2.18-.4l2.33 1.75a.6.6 0 00.72 0l3.15-2.39c.42-.32.97.2.69.65l-2.94 4.66c-.47.74-1.47.93-2.18.4l-2.33-1.75a.6.6 0 00-.72 0l-3.15 2.39c-.42.32-.97-.2-.69-.65z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function PhoneOrbitIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.59a1 1 0 01-.25 1.01l-2.2 2.19z"
        fill="#EA580C"
      />
    </svg>
  );
}

function GmailOrbitIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z"
        fill="#FFFFFF"
        stroke="#E5E7EB"
        strokeWidth="1.2"
      />
      <path
        d="M22 6l-10 7L2 6V18c0 1.1.9 2 2 2h2V9.8l6 4.2 6-4.2V20h2c1.1 0 2-.9 2-2V6z"
        fill="#EA4335"
      />
      <path d="M2 6l10 7 10-7H2z" fill="#FBBC05" opacity="0.25" />
      <path
        d="M4 4h16l-8 5.8L4 4z"
        fill="#EA4335"
      />
    </svg>
  );
}

function CenterAvatarIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {/* Head */}
      <circle cx="12" cy="7.5" r="3.75" fill="white" />
      {/* Shoulders */}
      <path
        d="M5.5 19.5C5.5 15.91 8.41 13 12 13C15.59 13 18.5 15.91 18.5 19.5V20.5H5.5V19.5Z"
        fill="white"
      />
    </svg>
  );
}

/**
 * Card 04 — 24/7 Local Support (Bottom-Right: 6 of 12 columns on desktop)
 * Features Magic UI OrbitingCircles with WhatsApp, Messenger, Phone, and Gmail icons
 * orbiting around the central support sphere.
 */
export function SupportCard() {
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: false, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();
  const theme = FEATURE_CARD_THEMES.support;
  const isOrbitActive = isInView && !shouldReduceMotion;

  return (
    <FlippableFeatureCard
      ariaLabel="Always connected to local support — 24/7 NOC & Field Desk"
      className="col-span-12 md:col-span-6"
      theme={theme}
      frontContent={
        <CardContent className="relative z-10 p-0 flex-1 flex flex-col justify-between overflow-hidden h-full">
          {/* Top Status Stage with Orbiting Support Channels (Edge-to-Edge) */}
          <div
            ref={stageRef}
            className="relative w-full flex-1 min-h-[260px] min-[360px]:min-h-[285px] sm:min-h-[310px] overflow-hidden flex flex-col justify-between p-3 min-[360px]:p-3.5 sm:p-4 select-none group/support"
            style={{ background: theme.mediaGradient }}
          >
            {/* Magic UI StripedPattern in Existing Peach-Orange Color */}
            <StripedPattern
              width={14}
              height={14}
              className="z-0 text-orange-600/20"
            />

            {/* Colored Inner Shadow Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{ boxShadow: theme.mediaInnerShadow }}
            />

            {/* Smooth Blend at the Meeting Point */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 z-20"
              style={{ background: theme.bottomBridgeGradient }}
            />

            {/* Top Badges Bar: 24/7 Local Support Desk */}
            <div className="relative z-30 w-full flex items-center justify-between gap-2 pointer-events-none">
              <span className="inline-flex min-h-6 items-center gap-1.5 rounded-full bg-brand-navy px-2.5 font-mono text-[10px] min-[360px]:text-[11px] font-semibold uppercase tracking-wider text-white shadow-xs border border-white/20">
                <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                <span>24/7 Local Support</span>
              </span>
            </div>

            {/* Magic UI OrbitingCircles Stage centered dynamically */}
            <div className="pointer-events-auto absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] min-[360px]:w-[300px] min-[300px]:h-[300px] sm:w-[320px] sm:h-[320px] flex items-center justify-center">
              {/* Soft Concentric Background Rings */}
              <div className="pointer-events-none absolute w-[136px] h-[136px] rounded-full border border-white/40 bg-white/[0.08]" />
              <div className="pointer-events-none absolute w-[224px] h-[224px] rounded-full border border-white/30 bg-white/[0.04]" />

              {/* Center Glossy 3D Support Sphere */}
              <div className="relative z-30 flex items-center justify-center">
                <div className="pointer-events-none absolute -bottom-3 w-16 h-4 rounded-full bg-black/30 blur-md" />
                <motion.div
                  animate={
                    isOrbitActive
                      ? {
                          scale: [1, 1.04, 1],
                        }
                      : { scale: 1 }
                  }
                  transition={
                    isOrbitActive
                      ? {
                          duration: 3.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                      : { duration: 0.2 }
                  }
                  className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[radial-gradient(circle_at_35%_25%,#FDBA74_0%,#FB923C_35%,#EA580C_70%,#9A3412_100%)] shadow-[0_14px_32px_rgba(154,52,18,0.35),0_0_24px_rgba(234,88,12,0.4),inset_0_3px_5px_rgba(255,255,255,0.75),inset_0_-4px_8px_rgba(67,20,7,0.45)] flex items-center justify-center p-3 select-none"
                >
                  <div className="pointer-events-none absolute top-1.5 left-2 w-7 h-4 rounded-full bg-gradient-to-b from-white/60 to-transparent blur-[1px]" />
                  <CenterAvatarIcon className="relative z-10 w-8 h-8 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]" />
                </motion.div>
              </div>

              {/* Inner Orbit: WhatsApp & Phone */}
              <OrbitingCircles
                iconSize={42}
                radius={68}
                duration={18}
                path={false}
                paused={!isOrbitActive}
                className="bg-white shadow-[0_8px_20px_rgba(0,0,0,0.16),0_2px_6px_rgba(0,0,0,0.08)] border border-white/95"
              >
                <div
                  role="img"
                  title="WhatsApp Support"
                  aria-label="WhatsApp Support"
                  className="flex items-center justify-center w-full h-full"
                >
                  <WhatsAppOrbitIcon className="w-5.5 h-5.5" />
                </div>
                <div
                  role="img"
                  title="24/7 Phone Desk"
                  aria-label="24/7 Phone Desk"
                  className="flex items-center justify-center w-full h-full"
                >
                  <PhoneOrbitIcon className="w-5 h-5" />
                </div>
              </OrbitingCircles>

              {/* Outer Orbit (Reverse): Messenger & Gmail */}
              <OrbitingCircles
                iconSize={44}
                radius={112}
                duration={24}
                reverse
                path={false}
                paused={!isOrbitActive}
                className="bg-white shadow-[0_8px_20px_rgba(0,0,0,0.16),0_2px_6px_rgba(0,0,0,0.08)] border border-white/95"
              >
                <div
                  role="img"
                  title="Messenger Live Chat"
                  aria-label="Messenger Live Chat"
                  className="flex items-center justify-center w-full h-full"
                >
                  <MessengerOrbitIcon className="w-5.5 h-5.5" />
                </div>
                <div
                  role="img"
                  title="Gmail Support"
                  aria-label="Gmail Support"
                  className="flex items-center justify-center w-full h-full"
                >
                  <GmailOrbitIcon className="w-5.5 h-5.5" />
                </div>
              </OrbitingCircles>
            </div>
          </div>

          {/* Front Bottom: Title Area with Matching Pastel Gradient & Inner Shadow */}
          <div
            className="relative z-20 px-5 min-[360px]:px-6 sm:px-7 pt-4 pb-5 sm:pb-6 mt-auto w-full flex items-center justify-between"
            style={{
              background: theme.titleAreaGradient,
              boxShadow: theme.titleAreaInnerShadow,
            }}
          >
            <div>
              <p className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${theme.eyebrowColor}`}>
                Local Care Desk
              </p>
              <CardTitle className="text-brand-navy !text-lg min-[360px]:!text-xl sm:!text-2xl font-semibold tracking-normal">
                Always connected to local support
              </CardTitle>
            </div>
            <svg
              data-flip-trigger="true"
              aria-hidden="true"
              className="size-9 sm:size-10 shrink-0 cursor-pointer select-none"
              viewBox="0 0 40 40"
              fill="none"
            >
              <mask id="plus-mask-support">
                <rect width="40" height="40" rx="14" fill="white" />
                <path
                  d="M20 11v18M11 20h18"
                  stroke="black"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </mask>
              <rect
                width="40"
                height="40"
                rx="14"
                fill="#000000"
                mask="url(#plus-mask-support)"
              />
            </svg>
          </div>
        </CardContent>
      }
      backContent={
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6 sm:mb-7">
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white/90 border border-orange-400/25 text-orange-600 flex items-center justify-center shrink-0 shadow-xs">
                <Headphones className="size-6 sm:size-7" />
              </div>
              <span className="text-neutral-600 hover:text-brand-navy text-xs font-medium inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/80 hover:bg-white border border-black/5 transition-colors">
                <RotateCcw className="size-3" />
                <span className="hidden min-[400px]:inline">Flip back</span>
              </span>
            </div>

            <h3 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-tight leading-[1.28] mb-5 sm:mb-6">
              24/7 Local NOC & Dedicated Field Desk
            </h3>

            <ul className="space-y-3 sm:space-y-3.5">
              {[
                "24/7/365 NOC monitoring with <15 min average ticket response",
                "Local Thiruvallur field engineers dispatched for fast on-site visits",
                "Direct WhatsApp, direct phone, and customer desk access — no robotic IVR",
                "Proactive optical line signal monitoring to prevent dropouts",
              ].map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-neutral-800 text-sm sm:text-[15px] leading-relaxed">
                  <span className="size-1.5 rounded-full bg-neutral-900 shrink-0 mt-2" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      }
    />
  );
}

const CAROUSEL_SERVICES = [
  {
    label: "Home Broadband",
    href: "/broadband-services",
    icon: "/Service/BroadBand.webp",
  },
  {
    label: "SME Internet",
    href: "/sme-internet",
    icon: "/Service/SME Internet.webp",
  },
  {
    label: "1:1 Leased Line",
    href: "/lease-line",
    icon: "/Service/Leased Line.webp",
  },
  {
    label: "HD CCTV",
    href: "/cctv",
    icon: "/Service/CCTV.webp",
  },
  {
    label: "Intranet Solutions",
    href: "/intranet",
    icon: "/Service/Intranet.webp",
  },
] as const;

/**
 * Card 05 — Price Lock & Services (Bottom-Right: 4 of 12 columns on desktop)
 * Features an auto-scrolling carousel cycling through all 5 service icons centered
 * on the card gradient background.
 */
export function PriceLockCard() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView || isHovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % CAROUSEL_SERVICES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isInView, isHovered, shouldReduceMotion]);

  const handleSelect = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const activeService = CAROUSEL_SERVICES[activeIndex];

  return (
    <FeatureCard
      ariaLabel="One local partner for every connection — 1 to 2 Year Price Lock"
      className="md:col-span-12 lg:col-span-4"
      cardClassName="flex flex-col justify-between p-0 overflow-hidden"
    >
      <CardContent className="p-0 flex-1 flex flex-col justify-between overflow-hidden">
        {/* Top Section: Gradient Background with Carousel Animation (Edge-to-Edge) */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative w-full h-[200px] min-[360px]:h-[215px] sm:h-[230px] ${CARD_BG_GRADIENT} flex flex-col justify-between p-3 min-[360px]:p-3.5 sm:p-4 select-none group/carousel overflow-hidden`}
        >
          {/* Smooth Blend at the Meeting Point */}
          <div aria-hidden="true" className={`${CARD_BOTTOM_BLEND} z-10`} />

          {/* Carousel Top Header: ₹650/mo Price */}
          <div className="relative z-20 w-full flex items-center justify-end">
            <span className="inline-flex min-h-6 items-center rounded-full bg-brand-navy px-2.5 text-xs sm:text-sm font-semibold text-white tabular-nums shadow-xs border border-white/20">
              ₹650
              <span className="text-[10px] font-normal text-white/80 ml-0.5">
                /mo
              </span>
            </span>
          </div>

          {/* Centered Service Icon with Smooth Carousel Motion */}
          <div className="relative z-20 flex-1 w-full flex items-center justify-center my-auto py-0.5">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={activeService.label}
                custom={direction}
                variants={
                  shouldReduceMotion
                    ? {
                      enter: { opacity: 0 },
                      center: { opacity: 1, transition: { duration: 0.3 } },
                      exit: { opacity: 0, transition: { duration: 0.2 } },
                    }
                    : {
                      enter: (dir: number) => ({
                        x: dir >= 0 ? 80 : -80,
                        opacity: 0,
                        scale: 0.88,
                      }),
                      center: {
                        x: 0,
                        opacity: 1,
                        scale: 1,
                        transition: {
                          x: { type: "spring", stiffness: 320, damping: 30 },
                          opacity: { duration: 0.28 },
                          scale: { duration: 0.28 },
                        },
                      },
                      exit: (dir: number) => ({
                        x: dir >= 0 ? -80 : 80,
                        opacity: 0,
                        scale: 0.88,
                        transition: {
                          x: { type: "spring", stiffness: 320, damping: 30 },
                          opacity: { duration: 0.22 },
                          scale: { duration: 0.22 },
                        },
                      }),
                    }
                }
                initial="enter"
                animate="center"
                exit="exit"
                className="flex flex-col items-center justify-center text-center select-none"
              >
                <Link
                  href={activeService.href}
                  prefetch={false}
                  className="group/service flex flex-col items-center justify-center cursor-pointer"
                >
                  <div className="relative w-24 h-24 min-[360px]:w-28 min-[360px]:h-28 sm:w-32 sm:h-32 flex items-center justify-center drop-shadow-[0_12px_24px_rgba(1,13,59,0.28)]">
                    <Image
                      src={activeService.icon}
                      alt={activeService.label}
                      width={128}
                      height={128}
                      sizes="(max-width: 640px) 112px, 128px"
                      quality={100}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain select-none transition-transform duration-300 ease-out group-hover/service:scale-105"
                    />
                  </div>

                  <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/85 hover:bg-white backdrop-blur-md px-2.5 py-0.5 border border-brand-navy/15 text-brand-navy shadow-xs transition-colors">
                    <span className="text-[10px] min-[360px]:text-[11px] font-semibold tracking-tight">
                      {activeService.label}
                    </span>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Indicator Dots */}
          <div className="relative z-20 flex items-center justify-center gap-0.5 pt-0.5 pb-0.5">
            {CAROUSEL_SERVICES.map((service, idx) => (
              <button
                key={service.label}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`View ${service.label}`}
                className="min-w-6 min-h-6 flex items-center justify-center cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex
                    ? "w-4 bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]"
                    : "w-1.5 bg-white/40 hover:bg-white/70"
                    }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Section: Pure White with Title & Description */}
        <div className="relative z-20 bg-white px-5 min-[360px]:px-6 sm:px-7 pt-4 pb-5 sm:pb-6 mt-auto flex flex-col justify-end">
          <CardTitle className="text-brand-navy !text-lg min-[360px]:!text-xl sm:!text-2xl font-semibold tracking-normal mb-1.5">
            One local partner for every connection
          </CardTitle>
          <CardDescription className="text-neutral-600 text-xs sm:text-sm leading-relaxed font-normal">
            Protected monthly tariffs starting at ₹650/month with unlimited
            data and dedicated local technicians in Thiruvallur.
          </CardDescription>
        </div>
      </CardContent>
    </FeatureCard>
  );
}

/**
 * Main Broadband Features Bento Grid Section (8+4 Top Row / 4+4+4 Bottom Row)
 */
export function BroadbandFeatures() {
  const gridGateRef = useRef<HTMLDivElement>(null);
  const [mountCards, setMountCards] = useState(false);

  useEffect(() => {
    const el = gridGateRef.current;
    if (!el || typeof window === "undefined") return;
    if (typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => setMountCards(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setMountCards(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      data-apple-manual="true"
      aria-labelledby="why-sash-heading"
      className="bg-white text-brand-navy section-padding"
    >
      <div className="container-sash">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-12 sm:mb-16 lg:mb-20 px-2 sm:px-0">
          <p className="eyebrow-label text-brand-red-hover mb-3.5">
            Broadband Infrastructure
          </p>

          <ScrollTriggerTitle
            id="why-sash-heading"
            text="Internet built for everything you do."
            highlight="everything you do."
            className="text-brand-navy text-3xl sm:text-4xl lg:text-[44px] mb-3.5"
          />

          <p className="text-neutral-600 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            Experience reliable fibre connectivity, transparent pricing, and
            dedicated local support.
          </p>
        </div>

        {/* 12-Column Grid Structure: 4 Cards, each 6 cols in size (2x2 grid), gated until within 800px of viewport */}
        <div
          ref={gridGateRef}
          className="min-h-[1820px] min-[360px]:min-h-[1900px] sm:min-h-[1992px] md:min-h-[984px] lg:min-h-[988px]"
        >
          {mountCards && (
            <motion.div
              variants={gridContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-7 items-stretch"
            >
              {/* Row 1 Left: 6 of 12 cols */}
              <FibreSpeedCard />

              {/* Row 1 Right: 6 of 12 cols */}
              <RouterSetupCard />

              {/* Row 2 Left: 6 of 12 cols */}
              <LicensedISPCARD />

              {/* Row 2 Right: 6 of 12 cols */}
              <SupportCard />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

export default BroadbandFeatures;
