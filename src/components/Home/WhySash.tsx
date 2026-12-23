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
  Phone,
  RotateCcw,
  Router,
  Signal,
  UserCog,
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
import whatsappIcon from "thesvg/whatsapp";
import gmailIcon from "thesvg/gmail";
import messengerIcon from "thesvg/messenger";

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
export function FibreSpeedCard({ fibreSpeedGbps = 1 }: { fibreSpeedGbps?: number } = {}) {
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
  const gaugeCenterValue = !isInView ? 0 : (isHovered ? 1000 : activeStep.mbps) * fibreSpeedGbps;
  const speedLabel = `Up to ${fibreSpeedGbps} Gbps`;

  return (
    <FlippableFeatureCard
      autoFlip={false}
      ariaLabel={`100% Optical Fibre — ${speedLabel}`}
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
                              {SPEED_ANIMATION_STEPS[0].mbps * fibreSpeedGbps} Mbps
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
                {speedLabel}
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
              {speedLabel} Ultra-Speed FTTH Pure Optical Fibre
            </h3>

            <ul className="space-y-3 sm:space-y-3.5">
              {[
                `Symmetrical 1:1 upload & download bandwidth up to ${fibreSpeedGbps * 1000} Mbps`,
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

const WHATSAPP_FIXED_SVG = whatsappIcon.svg.replace(
  'class="cls-1"',
  'fill="#25d366"'
);

const THESVG_SUPPORT_DATA_URIS = {
  whatsapp: `data:image/svg+xml;utf8,${encodeURIComponent(WHATSAPP_FIXED_SVG)}`,
  gmail: `data:image/svg+xml;utf8,${encodeURIComponent(gmailIcon.svg)}`,
  messenger: `data:image/svg+xml;utf8,${encodeURIComponent(messengerIcon.svg)}`,
} as const;

const ROUNDED_HEX_PATH =
  "M36 4.2 C38.5 2.8 41.5 2.8 44 4.2 L73 20.9 C75.5 22.3 77 25 77 27.9 L77 64.1 C77 67 75.5 69.7 73 71.1 L44 87.8 C41.5 89.2 38.5 89.2 36 87.8 L7 71.1 C4.5 69.7 3 67 3 64.1 L3 27.9 C3 25 4.5 22.3 7 20.9 Z";

const SUPPORT_HEX_DX = 92;
const SUPPORT_HEX_DY = 78;

type SupportIconKind =
  | keyof typeof THESVG_SUPPORT_DATA_URIS
  | "phone"
  | "serviceman";

const SUPPORT_ICON_HEXAGONS: Array<{
  key: string;
  x: number;
  y: number;
  kind: SupportIconKind;
  label: string;
  hero?: boolean;
}> = [
  // Row -1 (3 hexagons)
  { key: "-1,-1", x: -92, y: -78, kind: "phone", label: "24/7 Phone Desk" },
  { key: "0,-1", x: 0, y: -78, kind: "gmail", label: "Gmail Support" },
  { key: "1,-1", x: 92, y: -78, kind: "messenger", label: "Messenger Live Chat" },
  // Row 0 (4 hexagons)
  { key: "-2,0", x: -138, y: 0, kind: "serviceman", label: "Local Field Technician" },
  { key: "-1,0", x: -46, y: 0, kind: "whatsapp", label: "WhatsApp Support", hero: true },
  { key: "0,0", x: 46, y: 0, kind: "phone", label: "Direct Call Support" },
  { key: "1,0", x: 138, y: 0, kind: "whatsapp", label: "24/7 WhatsApp Care", hero: true },
  // Row +1 (3 hexagons)
  { key: "-1,1", x: -92, y: 78, kind: "messenger", label: "Live Messenger Desk" },
  { key: "0,1", x: 0, y: 78, kind: "serviceman", label: "24/7 Local Service Engineer" },
  { key: "1,1", x: 92, y: 78, kind: "gmail", label: "Email Ticket Desk" },
];

const OCCUPIED_HEX_KEYS = new Set(SUPPORT_ICON_HEXAGONS.map((item) => item.key));

const BACKGROUND_HONEYCOMB_CELLS: Array<{
  key: string;
  x: number;
  y: number;
  opacity: number;
}> = [];

for (let row = -2; row <= 2; row += 1) {
  const isEvenRow = Math.abs(row) % 2 === 0;
  for (let col = -4; col <= 4; col += 1) {
    const key = `${col},${row}`;
    if (OCCUPIED_HEX_KEYS.has(key)) continue;
    const x = (col + (isEvenRow ? 0.5 : 0)) * SUPPORT_HEX_DX;
    const y = row * SUPPORT_HEX_DY;
    const dist = Math.hypot(x / SUPPORT_HEX_DX, y / SUPPORT_HEX_DY);
    if (dist > 3.7) continue;
    const opacity =
      dist <= 1.8 ? 0.65 : dist <= 2.6 ? 0.38 : 0.18;
    BACKGROUND_HONEYCOMB_CELLS.push({ key, x, y, opacity });
  }
}

function renderSupportHexIcon(kind: SupportIconKind) {
  if (kind === "phone") {
    return (
      <Phone
        className="h-7 w-7 text-orange-600"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    );
  }
  if (kind === "serviceman") {
    return (
      <UserCog
        className="h-8 w-8 text-brand-navy"
        strokeWidth={2.1}
        aria-hidden="true"
      />
    );
  }
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={THESVG_SUPPORT_DATA_URIS[kind]}
      alt=""
      aria-hidden="true"
      className={kind === "whatsapp" ? "h-9 w-9 object-contain" : "h-8 w-8 object-contain"}
      decoding="async"
    />
  );
}

function SupportHexTile({
  x,
  y,
  label,
  hero = false,
  glass = false,
  opacity,
  children,
}: {
  x: number;
  y: number;
  label?: string;
  hero?: boolean;
  glass?: boolean;
  opacity?: number;
  children?: React.ReactNode;
}) {
  return (
    <div
      role={label ? "img" : undefined}
      title={label}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`absolute left-1/2 top-1/2 flex h-[96px] w-[84px] items-center justify-center ${
        glass ? "pointer-events-none" : "transition-transform duration-300 ease-out hover:scale-105"
      }`}
      style={{
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
        opacity,
      }}
    >
      <svg
        viewBox="0 0 80 92"
        className="absolute inset-0 size-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={ROUNDED_HEX_PATH}
          fill={
            glass
              ? "rgba(255, 255, 255, 0.28)"
              : hero
                ? "#FFFFFF"
                : "rgba(255, 255, 255, 0.96)"
          }
          stroke={
            glass
              ? "rgba(255, 255, 255, 0.68)"
              : "rgba(255, 255, 255, 0.96)"
          }
          strokeWidth="1.5"
        />
      </svg>
      {children ? (
        <div className="relative z-10 flex items-center justify-center">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Card 04 — 24/7 Local Support (Bottom-Right: 6 of 12 columns on desktop)
 * Features a unified honeycomb hexagon lattice with 10 larger icon hexagons
 * (5 support icons repeated twice) aligned 1:1 with the background honeycomb cells.
 */
export function SupportCard() {
  const theme = FEATURE_CARD_THEMES.support;

  return (
    <FlippableFeatureCard
      ariaLabel="Always connected to local support — 24/7 NOC & Field Desk"
      className="col-span-12 md:col-span-6"
      theme={theme}
      frontContent={
        <CardContent className="relative z-10 p-0 flex-1 flex flex-col justify-between overflow-hidden h-full">
          {/* Top Status Stage with Unified Honeycomb Support Channels (Edge-to-Edge) */}
          <div
            className="relative w-full flex-1 min-h-[260px] min-[360px]:min-h-[285px] sm:min-h-[310px] overflow-hidden flex flex-col justify-between p-3 min-[360px]:p-3.5 sm:p-4 select-none group/support"
            style={{ background: theme.mediaGradient }}
          >
            {/* Subtle Center Warm Peach Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[52%] size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl z-0"
              style={{
                background:
                  "radial-gradient(circle, rgba(251, 146, 60, 0.30) 0%, rgba(253, 186, 116, 0.16) 45%, rgba(255, 247, 237, 0) 72%)",
              }}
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

            {/* Unified Honeycomb Lattice: 10 Larger Icon Hexagons Locked 1:1 */}
            <div className="relative z-10 my-auto h-[240px] w-full flex items-center justify-center scale-[0.78] min-[380px]:scale-[0.84] sm:scale-[0.94] lg:scale-100">
              {/* Matched Background Honeycomb Cells on Exact Same Lattice */}
              {BACKGROUND_HONEYCOMB_CELLS.map((cell) => (
                <SupportHexTile
                  key={cell.key}
                  x={cell.x}
                  y={cell.y}
                  opacity={cell.opacity}
                  glass
                />
              ))}

              {/* 10 Support Channel Hexagons (5 Icons Repeated Twice) */}
              {SUPPORT_ICON_HEXAGONS.map((item) => (
                <SupportHexTile
                  key={item.key}
                  x={item.x}
                  y={item.y}
                  label={item.label}
                  hero={item.hero}
                >
                  {renderSupportHexIcon(item.kind)}
                </SupportHexTile>
              ))}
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
export function BroadbandFeatures({ fibreSpeedGbps = 1 }: { fibreSpeedGbps?: number } = {}) {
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
              <FibreSpeedCard fibreSpeedGbps={fibreSpeedGbps} />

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
