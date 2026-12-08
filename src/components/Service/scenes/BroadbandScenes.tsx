"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  Cable,
  CheckCircle2,
  MapPin,
  Router,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  PASTEL_ENVIRONMENTS,
  SASH_CARD_COLORS,
  SceneAppWindow,
  ServiceSceneStage,
  getGlassPillStyle,
} from "../ServiceCardScenes";

/**
 * Step 01 — Address Feasibility Check
 * Luminous Mint stage with a flush-bottom obsidian iPhone frame displaying the
 * Tiruvallur satellite fibre map, center pin overlay, and a floating #F5F6FA
 * availability sheet with sash-glass-pill Mint controls.
 */
export function AddressFeasibilityScene(): React.ReactNode {
  const env = PASTEL_ENVIRONMENTS.mint;

  return (
    <ServiceSceneStage
      ariaLabel="Address Feasibility Check across Tiruvallur"
      env={env}
      flushBottom
    >
      <div className="relative w-full h-full flex-1 flex items-end justify-center px-3 pt-11">
        <div className="relative w-full max-w-[340px] sm:max-w-[380px] h-[222px] sm:h-[250px] flex items-end justify-center">
          {/* Flush-bottom obsidian iPhone frame with rounded frosted glass halo */}
          <div
            className="sash-glass-rim relative z-10"
            style={{
              borderTopLeftRadius: 38,
              borderTopRightRadius: 38,
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
              padding: "6px 6px 0 6px",
            }}
          >
            <div
              className="w-[225px] sm:w-[255px] h-[220px] sm:h-[245px] rounded-t-[32px] p-[6px] pb-0 overflow-hidden"
              style={{
                backgroundColor: SASH_CARD_COLORS.deviceDark,
                boxShadow: `0 18px 36px -8px ${env.shadowTint}, 0 6px 14px -4px rgba(1,13,59,0.16)`,
              }}
            >
              {/* Inner iPhone screen */}
              <div className="w-full h-full rounded-t-[26px] bg-white relative overflow-hidden">
                <Image
                  src="/Service/scenes/tiruvallur-satellite-map.jpg"
                  alt="Jaya Nagar Tiruvallur satellite fibre map"
                  fill
                  sizes="260px"
                  className="object-cover"
                />

                {/* iOS status bar + centered Dynamic Island */}
                <div className="relative z-20 flex items-center justify-between px-4 pt-2 pb-1">
                  <span
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white"
                    style={{ color: SASH_CARD_COLORS.deviceDark }}
                  >
                    9:41
                  </span>
                  <div
                    className="w-14 sm:w-16 h-3.5 rounded-full"
                    style={{ backgroundColor: SASH_CARD_COLORS.deviceDark }}
                  />
                  <div
                    className="w-5 h-2.5 rounded-[3px] border bg-white p-[1px] flex items-center"
                    style={{ borderColor: SASH_CARD_COLORS.deviceDark }}
                  >
                    <span
                      className="w-full h-full rounded-[1px]"
                      style={{ backgroundColor: env.accent }}
                    />
                  </div>
                </div>

                {/* Crisp center location pin overlay over satellite map */}
                <div className="relative z-20 flex justify-center mt-5 sm:mt-7">
                  <div
                    className="w-8 h-8 rounded-full bg-white border-2 flex items-center justify-center"
                    style={{
                      borderColor: env.accent,
                      boxShadow: `0 6px 16px ${env.shadowTint}`,
                    }}
                  >
                    <MapPin
                      className="w-4 h-4 shrink-0"
                      style={{ color: env.accent }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating #F5F6FA bottom availability sheet wrapped in rounded frosted glass border */}
          <div
            className="sash-glass-rim absolute left-1/2 -translate-x-1/2 bottom-2.5 z-20 w-[268px] sm:w-[306px]"
            style={{ borderRadius: 22, padding: 6 }}
          >
            <div
              className="w-full rounded-[16px] p-3 sm:p-3.5 border flex flex-col gap-2"
              style={{
                background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                borderColor: "rgba(255, 255, 255, 0.95)",
                boxShadow: `0 14px 32px -8px ${env.shadowTint}, inset 0 2px 3px rgba(255, 255, 255, 0.98)`,
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p
                    className="text-xs sm:text-[13px] font-bold leading-tight truncate"
                    style={{ color: env.accentDark }}
                  >
                    Jaya Nagar, Tiruvallur
                  </p>
                  <p
                    className="text-[10px] sm:text-[11px] font-medium mt-0.5 leading-tight"
                    style={{ color: env.accent }}
                  >
                    602001 • GPON OLT 42m
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className="sash-glass-pill h-auto shrink-0 px-2 py-0.5 text-[9.5px] font-bold"
                  style={getGlassPillStyle(env)}
                >
                  602001 • Ready
                </Badge>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="xs"
                tabIndex={-1}
                aria-hidden="true"
                data-flip-trigger="true"
                className="sash-glass-pill pointer-events-none h-7 min-h-0 w-full px-3 text-[11px] font-semibold gap-1.5"
                style={getGlassPillStyle(env)}
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: env.accent }}
                  aria-hidden="true"
                />
                <span>Fibre Ready</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * Step 02 — Select Your Fibre Plan
 * Luminous Blush stage with three 3D vertical plan beams standing side-by-side:
 * shorter Personal (50 Mbps) & Corporate (300 Mbps) pillars flanking an elevated
 * 100 Mbps Family hero pillar topped with a yellow-gold gradient 5-point star.
 */
export function SelectFibrePlanScene(): React.ReactNode {
  const env = PASTEL_ENVIRONMENTS.blush;
  const starId = React.useId().replace(/:/g, "");

  return (
    <ServiceSceneStage
      ariaLabel="Select Your Fibre Plan up to 1 Gbps"
      env={env}
    >
      <div className="w-full h-full flex-1 flex items-end justify-center px-1.5 sm:px-5 pt-11 pb-6 sm:pb-7">
        <div className="flex items-end justify-center gap-1.5 sm:gap-4 w-full max-w-[390px] sm:max-w-[430px] pt-2 pb-1">
          {/* Left 3D Beam — Personal 50 Mbps */}
          <div className="flex-1 min-w-0 flex flex-col items-center relative">
            <div
              className="sash-glass-rim w-full relative z-10"
              style={{ borderRadius: 24, padding: 5 }}
            >
              <div
                className="w-full h-[126px] sm:h-[140px] rounded-[19px] border border-b-[5px] flex flex-col items-center justify-between py-3 px-1.5 sm:px-2 text-center"
                style={{
                  background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                  borderColor: "rgba(255, 255, 255, 0.96)",
                  borderBottomColor: env.bgEnd,
                  boxShadow:
                    "inset 0 2px 3px rgba(255,255,255,0.98), 0 18px 30px -8px rgba(120,20,30,0.16), 0 6px 12px -4px rgba(120,20,30,0.06)",
                }}
              >
                <Badge
                  variant="secondary"
                  className="sash-glass-pill h-auto px-2 sm:px-2.5 py-0.5 text-[9.5px] sm:text-[10px] font-semibold"
                  style={getGlassPillStyle(env)}
                >
                  Personal
                </Badge>
                <p
                  className="text-[13px] sm:text-lg font-extrabold tracking-tight leading-none whitespace-nowrap"
                  style={{ color: env.accentDark }}
                >
                  50 Mbps
                </p>
                <p
                  className="text-[10.5px] sm:text-xs font-bold tabular-nums leading-none"
                  style={{ color: env.accent }}
                >
                  ₹650/mo
                </p>
              </div>
            </div>
            {/* Grounded elliptical floor contact shadow */}
            <div
              aria-hidden="true"
              className="w-[82%] h-3 rounded-full blur-md -mt-1.5 pointer-events-none"
              style={{ backgroundColor: "rgba(120,20,30,0.22)" }}
            />
          </div>

          {/* Center Hero 3D Beam — Family 100 Mbps with Gold Gradient Star */}
          <div className="flex-[1.18] min-w-0 flex flex-col items-center relative">
            <div
              className="sash-glass-rim w-full relative z-10"
              style={{ borderRadius: 26, padding: 5 }}
            >
              <div
                className="w-full h-[166px] sm:h-[184px] rounded-[21px] border-[1.5px] border-b-[6px] flex flex-col items-center justify-between py-3 sm:py-3.5 px-1.5 sm:px-2.5 text-center"
                style={{
                  background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                  borderColor: "rgba(255, 255, 255, 0.98)",
                  borderBottomColor: "rgba(222, 2, 3, 0.35)",
                  boxShadow:
                    "inset 0 2px 3px rgba(255,255,255,0.98), 0 22px 42px -10px rgba(222,2,3,0.22), 0 8px 18px -6px rgba(120,20,30,0.12)",
                }}
              >
              <Badge
                variant="secondary"
                className="sash-glass-pill h-auto px-2.5 py-0.5 text-[10px] font-bold"
                style={getGlassPillStyle(env)}
              >
                Popular
              </Badge>

              {/* Yellow-Gold Gradient Star with Sculpted SVG Inner Shadow above 100 Mbps */}
              <div className="flex flex-col items-center gap-1.5">
                <svg
                  viewBox="0 0 36 36"
                  className="size-8 sm:size-9 shrink-0"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id={`${starId}-gold`}
                      x1="15%"
                      y1="0%"
                      x2="85%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#FEF08A" />
                      <stop offset="35%" stopColor="#FACC15" />
                      <stop offset="72%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                    <filter
                      id={`${starId}-inner-shadow`}
                      x="-10%"
                      y="-10%"
                      width="120%"
                      height="120%"
                    >
                      <feComponentTransfer
                        in="SourceAlpha"
                        result="inverted-alpha"
                      >
                        <feFuncA type="table" tableValues="1 0" />
                      </feComponentTransfer>
                      <feGaussianBlur
                        in="inverted-alpha"
                        stdDeviation="1.6"
                        result="blurred-shadow"
                      />
                      <feOffset
                        in="blurred-shadow"
                        dx="-1.2"
                        dy="-1.6"
                        result="offset-shadow"
                      />
                      <feFlood
                        floodColor="#92400E"
                        floodOpacity="0.58"
                        result="shadow-color"
                      />
                      <feComposite
                        in="shadow-color"
                        in2="offset-shadow"
                        operator="in"
                        result="colored-shadow"
                      />
                      <feComposite
                        in="colored-shadow"
                        in2="SourceAlpha"
                        operator="in"
                        result="inner-shadow"
                      />
                      <feGaussianBlur
                        in="inverted-alpha"
                        stdDeviation="1.1"
                        result="blurred-highlight"
                      />
                      <feOffset
                        in="blurred-highlight"
                        dx="1.1"
                        dy="1.2"
                        result="offset-highlight"
                      />
                      <feFlood
                        floodColor="#FEF9C3"
                        floodOpacity="0.82"
                        result="highlight-color"
                      />
                      <feComposite
                        in="highlight-color"
                        in2="offset-highlight"
                        operator="in"
                        result="colored-highlight"
                      />
                      <feComposite
                        in="colored-highlight"
                        in2="SourceAlpha"
                        operator="in"
                        result="inner-highlight"
                      />
                      <feMerge>
                        <feMergeNode in="SourceGraphic" />
                        <feMergeNode in="inner-shadow" />
                        <feMergeNode in="inner-highlight" />
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    d="M18 2.4L22.65 11.82L33.05 13.34L25.52 20.68L27.3 31.04L18 26.15L8.7 31.04L10.48 20.68L2.95 13.34L13.35 11.82L18 2.4Z"
                    fill={`url(#${starId}-gold)`}
                    filter={`url(#${starId}-inner-shadow)`}
                    stroke="#D97706"
                    strokeWidth="0.6"
                    strokeLinejoin="round"
                  />
                </svg>

                <p
                  className="text-[15px] sm:text-xl font-extrabold tracking-tight leading-none whitespace-nowrap"
                  style={{ color: env.accentDark }}
                >
                  100 Mbps
                </p>
              </div>

              <div className="flex flex-col items-center gap-0.5">
                <span
                  className="text-[10.5px] sm:text-[11px] font-bold leading-none"
                  style={{ color: env.accentDark }}
                >
                  Family
                </span>
                <span
                  className="text-[11px] sm:text-xs font-extrabold tabular-nums leading-none"
                  style={{ color: env.accent }}
                >
                  ₹799/mo
                </span>
              </div>
              </div>
            </div>
            {/* Elevated elliptical floor contact shadow */}
            <div
              aria-hidden="true"
              className="w-[88%] h-3.5 rounded-full blur-md -mt-1.5 pointer-events-none"
              style={{ backgroundColor: "rgba(222,2,3,0.30)" }}
            />
          </div>

          {/* Right 3D Beam — Corporate 300 Mbps */}
          <div className="flex-1 min-w-0 flex flex-col items-center relative">
            <div
              className="sash-glass-rim w-full relative z-10"
              style={{ borderRadius: 24, padding: 5 }}
            >
              <div
                className="w-full h-[126px] sm:h-[140px] rounded-[19px] border border-b-[5px] flex flex-col items-center justify-between py-3 px-1.5 sm:px-2 text-center"
                style={{
                  background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                  borderColor: "rgba(255, 255, 255, 0.96)",
                  borderBottomColor: env.bgEnd,
                  boxShadow:
                    "inset 0 2px 3px rgba(255,255,255,0.98), 0 18px 30px -8px rgba(120,20,30,0.16), 0 6px 12px -4px rgba(120,20,30,0.06)",
                }}
              >
                <Badge
                  variant="secondary"
                  className="sash-glass-pill h-auto px-2 sm:px-2.5 py-0.5 text-[9.5px] sm:text-[10px] font-semibold"
                  style={getGlassPillStyle(env)}
                >
                  Corporate
                </Badge>
                <p
                  className="text-[13px] sm:text-lg font-extrabold tracking-tight leading-none whitespace-nowrap"
                  style={{ color: env.accentDark }}
                >
                  300 Mbps
                </p>
                <p
                  className="text-[10.5px] sm:text-xs font-bold tabular-nums leading-none"
                  style={{ color: env.accent }}
                >
                  ₹1,499/mo
                </p>
              </div>
            </div>
            {/* Grounded elliptical floor contact shadow */}
            <div
              aria-hidden="true"
              className="w-[82%] h-3 rounded-full blur-md -mt-1.5 pointer-events-none"
              style={{ backgroundColor: "rgba(120,20,30,0.22)" }}
            />
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * Step 03 — Free Fibre Drop & Router Setup
 * Luminous Sky stage + inset SceneAppWindow displaying Dual-Band ONT hardware,
 * included setup callouts, and flat Sky Progress bar (100% Included).
 */
export function FibreDropRouterScene(): React.ReactNode {
  const env = PASTEL_ENVIRONMENTS.sky;

  return (
    <ServiceSceneStage
      ariaLabel="Free Fibre Drop and Router Setup"
      env={env}
    >
      <SceneAppWindow domain="setup.sashbroadband.com" env={env}>
        <div className="flex flex-col gap-3">
          {/* Header row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: env.accent,
                  color: SASH_CARD_COLORS.white,
                }}
              >
                <Router className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p
                  className="text-xs sm:text-sm font-bold leading-tight truncate"
                  style={{ color: env.accentDark }}
                >
                  Wi-Fi 6 Dual-Band ONT
                </p>
                <p
                  className="text-[10px] sm:text-[11px] font-medium leading-tight mt-0.5"
                  style={{ color: env.accent }}
                >
                  2.4 GHz + 5 GHz • WPA3
                </p>
              </div>
            </div>
            <Badge
              variant="secondary"
              className="sash-glass-pill h-auto shrink-0 px-2.5 py-1 text-[10px] font-bold"
              style={getGlassPillStyle(env)}
            >
              ₹0 Setup
            </Badge>
          </div>

          <Separator style={{ backgroundColor: env.border }} />

          {/* Clean included hardware callouts */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="sash-glass-pill h-auto gap-1.5 px-2.5 py-1 text-[10.5px] font-semibold"
              style={getGlassPillStyle(env)}
            >
              <Cable
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: env.accent }}
                aria-hidden="true"
              />
              <span>Free Optical Drop</span>
            </Badge>
            <Badge
              variant="secondary"
              className="sash-glass-pill h-auto gap-1.5 px-2.5 py-1 text-[10.5px] font-semibold"
              style={getGlassPillStyle(env)}
            >
              <CheckCircle2
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: env.accent }}
                aria-hidden="true"
              />
              <span>Fusion Spliced</span>
            </Badge>
          </div>

          {/* Flat Sky Progress bar */}
          <div
            className="flex flex-col gap-1.5"
            style={
              {
                "--primary": env.accent,
                "--muted": env.secondaryFill,
              } as React.CSSProperties
            }
          >
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span style={{ color: env.accentDark }}>Turnkey Setup Bundle</span>
              <span style={{ color: env.accent }}>100% Included</span>
            </div>
            <Progress value={100} className="gap-0 [&_[data-slot=progress-track]]:h-2" />
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}

/**
 * Step 04 — Instant Activation & Speed Test
 * Luminous Butter stage + inset SceneAppWindow displaying live symmetrical speed-test
 * metrics (984 Mbps Down / 962 Mbps Up / 3 ms Latency) with flat Butter Progress bars.
 */
export function InstantActivationScene(): React.ReactNode {
  const env = PASTEL_ENVIRONMENTS.butter;

  return (
    <ServiceSceneStage
      ariaLabel="Instant Activation and Live Speed Test"
      env={env}
    >
      <SceneAppWindow domain="speed.sashbroadband.com" env={env}>
        <div className="flex flex-col gap-3">
          {/* Bold speed headline + status badges */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2 min-w-0">
              <span
                className="text-xl sm:text-2xl font-extrabold tracking-tight tabular-nums leading-none"
                style={{ color: env.accentDark }}
              >
                984 Mbps
              </span>
              <Badge
                variant="secondary"
                className="sash-glass-pill h-auto px-2.5 py-0.5 text-[10px] font-bold"
                style={getGlassPillStyle(env)}
              >
                3 ms Ping
              </Badge>
            </div>
            <Badge
              variant="secondary"
              className="sash-glass-pill h-auto shrink-0 px-2.5 py-1 text-[10px] font-bold"
              style={getGlassPillStyle(env)}
            >
              Active
            </Badge>
          </div>

          <Separator style={{ backgroundColor: env.border }} />

          {/* Download & Upload flat Butter Progress bars */}
          <div
            className="flex flex-col gap-2.5"
            style={
              {
                "--primary": env.accent,
                "--muted": env.secondaryFill,
              } as React.CSSProperties
            }
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span
                  className="inline-flex items-center gap-1.5 font-semibold"
                  style={{ color: env.accentDark }}
                >
                  <ArrowDown
                    className="w-3.5 h-3.5"
                    style={{ color: env.accent }}
                    aria-hidden="true"
                  />
                  Download
                </span>
                <span
                  className="font-bold tabular-nums"
                  style={{ color: env.accentDark }}
                >
                  984 Mbps
                </span>
              </div>
              <Progress value={98} className="gap-0 [&_[data-slot=progress-track]]:h-2" />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span
                  className="inline-flex items-center gap-1.5 font-semibold"
                  style={{ color: env.accentDark }}
                >
                  <ArrowUp
                    className="w-3.5 h-3.5"
                    style={{ color: env.accent }}
                    aria-hidden="true"
                  />
                  Upload
                </span>
                <span
                  className="font-bold tabular-nums"
                  style={{ color: env.accentDark }}
                >
                  962 Mbps
                </span>
              </div>
              <Progress value={96} className="gap-0 [&_[data-slot=progress-track]]:h-2" />
            </div>
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}
