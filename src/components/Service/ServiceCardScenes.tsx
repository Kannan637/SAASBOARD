"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  Activity,
  Ban,
  Bell,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  HardDrive,
  Lock,
  MapPin,
  PhoneCall,
  Router,
  ShieldCheck,
  Wifi,
  Wrench,
} from "lucide-react";
import { HexagonPattern } from "@/components/ui/hexagon-pattern";
import { DotPattern } from "@/components/ui/dot-pattern";
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern";
import { StripedPattern } from "@/components/magicui/striped-pattern";

const SpeedTestBklitGauge = dynamic(
  () =>
    import("./ServiceBklitCharts").then((mod) => ({
      default: mod.SpeedTestBklitGauge,
    })),
  {
    ssr: false,
    loading: () => <div className="h-[96px] w-full" aria-hidden="true" />,
  }
);

const BandwidthLadderBklitBarChart = dynamic(
  () =>
    import("./ServiceBklitCharts").then((mod) => ({
      default: mod.BandwidthLadderBklitBarChart,
    })),
  {
    ssr: false,
    loading: () => <div className="h-[106px] w-full" aria-hidden="true" />,
  }
);

const NvrStorageBklitRingChart = dynamic(
  () =>
    import("./ServiceBklitCharts").then((mod) => ({
      default: mod.NvrStorageBklitRingChart,
    })),
  {
    ssr: false,
    loading: () => <div className="h-[94px] w-full" aria-hidden="true" />,
  }
);

const NocTelemetryBklitAreaChart = dynamic(
  () =>
    import("./ServiceBklitCharts").then((mod) => ({
      default: mod.NocTelemetryBklitAreaChart,
    })),
  {
    ssr: false,
    loading: () => <div className="h-[58px] w-full" aria-hidden="true" />,
  }
);

/**
 * Defers mounting Bklit UI chart bundles until the card scrolls near the viewport,
 * preserving hydration safety and Mobile Lighthouse 90+ performance.
 */
function ChartViewportGate({
  minHeightClass,
  children,
}: {
  minHeightClass: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    if (typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "140px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className={`w-full ${minHeightClass}`}>
      {visible ? children : null}
    </div>
  );
}

/**
 * Shared floating white SaaS card surface (Apple / Stripe / Linear style).
 */
const FLOATING_CARD =
  "w-full max-w-[332px] rounded-2xl border border-black/[0.08] bg-white p-3.5 sm:p-4 shadow-[0_10px_28px_-10px_rgba(1,13,59,0.12),0_1px_2px_rgba(1,13,59,0.05)] select-none";

/**
 * 7 Pastel Environments:
 * - Blush:      #FFF3F4 → #FDEBED → #FFE0E4
 * - Peach:      #FFF6EE → #FFEDE0 → #FFE0C8
 * - Butter:     #FFFBE8 → #FFF6D6 → #FFEDB0
 * - Mint:       #F1FBF5 → #E3F6EC → #CDEFDC
 * - Sky:        #F2F8FE → #E4F1FC → #D0E6FA
 * - Lavender:   #F6F2FD → #EFE9FB → #E0D6F6
 * - Lilac pink: #FEF3FA → #FBE8F4 → #F6D5EA
 */
export type PastelEnvKey =
  | "blush"
  | "peach"
  | "butter"
  | "mint"
  | "sky"
  | "lavender"
  | "lilacPink";

export interface PastelEnvironmentTokens {
  key: PastelEnvKey;
  label: string;
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  tileTint: string;
  secondaryFill: string;
  glow: string;
  shadowTint: string;
  border: string;
  panelShadow: string;
  chipShadow: string;
  cardShadow: string;
  mediaVignette: string;
  mediaInnerShadow: string;
  bottomBridgeGradient: string;
  titleAreaGradient: string;
  titleAreaInnerShadow: string;
}

export const PASTEL_ENVIRONMENTS: Record<PastelEnvKey, PastelEnvironmentTokens> =
  {
    blush: {
      key: "blush",
      label: "Blush",
      bgStart: "#FFF3F4",
      bgMid: "#FDEBED",
      bgEnd: "#FFE0E4",
      tileTint: "#FFF6F7",
      secondaryFill: "#FDEBED",
      glow: "rgba(255, 150, 165, 0.42)",
      shadowTint: "rgba(222, 2, 3, 0.16)",
      border: "rgba(180, 40, 60, 0.18)",
      panelShadow:
        "0 2px 4px rgba(120,20,30,0.06), 0 12px 24px -6px rgba(222,2,3,0.16)",
      chipShadow:
        "0 2px 4px rgba(120,20,30,0.05), 0 8px 16px -4px rgba(222,2,3,0.14)",
      cardShadow:
        "0 1px 2px rgba(120,20,30,0.05), 0 14px 28px -12px rgba(222,2,3,0.14)",
      mediaVignette:
        "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0) 52%, rgba(253,235,237,0.35) 80%, rgba(255,224,228,0.62) 100%)",
      mediaInnerShadow:
        "inset 0 0 28px rgba(222, 2, 3, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.85)",
      bottomBridgeGradient:
        "linear-gradient(180deg, rgba(255,224,228,0) 0%, rgba(253,235,237,0.6) 55%, #FFF3F4 100%)",
      titleAreaGradient:
        "linear-gradient(180deg, #FFF3F4 0%, #FFF9FA 48%, #FFFFFF 100%)",
      titleAreaInnerShadow:
        "inset 0 -8px 18px rgba(222, 2, 3, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    },
    peach: {
      key: "peach",
      label: "Peach",
      bgStart: "#FFF6EE",
      bgMid: "#FFEDE0",
      bgEnd: "#FFE0C8",
      tileTint: "#FFF9F4",
      secondaryFill: "#FFEDE0",
      glow: "rgba(255, 176, 120, 0.42)",
      shadowTint: "rgba(200, 90, 30, 0.16)",
      border: "rgba(185, 85, 30, 0.18)",
      panelShadow:
        "0 2px 4px rgba(120,55,20,0.06), 0 12px 24px -6px rgba(200,90,30,0.16)",
      chipShadow:
        "0 2px 4px rgba(120,55,20,0.05), 0 8px 16px -4px rgba(200,90,30,0.14)",
      cardShadow:
        "0 1px 2px rgba(120,55,20,0.05), 0 14px 28px -12px rgba(200,90,30,0.14)",
      mediaVignette:
        "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0) 52%, rgba(255,237,224,0.35) 80%, rgba(255,224,200,0.62) 100%)",
      mediaInnerShadow:
        "inset 0 0 28px rgba(200, 90, 30, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.85)",
      bottomBridgeGradient:
        "linear-gradient(180deg, rgba(255,224,200,0) 0%, rgba(255,237,224,0.6) 55%, #FFF6EE 100%)",
      titleAreaGradient:
        "linear-gradient(180deg, #FFF6EE 0%, #FFFBF7 48%, #FFFFFF 100%)",
      titleAreaInnerShadow:
        "inset 0 -8px 18px rgba(200, 90, 30, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    },
    butter: {
      key: "butter",
      label: "Butter",
      bgStart: "#FFFBE8",
      bgMid: "#FFF6D6",
      bgEnd: "#FFEDB0",
      tileTint: "#FFFDF2",
      secondaryFill: "#FFF6D6",
      glow: "rgba(255, 214, 90, 0.42)",
      shadowTint: "rgba(170, 130, 10, 0.16)",
      border: "rgba(160, 120, 15, 0.20)",
      panelShadow:
        "0 2px 4px rgba(110,80,10,0.06), 0 12px 24px -6px rgba(170,130,10,0.16)",
      chipShadow:
        "0 2px 4px rgba(110,80,10,0.05), 0 8px 16px -4px rgba(170,130,10,0.14)",
      cardShadow:
        "0 1px 2px rgba(110,80,10,0.05), 0 14px 28px -12px rgba(170,130,10,0.13)",
      mediaVignette:
        "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0) 52%, rgba(255,246,214,0.35) 80%, rgba(255,237,176,0.62) 100%)",
      mediaInnerShadow:
        "inset 0 0 28px rgba(170, 130, 10, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.85)",
      bottomBridgeGradient:
        "linear-gradient(180deg, rgba(255,237,176,0) 0%, rgba(255,246,214,0.6) 55%, #FFFBE8 100%)",
      titleAreaGradient:
        "linear-gradient(180deg, #FFFBE8 0%, #FFFDF4 48%, #FFFFFF 100%)",
      titleAreaInnerShadow:
        "inset 0 -8px 18px rgba(170, 130, 10, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    },
    mint: {
      key: "mint",
      label: "Mint",
      bgStart: "#F1FBF5",
      bgMid: "#E3F6EC",
      bgEnd: "#CDEFDC",
      tileTint: "#F6FDF9",
      secondaryFill: "#E3F6EC",
      glow: "rgba(110, 210, 160, 0.38)",
      shadowTint: "rgba(20, 130, 80, 0.16)",
      border: "rgba(25, 130, 80, 0.18)",
      panelShadow:
        "0 2px 4px rgba(15,85,50,0.06), 0 12px 24px -6px rgba(20,130,80,0.16)",
      chipShadow:
        "0 2px 4px rgba(15,85,50,0.05), 0 8px 16px -4px rgba(20,130,80,0.14)",
      cardShadow:
        "0 1px 2px rgba(15,85,50,0.05), 0 14px 28px -12px rgba(20,130,80,0.13)",
      mediaVignette:
        "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0) 52%, rgba(227,246,236,0.35) 80%, rgba(205,239,220,0.62) 100%)",
      mediaInnerShadow:
        "inset 0 0 28px rgba(20, 130, 80, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.85)",
      bottomBridgeGradient:
        "linear-gradient(180deg, rgba(205,239,220,0) 0%, rgba(227,246,236,0.6) 55%, #F1FBF5 100%)",
      titleAreaGradient:
        "linear-gradient(180deg, #F1FBF5 0%, #F9FEFB 48%, #FFFFFF 100%)",
      titleAreaInnerShadow:
        "inset 0 -8px 18px rgba(20, 130, 80, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    },
    sky: {
      key: "sky",
      label: "Sky",
      bgStart: "#F2F8FE",
      bgMid: "#E4F1FC",
      bgEnd: "#D0E6FA",
      tileTint: "#F7FBFF",
      secondaryFill: "#E4F1FC",
      glow: "rgba(120, 180, 240, 0.38)",
      shadowTint: "rgba(30, 90, 170, 0.16)",
      border: "rgba(35, 95, 175, 0.18)",
      panelShadow:
        "0 2px 4px rgba(20,60,115,0.06), 0 12px 24px -6px rgba(30,90,170,0.16)",
      chipShadow:
        "0 2px 4px rgba(20,60,115,0.05), 0 8px 16px -4px rgba(30,90,170,0.14)",
      cardShadow:
        "0 1px 2px rgba(20,60,115,0.05), 0 14px 28px -12px rgba(30,90,170,0.13)",
      mediaVignette:
        "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0) 52%, rgba(228,241,252,0.35) 80%, rgba(208,230,250,0.62) 100%)",
      mediaInnerShadow:
        "inset 0 0 28px rgba(30, 90, 170, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.85)",
      bottomBridgeGradient:
        "linear-gradient(180deg, rgba(208,230,250,0) 0%, rgba(228,241,252,0.6) 55%, #F2F8FE 100%)",
      titleAreaGradient:
        "linear-gradient(180deg, #F2F8FE 0%, #F9FCFF 48%, #FFFFFF 100%)",
      titleAreaInnerShadow:
        "inset 0 -8px 18px rgba(30, 90, 170, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    },
    lavender: {
      key: "lavender",
      label: "Lavender",
      bgStart: "#F6F2FD",
      bgMid: "#EFE9FB",
      bgEnd: "#E0D6F6",
      tileTint: "#FAF8FE",
      secondaryFill: "#EFE9FB",
      glow: "rgba(170, 140, 235, 0.38)",
      shadowTint: "rgba(90, 50, 170, 0.16)",
      border: "rgba(95, 55, 175, 0.18)",
      panelShadow:
        "0 2px 4px rgba(60,30,115,0.06), 0 12px 24px -6px rgba(90,50,170,0.16)",
      chipShadow:
        "0 2px 4px rgba(60,30,115,0.05), 0 8px 16px -4px rgba(90,50,170,0.14)",
      cardShadow:
        "0 1px 2px rgba(60,30,115,0.05), 0 14px 28px -12px rgba(90,50,170,0.13)",
      mediaVignette:
        "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0) 52%, rgba(239,233,251,0.35) 80%, rgba(224,214,246,0.62) 100%)",
      mediaInnerShadow:
        "inset 0 0 28px rgba(90, 50, 170, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.85)",
      bottomBridgeGradient:
        "linear-gradient(180deg, rgba(224,214,246,0) 0%, rgba(239,233,251,0.6) 55%, #F6F2FD 100%)",
      titleAreaGradient:
        "linear-gradient(180deg, #F6F2FD 0%, #FBF9FE 48%, #FFFFFF 100%)",
      titleAreaInnerShadow:
        "inset 0 -8px 18px rgba(90, 50, 170, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    },
    lilacPink: {
      key: "lilacPink",
      label: "Lilac pink",
      bgStart: "#FEF3FA",
      bgMid: "#FBE8F4",
      bgEnd: "#F6D5EA",
      tileTint: "#FFF8FC",
      secondaryFill: "#FBE8F4",
      glow: "rgba(240, 130, 200, 0.38)",
      shadowTint: "rgba(170, 30, 110, 0.16)",
      border: "rgba(170, 35, 115, 0.18)",
      panelShadow:
        "0 2px 4px rgba(110,20,75,0.06), 0 12px 24px -6px rgba(170,30,110,0.16)",
      chipShadow:
        "0 2px 4px rgba(110,20,75,0.05), 0 8px 16px -4px rgba(170,30,110,0.14)",
      cardShadow:
        "0 1px 2px rgba(110,20,75,0.05), 0 14px 28px -12px rgba(170,30,110,0.13)",
      mediaVignette:
        "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0) 52%, rgba(251,232,244,0.35) 80%, rgba(246,213,234,0.62) 100%)",
      mediaInnerShadow:
        "inset 0 0 28px rgba(170, 30, 110, 0.08), inset 0 1px 2px rgba(255, 255, 255, 0.85)",
      bottomBridgeGradient:
        "linear-gradient(180deg, rgba(246,213,234,0) 0%, rgba(251,232,244,0.6) 55%, #FEF3FA 100%)",
      titleAreaGradient:
        "linear-gradient(180deg, #FEF3FA 0%, #FFF9FD 48%, #FFFFFF 100%)",
      titleAreaInnerShadow:
        "inset 0 -8px 18px rgba(170, 30, 110, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.85)",
    },
  };

export function getDeliverableCardPastelEnv(
  title: string
): PastelEnvironmentTokens {
  const t = title.toLowerCase();

  // Section 1: Broadband Services (Mint → Blush → Sky → Butter)
  if (t.includes("address") || t.includes("feasibility")) {
    return PASTEL_ENVIRONMENTS.mint;
  }
  if (t.includes("select") || t.includes("fibre plan")) {
    return PASTEL_ENVIRONMENTS.blush;
  }
  if (t.includes("fibre drop") || t.includes("router setup")) {
    return PASTEL_ENVIRONMENTS.sky;
  }
  if (t.includes("instant activation") || t.includes("speed test")) {
    return PASTEL_ENVIRONMENTS.butter;
  }

  // Section 2: Leased Line (Lavender → Peach → Mint → Lilac pink)
  if (t.includes("1:1") || t.includes("uncontended")) {
    return PASTEL_ENVIRONMENTS.lavender;
  }
  if (t.includes("static ip pool")) {
    return PASTEL_ENVIRONMENTS.peach;
  }
  if (t.includes("proactive sla") || t.includes("mttr")) {
    return PASTEL_ENVIRONMENTS.mint;
  }
  if (t.includes("scalable") || t.includes("1 gbps")) {
    return PASTEL_ENVIRONMENTS.lilacPink;
  }

  // Section 3: SME Business Internet (Peach → Sky → Butter → Lavender)
  if (t.includes("priority routing") || t.includes("business traffic")) {
    return PASTEL_ENVIRONMENTS.peach;
  }
  if (t.includes("price lock") || t.includes("unlimited price")) {
    return PASTEL_ENVIRONMENTS.sky;
  }
  if (t.includes("field dispatch") || t.includes("commercial field")) {
    return PASTEL_ENVIRONMENTS.butter;
  }
  if (t.includes("port forwarding") || t.includes("static ip & nvr")) {
    return PASTEL_ENVIRONMENTS.lavender;
  }

  // Section 4: HD IP CCTV Surveillance (Sky → Lilac pink → Mint → Peach)
  if (t.includes("indoor & outdoor") || t.includes("hd ip cameras")) {
    return PASTEL_ENVIRONMENTS.sky;
  }
  if (t.includes("nvr storage") || t.includes("cloud backup")) {
    return PASTEL_ENVIRONMENTS.lilacPink;
  }
  if (t.includes("live smartphone") || t.includes("smartphone monitoring")) {
    return PASTEL_ENVIRONMENTS.mint;
  }
  if (t.includes("clean cabling") || t.includes("amc")) {
    return PASTEL_ENVIRONMENTS.peach;
  }

  // Section 5: Intranet Solutions (Butter → Lavender → Blush → Sky)
  if (t.includes("multi-branch") || t.includes("point-to-point")) {
    return PASTEL_ENVIRONMENTS.butter;
  }
  if (t.includes("isolated vlan") || t.includes("vlan & security")) {
    return PASTEL_ENVIRONMENTS.lavender;
  }
  if (t.includes("file & voice") || t.includes("file and voice")) {
    return PASTEL_ENVIRONMENTS.blush;
  }
  if (t.includes("local network engineers") || t.includes("managed by local")) {
    return PASTEL_ENVIRONMENTS.sky;
  }

  return PASTEL_ENVIRONMENTS.blush;
}

type MagicPatternType = "hexagon" | "dot" | "grid" | "striped";
type GlowPos =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "center";

interface ServiceSceneStageProps {
  ariaLabel: string;
  env: PastelEnvironmentTokens;
  patternType?: MagicPatternType;
  gradientAngle?: number;
  glowPos: GlowPos;
  children: React.ReactNode;
}

const GLOW_POS_MAP: Record<GlowPos, string> = {
  "top-left": "-top-12 -left-12",
  "top-right": "-top-12 -right-12",
  "bottom-left": "-bottom-12 -left-12",
  "bottom-right": "-bottom-12 -right-12",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
};

/**
 * Shared Pastel Stage Wrapper:
 * Renders the soft pastel gradient and subtle Magic UI pattern behind crisp white floating UI cards.
 */
function ServiceSceneStage({
  ariaLabel,
  env,
  patternType = "hexagon",
  gradientAngle = 145,
  glowPos,
  children,
}: ServiceSceneStageProps) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="relative w-full h-full min-h-[260px] min-[360px]:min-h-[285px] sm:min-h-[320px] overflow-hidden select-none flex items-center justify-center"
      style={{
        background: `linear-gradient(${gradientAngle}deg, ${env.bgStart} 0%, ${env.bgMid} 52%, ${env.bgEnd} 100%)`,
        color: env.border,
      }}
    >
      {/* Soft Pastel Ambient Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute w-64 h-64 rounded-full blur-2xl ${GLOW_POS_MAP[glowPos]}`}
        style={{
          background: `radial-gradient(circle, ${env.glow} 0%, transparent 72%)`,
        }}
      />

      {/* Counter White Specular Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 24%, rgba(255,255,255,0.75) 0%, transparent 62%)",
        }}
      />

      {/* Magic UI Background Pattern */}
      {patternType === "hexagon" && (
        <HexagonPattern
          radius={26}
          gap={2}
          className="z-0 stroke-current fill-current"
          style={{ stroke: env.border, fill: "transparent" }}
        />
      )}
      {patternType === "dot" && (
        <DotPattern
          width={18}
          height={18}
          cr={1.3}
          className="z-0 text-current"
          style={{ color: env.border }}
        />
      )}
      {patternType === "grid" && (
        <InteractiveGridPattern
          width={32}
          height={32}
          squares={[24, 14]}
          className="z-0 text-current"
          squaresClassName="stroke-current"
          style={{ color: env.border }}
        />
      )}
      {patternType === "striped" && (
        <StripedPattern
          width={14}
          height={14}
          className="z-0 text-current"
          style={{ color: env.border }}
        />
      )}

      {/* Soft Contact Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-9 left-1/2 -translate-x-1/2 w-[66%] h-4 rounded-full blur-xl"
        style={{ background: env.shadowTint }}
      />

      {/* Safe Centered Content Zone */}
      <div className="relative z-10 w-full h-full py-5 sm:py-6 px-4 sm:px-5 flex items-center justify-center">
        <div className="w-full max-w-[332px] mx-auto flex flex-col items-center justify-center">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * SECTION 1: BROADBAND SERVICES (Mint → Blush → Sky → Butter)
 * ========================================================================== */

/**
 * 1. Address Feasibility Check
 */
export function AddressFeasibilityScene() {
  return (
    <ServiceSceneStage
      ariaLabel="Address feasibility check for Jaya Nagar, Thiruvallur 602001 showing FTTH Pole 42m away, Rx -16.4 dBm, and Feasible status"
      env={PASTEL_ENVIRONMENTS.mint}
      patternType="hexagon"
      gradientAngle={135}
      glowPos="center"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* Address Header + Feasible Badge */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-emerald-200/80 bg-emerald-50 text-emerald-700">
              <MapPin aria-hidden="true" className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-tight text-[#010D3B]">
                Jaya Nagar, Thiruvallur
              </p>
              <p className="mt-0.5 truncate font-mono text-[11px] font-medium text-[#4A4F63] tabular-nums">
                PIN 602001 · GPON FTTH
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0" />
            Feasible
          </span>
        </div>

        {/* Optical Drop Telemetry Sub-Panel */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-black/[0.06] bg-neutral-50 p-2.5">
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-[11px] font-medium text-[#4A4F63]">
              Nearest Node
            </span>
            <span className="truncate font-mono text-[12px] font-semibold text-[#010D3B] tabular-nums">
              FTTH Pole · 42m
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-0.5 border-l border-black/[0.06] pl-2.5">
            <span className="truncate text-[11px] font-medium text-[#4A4F63]">
              Optical Signal
            </span>
            <span className="truncate font-mono text-[12px] font-semibold text-emerald-700 tabular-nums">
              Rx -16.4 dBm
            </span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 2. Select Your Fibre Plan
 */
export function SelectFibrePlanScene() {
  const plans = [
    {
      speed: "50 Mbps",
      sub: "Home Essential",
      price: "₹650",
      active: false,
    },
    {
      speed: "150 Mbps · Unlimited",
      sub: "Most Popular",
      price: "₹999",
      active: true,
    },
    {
      speed: "300 Mbps",
      sub: "4K & Work-From-Home",
      price: "₹1,499",
      active: false,
    },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Fibre plan selector comparing 50 Mbps at 650 rupees, highlighted 150 Mbps Unlimited at 999 rupees, and 300 Mbps at 1,499 rupees"
      env={PASTEL_ENVIRONMENTS.blush}
      patternType="dot"
      gradientAngle={160}
      glowPos="top-right"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2`}>
        {plans.map((plan) => (
          <div
            key={plan.speed}
            className={`flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 ${
              plan.active
                ? "border border-[#DE0302]/45 bg-red-50/50 shadow-[0_2px_8px_-2px_rgba(222,3,2,0.12)]"
                : "border border-black/[0.06] bg-neutral-50"
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {plan.active ? (
                <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#DE0302] text-white">
                  <Check aria-hidden="true" className="size-3 stroke-[3]" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="inline-flex size-5 shrink-0 rounded-full border border-black/20 bg-white"
                />
              )}
              <div className="min-w-0">
                <p
                  className={`truncate text-[12px] leading-tight tabular-nums ${
                    plan.active
                      ? "font-semibold text-[#010D3B]"
                      : "font-medium text-[#010D3B]"
                  }`}
                >
                  {plan.speed}
                </p>
                <p className="truncate text-[11px] text-[#4A4F63]">{plan.sub}</p>
              </div>
            </div>

            <span
              className={`shrink-0 whitespace-nowrap font-mono text-[12.5px] font-bold tabular-nums ${
                plan.active ? "text-[#DE0302]" : "text-[#010D3B]"
              }`}
            >
              {plan.price}
            </span>
          </div>
        ))}
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 3. Free Fibre Drop & Router Setup
 */
export function FibreDropRouterScene() {
  return (
    <ServiceSceneStage
      ariaLabel="GPON optical drop schematic from OLT Splice to Dual-Band ONT with Rx -17.2 dBm and zero rupee free setup"
      env={PASTEL_ENVIRONMENTS.sky}
      patternType="grid"
      gradientAngle={120}
      glowPos="bottom-left"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[12px] font-semibold text-[#010D3B]">
            GPON Fibre Drop
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 tabular-nums">
            ₹0 Free Setup
          </span>
        </div>

        {/* Optical Schematic Row */}
        <div className="flex flex-col gap-1.5 rounded-xl border border-black/[0.06] bg-neutral-50 px-2.5 py-3">
          <div className="flex items-center justify-between gap-1.5">
            {/* OLT Splice Node */}
            <div className="flex h-[52px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-black/[0.08] bg-white px-2.5 shadow-xs">
              <span className="inline-flex size-3.5 items-center justify-center">
                <span className="size-2.5 rounded-full bg-sky-600 ring-2 ring-sky-100" />
              </span>
              <span className="whitespace-nowrap text-[11px] font-semibold leading-none text-[#010D3B]">
                OLT Splice
              </span>
            </div>

            {/* Crisp Horizontal Optical Fibre SVG (OLT Splice ───▶ Dual-Band ONT) */}
            <div className="flex min-w-0 flex-1 items-center justify-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 88 20"
                fill="none"
                className="h-5 w-full"
              >
                {/* Endpoint anchor dot */}
                <circle cx="5" cy="10" r="2.5" fill="#0284C7" />
                {/* Subtle optical cladding track */}
                <line
                  x1="8"
                  y1="10"
                  x2="80"
                  y2="10"
                  stroke="#BAE6FD"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Crisp optical core line */}
                <line
                  x1="8"
                  y1="10"
                  x2="80"
                  y2="10"
                  stroke="#0284C7"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                {/* Glowing signal pulse dot */}
                <circle cx="44" cy="10" r="6" fill="#10B981" fillOpacity="0.2" />
                <circle
                  cx="44"
                  cy="10"
                  r="3"
                  fill="#059669"
                  stroke="#FFFFFF"
                  strokeWidth="1.25"
                />
                {/* Directional chevron arrowhead */}
                <path
                  d="M75 6 L81 10 L75 14"
                  stroke="#0284C7"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Dual-Band ONT Node */}
            <div className="flex h-[52px] shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-sky-200/80 bg-white px-2.5 shadow-xs">
              <Router aria-hidden="true" className="size-3.5 text-sky-700" />
              <span className="whitespace-nowrap text-[11px] font-semibold leading-none text-[#010D3B]">
                Dual-Band ONT
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <span className="font-mono text-[10.5px] font-medium text-[#4A4F63] tabular-nums">
              SC/APC Single-Mode Fibre
            </span>
          </div>
        </div>

        {/* Footer Telemetry */}
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-[#4A4F63]">
            <Wifi aria-hidden="true" className="size-3.5 shrink-0 text-sky-700" />
            <span className="truncate">2.4 &amp; 5 GHz Wi-Fi</span>
          </span>
          <span className="shrink-0 whitespace-nowrap font-mono font-semibold text-[#010D3B] tabular-nums">
            Rx -17.2 dBm
          </span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 4. Instant Activation & Speed Test (Bklit Gauge)
 */
export function InstantActivationScene() {
  return (
    <ServiceSceneStage
      ariaLabel="Instant activation speed test gauge reading 948 Mbps download, 942 Mbps upload, and 4 ms ping"
      env={PASTEL_ENVIRONMENTS.butter}
      patternType="striped"
      gradientAngle={140}
      glowPos="top-left"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2.5`}>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[12px] font-semibold text-[#010D3B]">
            Line Speed Test
          </span>
          <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 aria-hidden="true" className="size-3 shrink-0" />
            Activated
          </span>
        </div>

        {/* Light-Mode Bklit Gauge */}
        <ChartViewportGate minHeightClass="h-[96px]">
          <SpeedTestBklitGauge />
        </ChartViewportGate>

        {/* Upload & Ping Pills */}
        <div className="grid grid-cols-2 gap-2">
          <div className="flex min-w-0 items-center justify-between gap-1.5 rounded-xl border border-black/[0.06] bg-neutral-50 px-2.5 py-1.5">
            <span className="truncate text-[11px] font-medium text-[#4A4F63]">
              Up
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-[11.5px] font-semibold text-[#010D3B] tabular-nums">
              942 Mbps
            </span>
          </div>
          <div className="flex min-w-0 items-center justify-between gap-1.5 rounded-xl border border-black/[0.06] bg-neutral-50 px-2.5 py-1.5">
            <span className="truncate text-[11px] font-medium text-[#4A4F63]">
              Ping
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-[11.5px] font-semibold text-emerald-700 tabular-nums">
              4 ms
            </span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * SECTION 2: LEASED LINE (Lavender → Peach → Mint → Lilac pink)
 * ========================================================================== */

/**
 * 5. 1:1 Uncontended Bandwidth
 */
export function UncontendedBandwidthScene() {
  return (
    <ServiceSceneStage
      ariaLabel="1 to 1 dedicated CIR symmetrical bandwidth showing 1,000 Mbps download, 1,000 Mbps upload, and 0 percent shared contention"
      env={PASTEL_ENVIRONMENTS.lavender}
      patternType="hexagon"
      gradientAngle={145}
      glowPos="center"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[12.5px] font-semibold text-[#010D3B]">
            1:1 Dedicated CIR
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-violet-200/70 bg-violet-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-violet-700 tabular-nums">
            0% Contention
          </span>
        </div>

        {/* Symmetrical Bidirectional Optical Stream Lines (SVG) */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-black/[0.06] bg-neutral-50 p-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2 text-[11.5px]">
              <span className="min-w-0 truncate font-medium text-[#4A4F63]">
                Download (DL)
              </span>
              <span className="shrink-0 whitespace-nowrap font-mono font-bold text-[#010D3B] tabular-nums">
                1,000 Mbps
              </span>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 264 14"
              fill="none"
              className="h-[14px] w-full"
            >
              <line
                x1="6"
                y1="7"
                x2="256"
                y2="7"
                stroke="#E2E8F0"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="6"
                y1="7"
                x2="255"
                y2="7"
                stroke="#010D3B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="5" cy="7" r="2.5" fill="#010D3B" />
              <circle cx="88" cy="7" r="2" fill="#FFFFFF" stroke="#010D3B" strokeWidth="1.25" />
              <circle cx="176" cy="7" r="2" fill="#FFFFFF" stroke="#010D3B" strokeWidth="1.25" />
              <path
                d="M251 3 L257 7 L251 11"
                stroke="#010D3B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2 text-[11.5px]">
              <span className="min-w-0 truncate font-medium text-[#4A4F63]">
                Upload (UL)
              </span>
              <span className="shrink-0 whitespace-nowrap font-mono font-bold text-violet-700 tabular-nums">
                1,000 Mbps
              </span>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 264 14"
              fill="none"
              className="h-[14px] w-full"
            >
              <line
                x1="8"
                y1="7"
                x2="258"
                y2="7"
                stroke="#EDE9FE"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="9"
                y1="7"
                x2="258"
                y2="7"
                stroke="#7C3AED"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M13 3 L7 7 L13 11"
                stroke="#7C3AED"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="88" cy="7" r="2" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.25" />
              <circle cx="176" cy="7" r="2" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.25" />
              <circle cx="259" cy="7" r="2.5" fill="#7C3AED" />
            </svg>
          </div>
        </div>

        <p className="truncate text-[11px] font-medium text-[#4A4F63]">
          0% Shared Contention · Guaranteed Symmetrical Fibre
        </p>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 6. Static IP Pool Included
 */
export function StaticIpPoolScene() {
  const chips = ["ERP", "VPN", "Mail"];

  return (
    <ServiceSceneStage
      ariaLabel="Static IP CIDR subnet pool 103.x.x.24/29 with 6 usable IPs, BGP established, PTR rDNS verified, and ERP, VPN, Mail services"
      env={PASTEL_ENVIRONMENTS.peach}
      patternType="dot"
      gradientAngle={135}
      glowPos="top-right"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* CIDR Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-amber-200/80 bg-amber-50 text-amber-700">
              <Globe aria-hidden="true" className="size-4" />
            </span>
            <span className="truncate font-mono text-[13px] font-bold text-[#010D3B] tabular-nums">
              103.x.x.24/29
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-black/[0.08] bg-neutral-100/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#010D3B] tabular-nums">
            6 Usable IPs
          </span>
        </div>

        {/* BGP & rDNS Verification */}
        <div className="flex flex-col gap-1.5 rounded-xl border border-black/[0.06] bg-neutral-50 px-3 py-2.5">
          <div className="flex items-center justify-between gap-2 text-[11.5px]">
            <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-[#010D3B]">
              <span className="size-2 shrink-0 rounded-full bg-emerald-600" />
              <span className="truncate">BGP Established</span>
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold text-emerald-700">
              PTR rDNS Verified
            </span>
          </div>
        </div>

        {/* Service Chips */}
        <div className="grid grid-cols-3 gap-2">
          {chips.map((chip) => (
            <span
              key={chip}
              className="whitespace-nowrap rounded-lg border border-black/[0.08] bg-neutral-50 py-1.5 text-center font-mono text-[11.5px] font-semibold text-[#010D3B]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 7. Proactive SLA & Fast MTTR
 */
export function ProactiveSlaScene() {
  return (
    <ServiceSceneStage
      ariaLabel="Proactive SLA monitor showing 99.5 percent plus SLA, MTTR under 4 hours, and active 24/7 SNMP and ICMP watch"
      env={PASTEL_ENVIRONMENTS.mint}
      patternType="grid"
      gradientAngle={150}
      glowPos="bottom-right"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* Headline Metric + MTTR */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-[#4A4F63]">
              Uptime Guarantee
            </p>
            <p className="truncate font-mono text-[22px] font-extrabold leading-tight tracking-tight text-[#010D3B] tabular-nums">
              99.5%+ SLA
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-amber-200/70 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-700 tabular-nums">
            MTTR &lt; 4 hrs
          </span>
        </div>

        {/* Uptime Health Bars */}
        <div
          aria-hidden="true"
          className="flex items-center gap-1 rounded-xl border border-black/[0.06] bg-neutral-50 px-2.5 py-2"
        >
          {Array.from({ length: 16 }).map((_, idx) => (
            <span
              key={idx}
              className="h-4 flex-1 rounded-xs bg-emerald-500/85"
            />
          ))}
        </div>

        {/* 24/7 SNMP/ICMP Watch */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50 px-3 py-2">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[11.5px] font-semibold text-emerald-800">
            <Activity aria-hidden="true" className="size-3.5 shrink-0 text-emerald-700" />
            <span className="truncate">24/7 SNMP/ICMP Watch</span>
          </span>
          <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-bold text-emerald-700">
            Live
          </span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 8. Scalable up to 1 Gbps+ (Bklit BarChart)
 */
export function ScalableGbpsScene() {
  return (
    <ServiceSceneStage
      ariaLabel="Bandwidth scalability bar chart from 10M to 100M, 500M, and 1G+ SFP+ with instant CIR upgrade"
      env={PASTEL_ENVIRONMENTS.lilacPink}
      patternType="striped"
      gradientAngle={130}
      glowPos="top-left"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2.5`}>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate font-mono text-[12px] font-bold text-[#010D3B] tabular-nums">
            10M → 1G+ SFP+
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-violet-200/70 bg-violet-50 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700">
            Instant CIR Upgrade
          </span>
        </div>

        {/* Light-Mode Bklit BarChart */}
        <div className="rounded-xl border border-black/[0.06] bg-neutral-50/70 px-2.5 pt-2 pb-1">
          <ChartViewportGate minHeightClass="h-[106px]">
            <BandwidthLadderBklitBarChart />
          </ChartViewportGate>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * SECTION 3: SME BUSINESS INTERNET (Peach → Sky → Butter → Lavender)
 * ========================================================================== */

/**
 * 9. Business Traffic Priority Routing
 */
export function TrafficPriorityScene() {
  const queues = [
    {
      dscp: "DSCP 46 · EF",
      app: "VoIP / Zoom",
      badge: "Priority",
      badgeClass: "border-red-200/70 bg-red-50 text-[#DE0302]",
    },
    {
      dscp: "DSCP 34 · AF41",
      app: "Cloud POS / ERP",
      badge: "High",
      badgeClass: "border-sky-200/70 bg-sky-50 text-sky-700",
    },
    {
      dscp: "DSCP 0 · BE",
      app: "Guest Wi-Fi",
      badge: "Standard",
      badgeClass: "border-black/[0.08] bg-neutral-100 text-[#4A4F63]",
    },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="DSCP QoS traffic priority routing queues for VoIP and Zoom Priority, Cloud POS and ERP High, and Guest Wi-Fi Standard"
      env={PASTEL_ENVIRONMENTS.peach}
      patternType="hexagon"
      gradientAngle={140}
      glowPos="center"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2`}>
        {queues.map((q) => (
          <div
            key={q.dscp}
            className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.06] bg-neutral-50 px-3 py-2"
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-[11px] font-semibold text-[#4A4F63] tabular-nums">
                {q.dscp}
              </p>
              <p className="truncate text-[12px] font-semibold text-[#010D3B]">
                {q.app}
              </p>
            </div>
            <span
              className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${q.badgeClass}`}
            >
              {q.badge}
            </span>
          </div>
        ))}
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 10. Unlimited Price Lock Protection
 */
export function PriceLockProtectionScene() {
  const guarantees = ["₹0 Deposit", "Unlimited Data", "Zero FUP Throttle"];

  return (
    <ServiceSceneStage
      ariaLabel="24-month tariff lock protection certificate with zero rupee deposit, unlimited data, and zero FUP throttle"
      env={PASTEL_ENVIRONMENTS.sky}
      patternType="dot"
      gradientAngle={155}
      glowPos="top-right"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* Certificate Header */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-sky-200/80 bg-sky-50 text-sky-700">
              <Lock aria-hidden="true" className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-[#010D3B]">
                24-Month Tariff Lock
              </p>
              <p className="truncate text-[11px] text-[#4A4F63]">
                Fixed Commercial Rate
              </p>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            Protected
          </span>
        </div>

        {/* Guarantees List */}
        <div className="flex flex-col gap-1.5 rounded-xl border border-black/[0.06] bg-neutral-50 p-2.5">
          {guarantees.map((item) => (
            <div
              key={item}
              className="flex min-w-0 items-center gap-2 text-[12px] font-medium text-[#010D3B]"
            >
              <CheckCircle2
                aria-hidden="true"
                className="size-3.5 shrink-0 text-emerald-600"
              />
              <span className="truncate">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 11. 24/7 Commercial Field Dispatch
 */
export function CommercialDispatchScene() {
  return (
    <ServiceSceneStage
      ariaLabel="NOC commercial field dispatch ticket SASH-402 with Engineer En Route to Thiruvallur and ETA 1h 40m"
      env={PASTEL_ENVIRONMENTS.butter}
      patternType="grid"
      gradientAngle={130}
      glowPos="bottom-left"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* Ticket Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate font-mono text-[12.5px] font-bold text-[#010D3B] tabular-nums">
            #SASH-402
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-amber-200/70 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
            Engineer En Route
          </span>
        </div>

        {/* Unified SVG Dispatch Route Line + Aligned Waypoints */}
        <div className="flex flex-col gap-1.5 rounded-xl border border-black/[0.06] bg-neutral-50 px-3 py-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 264 24"
            fill="none"
            className="h-6 w-full"
          >
            {/* Completed segment: Thiruvallur NOC ───▶ En Route */}
            <line
              x1="16"
              y1="12"
              x2="124"
              y2="12"
              stroke="#10B981"
              strokeWidth="2.25"
              strokeLinecap="round"
            />
            <path
              d="M70 8.5 L75 12 L70 15.5"
              stroke="#059669"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Upcoming segment: En Route ───▶ Site */}
            <line
              x1="140"
              y1="12"
              x2="244"
              y2="12"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            <path
              d="M192 8.5 L197 12 L192 15.5"
              stroke="#94A3B8"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Waypoint 1: Thiruvallur NOC (Completed) */}
            <circle cx="16" cy="12" r="7.5" fill="#10B981" fillOpacity="0.16" />
            <circle cx="16" cy="12" r="4.25" fill="#059669" />

            {/* Waypoint 2: En Route (Active) */}
            <circle cx="132" cy="12" r="8.5" fill="#F59E0B" fillOpacity="0.18" />
            <circle
              cx="132"
              cy="12"
              r="5"
              fill="#FEF3C7"
              stroke="#D97706"
              strokeWidth="2"
            />
            <circle cx="132" cy="12" r="2" fill="#D97706" />

            {/* Waypoint 3: Site (Destination) */}
            <circle
              cx="248"
              cy="12"
              r="4.25"
              fill="#FFFFFF"
              stroke="#94A3B8"
              strokeWidth="2"
            />
          </svg>
          <div className="grid grid-cols-3 items-center text-[10.5px] font-medium text-[#4A4F63]">
            <span className="truncate text-left">Thiruvallur NOC</span>
            <span className="whitespace-nowrap text-center font-semibold text-[#010D3B]">
              En Route
            </span>
            <span className="whitespace-nowrap text-right">Site</span>
          </div>
        </div>

        {/* ETA Footer */}
        <div className="flex items-center justify-between gap-2 text-[11.5px]">
          <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-[#4A4F63]">
            <Clock aria-hidden="true" className="size-3.5 shrink-0 text-[#010D3B]" />
            <span className="truncate">24/7 Field Crew</span>
          </span>
          <span className="shrink-0 whitespace-nowrap font-mono font-bold text-[#010D3B] tabular-nums">
            ETA 1h 40m
          </span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 12. Static IP & NVR Port Forwarding
 */
export function StaticIpNvrForwardingScene() {
  const rules = [
    { port: "TCP 443", service: "ERP" },
    { port: "TCP 554", service: "RTSP NVR" },
    { port: "UDP 500", service: "VPN" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="WAN Static IP NAT and port forwarding table showing TCP 443 ERP, TCP 554 RTSP NVR, and UDP 500 VPN all Open"
      env={PASTEL_ENVIRONMENTS.lavender}
      patternType="striped"
      gradientAngle={145}
      glowPos="top-right"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2.5`}>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[12px] font-semibold text-[#010D3B]">
            WAN Static IP · NAT
          </span>
          <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-medium text-[#4A4F63]">
            3 Active Rules
          </span>
        </div>

        {/* NAT Rows with Crisp Horizontal SVG Arrow Connectors (WAN ──▶ Port) */}
        <div className="flex flex-col gap-1.5">
          {rules.map((rule) => (
            <div
              key={rule.port}
              className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.06] bg-neutral-50 px-2.5 py-2"
            >
              <div className="flex min-w-0 flex-1 items-center gap-1.5">
                <span className="shrink-0 whitespace-nowrap rounded-md border border-violet-200/70 bg-violet-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-violet-700">
                  WAN
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 12"
                  fill="none"
                  className="h-3 w-6 shrink-0"
                >
                  <circle cx="2.5" cy="6" r="1.75" fill="#7C3AED" />
                  <line
                    x1="4.5"
                    y1="6"
                    x2="20"
                    y2="6"
                    stroke="#7C3AED"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16.5 3 L20.5 6 L16.5 9"
                    stroke="#7C3AED"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="shrink-0 whitespace-nowrap font-mono text-[11.5px] font-bold text-[#010D3B] tabular-nums">
                  {rule.port}
                </span>
                <span className="truncate text-[11px] font-medium text-[#4A4F63]">
                  {rule.service}
                </span>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-200/70 bg-emerald-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700">
                Open
              </span>
            </div>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * SECTION 4: HD IP CCTV SURVEILLANCE (Sky → Lilac pink → Mint → Peach)
 * ========================================================================== */

/**
 * 13. Indoor & Outdoor HD IP Cameras
 */
export function HdIpCamerasScene() {
  const cams = [
    { name: "Gate", spec: "4K H.265+" },
    { name: "Lobby", spec: "Dome" },
    { name: "Bay", spec: "3.2 Mbps" },
    { name: "Perimeter", spec: "IP67" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="2 by 2 HD IP camera matrix showing Gate 4K H.265+, Lobby Dome, Bay 3.2 Mbps, and Perimeter IP67 with REC indicator"
      env={PASTEL_ENVIRONMENTS.sky}
      patternType="hexagon"
      gradientAngle={140}
      glowPos="center"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2.5`}>
        {/* Matrix Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[12px] font-semibold text-[#010D3B]">
            HD IP Camera Matrix
          </span>
          <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-red-200/70 bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#DE0302]">
            <span className="size-1.5 shrink-0 rounded-full bg-[#DE0302]" />
            REC
          </span>
        </div>

        {/* 2x2 Camera Tiles */}
        <div className="grid grid-cols-2 gap-2">
          {cams.map((cam) => (
            <div
              key={cam.name}
              className="flex min-w-0 flex-col gap-1 rounded-xl border border-black/[0.06] bg-neutral-50 p-2.5"
            >
              <div className="flex items-center justify-between gap-1">
                <Camera aria-hidden="true" className="size-3.5 shrink-0 text-sky-700" />
                <span className="size-1.5 shrink-0 rounded-full bg-emerald-500" />
              </div>
              <p className="truncate text-[12px] font-semibold text-[#010D3B]">
                {cam.name}
              </p>
              <p className="truncate font-mono text-[11px] font-medium text-[#4A4F63] tabular-nums">
                {cam.spec}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 14. NVR Storage & Cloud Backup (Bklit RingChart)
 */
export function NvrStorageBackupScene() {
  return (
    <ServiceSceneStage
      ariaLabel="NVR storage and cloud backup ring chart showing Local NVR RAID 78 percent, Cloud Mirror 100 percent, and H.265+ 45 days retention"
      env={PASTEL_ENVIRONMENTS.lilacPink}
      patternType="dot"
      gradientAngle={150}
      glowPos="top-right"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[12px] font-semibold text-[#010D3B]">
            Local NVR RAID
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-violet-200/70 bg-violet-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-violet-700 tabular-nums">
            H.265+ · 45 Days
          </span>
        </div>

        {/* Light-Mode Bklit RingChart */}
        <div className="py-0.5">
          <ChartViewportGate minHeightClass="h-[94px]">
            <NvrStorageBklitRingChart />
          </ChartViewportGate>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 15. Live Smartphone Monitoring
 */
export function LiveSmartphoneMonitoringScene() {
  return (
    <ServiceSceneStage
      ariaLabel="Live smartphone monitoring frame showing two live camera tiles and Motion Alert at Gate 1 Just now"
      env={PASTEL_ENVIRONMENTS.mint}
      patternType="grid"
      gradientAngle={135}
      glowPos="bottom-left"
    >
      <div className="w-full max-w-[310px] mx-auto rounded-[24px] border border-black/[0.1] bg-white p-3.5 shadow-[0_12px_30px_-10px_rgba(1,13,59,0.14),0_1px_2px_rgba(1,13,59,0.06)] select-none flex flex-col gap-2.5">
        {/* Phone Top Notch + Status */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[12px] font-semibold text-[#010D3B]">
            Live Mobile View
          </span>
          <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
            <span className="size-1.5 shrink-0 rounded-full bg-emerald-600" />
            Live
          </span>
        </div>

        {/* 2 Live Cam Tiles */}
        <div className="grid grid-cols-2 gap-2">
          <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-black/[0.06] bg-neutral-50 p-2.5">
            <div className="flex items-center justify-between gap-1">
              <Camera aria-hidden="true" className="size-3.5 shrink-0 text-[#010D3B]" />
              <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold text-[#DE0302]">
                LIVE
              </span>
            </div>
            <span className="truncate text-[11.5px] font-semibold text-[#010D3B]">
              Gate 1 · 4K
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-black/[0.06] bg-neutral-50 p-2.5">
            <div className="flex items-center justify-between gap-1">
              <Camera aria-hidden="true" className="size-3.5 shrink-0 text-[#010D3B]" />
              <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold text-emerald-700">
                HD
              </span>
            </div>
            <span className="truncate text-[11.5px] font-semibold text-[#010D3B]">
              Main Lobby
            </span>
          </div>
        </div>

        {/* Motion Alert Notification Pill */}
        <div className="flex items-center gap-2 rounded-xl border border-amber-200/80 bg-amber-50 px-3 py-2">
          <Bell aria-hidden="true" className="size-3.5 shrink-0 text-amber-700" />
          <p className="min-w-0 truncate text-[11.5px] font-semibold text-[#010D3B]">
            Motion Alert · Gate 1{" "}
            <span className="font-normal text-[#4A4F63]">· Just now</span>
          </p>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 16. Clean Cabling & AMC Support
 */
export function CleanCablingAmcScene() {
  return (
    <ServiceSceneStage
      ariaLabel="Managed IEEE 802.3at PoE+ switch with 8 of 8 ports active, 148W of 240W power budget, concealed Cat6 cabling, and annual AMC"
      env={PASTEL_ENVIRONMENTS.peach}
      patternType="striped"
      gradientAngle={145}
      glowPos="top-left"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-3`}>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate font-mono text-[12px] font-bold text-[#010D3B]">
            IEEE 802.3at PoE+
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 tabular-nums">
            8/8 Ports
          </span>
        </div>

        {/* 8-Port Switch Strip + Power Budget */}
        <div className="flex flex-col gap-2.5 rounded-xl border border-black/[0.06] bg-neutral-50 p-2.5">
          <div className="grid grid-cols-8 gap-1.5" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-1 rounded-md border border-black/[0.08] bg-white py-1.5"
              >
                <span className="size-1.5 rounded-full bg-emerald-500" />
                <span className="h-1.5 w-2.5 rounded-xs bg-[#010D3B]/80" />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="min-w-0 truncate font-medium text-[#4A4F63]">
                PoE+ Budget
              </span>
              <span className="shrink-0 whitespace-nowrap font-mono font-semibold text-[#010D3B] tabular-nums">
                148W / 240W
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200/80">
              <div className="h-full w-[62%] rounded-full bg-[#010D3B]" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex min-w-0 items-center gap-1.5 text-[11.5px] font-medium text-[#4A4F63]">
          <Wrench aria-hidden="true" className="size-3.5 shrink-0 text-[#010D3B]" />
          <span className="truncate">Concealed Cat6 · Annual AMC</span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * SECTION 5: INTRANET SOLUTIONS (Butter → Lavender → Blush → Sky)
 * ========================================================================== */

/**
 * 17. Multi-Branch Point-to-Point Links
 */
export function MultiBranchLinksScene() {
  const branches = [
    { label: "Factory", leftClass: "left-[16.6667%]" },
    { label: "Warehouse", leftClass: "left-1/2" },
    { label: "Branch", leftClass: "left-[83.3333%]" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Hub-and-spoke L2 MPLS topology connecting HQ Core to Factory, Warehouse, and Branch with 0 public hops"
      env={PASTEL_ENVIRONMENTS.butter}
      patternType="hexagon"
      gradientAngle={140}
      glowPos="center"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2.5`}>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-[12px] font-semibold text-[#010D3B]">
            L2 MPLS Hub &amp; Spoke
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-sky-200/70 bg-sky-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-700 tabular-nums">
            0 Public Hops
          </span>
        </div>

        {/* Fixed-Proportion Hub-and-Spoke Topology Canvas (100% locked SVG + node centers) */}
        <div className="relative h-[156px] w-full overflow-hidden rounded-xl border border-black/[0.06] bg-neutral-50">
          {/* Crisp SVG Hub-to-Spoke Curves locked to percentage X & exact pixel Y */}
          <svg
            aria-hidden="true"
            viewBox="0 0 300 156"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M150 46 V74 C150 86 50 78 50 110"
              stroke="#0284C7"
              strokeWidth="1.75"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M150 46 V110"
              stroke="#0284C7"
              strokeWidth="1.75"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M150 46 V74 C150 86 250 78 250 110"
              stroke="#0284C7"
              strokeWidth="1.75"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* HQ Core Center Node (y: 16px..46px, center x: 50%) */}
          <div className="absolute left-1/2 top-[16px] z-10 inline-flex h-[30px] -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#010D3B]/15 bg-[#010D3B] px-3 text-[11.5px] font-semibold text-white shadow-xs">
            <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0 text-sky-300" />
            <span>HQ Core</span>
          </div>

          {/* Crisp Non-Distorting Endpoint Anchor Dots */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[46px] z-20 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-600 ring-2 ring-white"
          />
          {branches.map((branch) => (
            <React.Fragment key={branch.label}>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute ${branch.leftClass} top-[110px] z-20 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-600 ring-2 ring-white`}
              />
              {/* Satellite Pill (y: 110px..140px, centered dead-on SVG endpoint) */}
              <div
                className={`absolute ${branch.leftClass} top-[110px] z-10 flex h-[30px] w-[30%] -translate-x-1/2 items-center justify-center rounded-lg border border-black/[0.08] bg-white px-1.5 text-center shadow-xs`}
              >
                <span className="truncate text-[11px] font-semibold text-[#010D3B]">
                  {branch.label}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 18. Isolated VLAN & Security
 */
export function IsolatedVlanSecurityScene() {
  const vlans = [
    { id: "VLAN 10", name: "ERP & Billing" },
    { id: "VLAN 20", name: "Voice / HR" },
    { id: "VLAN 30", name: "CCTV" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="IEEE 802.1Q VLAN isolation table for VLAN 10 ERP and Billing, VLAN 20 Voice and HR, and VLAN 30 CCTV with Public Net Blocked"
      env={PASTEL_ENVIRONMENTS.lavender}
      patternType="dot"
      gradientAngle={150}
      glowPos="top-right"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2`}>
        {/* 3 VLAN Rows */}
        {vlans.map((vlan) => (
          <div
            key={vlan.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.06] bg-neutral-50 px-3 py-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 whitespace-nowrap font-mono text-[11.5px] font-bold text-[#010D3B] tabular-nums">
                {vlan.id}
              </span>
              <span className="truncate text-[11.5px] font-medium text-[#4A4F63]">
                {vlan.name}
              </span>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-violet-200/70 bg-violet-50 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700">
              Isolated
            </span>
          </div>
        ))}

        {/* Public Net Blocked Footer */}
        <div className="mt-0.5 flex items-center justify-between gap-2 rounded-xl border border-red-200/70 bg-red-50 px-3 py-1.5">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[11.5px] font-semibold text-[#DE0302]">
            <Ban aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">Public Net Blocked</span>
          </span>
          <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-medium text-[#4A4F63]">
            802.1Q
          </span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 19. High-Speed Local File & Voice Sharing
 */
export function LocalFileVoiceSharingScene() {
  const eqHeights = [45, 85, 60, 100, 70, 40];

  return (
    <ServiceSceneStage
      ariaLabel="High-speed local file and voice sharing showing Shared NAS transfer of Plant_CAD_v4.dwg 4.2 GB at 10 Gbps 94 percent and VoIP call Ext 204 to Ext 108 with DSCP 46 and 0.4 ms jitter"
      env={PASTEL_ENVIRONMENTS.blush}
      patternType="grid"
      gradientAngle={140}
      glowPos="bottom-left"
    >
      <div className="flex w-full max-w-[332px] mx-auto flex-col gap-2.5 select-none">
        {/* Card 1: Shared NAS Transfer */}
        <div className="rounded-2xl border border-black/[0.08] bg-white p-3.5 shadow-[0_10px_28px_-10px_rgba(1,13,59,0.12),0_1px_2px_rgba(1,13,59,0.05)] flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <HardDrive
                aria-hidden="true"
                className="size-4 shrink-0 text-[#010D3B]"
              />
              <span className="truncate font-mono text-[12px] font-semibold text-[#010D3B]">
                Plant_CAD_v4.dwg
              </span>
            </div>
            <span className="shrink-0 whitespace-nowrap font-mono text-[12px] font-bold text-[#010D3B] tabular-nums">
              94%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
            <div className="h-full w-[94%] rounded-full bg-[#010D3B]" />
          </div>
          <p className="truncate font-mono text-[11px] font-medium text-[#4A4F63] tabular-nums">
            4.2 GB · 10 Gbps LAN NAS
          </p>
        </div>

        {/* Card 2: Local VoIP Call */}
        <div className="rounded-2xl border border-black/[0.08] bg-white p-3.5 shadow-[0_10px_28px_-10px_rgba(1,13,59,0.12),0_1px_2px_rgba(1,13,59,0.05)] flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-emerald-200/70 bg-emerald-50 text-emerald-700">
              <PhoneCall aria-hidden="true" className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-mono text-[12px] font-bold text-[#010D3B] tabular-nums">
                Ext 204 ↔ Ext 108
              </p>
              <p className="truncate font-mono text-[11px] font-medium text-[#4A4F63] tabular-nums">
                DSCP 46 · 0.4 ms Jitter
              </p>
            </div>
          </div>

          {/* Navy Equalizer Bars */}
          <div
            aria-hidden="true"
            className="flex h-6 shrink-0 items-end gap-[3px]"
          >
            {eqHeights.map((pct, idx) => (
              <span
                key={idx}
                className="w-[3px] rounded-full bg-[#010D3B]"
                style={{ height: `${pct}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 20. Managed by Local Network Engineers (Bklit AreaChart)
 */
export function ManagedByEngineersScene() {
  return (
    <ServiceSceneStage
      ariaLabel="24 hour NOC link telemetry area chart showing 99.98 percent SLA, 0.7 ms latency, and Thiruvallur NOC with under 2 hour MTTR"
      env={PASTEL_ENVIRONMENTS.sky}
      patternType="striped"
      gradientAngle={135}
      glowPos="top-right"
    >
      <div className={`${FLOATING_CARD} flex flex-col gap-2.5`}>
        {/* Top Metrics */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 whitespace-nowrap font-mono text-[14px] font-extrabold text-[#010D3B] tabular-nums">
              99.98% SLA
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-sky-200/70 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-700 tabular-nums">
              0.7 ms
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[#4A4F63]">
            24h NOC
          </span>
        </div>

        {/* Light-Mode Bklit AreaChart */}
        <div className="rounded-xl border border-black/[0.06] bg-neutral-50/70 px-2 py-1.5">
          <ChartViewportGate minHeightClass="h-[58px]">
            <NocTelemetryBklitAreaChart />
          </ChartViewportGate>
        </div>

        {/* Local NOC Footer */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.06] bg-neutral-50 px-3 py-2">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[11.5px] font-semibold text-[#010D3B]">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-sky-700" />
            <span className="truncate">Thiruvallur NOC</span>
          </span>
          <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-bold text-[#010D3B] tabular-nums">
            &lt; 2 hr MTTR
          </span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * DISPATCHER: Maps each deliverable card title to its bespoke UI Scene component
 * ========================================================================== */

export function renderDeliverableCardScene(title: string): React.ReactNode {
  const t = title.toLowerCase();

  // 1. Broadband Services (/broadband-services)
  if (t.includes("address") || t.includes("feasibility")) {
    return <AddressFeasibilityScene />;
  }
  if (t.includes("select") || t.includes("fibre plan")) {
    return <SelectFibrePlanScene />;
  }
  if (t.includes("fibre drop") || t.includes("router setup")) {
    return <FibreDropRouterScene />;
  }
  if (t.includes("instant activation") || t.includes("speed test")) {
    return <InstantActivationScene />;
  }

  // 2. Leased Line (/lease-line)
  if (t.includes("1:1") || t.includes("uncontended")) {
    return <UncontendedBandwidthScene />;
  }
  if (t.includes("static ip pool")) {
    return <StaticIpPoolScene />;
  }
  if (t.includes("proactive sla") || t.includes("mttr")) {
    return <ProactiveSlaScene />;
  }
  if (t.includes("scalable") || t.includes("1 gbps")) {
    return <ScalableGbpsScene />;
  }

  // 3. SME Business Internet (/sme-internet)
  if (t.includes("priority routing") || t.includes("business traffic")) {
    return <TrafficPriorityScene />;
  }
  if (t.includes("price lock") || t.includes("unlimited price")) {
    return <PriceLockProtectionScene />;
  }
  if (t.includes("field dispatch") || t.includes("commercial field")) {
    return <CommercialDispatchScene />;
  }
  if (t.includes("port forwarding") || t.includes("static ip & nvr")) {
    return <StaticIpNvrForwardingScene />;
  }

  // 4. HD IP CCTV Surveillance (/cctv)
  if (t.includes("indoor & outdoor") || t.includes("hd ip cameras")) {
    return <HdIpCamerasScene />;
  }
  if (t.includes("nvr storage") || t.includes("cloud backup")) {
    return <NvrStorageBackupScene />;
  }
  if (t.includes("live smartphone") || t.includes("smartphone monitoring")) {
    return <LiveSmartphoneMonitoringScene />;
  }
  if (t.includes("clean cabling") || t.includes("amc")) {
    return <CleanCablingAmcScene />;
  }

  // 5. Intranet Solutions (/intranet)
  if (t.includes("multi-branch") || t.includes("point-to-point")) {
    return <MultiBranchLinksScene />;
  }
  if (t.includes("isolated vlan") || t.includes("vlan & security")) {
    return <IsolatedVlanSecurityScene />;
  }
  if (t.includes("file & voice") || t.includes("file and voice")) {
    return <LocalFileVoiceSharingScene />;
  }
  if (t.includes("local network engineers") || t.includes("managed by local")) {
    return <ManagedByEngineersScene />;
  }

  return <AddressFeasibilityScene />;
}
