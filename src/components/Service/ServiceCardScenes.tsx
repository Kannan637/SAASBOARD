"use client";

import React from "react";
import {
  AddressFeasibilityScene,
  SelectFibrePlanScene,
  FibreDropRouterScene,
  InstantActivationScene,
} from "./scenes/BroadbandScenes";
import {
  UncontendedBandwidthScene,
  StaticIpPoolScene,
  ProactiveSlaScene,
  ScalableGbpsScene,
} from "./scenes/LeaseLineScenes";
import {
  TrafficPriorityScene,
  PriceLockProtectionScene,
  CommercialDispatchScene,
  StaticIpNvrForwardingScene,
} from "./scenes/SmeScenes";
import {
  HdIpCamerasScene,
  NvrStorageBackupScene,
  LiveSmartphoneMonitoringScene,
  CleanCablingAmcScene,
} from "./scenes/CctvScenes";
import {
  MultiBranchLinksScene,
  IsolatedVlanSecurityScene,
  LocalFileVoiceSharingScene,
  ManagedByEngineersScene,
} from "./scenes/IntranetScenes";

export {
  AddressFeasibilityScene,
  SelectFibrePlanScene,
  FibreDropRouterScene,
  InstantActivationScene,
  UncontendedBandwidthScene,
  StaticIpPoolScene,
  ProactiveSlaScene,
  ScalableGbpsScene,
  TrafficPriorityScene,
  PriceLockProtectionScene,
  CommercialDispatchScene,
  StaticIpNvrForwardingScene,
  HdIpCamerasScene,
  NvrStorageBackupScene,
  LiveSmartphoneMonitoringScene,
  CleanCablingAmcScene,
  MultiBranchLinksScene,
  IsolatedVlanSecurityScene,
  LocalFileVoiceSharingScene,
  ManagedByEngineersScene,
};

/**
 * Shared SASH brand & card palette tokens (strictly matching globals.css & ServicePageTemplate.tsx).
 */
export const SASH_CARD_COLORS = {
  brandRed: "#DE0302",
  brandRedAlt: "#DE0203",
  brandRedHover: "#B80201",
  brandNavy: "#010D3B",
  navy80: "#1A2552",
  red10: "#FDEBEB",
  blushSurface1: "#FFF8F8",
  blushSurface2: "#FEEBEA",
  blushSurface3: "#FDD7D5",
  blushSurface4: "#FCC7C3",
  white: "#FFFFFF",
  neutral100: "#F3F4F7",
  neutral600: "#4A4F63",
  border: "#E2E5EE",
  ink: "#1C1416",
  deviceDark: "#1C1416",
} as const;

/**
 * 7 Pastel Environments for back-face surface styling:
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
  accent: string;
  accentDark: string;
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
      accent: "#DE0203",
      accentDark: "#78141E",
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
      accent: "#C85A1E",
      accentDark: "#783714",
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
      accent: "#AA820A",
      accentDark: "#6E500A",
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
      accent: "#148250",
      accentDark: "#0F5532",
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
      accent: "#1E5AAA",
      accentDark: "#143C73",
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
      accent: "#5A32AA",
      accentDark: "#3C1E73",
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
      accent: "#AA1E6E",
      accentDark: "#6E144B",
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

export type MagicPatternType = "hexagon" | "dot" | "grid" | "striped";
export type GlowPos =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "center";

export interface ServiceSceneStageProps {
  ariaLabel: string;
  env: PastelEnvironmentTokens;
  patternType?: MagicPatternType;
  gradientAngle?: number;
  glowPos?: GlowPos;
  flushBottom?: boolean;
  children: React.ReactNode;
}

/**
 * Shared Luminous Gradient Stage Wrapper:
 * Renders a lush top & left radial glow from the card's pastel hue family over pure #FFFFFF,
 * melting seamlessly into pure #FFFFFF across the bottom edge with zero background patterns.
 */
export function ServiceSceneStage({
  ariaLabel,
  env,
  children,
}: ServiceSceneStageProps) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="relative w-full h-full min-h-[260px] min-[360px]:min-h-[285px] sm:min-h-[320px] overflow-hidden select-none bg-white flex flex-col"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: [
          `radial-gradient(ellipse 92% 62% at 54% -6%, ${env.accent}99 0%, ${env.accent}4D 38%, ${env.bgEnd} 66%, transparent 92%)`,
          `radial-gradient(ellipse 52% 88% at -6% 36%, ${env.accent}7A 0%, ${env.bgEnd} 46%, transparent 82%)`,
          `radial-gradient(ellipse 56% 48% at 96% 8%, ${env.bgEnd} 0%, transparent 72%)`,
        ].join(", "),
      }}
    >
      {/* Smooth Bottom White Fade melting stage background seamlessly into Pure #FFFFFF Title Area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 z-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.82) 58%, #FFFFFF 100%)",
        }}
      />

      {/* Centered Safe Content Zone for Floating UI Card */}
      <div className="relative z-10 w-full h-full flex-1 pt-12 pb-5 px-4 sm:px-5 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}

export interface SceneAppWindowProps {
  domain?: string;
  env: PastelEnvironmentTokens;
  children: React.ReactNode;
}

/**
 * Helper returning CSS custom properties for `.sash-glass-pill` buttons and badges
 * matched to a card's pastel environment tokens.
 */
export function getGlassPillStyle(
  env: PastelEnvironmentTokens
): React.CSSProperties {
  return {
    "--pill-from": env.bgStart,
    "--pill-to": env.bgEnd,
    "--pill-text": env.accentDark,
    "--pill-glow": env.glow,
  } as React.CSSProperties;
}

/**
 * Glassmorphism Frosted-Rim UI Container:
 * Translucent `.sash-glass-rim` bezel wrapping a crisp `#F5F6FA` inner window
 * with pastel-matched elevation shadow so the luminous stage gradient glows through.
 */
export function SceneAppWindow({ env, children }: SceneAppWindowProps) {
  return (
    <div
      className="sash-glass-rim mx-auto w-full max-w-[400px] sm:max-w-[436px]"
      style={{ borderRadius: 24, padding: 8 }}
    >
      <div
        className="w-full rounded-[16px] border p-3.5 sm:p-4 flex flex-col justify-center overflow-hidden"
        style={{
          background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
          borderColor: "rgba(255, 255, 255, 0.95)",
          boxShadow: `0 16px 36px -8px ${env.shadowTint}, inset 0 2px 3px rgba(255, 255, 255, 0.98)`,
        }}
      >
        <div className="w-full flex flex-col">{children}</div>
      </div>
    </div>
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
