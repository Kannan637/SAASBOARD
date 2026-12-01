"use client";

import React from "react";
import {
  Calendar as CalendarIcon,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  HardDrive,
  Lock,
  MapPin,
  Network,
  PhoneCall,
  Router,
  Search,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  TrendingUp,
  UploadCloud,
  Wifi,
  Wrench,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/avatar";
import { HexagonPattern } from "@/components/ui/hexagon-pattern";
import { DotPattern } from "@/components/ui/dot-pattern";
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern";
import { StripedPattern } from "@/components/magicui/striped-pattern";

/**
 * 7 Pastel Environments:
 * - Blush:      #FFF3F4 → #FDEBED → #FFE0E4
 * - Peach:      #FFF6EE → #FFEDE0 → #FFE0C8
 * - Butter:     #FFFBE8 → #FFF6D6 → #FFEDB0
 * - Mint:       #F1FBF5 → #E3F6EC → #CDEFDC
 * - Sky:        #F2F8FE → #E4F1FC → #D0E6FA
 * - Lavender:   #F6F2FD → #EFE9FB → #E0D6F6
 * - Lilac pink: #FEF3FA → #FBE8F4 → #F6D5EA
 *
 * Shadows follow Rule 9:
 * "one light direction, short and soft, tinted to the card's pastel. No colored glows around the red elements."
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

type BgVariant = "rings" | "dots" | "streaks" | "orb" | "stripes";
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
  bgVariant: BgVariant;
  patternType?: MagicPatternType;
  gradientAngle?: number;
  glowPos: GlowPos;
  groupAngle?: number;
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
 * Shared Stage Wrapper enforcing FIX RULES 1-10 + Magic UI Patterns:
 * Renders one of the 4 Magic UI patterns ("hexagon" | "dot" | "grid" | "striped")
 * tinted with the card's existing pastel border/accent color (`env.border`).
 */
function ServiceSceneStage({
  ariaLabel,
  env,
  bgVariant,
  patternType = "hexagon",
  gradientAngle = 145,
  glowPos,
  groupAngle = 0,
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
      {/* Purely graphic background glow (may bleed off edge) */}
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

      {/* Magic UI Pattern 1: HexagonPattern using existing card pastel color */}
      {patternType === "hexagon" && (
        <HexagonPattern
          radius={26}
          gap={2}
          className="z-0 stroke-current fill-current"
          style={{ stroke: env.border, fill: "transparent" }}
        />
      )}

      {/* Magic UI Pattern 2: DotPattern using existing card pastel color */}
      {patternType === "dot" && (
        <DotPattern
          width={18}
          height={18}
          cr={1.3}
          className="z-0 text-current"
          style={{ color: env.border }}
        />
      )}

      {/* Magic UI Pattern 3: InteractiveGridPattern using existing card pastel color */}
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

      {/* Magic UI Pattern 4: StripedPattern using existing card pastel color */}
      {patternType === "striped" && (
        <StripedPattern
          width={14}
          height={14}
          className="z-0 text-current"
          style={{ color: env.border }}
        />
      )}

      {/* Soft Pastel Contact Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[68%] h-4 rounded-full blur-xl"
        style={{ background: env.shadowTint }}
      />

      {/* Safe Centered Content Zone */}
      <div className="relative z-10 w-full h-full pt-[56px] pb-[48px] px-4 sm:px-6 flex items-center justify-center">
        <div
          className="w-full max-w-[344px] flex flex-col items-center justify-center"
          style={
            groupAngle !== 0
              ? { transform: `rotate(${groupAngle}deg)` }
              : undefined
          }
        >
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
 * CARD 1: "Address Feasibility Check"
 * - Pastel: MINT
 * - Layers (2):
 *   1. Supporting Pill aligned to Hero's left edge: GPON Node #TVL-04 • 45m Drop
 *   2. Hero Panel: Coverage Lookup Card with address input & 75% splitter port capacity bar (6 of 8 ports)
 * - Rotation: 0deg (dense text stays at 0deg)
 */
export function AddressFeasibilityScene() {
  const env = PASTEL_ENVIRONMENTS.mint;
  return (
    <ServiceSceneStage
      ariaLabel="Address feasibility check showing Thiruvallur street lookup and 6 of 8 free GPON splitter ports"
      env={env}
      bgVariant="rings"
      patternType="hexagon"
      gradientAngle={135}
      glowPos="center"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero left edge, 8px gap */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <CheckCircle2
            aria-hidden="true"
            className="size-4 text-[#DE0203] shrink-0"
          />
          <span className="text-[11px] font-semibold text-[#1C1416]">
            GPON Box #TVL-04
          </span>
          <span className="text-[11px] font-medium text-[#6B7280] tabular-nums">
            • 45m Drop
          </span>
        </div>

        {/* Layer 2 (Hero Panel): Fully inside safe zone, 12px radius, 16px padding */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-3"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin
                aria-hidden="true"
                className="size-4 text-[#DE0203] shrink-0"
              />
              <span className="text-[14px] font-semibold text-[#1C1416]">
                14, Bazaar St, Thiruvallur
              </span>
            </div>
            <span
              className="h-6 px-2 rounded-[6px] inline-flex items-center text-[11px] font-semibold text-[#1C1416] tabular-nums shrink-0"
              style={{
                backgroundColor: env.secondaryFill,
                border: `1px solid ${env.border}`,
              }}
            >
              602001
            </span>
          </div>

          {/* Nested 8px panel: 6 of 8 ports = 75% exact match */}
          <div
            className="rounded-[8px] p-3 flex flex-col gap-2"
            style={{
              backgroundColor: env.tileTint,
              border: `1px solid ${env.border}`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#6B7280]">
                Splitter Capacity (6 of 8 Ports Free)
              </span>
              <span className="text-[14px] font-bold text-[#1C1416] tabular-nums">
                75%
              </span>
            </div>
            <div
              className="h-2 w-full rounded-full overflow-hidden"
              style={{ backgroundColor: env.secondaryFill }}
            >
              <div
                className="h-full rounded-full bg-[#DE0203]"
                style={{ width: "75%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 2: "Select Your Fibre Plan"
 * - Pastel: BLUSH
 * - Layers (2):
 *   1. Hero Panel: 3-column Plan Selector (50 Mbps, 100 Mbps highlighted in solid #DE0203, 300 Mbps)
 *   2. Supporting Chip aligned to Hero right edge: Home & SME Fibre • ₹0 Install
 * - Rotation: 0deg
 */
export function SelectFibrePlanScene() {
  const env = PASTEL_ENVIRONMENTS.blush;
  const tiers = [
    { label: "Starter", speed: "50", unit: "Mbps", active: false },
    { label: "Popular", speed: "100", unit: "Mbps", active: true },
    { label: "Turbo", speed: "300", unit: "Mbps", active: false },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Fibre broadband plan selector comparing 50 Mbps, 100 Mbps, and 300 Mbps tiers"
      env={env}
      bgVariant="streaks"
      patternType="dot"
      gradientAngle={160}
      glowPos="top-right"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-end gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero right edge */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <span className="size-2 rounded-full bg-[#DE0203]" />
          <span className="text-[11px] font-semibold text-[#1C1416]">
            Zero FUP Cap
          </span>
          <span className="text-[11px] font-medium text-[#6B7280] tabular-nums">
            • ₹0 Setup
          </span>
        </div>

        {/* Layer 2 (Hero Panel): 3 Equal Plan Tiles on 8px grid */}
        <div className="w-full grid grid-cols-3 gap-2">
          {tiers.map((t) => (
            <div
              key={t.speed}
              className={`rounded-[12px] p-3 flex flex-col justify-between h-[136px] ${
                t.active ? "bg-[#DE0203] text-white" : "bg-white text-[#1C1416]"
              }`}
              style={{
                border: t.active ? "1px solid #DE0203" : `1px solid ${env.border}`,
                boxShadow: env.panelShadow,
              }}
            >
              <span
                className={`text-[11px] font-semibold ${
                  t.active ? "text-white/90" : "text-[#6B7280]"
                }`}
              >
                {t.label}
              </span>

              <div>
                <p className="text-[28px] font-extrabold leading-none tabular-nums">
                  {t.speed}
                </p>
                <p
                  className={`text-[11px] font-semibold mt-1 ${
                    t.active ? "text-white" : "text-[#6B7280]"
                  }`}
                >
                  {t.unit}
                </p>
              </div>

              <span
                className={`h-6 rounded-[6px] inline-flex items-center justify-center text-[11px] font-semibold ${
                  t.active
                    ? "bg-white text-[#DE0203]"
                    : "text-[#1C1416]"
                }`}
                style={
                  !t.active
                    ? {
                        backgroundColor: env.tileTint,
                        border: `1px solid ${env.border}`,
                      }
                    : undefined
                }
              >
                {t.active ? "Selected" : "Choose"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 3: "Free Fibre Drop & Router Setup"
 * - Pastel: SKY
 * - Layers (2):
 *   1. Hero Panel: 3-Step Turnkey Installation Checklist
 *   2. Supporting Panel aligned to Hero bottom/left edge: Optical Power Rx -18.2 dBm
 * - Rotation: 0deg
 */
export function FibreDropRouterScene() {
  const env = PASTEL_ENVIRONMENTS.sky;
  const steps = [
    { title: "Overhead Fibre Drop", meta: "45m Cable" },
    { title: "Core Fusion Splicing", meta: "0.02 dB Loss" },
    { title: "Dual-Band Wi-Fi ONT", meta: "5GHz Active" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Fibre drop and router installation stepper with optical signal verification"
      env={env}
      bgVariant="dots"
      patternType="grid"
      gradientAngle={120}
      glowPos="bottom-left"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Hero Panel): 3-Step Checklist */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-2.5"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-[#1C1416]">
              Turnkey Optical Setup
            </span>
            <span className="text-[11px] font-bold text-[#DE0203] tabular-nums">
              3 of 3 Done
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {steps.map((s) => (
              <div
                key={s.title}
                className="h-8 rounded-[8px] px-3 flex items-center justify-between"
                style={{
                  backgroundColor: env.tileTint,
                  border: `1px solid ${env.border}`,
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="size-4 rounded-full bg-[#DE0203] text-white inline-flex items-center justify-center shrink-0">
                    <Check aria-hidden="true" className="size-3" />
                  </span>
                  <span className="text-[12px] font-semibold text-[#1C1416]">
                    {s.title}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#6B7280] tabular-nums">
                  {s.meta}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Layer 2 (Supporting Chip): Aligned to Hero left edge */}
        <div
          className="h-8 px-3 rounded-full bg-[#1C1416] text-white inline-flex items-center gap-2"
          style={{ boxShadow: env.chipShadow }}
        >
          <Wifi aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold tabular-nums">
            Optical Rx: -18.2 dBm • Mesh Ready
          </span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 4: "Instant Activation & Speed Test"
 * - Pastel: BUTTER
 * - Layers (2):
 *   1. Hero Panel: Circular Radial Speedometer Gauge (28px+ hero number: 100 Mbps)
 *   2. Supporting Panel aligned to Hero vertical center: Symmetrical Upload/Download & 2 ms Ping
 * - Rotation: 0deg
 */
export function InstantActivationScene() {
  const env = PASTEL_ENVIRONMENTS.butter;
  return (
    <ServiceSceneStage
      ariaLabel="100 Mbps radial speedometer gauge and 2 millisecond ping verification"
      env={env}
      bgVariant="orb"
      patternType="striped"
      gradientAngle={150}
      glowPos="center"
      groupAngle={0}
    >
      <div className="w-full flex items-center justify-center gap-4">
        {/* Layer 1 (Hero Panel): 152px Circular Speedometer Dial */}
        <div
          className="relative w-[152px] h-[152px] rounded-full bg-white flex flex-col items-center justify-center shrink-0"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <svg
            aria-hidden="true"
            className="absolute inset-2 w-[136px] h-[136px] -rotate-90"
            viewBox="0 0 120 120"
          >
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={env.secondaryFill}
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* 100% full speed test arc (270 deg of 360 deg gauge = 235.6 of 314.15) */}
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#DE0203"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="314"
              strokeDashoffset="62"
            />
          </svg>

          <span className="text-[11px] font-semibold text-[#6B7280]">
            LIVE SPEED
          </span>
          <span className="text-[28px] font-extrabold text-[#1C1416] leading-none tabular-nums mt-0.5">
            100
          </span>
          <span className="text-[11px] font-bold text-[#DE0203] mt-0.5">
            Mbps
          </span>
        </div>

        {/* Layer 2 (Supporting Panel): Aligned to Hero vertical center */}
        <div
          className="flex-1 rounded-[12px] bg-white p-4 flex flex-col gap-3"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div>
            <span className="text-[11px] font-medium text-[#6B7280] block">
              Download / Upload
            </span>
            <span className="text-[16px] font-bold text-[#1C1416] tabular-nums">
              100 / 100 Mbps
            </span>
          </div>

          <div
            className="pt-2 flex items-center justify-between"
            style={{ borderTop: `1px solid ${env.border}` }}
          >
            <span className="text-[11px] font-medium text-[#6B7280]">
              Core Ping
            </span>
            <span className="text-[14px] font-bold text-[#DE0203] tabular-nums">
              2 ms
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
 * CARD 5: "1:1 Uncontended Bandwidth"
 * - Pastel: LAVENDER
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero right edge: 1:1 Dedicated Ring • Zero Throttling
 *   2. Hero Panel: Symmetrical 500 Mbps Line Chart with equal 8-hour intervals (00:00, 08:00, 16:00, 24:00)
 * - Rotation: 0deg
 */
export function UncontendedBandwidthScene() {
  const env = PASTEL_ENVIRONMENTS.lavender;
  return (
    <ServiceSceneStage
      ariaLabel="Symmetrical 500 Mbps leased line throughput chart from 00:00 to 24:00"
      env={env}
      bgVariant="stripes"
      patternType="hexagon"
      gradientAngle={140}
      glowPos="top-left"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-end gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero right edge */}
        <div
          className="h-8 px-3 rounded-full bg-[#1C1416] text-white inline-flex items-center gap-2"
          style={{ boxShadow: env.chipShadow }}
        >
          <span className="px-1.5 py-0.5 rounded bg-[#DE0203] text-white text-[11px] font-bold tabular-nums leading-none">
            1:1
          </span>
          <span className="text-[11px] font-semibold">
            Dedicated Optical Ring
          </span>
        </div>

        {/* Layer 2 (Hero Panel): Symmetrical Area Chart */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-medium text-[#6B7280] block">
                Symmetrical Throughput
              </span>
              <span className="text-[16px] font-bold text-[#1C1416] tabular-nums">
                500 Mbps TX / RX
              </span>
            </div>
            <span
              className="h-6 px-2 rounded-[6px] inline-flex items-center text-[11px] font-semibold text-[#1C1416] tabular-nums"
              style={{
                backgroundColor: env.secondaryFill,
                border: `1px solid ${env.border}`,
              }}
            >
              100% Steady
            </span>
          </div>

          <svg
            aria-hidden="true"
            className="w-full h-[64px]"
            viewBox="0 0 300 64"
            fill="none"
          >
            <defs>
              <linearGradient id="lavenderFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E0D6F6" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#EFE9FB" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1="16"
              x2="300"
              y2="16"
              stroke={env.border}
              strokeDasharray="4 4"
            />
            <line
              x1="0"
              y1="44"
              x2="300"
              y2="44"
              stroke={env.border}
              strokeDasharray="4 4"
            />
            <path
              d="M0 18 C 75 18, 150 18, 300 18 L 300 62 L 0 62 Z"
              fill="url(#lavenderFill)"
            />
            <path
              d="M0 18 L 300 18"
              stroke="#DE0203"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M0 28 L 300 28"
              stroke="#1C1416"
              strokeWidth="2"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
          </svg>

          {/* Rule 7: Equal 8-hour intervals (00:00, 08:00, 16:00, 24:00) */}
          <div
            className="flex items-center justify-between text-[11px] font-medium text-[#6B7280] tabular-nums pt-1"
            style={{ borderTop: `1px solid ${env.border}` }}
          >
            <span>00:00</span>
            <span>08:00</span>
            <span>16:00</span>
            <span>24:00</span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 6: "Static IP Pool Included"
 * - Pastel: PEACH
 * - Layers (2):
 *   1. Hero Panel: Dark CLI Routing Terminal showing /29 subnet routes
 *   2. Supporting Chip aligned to Hero left edge: IPv4 /29 (8 IPs) + IPv6 /64
 * - Rotation: 0deg
 */
export function StaticIpPoolScene() {
  const env = PASTEL_ENVIRONMENTS.peach;
  return (
    <ServiceSceneStage
      ariaLabel="BGP routing terminal and static IPv4 slash 29 subnet allocation"
      env={env}
      bgVariant="dots"
      patternType="dot"
      gradientAngle={130}
      glowPos="bottom-right"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Hero Panel): Dark Ink Terminal */}
        <div
          className="w-full rounded-[12px] bg-[#1C1416] text-white p-4 font-mono flex flex-col gap-2"
          style={{ boxShadow: env.panelShadow }}
        >
          <div className="flex items-center justify-between pb-2 border-b border-white/15">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#DE0203]" />
              <span className="size-2.5 rounded-full bg-white/25" />
              <span className="size-2.5 rounded-full bg-white/25" />
            </div>
            <span className="text-[11px] text-white/70 font-sans font-medium">
              sash-core-rtr01 • BGP
            </span>
          </div>

          <div className="space-y-1 text-[12px] tabular-nums leading-relaxed">
            <p>
              <span className="text-[#DE0203] font-bold">$</span> ip route show
              103.148.204.0/29
            </p>
            <p className="text-white/90">103.148.204.10 → GW_PRIMARY</p>
            <p className="text-white/90">103.148.204.11 → VPN_FIREWALL</p>
          </div>
        </div>

        {/* Layer 2 (Supporting Chip): Aligned to Hero left edge */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <Terminal aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold text-[#1C1416] tabular-nums">
            8 Usable IPv4 + IPv6 Dual-Stack
          </span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 7: "Proactive SLA & Fast MTTR"
 * - Pastel: MINT
 * - Layers (2):
 *   1. Supporting Panel (Left): Solid Red 99.5% SLA Guarantee Card (28px+ hero number)
 *   2. Hero Panel (Right): 30-Day NOC Uptime Matrix (30 cells = 30 days)
 * - Rotation: 0deg
 */
export function ProactiveSlaScene() {
  const env = PASTEL_ENVIRONMENTS.mint;
  return (
    <ServiceSceneStage
      ariaLabel="99.5 percent SLA uptime card and 30-day NOC heartbeat calendar"
      env={env}
      bgVariant="rings"
      patternType="grid"
      gradientAngle={155}
      glowPos="top-right"
      groupAngle={0}
    >
      <div className="w-full grid grid-cols-12 gap-2 items-stretch">
        {/* Layer 1 (Supporting Highlight Panel): 5 cols */}
        <div
          className="col-span-5 rounded-[12px] bg-[#DE0203] text-white p-3.5 flex flex-col justify-between"
          style={{ boxShadow: env.panelShadow }}
        >
          <span className="text-[11px] font-semibold text-white/90">
            SLA Uptime
          </span>
          <p className="text-[28px] font-extrabold leading-none tabular-nums my-2">
            99.5%
          </p>
          <span className="text-[11px] font-semibold text-white/95 tabular-nums">
            MTTR &lt; 4 Hr
          </span>
        </div>

        {/* Layer 2 (Hero Calendar Matrix): 7 cols */}
        <div
          className="col-span-7 rounded-[12px] bg-white p-3.5 flex flex-col justify-between"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[#1C1416] flex items-center gap-1.5">
              <CalendarIcon
                aria-hidden="true"
                className="size-4 text-[#DE0203]"
              />
              30-Day NOC Log
            </span>
            <span className="text-[11px] font-bold text-[#1C1416] tabular-nums">
              30/30
            </span>
          </div>

          {/* 30 cells = 3 rows × 10 cols */}
          <div className="grid grid-cols-10 gap-1 my-2">
            {Array.from({ length: 30 }).map((_, idx) => (
              <span
                key={idx}
                className={`h-3 rounded-[3px] ${
                  idx === 29 ? "bg-[#DE0203]" : ""
                }`}
                style={
                  idx !== 29
                    ? {
                        backgroundColor: env.bgEnd,
                        border: `1px solid ${env.border}`,
                      }
                    : undefined
                }
              />
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] font-medium text-[#6B7280] tabular-nums">
            <span>Core Latency</span>
            <span className="font-bold text-[#1C1416]">3.4 ms</span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 8: "Scalable up to 1 Gbps+"
 * - Pastel: LILAC PINK
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero left edge: Same-Day Upgrade • Zero Hardware Swap
 *   2. Hero Panel: 4-Bar Vertical Capacity Chart where bar heights match labels (100M=25%, 250M=45%, 500M=70%, 1 Gbps=100%)
 * - Rotation: 0deg
 */
export function ScalableGbpsScene() {
  const env = PASTEL_ENVIRONMENTS.lilacPink;
  const bars = [
    { label: "100M", h: "25%", active: false },
    { label: "250M", h: "45%", active: false },
    { label: "500M", h: "70%", active: false },
    { label: "1 Gbps", h: "100%", active: true },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Vertical bar chart scaling fiber port capacity from 100 Mbps to 1 Gbps"
      env={env}
      bgVariant="streaks"
      patternType="striped"
      gradientAngle={145}
      glowPos="bottom-right"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero left edge */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <TrendingUp aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold text-[#1C1416]">
            Same-Day Elastic Provisioning
          </span>
        </div>

        {/* Layer 2 (Hero Bar Chart Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-[#1C1416]">
              Port Capacity Tiers
            </span>
            <span
              className="h-6 px-2 rounded-[6px] inline-flex items-center text-[11px] font-semibold text-[#1C1416] tabular-nums"
              style={{
                backgroundColor: env.secondaryFill,
                border: `1px solid ${env.border}`,
              }}
            >
              10G SFP+ Ready
            </span>
          </div>

          <div
            className="flex items-end justify-between gap-4 h-[76px] pt-2 px-2"
            style={{ borderBottom: `1px solid ${env.border}` }}
          >
            {bars.map((b) => (
              <div
                key={b.label}
                className="flex-1 h-full flex flex-col justify-end items-center"
              >
                <div
                  className={`w-full rounded-t-[6px] ${
                    b.active ? "bg-[#DE0203]" : ""
                  }`}
                  style={
                    b.active
                      ? { height: b.h }
                      : {
                          height: b.h,
                          backgroundColor: env.secondaryFill,
                          border: `1px solid ${env.border}`,
                        }
                  }
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-4 text-center text-[11px] font-semibold text-[#6B7280] tabular-nums">
            {bars.map((b) => (
              <span
                key={b.label}
                className={b.active ? "text-[#1C1416] font-bold" : ""}
              >
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * SECTION 3: SME INTERNET (Peach → Sky → Butter → Lavender)
 * ========================================================================== */

/**
 * CARD 9: "Business Traffic Priority Routing"
 * - Pastel: PEACH
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero right edge: Layer-7 QoS Active • 1.4 ms Jitter
 *   2. Hero Panel: 3-Column QoS Priority Allocation Board (50% + 35% + 15% = 100%)
 * - Rotation: 0deg
 */
export function TrafficPriorityScene() {
  const env = PASTEL_ENVIRONMENTS.peach;
  const lanes = [
    { tier: "P0 • VoIP", app: "Zoom & SIP", share: "50%", active: true },
    { tier: "P1 • ERP", app: "POS & SAP", share: "35%", active: false },
    { tier: "P2 • Bulk", app: "NAS Backup", share: "15%", active: false },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="QoS traffic priority board allocating 50 percent to VoIP, 35 percent to Cloud ERP, and 15 percent to Bulk backup"
      env={env}
      bgVariant="dots"
      patternType="hexagon"
      gradientAngle={125}
      glowPos="top-left"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-end gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero right edge */}
        <div
          className="h-8 px-3 rounded-full bg-[#DE0203] text-white inline-flex items-center gap-2"
          style={{ boxShadow: env.chipShadow }}
        >
          <span className="text-[11px] font-semibold tabular-nums">
            Layer-7 QoS • 1.4 ms VoIP Jitter
          </span>
        </div>

        {/* Layer 2 (Hero Panel): 3 Priority Columns totaling 100% */}
        <div
          className="w-full rounded-[12px] bg-white p-3.5 grid grid-cols-3 gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          {lanes.map((l) => (
            <div
              key={l.tier}
              className="rounded-[8px] p-2.5 flex flex-col justify-between h-[116px]"
              style={{
                backgroundColor: env.tileTint,
                border: l.active
                  ? "1.5px solid #DE0203"
                  : `1px solid ${env.border}`,
              }}
            >
              <span className="text-[11px] font-bold text-[#1C1416]">
                {l.tier}
              </span>
              <div>
                <p className="text-[20px] font-extrabold text-[#1C1416] tabular-nums leading-none">
                  {l.share}
                </p>
                <p className="text-[11px] font-medium text-[#6B7280] mt-1">
                  {l.app}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 10: "Unlimited Price Lock Protection"
 * - Pastel: SKY
 * - Layers (2):
 *   1. Hero Panel: Commercial Billing Settings Panel with 2 semantic toggle rows
 *   2. Supporting Chip aligned to Hero left edge: Truly Unlimited Data • 18% GST Invoice
 * - Rotation: 0deg
 */
export function PriceLockProtectionScene() {
  const env = PASTEL_ENVIRONMENTS.sky;
  const toggles = [
    { label: "Fixed Commercial Tariff", sub: "0% Annual Hike" },
    { label: "Unlimited Data Protection", sub: "No FUP Throttle" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Commercial tariff lock settings panel with active switches for fixed pricing and unlimited data"
      env={env}
      bgVariant="orb"
      patternType="dot"
      gradientAngle={165}
      glowPos="bottom-left"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Hero Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-2.5"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-[#1C1416] flex items-center gap-2">
              <Lock aria-hidden="true" className="size-4 text-[#DE0203]" />
              Tariff Lock Controls
            </span>
            <span
              className="h-6 px-2 rounded-[6px] inline-flex items-center text-[11px] font-semibold text-[#1C1416]"
              style={{
                backgroundColor: env.secondaryFill,
                border: `1px solid ${env.border}`,
              }}
            >
              Locked
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {toggles.map((t) => (
              <div
                key={t.label}
                className="rounded-[8px] px-3 py-2 flex items-center justify-between"
                style={{
                  backgroundColor: env.tileTint,
                  border: `1px solid ${env.border}`,
                }}
              >
                <div>
                  <p className="text-[12px] font-semibold text-[#1C1416]">
                    {t.label}
                  </p>
                  <p className="text-[11px] text-[#6B7280]">{t.sub}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked="true"
                  aria-label={t.label}
                  tabIndex={-1}
                  className="w-9 h-5 rounded-full bg-[#DE0203] p-0.5 flex items-center justify-end shrink-0"
                >
                  <span className="size-4 rounded-full bg-white" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Layer 2 (Supporting Chip): Aligned to Hero left edge */}
        <div
          className="h-8 px-3 rounded-full bg-[#1C1416] text-white inline-flex items-center gap-2"
          style={{ boxShadow: env.chipShadow }}
        >
          <span className="text-[11px] font-semibold tabular-nums">
            B2B GST Input Credit Included
          </span>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 11: "24/7 Commercial Field Dispatch"
 * - Pastel: BUTTER
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero right edge: Splice Van #03 • ETA 14 Mins
 *   2. Hero Panel: Field Engineer Dispatch Chat Thread
 * - Rotation: 0deg
 */
export function CommercialDispatchScene() {
  const env = PASTEL_ENVIRONMENTS.butter;
  return (
    <ServiceSceneStage
      ariaLabel="24/7 commercial field engineer dispatch thread and 14 minute splice van ETA"
      env={env}
      bgVariant="rings"
      patternType="grid"
      gradientAngle={135}
      glowPos="center"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-end gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero right edge */}
        <div
          className="h-8 px-3 rounded-full bg-[#1C1416] text-white inline-flex items-center gap-2"
          style={{ boxShadow: env.chipShadow }}
        >
          <Clock aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold tabular-nums">
            Splice Van #03 • ETA 14 Mins
          </span>
        </div>

        {/* Layer 2 (Hero Chat Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-2.5"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div
            className="flex items-center justify-between pb-2"
            style={{ borderBottom: `1px solid ${env.border}` }}
          >
            <div className="flex items-center gap-2.5">
              <Avatar className="size-8">
                <AvatarFallback
                  className="text-[#1C1416] text-[11px] font-bold"
                  style={{ backgroundColor: env.secondaryFill }}
                >
                  RK
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-[12px] font-semibold text-[#1C1416] leading-tight">
                  Rajesh K. • Lead Splicer
                </p>
                <p className="text-[11px] text-[#6B7280]">
                  Thiruvallur Field Unit
                </p>
              </div>
            </div>
            <span
              className="h-6 px-2 rounded-[6px] inline-flex items-center text-[11px] font-semibold text-[#1C1416]"
              style={{
                backgroundColor: env.secondaryFill,
                border: `1px solid ${env.border}`,
              }}
            >
              En Route
            </span>
          </div>

          <div className="rounded-[8px] bg-[#DE0203] text-white px-3 py-2 flex items-center justify-between">
            <span className="text-[12px] font-medium">
              Fusion splicer team arriving at Gate 2.
            </span>
            <span className="text-[11px] font-semibold tabular-nums ml-2 shrink-0">
              14m
            </span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 12: "Static IP & NVR Port Forwarding"
 * - Pastel: LAVENDER
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero left edge: WAN Static IP 103.148.204.18
 *   2. Hero Panel: 3-Row NAT Port Forwarding Data Table (:554 RTSP, :443 VPN, :8000 NVR)
 * - Rotation: 0deg
 */
export function StaticIpNvrForwardingScene() {
  const env = PASTEL_ENVIRONMENTS.lavender;
  const rows = [
    { proto: "RTSP Stream", port: ":554", host: "192.168.1.50" },
    { proto: "SSL VPN", port: ":443", host: "192.168.1.10" },
    { proto: "NVR Server", port: ":8000", host: "192.168.1.50" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="NAT port forwarding table mapping RTSP, SSL VPN, and NVR ports to local IP addresses"
      env={env}
      bgVariant="stripes"
      patternType="striped"
      gradientAngle={150}
      glowPos="top-right"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero left edge */}
        <div
          className="h-8 px-3 rounded-full bg-[#1C1416] text-white inline-flex items-center gap-2"
          style={{ boxShadow: env.chipShadow }}
        >
          <span className="size-2 rounded-full bg-[#DE0203]" />
          <span className="text-[11px] font-semibold tabular-nums">
            WAN IP: 103.148.204.18
          </span>
        </div>

        {/* Layer 2 (Hero Data Table Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="grid grid-cols-12 text-[11px] font-semibold text-[#6B7280] px-2">
            <span className="col-span-5">Service</span>
            <span className="col-span-3">Port</span>
            <span className="col-span-4 text-right">Status</span>
          </div>

          <div className="flex flex-col gap-1.5">
            {rows.map((r) => (
              <div
                key={r.port}
                className="grid grid-cols-12 items-center rounded-[8px] px-2.5 py-1.5 text-[12px] tabular-nums"
                style={{
                  backgroundColor: env.tileTint,
                  border: `1px solid ${env.border}`,
                }}
              >
                <span className="col-span-5 font-semibold text-[#1C1416]">
                  {r.proto}
                </span>
                <span className="col-span-3 font-bold text-[#1C1416]">
                  {r.port}
                </span>
                <span className="col-span-4 justify-self-end px-2 py-0.5 rounded bg-[#DE0203] text-white text-[11px] font-semibold">
                  OPEN
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * SECTION 4: CCTV SURVEILLANCE (Sky → Lilac pink → Mint → Peach)
 * ========================================================================== */

/**
 * CARD 13: "Indoor & Outdoor HD IP Cameras"
 * - Pastel: SKY
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero right edge: IP67 Weatherproof • 30m IR Night Vision
 *   2. Hero Panel: 3-Mode Optics Profile Swatches (Daylight WDR, ColorVu Night, Smart IR)
 * - Rotation: 0deg
 */
export function HdIpCamerasScene() {
  const env = PASTEL_ENVIRONMENTS.sky;
  const profiles = [
    { name: "Day WDR", spec: "120 dB", bg: "#E4F1FC", dark: false },
    { name: "ColorVu", spec: "F1.0 LED", bg: "#D0E6FA", dark: false },
    { name: "Smart IR", spec: "30m 0 Lux", bg: "#1C1416", dark: true },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="4K IP67 CCTV camera optical sensor profiles for daylight WDR, ColorVu, and 30 meter infrared night vision"
      env={env}
      bgVariant="rings"
      patternType="hexagon"
      gradientAngle={140}
      glowPos="bottom-left"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-end gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero right edge */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <Camera aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold text-[#1C1416]">
            IP67 Weatherproof • 4K UHD
          </span>
        </div>

        {/* Layer 2 (Hero Swatch Grid Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-4 grid grid-cols-3 gap-2.5"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          {profiles.map((p) => (
            <div
              key={p.name}
              className="rounded-[8px] p-2.5 flex flex-col justify-between h-[112px]"
              style={{
                backgroundColor: env.tileTint,
                border: `1px solid ${env.border}`,
              }}
            >
              <div
                className="h-10 w-full rounded-[6px] flex items-center justify-end px-2"
                style={{
                  backgroundColor: p.bg,
                  border: `1px solid ${env.border}`,
                }}
              >
                <span
                  className={`size-2.5 rounded-full ${
                    p.dark ? "bg-[#DE0203]" : "bg-[#1C1416]"
                  }`}
                />
              </div>
              <div>
                <p className="text-[12px] font-bold text-[#1C1416]">
                  {p.name}
                </p>
                <p className="text-[11px] font-medium text-[#6B7280] tabular-nums">
                  {p.spec}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 14: "NVR Storage & Cloud Backup"
 * - Pastel: LILAC PINK
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero left edge: WD Purple 8.0 TB • 45 Days Retention
 *   2. Hero Panel: NVR Storage Capacity (6.0 of 8.0 TB = 75% exact match) & Cloud Sync status
 * - Rotation: 0deg
 */
export function NvrStorageBackupScene() {
  const env = PASTEL_ENVIRONMENTS.lilacPink;
  return (
    <ServiceSceneStage
      ariaLabel="NVR surveillance storage showing 6.0 of 8.0 TB used at 75 percent and H.265 plus compression"
      env={env}
      bgVariant="streaks"
      patternType="dot"
      gradientAngle={160}
      glowPos="top-left"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero left edge */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <HardDrive aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold text-[#1C1416] tabular-nums">
            WD Purple RAID • 45-Day FIFO Loop
          </span>
        </div>

        {/* Layer 2 (Hero Panel): 6.0 TB / 8.0 TB = 75% exact match */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-3"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UploadCloud
                aria-hidden="true"
                className="size-4 text-[#DE0203]"
              />
              <span className="text-[14px] font-semibold text-[#1C1416]">
                NVR &amp; Cloud Vault
              </span>
            </div>
            <span
              className="h-6 px-2 rounded-[6px] inline-flex items-center text-[11px] font-semibold text-[#1C1416] tabular-nums"
              style={{
                backgroundColor: env.secondaryFill,
                border: `1px solid ${env.border}`,
              }}
            >
              H.265+ (-50%)
            </span>
          </div>

          <div
            className="rounded-[8px] p-3 flex flex-col gap-2"
            style={{
              backgroundColor: env.tileTint,
              border: `1px solid ${env.border}`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#6B7280] tabular-nums">
                6.0 TB of 8.0 TB Indexed
              </span>
              <span className="text-[14px] font-bold text-[#1C1416] tabular-nums">
                75%
              </span>
            </div>
            <div
              className="h-2 w-full rounded-full overflow-hidden"
              style={{ backgroundColor: env.secondaryFill }}
            >
              <div
                className="h-full rounded-full bg-[#DE0203]"
                style={{ width: "75%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 15: "Live Smartphone Monitoring"
 * - Pastel: MINT
 * - Layers (2):
 *   1. Hero Panel (Left): Mobile App Live Feed Card (CAM-01 Main Gate • 4K 30 FPS)
 *   2. Supporting Panel (Right, aligned to Hero top/bottom): Stream Telemetry (0.2s Latency, iOS & Android)
 * - Rotation: 0deg
 */
export function LiveSmartphoneMonitoringScene() {
  const env = PASTEL_ENVIRONMENTS.mint;
  return (
    <ServiceSceneStage
      ariaLabel="Smartphone live CCTV viewing interface with 0.2 second SASH fibre latency"
      env={env}
      bgVariant="orb"
      patternType="grid"
      gradientAngle={130}
      glowPos="center"
      groupAngle={0}
    >
      <div className="w-full grid grid-cols-12 gap-2 items-stretch">
        {/* Layer 1 (Hero Mobile Feed Frame): 7 cols */}
        <div
          className="col-span-7 rounded-[12px] bg-[#1C1416] text-white p-3.5 flex flex-col justify-between"
          style={{ boxShadow: env.panelShadow }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold">CAM 01 • Gate</span>
            <span className="px-2 py-0.5 rounded bg-[#DE0203] text-[11px] font-bold">
              LIVE
            </span>
          </div>

          <div className="my-2 rounded-[8px] bg-white/10 border border-white/15 p-3 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-white/70">Stream Quality</p>
              <p className="text-[14px] font-bold tabular-nums">
                4K • 30 FPS
              </p>
            </div>
            <span className="size-3 rounded-full bg-[#DE0203]" />
          </div>

          <div className="h-7 rounded-[6px] bg-[#DE0203] text-white flex items-center justify-center text-[11px] font-semibold">
            PTZ &amp; Instant Clip
          </div>
        </div>

        {/* Layer 2 (Supporting Telemetry Card): 5 cols */}
        <div
          className="col-span-5 rounded-[12px] bg-white p-3.5 flex flex-col justify-between"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div>
            <span className="text-[11px] font-medium text-[#6B7280] block">
              Fibre Latency
            </span>
            <span className="text-[20px] font-extrabold text-[#1C1416] tabular-nums">
              0.2s
            </span>
          </div>

          <div
            className="pt-2"
            style={{ borderTop: `1px solid ${env.border}` }}
          >
            <span className="text-[11px] font-medium text-[#6B7280] block">
              Mobile App
            </span>
            <span className="text-[12px] font-bold text-[#1C1416]">
              iOS &amp; Android
            </span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 16: "Clean Cabling & Local AMC Support"
 * - Pastel: PEACH
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero left edge: PoE+ Budget 60W of 120W (50%)
 *   2. Hero Panel: AMC Sign-Off Form with Conduit Spec & Verified Checkboxes
 * - Rotation: 0deg
 */
export function CleanCablingAmcScene() {
  const env = PASTEL_ENVIRONMENTS.peach;
  return (
    <ServiceSceneStage
      ariaLabel="CCTV structured cabling and quarterly AMC inspection form"
      env={env}
      bgVariant="dots"
      patternType="striped"
      gradientAngle={150}
      glowPos="bottom-right"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero left edge */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <Wrench aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold text-[#1C1416] tabular-nums">
            PoE+ Switch: 60W / 120W (50%)
          </span>
        </div>

        {/* Layer 2 (Hero Form Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-3"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-[#1C1416]">
              Quarterly AMC Audit
            </span>
            <span className="h-6 px-2.5 rounded-[6px] bg-[#DE0203] text-white inline-flex items-center text-[11px] font-semibold">
              Passed
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div
              className="h-9 rounded-[8px] px-3 flex items-center gap-2"
              style={{
                backgroundColor: env.tileTint,
                border: `1px solid ${env.border}`,
              }}
            >
              <span className="size-4 rounded-[4px] bg-[#1C1416] text-white inline-flex items-center justify-center shrink-0">
                <Check aria-hidden="true" className="size-3" />
              </span>
              <span className="text-[12px] font-semibold text-[#1C1416]">
                PVC Conduit
              </span>
            </div>

            <div
              className="h-9 rounded-[8px] px-3 flex items-center gap-2"
              style={{
                backgroundColor: env.tileTint,
                border: `1px solid ${env.border}`,
              }}
            >
              <span className="size-4 rounded-[4px] bg-[#1C1416] text-white inline-flex items-center justify-center shrink-0">
                <Check aria-hidden="true" className="size-3" />
              </span>
              <span className="text-[12px] font-semibold text-[#1C1416]">
                Lens Calibrated
              </span>
            </div>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * SECTION 5: INTRANET (Butter → Lavender → Blush → Sky)
 * ========================================================================== */

/**
 * CARD 17: "Multi-Branch Point-to-Point Links"
 * - Pastel: BUTTER
 * - Layers (2):
 *   1. Supporting Search Bar aligned to Hero full width: connect --p2p-mesh (⌘K)
 *   2. Hero Panel: 2 Active Branch Layer-2 P2P Trunk Routes with sub-2ms RTT
 * - Rotation: 0deg
 */
export function MultiBranchLinksScene() {
  const env = PASTEL_ENVIRONMENTS.butter;
  const routes = [
    { name: "HQ Core ↔ Plant 02", rtt: "1.2 ms", active: true },
    { name: "HQ Core ↔ Warehouse", rtt: "1.8 ms", active: false },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Multi-branch point-to-point fiber trunk directory showing 1.2 millisecond latency between HQ Core and Plant 02"
      env={env}
      bgVariant="stripes"
      patternType="hexagon"
      gradientAngle={135}
      glowPos="center"
      groupAngle={0}
    >
      <div className="w-full flex flex-col gap-2">
        {/* Layer 1 (Supporting Command Bar): Aligned to Hero left & right edges */}
        <div
          className="w-full h-9 rounded-full bg-white px-4 flex items-center justify-between"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <div className="flex items-center gap-2">
            <Search aria-hidden="true" className="size-4 text-[#DE0203]" />
            <span className="text-[12px] font-mono font-semibold text-[#1C1416]">
              connect --p2p-mesh
            </span>
          </div>
          <span
            className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold text-[#1C1416]"
            style={{
              backgroundColor: env.secondaryFill,
              border: `1px solid ${env.border}`,
            }}
          >
            1 Gbps
          </span>
        </div>

        {/* Layer 2 (Hero Branch Topology Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-3.5 flex flex-col gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          {routes.map((r) => (
            <div
              key={r.name}
              className={`h-10 rounded-[8px] px-3 flex items-center justify-between ${
                r.active ? "bg-[#DE0203] text-white" : "text-[#1C1416]"
              }`}
              style={
                !r.active
                  ? {
                      backgroundColor: env.tileTint,
                      border: `1px solid ${env.border}`,
                    }
                  : undefined
              }
            >
              <div className="flex items-center gap-2">
                <Network aria-hidden="true" className="size-4 shrink-0" />
                <span className="text-[12px] font-semibold">{r.name}</span>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-bold tabular-nums ${
                  r.active
                    ? "bg-white text-[#DE0203]"
                    : "bg-white text-[#1C1416]"
                }`}
              >
                {r.rtt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 18: "Isolated VLAN & Security"
 * - Pastel: LAVENDER
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero right edge: 802.1Q VLAN #204 • AES-256
 *   2. Hero Panel: Air-Gapped Firewall Policy Card (Public Internet BLOCKED, Private LAN VERIFIED)
 * - Rotation: 0deg (No stacked hidden back cards, Rule 2)
 */
export function IsolatedVlanSecurityScene() {
  const env = PASTEL_ENVIRONMENTS.lavender;
  return (
    <ServiceSceneStage
      ariaLabel="Isolated VLAN security policy blocking public internet ingress and verifying private 802.1Q tunnel"
      env={env}
      bgVariant="rings"
      patternType="dot"
      gradientAngle={155}
      glowPos="top-left"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-end gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero right edge */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <Lock aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold text-[#1C1416] tabular-nums">
            802.1Q VLAN #204 • AES-256
          </span>
        </div>

        {/* Layer 2 (Hero Security Alert Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-2.5"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-[8px] bg-[#DE0203] text-white flex items-center justify-center shrink-0">
                <ShieldAlert aria-hidden="true" className="size-4" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#1C1416] leading-tight">
                  Public WAN Ingress
                </p>
                <p className="text-[11px] text-[#6B7280]">
                  Air-Gapped Optical Intranet
                </p>
              </div>
            </div>
            <span className="h-6 px-2.5 rounded-full bg-[#DE0203] text-white inline-flex items-center text-[11px] font-bold">
              BLOCKED
            </span>
          </div>

          <div
            className="h-8 rounded-[8px] px-3 flex items-center justify-between text-[11px] font-semibold text-[#1C1416]"
            style={{
              backgroundColor: env.tileTint,
              border: `1px solid ${env.border}`,
            }}
          >
            <span>MAC ACL Whitelist</span>
            <span className="tabular-nums text-[#6B7280]">
              42 Endpoints Verified
            </span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 19: "High-Speed Local File & Voice Sharing"
 * - Pastel: BLUSH
 * - Layers (2):
 *   1. Supporting Chip aligned to Hero left edge: SIP Ext #104 ↔ #208 • 0.8 ms Jitter
 *   2. Hero Panel: 12-Bar Audio Waveform & 940 Mbps SMB LAN Throughput Card
 * - Rotation: 0deg
 */
export function LocalFileVoiceSharingScene() {
  const env = PASTEL_ENVIRONMENTS.blush;
  const waveHeights = [40, 75, 100, 60, 85, 95, 50, 80, 100, 65, 90, 55];

  return (
    <ServiceSceneStage
      ariaLabel="Local SIP voice intercom waveform and 940 Mbps LAN file sharing console"
      env={env}
      bgVariant="streaks"
      patternType="grid"
      gradientAngle={125}
      glowPos="bottom-left"
      groupAngle={0}
    >
      <div className="w-full flex flex-col items-start gap-2">
        {/* Layer 1 (Supporting Chip): Aligned to Hero left edge */}
        <div
          className="h-8 px-3 rounded-full bg-white inline-flex items-center gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.chipShadow,
          }}
        >
          <PhoneCall aria-hidden="true" className="size-4 text-[#DE0203]" />
          <span className="text-[11px] font-semibold text-[#1C1416] tabular-nums">
            SIP Ext #104 ↔ #208 • ₹0 Toll
          </span>
        </div>

        {/* Layer 2 (Hero Waveform & LAN Sync Panel) */}
        <div
          className="w-full rounded-[12px] bg-white p-4 flex flex-col gap-3"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-[#1C1416]">
              LAN Sync &amp; HD Intercom
            </span>
            <span className="text-[14px] font-bold text-[#DE0203] tabular-nums">
              940 Mbps
            </span>
          </div>

          <div
            className="h-10 rounded-[8px] px-3 py-1.5 flex items-center justify-between gap-1.5"
            style={{
              backgroundColor: env.tileTint,
              border: `1px solid ${env.border}`,
            }}
          >
            {waveHeights.map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-full ${
                  i % 3 === 0 ? "bg-[#1C1416]" : "bg-[#DE0203]"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * CARD 20: "Managed by Local Network Engineers"
 * - Pastel: SKY
 * - Layers (2):
 *   1. Supporting Panel (Left): Circular Thiruvallur NOC Avatar Hub
 *   2. Hero Panel (Right): On-Duty CCNP & Optical Engineer Shift Roster
 * - Rotation: 0deg
 */
export function ManagedByEngineersScene() {
  const env = PASTEL_ENVIRONMENTS.sky;
  const engineers = [
    { name: "Arun K.", role: "CCNP Core Routing", shift: "LIVE" },
    { name: "Vikram R.", role: "Optical Splice Lead", shift: "ON CALL" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Thiruvallur NOC network engineer roster and 24/7 managed routing shift schedule"
      env={env}
      bgVariant="orb"
      patternType="striped"
      gradientAngle={145}
      glowPos="top-right"
      groupAngle={0}
    >
      <div className="w-full flex items-center gap-3">
        {/* Layer 1 (Supporting Circular NOC Hub): 120px × 120px */}
        <div
          className="w-[120px] h-[120px] rounded-full bg-white p-2 flex flex-col items-center justify-center text-center shrink-0"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <AvatarGroup className="-space-x-2 mb-1.5">
            <Avatar className="size-7 ring-2 ring-white">
              <AvatarFallback className="bg-[#DE0203] text-white text-[11px] font-bold">
                AK
              </AvatarFallback>
            </Avatar>
            <Avatar className="size-7 ring-2 ring-white">
              <AvatarFallback className="bg-[#1C1416] text-white text-[11px] font-bold">
                VR
              </AvatarFallback>
            </Avatar>
          </AvatarGroup>
          <span className="text-[11px] font-bold text-[#1C1416] leading-tight">
            Local NOC
          </span>
          <span className="mt-1 px-2 py-0.5 rounded-full bg-[#DE0203] text-white text-[11px] font-bold leading-none">
            24/7
          </span>
        </div>

        {/* Layer 2 (Hero Roster Panel) */}
        <div
          className="flex-1 rounded-[12px] bg-white p-3.5 flex flex-col gap-2"
          style={{
            border: `1px solid ${env.border}`,
            boxShadow: env.panelShadow,
          }}
        >
          <span className="text-[12px] font-semibold text-[#1C1416]">
            On-Duty Engineers
          </span>

          {engineers.map((eng) => (
            <div
              key={eng.name}
              className="rounded-[8px] px-2.5 py-1.5 flex items-center justify-between"
              style={{
                backgroundColor: env.tileTint,
                border: `1px solid ${env.border}`,
              }}
            >
              <div>
                <p className="text-[12px] font-semibold text-[#1C1416] leading-tight">
                  {eng.name}
                </p>
                <p className="text-[11px] text-[#6B7280]">{eng.role}</p>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                  eng.shift === "LIVE"
                    ? "bg-[#DE0203] text-white"
                    : "bg-white text-[#1C1416]"
                }`}
                style={
                  eng.shift !== "LIVE"
                    ? { border: `1px solid ${env.border}` }
                    : undefined
                }
              >
                {eng.shift}
              </span>
            </div>
          ))}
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
