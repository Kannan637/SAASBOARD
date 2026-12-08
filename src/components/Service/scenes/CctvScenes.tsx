"use client";

import React from "react";
import Image from "next/image";
import {
  Cable,
  Camera,
  Cloud,
  HardDrive,
  Play,
  Wifi,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  HeatmapCells,
  HeatmapChart,
  HeatmapTooltip,
  type HeatmapColumn,
} from "@/components/charts/heatmap";
import {
  PASTEL_ENVIRONMENTS,
  SASH_CARD_COLORS,
  SceneAppWindow,
  ServiceSceneStage,
  getGlassPillStyle,
} from "../ServiceCardScenes";

/**
 * 1. "Indoor & Outdoor HD IP Cameras"
 * Luminous Sky ServiceSceneStage + frosted-rim SceneAppWindow
 * framing side-by-side real night & daytime 4MP CCTV camera feeds with sash-glass-pill Badges.
 */
export function HdIpCamerasScene() {
  const env = PASTEL_ENVIRONMENTS.sky;
  const pillStyle = getGlassPillStyle(env);

  const feeds = [
    {
      src: "/Service/scenes/cctv-office-night.jpg",
      alt: "CAM 01 Color Night Vision office entrance CCTV view",
      label: "CAM 01 • Night",
    },
    {
      src: "/Service/scenes/cctv-warehouse-live.jpg",
      alt: "CAM 02 Warehouse Gate 4MP daytime CCTV view",
      label: "CAM 02 • Gate",
    },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Indoor and Outdoor 4MP HD IP Camera multi-cam NVR viewer"
      env={env}
    >
      <SceneAppWindow domain="nvr.sashbroadband.com" env={env}>
        {/* Airy Top Header Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="size-6 rounded-lg text-[#FFFFFF] flex items-center justify-center shrink-0"
              style={{ backgroundColor: env.accent }}
            >
              <Camera className="size-3.5" />
            </span>
            <p
              className="text-[14px] sm:text-[16px] font-bold tracking-tight truncate"
              style={{ color: env.accentDark }}
            >
              4MP Color Night
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Badge
              variant="outline"
              className="sash-glass-pill h-5.5 px-2.5 py-0 text-[9px] font-semibold"
              style={pillStyle}
            >
              4MP HD
            </Badge>
            <Badge
              variant="outline"
              className="sash-glass-pill h-5.5 px-2.5 py-0 text-[9px] font-semibold"
              style={pillStyle}
            >
              IP67
            </Badge>
          </div>
        </div>

        {/* Side-by-Side Real Camera Feeds */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {feeds.map((feed) => (
            <div
              key={feed.label}
              className="relative h-[106px] sm:h-[132px] rounded-xl overflow-hidden border bg-[#FFFFFF]"
              style={{ borderColor: env.border }}
            >
              <Image
                src={feed.src}
                alt={feed.alt}
                fill
                sizes="220px"
                className="object-cover"
              />
              <Badge
                variant="outline"
                className="sash-glass-pill absolute top-2 left-2 h-5 px-2 py-0 text-[8.5px] font-semibold"
                style={pillStyle}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: env.accent }}
                />
                {feed.label}
              </Badge>
            </div>
          ))}
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}

/**
 * Deterministic 30-day NVR + Cloud Sync activity heatmap (10 columns × 3 rows = 30 days)
 * using fixed UTC dates so SSR and client hydration always match.
 */
const NVR_30_DAY_ACTIVITY = [
  18, 22, 14, 24, 21, 19, 23, 16, 24, 22,
  20, 24, 17, 23, 24, 15, 22, 24, 19, 23,
  24, 18, 22, 24, 20, 23, 16, 24, 22, 24,
] as const;

const NVR_30_DAY_HEATMAP_DATA: HeatmapColumn[] = Array.from(
  { length: 15 },
  (_, colIdx) => ({
    bin: colIdx,
    bins: Array.from({ length: 2 }, (_, rowIdx) => {
      const dayIdx = rowIdx * 15 + colIdx;
      return {
        bin: rowIdx,
        count: NVR_30_DAY_ACTIVITY[dayIdx] ?? 20,
        date: new Date(Date.UTC(2026, 10, dayIdx + 1)),
      };
    }),
  })
);

const LILAC_HEATMAP_COLORS: [string, string, string, string, string] = [
  "#FBF0F7",
  "#F7D6EA",
  "#F0AFD7",
  "#E474BC",
  "#C02685",
];

/**
 * 2. "NVR Storage & Cloud Backup"
 * Luminous Lilac Pink ServiceSceneStage + frosted-rim SceneAppWindow
 * with 30-Day Archive headline, sash-glass-pill Badges, and a 30-day @bklit/heatmap-chart.
 */
export function NvrStorageBackupScene() {
  const env = PASTEL_ENVIRONMENTS.lilacPink;
  const pillStyle = getGlassPillStyle(env);

  return (
    <ServiceSceneStage
      ariaLabel="NVR Storage and Cloud Backup 30-day retention heatmap dashboard"
      env={env}
    >
      <SceneAppWindow domain="storage.sashbroadband.com" env={env}>
        {/* Bold Display Metric + Healthy Pill */}
        <div className="flex items-center justify-between gap-2">
          <p
            className="text-[16px] sm:text-[18px] font-bold tracking-tight truncate"
            style={{ color: env.accentDark }}
          >
            30-Day Archive
          </p>
          <Badge
            variant="outline"
            className="sash-glass-pill h-5.5 px-2.5 py-0 text-[9px] font-semibold shrink-0"
            style={pillStyle}
          >
            78% Healthy
          </Badge>
        </div>

        {/* Crisp Glassmorphic Callout Pills */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Badge
            variant="outline"
            className="sash-glass-pill h-5 px-2 py-0 text-[9px] font-semibold"
            style={pillStyle}
          >
            H.265+ Codec
          </Badge>
          <Badge
            variant="outline"
            className="sash-glass-pill h-5 px-2 py-0 text-[9px] font-semibold"
            style={pillStyle}
          >
            RAID Ready
          </Badge>
          <Badge
            variant="outline"
            className="sash-glass-pill h-5 px-2 py-0 text-[9px] font-semibold"
            style={pillStyle}
          >
            Cloud Mirror
          </Badge>
        </div>

        {/* 30-Day Recording & Cloud Sync Heatmap (@bklit/heatmap-chart) */}
        <div
          className="mt-2.5 rounded-xl border bg-white p-2"
          style={{ borderColor: env.border }}
        >
          <div className="mb-1.5 flex items-center justify-between text-[9.5px] font-semibold">
            <span style={{ color: SASH_CARD_COLORS.neutral600 }}>
              30-Day Cloud &amp; NVR Sync
            </span>
            <span style={{ color: env.accent }}>24/7 FIFO Loop</span>
          </div>
          <div className="h-[46px] w-full sm:h-[52px]">
            <HeatmapChart
              data={NVR_30_DAY_HEATMAP_DATA}
              layout="fill"
              gap={3}
              margin={{ top: 2, right: 2, bottom: 2, left: 2 }}
              levelColors={LILAC_HEATMAP_COLORS}
              className="h-full w-full"
            >
              <HeatmapCells cornerRadius={4} activeScale={1.08} />
              <HeatmapTooltip />
            </HeatmapChart>
          </div>
        </div>

        <Separator className="my-2" style={{ backgroundColor: env.border }} />

        {/* Dual Storage Summary Row */}
        <div className="grid grid-cols-2 gap-2">
          <div
            className="rounded-xl px-2.5 py-1.5 border bg-[#FFFFFF] flex items-center gap-2"
            style={{ borderColor: env.border }}
          >
            <HardDrive className="size-3.5 shrink-0" style={{ color: env.accent }} />
            <span
              className="text-[10px] font-bold truncate"
              style={{ color: env.accentDark }}
            >
              Local NVR Bay
            </span>
          </div>
          <div
            className="rounded-xl px-2.5 py-1.5 border bg-[#FFFFFF] flex items-center gap-2"
            style={{ borderColor: env.border }}
          >
            <Cloud className="size-3.5 shrink-0" style={{ color: env.accent }} />
            <span
              className="text-[10px] font-bold truncate"
              style={{ color: env.accentDark }}
            >
              Off-Site Sync
            </span>
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}

/**
 * 3. "Live Smartphone Monitoring"
 * Luminous Mint ServiceSceneStage (flushBottom) with flush-bottom obsidian (#1C1416)
 * iPhone frame displaying real Warehouse Gate 4MP footage (/Service/scenes/cctv-warehouse-live.jpg),
 * top-right sash-glass-pill "24/7 Live" Badge, and floating #F5F6FA bottom playback control sheet.
 */
export function LiveSmartphoneMonitoringScene() {
  const env = PASTEL_ENVIRONMENTS.mint;
  const pillStyle = getGlassPillStyle(env);

  return (
    <ServiceSceneStage
      ariaLabel="Live Smartphone CCTV Monitoring preview"
      env={env}
      flushBottom
    >
      <div className="relative w-full max-w-[390px] sm:max-w-[430px] h-full flex-1 flex items-end justify-center pt-10">
        {/* Flush-Bottom Obsidian iPhone Frame with Rounded Frosted Glass Halo */}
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
            className="relative w-[225px] sm:w-[255px] h-[220px] sm:h-[245px] rounded-t-[32px] p-[6px] pb-0 flex flex-col"
            style={{
              backgroundColor: SASH_CARD_COLORS.deviceDark,
              boxShadow: `0 16px 36px -8px ${env.shadowTint}, 0 6px 14px -2px rgba(1,13,59,0.14)`,
            }}
          >
          {/* Inner iPhone Screen */}
          <div className="relative flex-1 rounded-t-[26px] bg-[#FFFFFF] overflow-hidden flex flex-col">
            {/* iOS Status Bar + Centered Dynamic Island */}
            <div className="px-4 pt-2 pb-1.5 flex items-center justify-between bg-[#FFFFFF] shrink-0">
              <span
                className="text-[9px] font-bold tracking-tight"
                style={{ color: SASH_CARD_COLORS.deviceDark }}
              >
                9:41
              </span>
              <span
                className="w-14 h-3.5 rounded-full"
                style={{ backgroundColor: SASH_CARD_COLORS.deviceDark }}
              />
              <div className="flex items-center gap-1">
                <Wifi
                  className="size-2.5"
                  style={{ color: SASH_CARD_COLORS.deviceDark }}
                />
                <span
                  className="inline-block w-3.5 h-2 rounded-[2px] border p-[1px]"
                  style={{ borderColor: SASH_CARD_COLORS.deviceDark }}
                >
                  <span
                    className="block w-full h-full rounded-[1px]"
                    style={{ backgroundColor: SASH_CARD_COLORS.deviceDark }}
                  />
                </span>
              </div>
            </div>

            {/* Real Warehouse Gate 4MP Live CCTV Feed */}
            <div className="relative flex-1 w-full overflow-hidden">
              <Image
                src="/Service/scenes/cctv-warehouse-live.jpg"
                alt="Warehouse Gate 4MP live CCTV feed"
                fill
                sizes="260px"
                className="object-cover"
              />
              <Badge
                variant="outline"
                className="sash-glass-pill absolute top-2 right-2 h-5 px-2 py-0 text-[8.5px] font-semibold"
                style={pillStyle}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: env.accent }}
                />
                24/7 Live
              </Badge>
            </div>
          </div>
        </div>
        </div>

        {/* Sleek Floating Ceramic-White Bottom Playback Control Sheet with Glass Rim */}
        <div
          className="sash-glass-rim absolute bottom-2.5 left-1/2 -translate-x-1/2 w-[250px] sm:w-[286px] z-30"
          style={{ borderRadius: 22, padding: 6 }}
        >
          <div
            className="w-full rounded-[16px] border p-2.5 sm:p-3 space-y-2"
            style={{
              background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
              borderColor: "rgba(255, 255, 255, 0.95)",
              boxShadow: `0 14px 32px -8px ${env.shadowTint}, inset 0 2px 3px rgba(255, 255, 255, 0.98)`,
            }}
          >
          <div className="flex items-center justify-between gap-2">
            <p
              className="text-[11.5px] sm:text-[12.5px] font-bold tracking-tight truncate"
              style={{ color: env.accentDark }}
            >
              Warehouse Gate • 4MP HD
            </p>
            <Badge
              variant="outline"
              className="sash-glass-pill h-4.5 px-2 py-0 text-[8px] font-semibold shrink-0"
              style={pillStyle}
            >
              iOS &amp; Android
            </Badge>
          </div>

          <Button
            variant="ghost"
            nativeButton={false}
            render={<div data-flip-trigger="true" />}
            size="xs"
            className="sash-glass-pill w-full h-7.5 sm:h-8 min-h-0 px-3 text-[11px] font-semibold cursor-pointer outline-none"
            style={pillStyle}
          >
            <Play
              className="size-2.5"
              style={{ color: env.accent, fill: env.accent }}
            />
            <span>Watch Live</span>
          </Button>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 4. "Clean Cabling & Local AMC Support"
 * Luminous Peach ServiceSceneStage + rounded frosted-glass canvas visually focused on
 * clean, neatly bundled Cat6A PoE conduit cabling from NVR Patch Bay to 4 labeled cameras.
 */
const CLEAN_CABLE_RUNS = [
  { port: "01", label: "CAM 01 · Gate", color: "#EA580C", y: 20 },
  { port: "02", label: "CAM 02 · Lobby", color: "#F97316", y: 54 },
  { port: "03", label: "CAM 03 · Yard", color: "#FB923C", y: 88 },
  { port: "04", label: "CAM 04 · Dock", color: "#C2410C", y: 122 },
] as const;

export function CleanCablingAmcScene() {
  const env = PASTEL_ENVIRONMENTS.peach;

  return (
    <ServiceSceneStage
      ariaLabel="Clean structured Cat6A PoE cabling diagram with a luminous round gradient conduit hub and edge-bleeding PoE bay and camera pills"
      env={env}
    >
      <div className="relative -mx-4 flex flex-1 items-center justify-center self-stretch overflow-hidden pt-10 pb-6 sm:-mx-5">
        <div className="flex w-full select-none items-center justify-between">
          {/* Left PoE Patch Bay (~75% Visible, ~25% Bleeds Cleanly Past Left Edge) */}
          <div
            className="sash-glass-rim -ml-6 shrink-0 sm:-ml-7"
            style={{ borderRadius: 24, padding: 6 }}
          >
            <div
              className="flex w-[86px] flex-col justify-between rounded-[18px] border py-3 pl-5 pr-2.5 sm:w-[98px] sm:pl-6 sm:pr-3"
              style={{
                background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                borderColor: "rgba(255, 255, 255, 0.96)",
                boxShadow:
                  "0 16px 32px -8px rgba(234,88,12,0.18), inset 0 2px 3px rgba(255,255,255,0.98)",
              }}
            >
              <span
                className="text-right font-mono text-[9px] font-bold uppercase tracking-wider"
                style={{ color: env.accent }}
              >
                PoE Bay
              </span>
              <div className="mt-2.5 flex flex-col gap-3">
                {CLEAN_CABLE_RUNS.map((run) => (
                  <div
                    key={run.port}
                    className="flex items-center justify-end gap-2 rounded-lg border px-2 py-1"
                    style={{
                      backgroundColor: env.bgStart,
                      borderColor: env.border,
                    }}
                  >
                    <span
                      className="font-mono text-[9.5px] font-bold tabular-nums"
                      style={{ color: env.accentDark }}
                    >
                      {run.port}
                    </span>
                    <span className="size-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.55)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center Parallel Cat6A Cables + Round Gradient Conduit Hub */}
          <div className="relative h-[204px] flex-1 min-w-[110px] sm:h-[220px]">
            <svg
              viewBox="0 0 180 204"
              preserveAspectRatio="none"
              className="size-full"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="cctv-clean-cable-grad"
                  x1="0"
                  y1="0"
                  x2="180"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FDBA74" />
                  <stop offset="50%" stopColor="#EA580C" />
                  <stop offset="100%" stopColor="#FB923C" />
                </linearGradient>
              </defs>

              {/* 4 Clean Parallel Bundled Cat6A Runs Converging Into Round Center Hub */}
              <path
                d="M 0 38 C 46 38, 48 88, 90 88 C 132 88, 134 26, 180 26"
                stroke="url(#cctv-clean-cable-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 0 80 C 46 80, 48 97, 90 97 C 132 97, 134 76, 180 76"
                stroke="url(#cctv-clean-cable-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 0 124 C 46 124, 48 107, 90 107 C 132 107, 134 128, 180 128"
                stroke="url(#cctv-clean-cable-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 0 166 C 46 166, 48 116, 90 116 C 132 116, 134 178, 180 178"
                stroke="url(#cctv-clean-cable-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* Center Round Rotating-Gradient Conduit Hub Medallion */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div
                className="sash-glass-rim rounded-full"
                style={{ borderRadius: 9999, padding: 8 }}
              >
                <div
                  className="relative flex size-[92px] items-center justify-center overflow-hidden rounded-full border border-white/75 sm:size-[108px]"
                  style={{
                    boxShadow:
                      "0 18px 36px -6px rgba(234,88,12,0.44)",
                  }}
                >
                  {/* Slow, Silky-Smooth Rotating Peach-to-Tangerine Conic Gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 animate-[spin_22s_linear_infinite] rounded-full will-change-transform motion-reduce:animate-none"
                    style={{
                      background:
                        "conic-gradient(from 0deg, #FED7AA 0deg, #FDBA74 75deg, #FB923C 155deg, #EA580C 220deg, #FB923C 295deg, #FED7AA 360deg)",
                    }}
                  />
                  {/* Soft Glass Specular Rim Highlight */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 24%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 58%)",
                      boxShadow: "inset 0 2px 6px rgba(255,255,255,0.65)",
                    }}
                  />
                  <Cable
                    className="relative z-10 size-9 text-white drop-shadow-[0_2px_4px_rgba(124,45,18,0.28)] sm:size-10"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Larger Glass-Rimmed Camera Pills (~75% Visible, ~25% Bleeds Past Right Edge) */}
          <div className="-mr-8 flex w-[158px] shrink-0 flex-col gap-2.5 sm:-mr-10 sm:w-[180px]">
            {CLEAN_CABLE_RUNS.map((run) => (
              <div
                key={run.port}
                className="sash-glass-rim"
                style={{ borderRadius: 9999, padding: 5 }}
              >
                <div
                  className="flex h-[34px] items-center gap-2 rounded-full border pl-3 pr-5 sm:h-[38px] sm:pl-3.5"
                  style={{
                    background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                    borderColor: "rgba(255, 255, 255, 0.96)",
                    boxShadow:
                      "0 10px 22px -6px rgba(234,88,12,0.14), inset 0 2px 3px rgba(255,255,255,0.98)",
                  }}
                >
                  <span className="size-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
                  <span
                    className="truncate text-[11px] font-bold tracking-tight sm:text-[12px]"
                    style={{ color: env.accentDark }}
                  >
                    {run.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}
