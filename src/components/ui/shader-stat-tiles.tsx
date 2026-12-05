"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type ShaderStatPalette =
  | "amber"
  | "violet"
  | "rose"
  | "sky"
  | "emerald"
  | "peach"
  | "fuchsia";

export type ShaderPalette = ShaderStatPalette;

export interface ShaderStatMetric {
  value: string;
  label: string;
}

export interface ShaderStatTilesProps {
  palette: ShaderStatPalette;
  eyebrow: string;
  statusLabel: string;
  primaryValue: string;
  primaryLabel: string;
  metrics: [ShaderStatMetric, ShaderStatMetric];
  accentBar?: React.ReactNode;
  className?: string;
}

interface PaletteTokens {
  baseBg: string;
  meshLayer: string;
  conicLayer: string;
  heroShadow: string;
  heroBorder: string;
  dotColor: string;
  dotGlow: string;
  pillBg: string;
  pillBorder: string;
  miniCardBg: string;
  miniCardBorder: string;
  miniCardShadow: string;
  miniAccentDot: string;
}

const PALETTE_TOKENS: Record<ShaderStatPalette, PaletteTokens> = {
  amber: {
    baseBg:
      "linear-gradient(135deg, #1A1636 0%, #3E2514 48%, #21183A 100%)",
    meshLayer: [
      "radial-gradient(ellipse 82% 72% at 14% 12%, rgba(251, 191, 36, 0.78) 0%, rgba(245, 158, 11, 0.28) 48%, transparent 74%)",
      "radial-gradient(ellipse 75% 75% at 88% 20%, rgba(99, 102, 241, 0.62) 0%, rgba(67, 56, 202, 0.24) 50%, transparent 76%)",
      "radial-gradient(ellipse 85% 65% at 54% 100%, rgba(253, 224, 71, 0.56) 0%, rgba(217, 119, 6, 0.16) 55%, transparent 78%)",
    ].join(", "),
    conicLayer:
      "conic-gradient(from 215deg at 64% 38%, rgba(254, 240, 138, 0.36), rgba(99, 102, 241, 0.20), rgba(245, 158, 11, 0.34), rgba(254, 240, 138, 0.36))",
    heroShadow:
      "0 2px 6px rgba(42, 28, 56, 0.18), 0 14px 28px -8px rgba(170, 108, 10, 0.34)",
    heroBorder: "rgba(255, 232, 170, 0.36)",
    dotColor: "#FDE047",
    dotGlow: "0 0 8px rgba(253, 224, 71, 0.85)",
    pillBg: "rgba(26, 22, 54, 0.48)",
    pillBorder: "rgba(254, 240, 138, 0.32)",
    miniCardBg: "rgba(255, 253, 245, 0.84)",
    miniCardBorder: "rgba(180, 128, 18, 0.22)",
    miniCardShadow:
      "0 2px 4px rgba(110, 80, 10, 0.06), 0 10px 20px -8px rgba(170, 130, 10, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    miniAccentDot: "#D97706",
  },
  violet: {
    baseBg:
      "linear-gradient(135deg, #0D132E 0%, #2B1A5C 48%, #121538 100%)",
    meshLayer: [
      "radial-gradient(ellipse 80% 70% at 16% 14%, rgba(167, 139, 250, 0.74) 0%, rgba(124, 58, 237, 0.26) 48%, transparent 74%)",
      "radial-gradient(ellipse 75% 75% at 88% 20%, rgba(196, 181, 253, 0.58) 0%, rgba(139, 92, 246, 0.24) 50%, transparent 76%)",
      "radial-gradient(ellipse 85% 65% at 50% 100%, rgba(79, 70, 229, 0.58) 0%, rgba(49, 46, 129, 0.18) 55%, transparent 78%)",
    ].join(", "),
    conicLayer:
      "conic-gradient(from 195deg at 64% 38%, rgba(221, 214, 254, 0.34), rgba(79, 70, 229, 0.18), rgba(167, 139, 250, 0.34), rgba(221, 214, 254, 0.34))",
    heroShadow:
      "0 2px 6px rgba(24, 20, 72, 0.20), 0 14px 28px -8px rgba(95, 55, 175, 0.34)",
    heroBorder: "rgba(221, 214, 254, 0.34)",
    dotColor: "#DDD6FE",
    dotGlow: "0 0 8px rgba(196, 181, 253, 0.9)",
    pillBg: "rgba(13, 19, 46, 0.48)",
    pillBorder: "rgba(221, 214, 254, 0.28)",
    miniCardBg: "rgba(250, 248, 255, 0.84)",
    miniCardBorder: "rgba(109, 68, 190, 0.20)",
    miniCardShadow:
      "0 2px 4px rgba(60, 30, 115, 0.06), 0 10px 20px -8px rgba(90, 50, 170, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    miniAccentDot: "#7C3AED",
  },
  rose: {
    baseBg:
      "linear-gradient(135deg, #250B1E 0%, #551230 48%, #2B0C22 100%)",
    meshLayer: [
      "radial-gradient(ellipse 80% 70% at 16% 12%, rgba(251, 113, 133, 0.74) 0%, rgba(225, 29, 72, 0.26) 48%, transparent 74%)",
      "radial-gradient(ellipse 75% 75% at 88% 22%, rgba(222, 2, 3, 0.64) 0%, rgba(190, 18, 60, 0.26) 50%, transparent 76%)",
      "radial-gradient(ellipse 85% 65% at 52% 100%, rgba(244, 114, 182, 0.48) 0%, rgba(157, 23, 77, 0.18) 55%, transparent 78%)",
    ].join(", "),
    conicLayer:
      "conic-gradient(from 225deg at 66% 36%, rgba(255, 205, 212, 0.34), rgba(190, 18, 60, 0.18), rgba(251, 113, 133, 0.34), rgba(255, 205, 212, 0.34))",
    heroShadow:
      "0 2px 6px rgba(85, 14, 42, 0.20), 0 14px 28px -8px rgba(200, 20, 48, 0.32)",
    heroBorder: "rgba(255, 205, 214, 0.34)",
    dotColor: "#FDA4AF",
    dotGlow: "0 0 8px rgba(251, 113, 133, 0.9)",
    pillBg: "rgba(37, 11, 30, 0.48)",
    pillBorder: "rgba(255, 205, 214, 0.28)",
    miniCardBg: "rgba(255, 248, 249, 0.84)",
    miniCardBorder: "rgba(190, 40, 62, 0.20)",
    miniCardShadow:
      "0 2px 4px rgba(120, 20, 30, 0.06), 0 10px 20px -8px rgba(222, 2, 3, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    miniAccentDot: "#E11D48",
  },
  sky: {
    baseBg:
      "linear-gradient(135deg, #07192D 0%, #0D385E 48%, #082038 100%)",
    meshLayer: [
      "radial-gradient(ellipse 80% 70% at 15% 14%, rgba(56, 189, 248, 0.74) 0%, rgba(2, 132, 199, 0.26) 48%, transparent 74%)",
      "radial-gradient(ellipse 75% 75% at 88% 22%, rgba(34, 211, 238, 0.62) 0%, rgba(14, 116, 144, 0.24) 50%, transparent 76%)",
      "radial-gradient(ellipse 85% 65% at 52% 100%, rgba(125, 211, 252, 0.50) 0%, rgba(14, 165, 233, 0.16) 55%, transparent 78%)",
    ].join(", "),
    conicLayer:
      "conic-gradient(from 205deg at 65% 36%, rgba(186, 230, 253, 0.34), rgba(6, 182, 212, 0.18), rgba(56, 189, 248, 0.34), rgba(186, 230, 253, 0.34))",
    heroShadow:
      "0 2px 6px rgba(10, 44, 88, 0.20), 0 14px 28px -8px rgba(24, 96, 184, 0.34)",
    heroBorder: "rgba(186, 230, 253, 0.34)",
    dotColor: "#7DD3FC",
    dotGlow: "0 0 8px rgba(56, 189, 248, 0.9)",
    pillBg: "rgba(7, 25, 45, 0.48)",
    pillBorder: "rgba(186, 230, 253, 0.28)",
    miniCardBg: "rgba(247, 251, 255, 0.84)",
    miniCardBorder: "rgba(35, 95, 175, 0.20)",
    miniCardShadow:
      "0 2px 4px rgba(20, 60, 115, 0.06), 0 10px 20px -8px rgba(30, 90, 170, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    miniAccentDot: "#0284C7",
  },
  emerald: {
    baseBg:
      "linear-gradient(135deg, #042F2E 0%, #064E3B 48%, #05332E 100%)",
    meshLayer: [
      "radial-gradient(ellipse 80% 70% at 15% 14%, rgba(52, 211, 153, 0.74) 0%, rgba(16, 185, 129, 0.26) 48%, transparent 74%)",
      "radial-gradient(ellipse 75% 75% at 88% 22%, rgba(45, 212, 191, 0.64) 0%, rgba(13, 148, 136, 0.24) 50%, transparent 76%)",
      "radial-gradient(ellipse 85% 65% at 52% 100%, rgba(110, 231, 183, 0.50) 0%, rgba(5, 150, 105, 0.16) 55%, transparent 78%)",
    ].join(", "),
    conicLayer:
      "conic-gradient(from 200deg at 64% 38%, rgba(167, 243, 208, 0.34), rgba(13, 148, 136, 0.18), rgba(52, 211, 153, 0.34), rgba(167, 243, 208, 0.34))",
    heroShadow:
      "0 2px 6px rgba(4, 47, 46, 0.20), 0 14px 28px -8px rgba(6, 95, 70, 0.34)",
    heroBorder: "rgba(167, 243, 208, 0.34)",
    dotColor: "#6EE7B7",
    dotGlow: "0 0 8px rgba(52, 211, 153, 0.9)",
    pillBg: "rgba(4, 47, 46, 0.48)",
    pillBorder: "rgba(167, 243, 208, 0.28)",
    miniCardBg: "rgba(245, 254, 250, 0.84)",
    miniCardBorder: "rgba(16, 135, 98, 0.20)",
    miniCardShadow:
      "0 2px 4px rgba(6, 78, 59, 0.06), 0 10px 20px -8px rgba(16, 150, 105, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    miniAccentDot: "#059669",
  },
  peach: {
    baseBg:
      "linear-gradient(135deg, #2D1108 0%, #431407 48%, #351309 100%)",
    meshLayer: [
      "radial-gradient(ellipse 80% 70% at 15% 14%, rgba(251, 146, 60, 0.76) 0%, rgba(234, 88, 12, 0.28) 48%, transparent 74%)",
      "radial-gradient(ellipse 75% 75% at 88% 22%, rgba(253, 186, 116, 0.64) 0%, rgba(194, 65, 12, 0.24) 50%, transparent 76%)",
      "radial-gradient(ellipse 85% 65% at 52% 100%, rgba(254, 215, 170, 0.52) 0%, rgba(234, 88, 12, 0.18) 55%, transparent 78%)",
    ].join(", "),
    conicLayer:
      "conic-gradient(from 210deg at 64% 38%, rgba(254, 215, 170, 0.36), rgba(194, 65, 12, 0.20), rgba(251, 146, 60, 0.34), rgba(254, 215, 170, 0.36))",
    heroShadow:
      "0 2px 6px rgba(45, 17, 8, 0.20), 0 14px 28px -8px rgba(180, 68, 18, 0.34)",
    heroBorder: "rgba(254, 215, 170, 0.34)",
    dotColor: "#FDBA74",
    dotGlow: "0 0 8px rgba(251, 146, 60, 0.9)",
    pillBg: "rgba(45, 17, 8, 0.48)",
    pillBorder: "rgba(254, 215, 170, 0.28)",
    miniCardBg: "rgba(255, 250, 245, 0.84)",
    miniCardBorder: "rgba(194, 85, 30, 0.20)",
    miniCardShadow:
      "0 2px 4px rgba(110, 40, 12, 0.06), 0 10px 20px -8px rgba(215, 95, 28, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    miniAccentDot: "#EA580C",
  },
  fuchsia: {
    baseBg:
      "linear-gradient(135deg, #2E1065 0%, #4A044E 48%, #360B56 100%)",
    meshLayer: [
      "radial-gradient(ellipse 80% 70% at 15% 14%, rgba(232, 121, 249, 0.74) 0%, rgba(192, 38, 211, 0.26) 48%, transparent 74%)",
      "radial-gradient(ellipse 75% 75% at 88% 22%, rgba(244, 114, 182, 0.64) 0%, rgba(219, 39, 119, 0.24) 50%, transparent 76%)",
      "radial-gradient(ellipse 85% 65% at 52% 100%, rgba(240, 171, 252, 0.50) 0%, rgba(162, 28, 175, 0.18) 55%, transparent 78%)",
    ].join(", "),
    conicLayer:
      "conic-gradient(from 220deg at 65% 36%, rgba(245, 208, 254, 0.34), rgba(162, 28, 175, 0.18), rgba(232, 121, 249, 0.34), rgba(245, 208, 254, 0.34))",
    heroShadow:
      "0 2px 6px rgba(46, 16, 101, 0.20), 0 14px 28px -8px rgba(162, 28, 175, 0.34)",
    heroBorder: "rgba(245, 208, 254, 0.34)",
    dotColor: "#F0ABFC",
    dotGlow: "0 0 8px rgba(232, 121, 249, 0.9)",
    pillBg: "rgba(46, 16, 101, 0.48)",
    pillBorder: "rgba(245, 208, 254, 0.28)",
    miniCardBg: "rgba(254, 247, 255, 0.84)",
    miniCardBorder: "rgba(162, 40, 175, 0.20)",
    miniCardShadow:
      "0 2px 4px rgba(88, 20, 105, 0.06), 0 10px 20px -8px rgba(192, 38, 211, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
    miniAccentDot: "#C026D3",
  },
};

/**
 * Lightweight inline SVG fine-grain noise texture (zero WebGL / canvas overhead).
 */
const SHADER_NOISE_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

export interface ShaderSurfaceProps {
  palette: ShaderStatPalette;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

/**
 * Reusable luminous procedural shader-mesh + fine-grain glass surface.
 * Pure CSS/SVG (60fps, zero WebGL) so bespoke card scenes can share the same
 * tactile craft while rendering completely distinct layouts inside.
 */
export function ShaderSurface({
  palette,
  className,
  contentClassName,
  children,
}: ShaderSurfaceProps) {
  const tokens = PALETTE_TOKENS[palette];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[16px] text-white transition-transform duration-300 ease-out group-hover/stage:-translate-y-0.5 motion-reduce:transition-none",
        className
      )}
      style={{
        background: tokens.baseBg,
        border: `1px solid ${tokens.heroBorder}`,
        boxShadow: tokens.heroShadow,
      }}
    >
      {/* Layered Procedural Radial Mesh Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 transition-transform duration-500 ease-out group-hover/stage:scale-[1.06] motion-reduce:transition-none"
        style={{ background: tokens.meshLayer }}
      />

      {/* Luminous Conic Iridescent Veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-500 ease-out group-hover/stage:opacity-65 motion-reduce:transition-none"
        style={{
          background: tokens.conicLayer,
          mixBlendMode: "screen",
        }}
      />

      {/* Crisp Fine-Grain SVG Noise Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.20] mix-blend-overlay"
        style={{
          backgroundImage: SHADER_NOISE_DATA_URI,
          backgroundSize: "140px 140px",
        }}
      />

      {/* Top Specular Highlight Hairline & Soft Glass Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[15px] ring-1 ring-inset ring-white/15"
      />

      {/* Foreground Content */}
      <div className={cn("relative z-10", contentClassName)}>{children}</div>
    </div>
  );
}

export function ShaderStatTiles({
  palette,
  eyebrow,
  statusLabel,
  primaryValue,
  primaryLabel,
  metrics,
  accentBar,
  className,
}: ShaderStatTilesProps) {
  const tokens = PALETTE_TOKENS[palette];

  return (
    <div
      className={cn(
        "w-full max-w-[332px] flex flex-col gap-2 select-none",
        className
      )}
    >
      {/* Hero Procedural Shader Stat Tile */}
      <ShaderSurface
        palette={palette}
        className="px-3.5 py-3 sm:px-4 sm:py-3.5"
        contentClassName="flex flex-col"
      >
        {/* Eyebrow + Live Status Pill */}
        <div className="flex items-center justify-between gap-2 min-w-0">
          <span className="truncate font-mono text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.11em] text-white/80">
            {eyebrow}
          </span>
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-wider text-white/95 backdrop-blur-sm"
            style={{
              backgroundColor: tokens.pillBg,
              border: `1px solid ${tokens.pillBorder}`,
            }}
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full shrink-0"
              style={{
                backgroundColor: tokens.dotColor,
                boxShadow: tokens.dotGlow,
              }}
            />
            {statusLabel}
          </span>
        </div>

        {/* Primary Display KPI */}
        <div className="mt-2 flex items-baseline justify-between gap-2 min-w-0">
          <div className="min-w-0">
            <p className="font-sans text-[24px] sm:text-[28px] font-bold tracking-[-0.03em] leading-none text-white tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.24)]">
              {primaryValue}
            </p>
            <p className="mt-1 truncate text-[11px] sm:text-[11.5px] font-medium text-white/85 leading-tight">
              {primaryLabel}
            </p>
          </div>
        </div>

        {/* Optional Bespoke Micro-Bar / Sparkline / Branch-Node Strip */}
        {accentBar ? (
          <div className="mt-2.5 pt-2 border-t border-white/15">
            {accentBar}
          </div>
        ) : null}
      </ShaderSurface>

      {/* 2-Column Frosted-Glass Mini Stat Tiles */}
      <div className="grid grid-cols-2 gap-2">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="min-w-0 rounded-[12px] px-3 py-2 sm:py-2.5 backdrop-blur-md transition-transform duration-300 ease-out group-hover/stage:translate-y-0.5 motion-reduce:transition-none"
            style={{
              backgroundColor: tokens.miniCardBg,
              border: `1px solid ${tokens.miniCardBorder}`,
              boxShadow: tokens.miniCardShadow,
            }}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full shrink-0 opacity-85"
                style={{ backgroundColor: tokens.miniAccentDot }}
              />
              <p className="truncate font-sans text-[13px] sm:text-[14px] font-bold tracking-[-0.02em] text-[#1C1416] tabular-nums leading-tight">
                {metric.value}
              </p>
            </div>
            <p className="mt-0.5 truncate text-[10px] sm:text-[10.5px] font-medium text-[#52494C] leading-tight pl-3">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
