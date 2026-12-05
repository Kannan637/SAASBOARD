"use client";

import React from "react";
import Image from "next/image";
import {
  Cable,
  Camera,
  CheckCircle2,
  Cloud,
  HardDrive,
  Play,
  ShieldCheck,
  Wifi,
  Wrench,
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
 * 2. "NVR Storage & Cloud Backup"
 * Luminous Lilac Pink ServiceSceneStage + frosted-rim SceneAppWindow
 * with bold 30-Day Archive headline, sash-glass-pill Badges, and flat Lilac Pink Progress bar.
 */
export function NvrStorageBackupScene() {
  const env = PASTEL_ENVIRONMENTS.lilacPink;
  const pillStyle = getGlassPillStyle(env);

  return (
    <ServiceSceneStage
      ariaLabel="NVR Storage and Cloud Backup retention dashboard"
      env={env}
    >
      <SceneAppWindow domain="storage.sashbroadband.com" env={env}>
        {/* Bold Display Metric + Healthy Pill */}
        <div className="flex items-center justify-between gap-2">
          <p
            className="text-[16px] sm:text-[19px] font-bold tracking-tight truncate"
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
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <Badge
            variant="outline"
            className="sash-glass-pill h-5.5 px-2.5 py-0 text-[9.5px] font-semibold"
            style={pillStyle}
          >
            H.265+ Codec
          </Badge>
          <Badge
            variant="outline"
            className="sash-glass-pill h-5.5 px-2.5 py-0 text-[9.5px] font-semibold"
            style={pillStyle}
          >
            RAID Ready
          </Badge>
          <Badge
            variant="outline"
            className="sash-glass-pill h-5.5 px-2.5 py-0 text-[9.5px] font-semibold"
            style={pillStyle}
          >
            Cloud Mirror
          </Badge>
        </div>

        {/* Flat Retention Progress Bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-[10px] font-semibold mb-1.5">
            <span style={{ color: SASH_CARD_COLORS.neutral600 }}>
              Local NVR + Cloud Sync
            </span>
            <span style={{ color: env.accent }}>24/7 FIFO Loop</span>
          </div>
          <Progress
            value={78}
            aria-label="NVR storage health 78 percent"
            className="gap-0 [&_[data-slot=progress-track]]:h-2"
            style={
              {
                "--muted": env.secondaryFill,
                "--primary": env.accent,
              } as React.CSSProperties
            }
          />
        </div>

        <Separator className="my-2.5" style={{ backgroundColor: env.border }} />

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
        {/* Flush-Bottom Obsidian iPhone Frame */}
        <div
          className="relative w-[225px] sm:w-[255px] h-[220px] sm:h-[245px] rounded-t-[32px] p-[6px] pb-0 flex flex-col z-10"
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

        {/* Sleek Floating #F5F6FA Bottom Playback Control Sheet */}
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[238px] sm:w-[274px] rounded-[16px] bg-[#F5F6FA] border p-2.5 sm:p-3 z-30 space-y-2"
          style={{
            borderColor: env.border,
            boxShadow: `0 8px 24px ${env.shadowTint}`,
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
    </ServiceSceneStage>
  );
}

/**
 * 4. "Clean Cabling & Local AMC Support"
 * Luminous Peach ServiceSceneStage + frosted-rim SceneAppWindow
 * with airy PoE & Local AMC checklist rows and sash-glass-pill "Verified" Badges.
 */
export function CleanCablingAmcScene() {
  const env = PASTEL_ENVIRONMENTS.peach;
  const pillStyle = getGlassPillStyle(env);

  const checklist = [
    {
      icon: Cable,
      title: "Structured PoE Cabling",
    },
    {
      icon: ShieldCheck,
      title: "Weatherproof Conduits",
    },
    {
      icon: Wrench,
      title: "Scheduled Local AMC",
    },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Clean PoE Cabling and Local AMC Support checklist"
      env={env}
    >
      <SceneAppWindow domain="amc.sashbroadband.com" env={env}>
        {/* Top Header */}
        <div className="flex items-center justify-between gap-2">
          <p
            className="text-[15px] sm:text-[17px] font-bold tracking-tight truncate"
            style={{ color: env.accentDark }}
          >
            PoE &amp; Local AMC
          </p>
          <Badge
            variant="outline"
            className="sash-glass-pill h-5.5 px-2.5 py-0 text-[9px] font-semibold shrink-0"
            style={pillStyle}
          >
            3 / 3 Passed
          </Badge>
        </div>

        {/* Airy Checklist Rows */}
        <div className="mt-2.5 space-y-2">
          {checklist.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 border bg-[#FFFFFF]"
                style={{ borderColor: env.border }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="size-6 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: env.secondaryFill,
                      color: env.accent,
                    }}
                  >
                    <Icon className="size-3.5" />
                  </span>
                  <span
                    className="text-[11px] sm:text-[12px] font-bold truncate"
                    style={{ color: env.accentDark }}
                  >
                    {item.title}
                  </span>
                </div>

                <Badge
                  variant="outline"
                  className="sash-glass-pill h-5 px-2 py-0 text-[9px] font-semibold shrink-0 gap-1"
                  style={pillStyle}
                >
                  <CheckCircle2
                    className="size-2.5"
                    style={{ color: env.accent }}
                  />
                  Verified
                </Badge>
              </div>
            );
          })}
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}
