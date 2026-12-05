"use client";

import React from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpDown,
  Globe,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  PASTEL_ENVIRONMENTS,
  SceneAppWindow,
  ServiceSceneStage,
  getGlassPillStyle,
} from "../ServiceCardScenes";

/**
 * 1. 1:1 Uncontended Bandwidth
 * Luminous lavender stage + frosted-rim SceneAppWindow showing
 * Symmetrical 1:1 CIR metrics (Download 1,000 Mbps & Upload 1,000 Mbps)
 * with flat Lavender Progress bars and glassmorphic pill Badges.
 */
export function UncontendedBandwidthScene() {
  const env = PASTEL_ENVIRONMENTS.lavender;
  const pillStyle = getGlassPillStyle(env);

  return (
    <ServiceSceneStage
      ariaLabel="Symmetrical 1:1 uncontended bandwidth console showing 1,000 Mbps download and 1,000 Mbps upload with 0 percent contention"
      env={env}
    >
      <SceneAppWindow domain="cir.sashbroadband.com" env={env}>
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {/* Status Pills */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Badge
                variant="outline"
                className="sash-glass-pill h-6 px-2.5 text-[10px] font-semibold"
                style={pillStyle}
              >
                1:1 Dedicated
              </Badge>
              <Badge
                variant="outline"
                className="sash-glass-pill h-6 px-2.5 text-[10px] font-semibold"
                style={pillStyle}
              >
                0% Contention
              </Badge>
            </div>
            <span
              className="flex size-7 shrink-0 items-center justify-center rounded-lg border bg-white"
              style={{
                borderColor: env.border,
                color: env.accentDark,
              }}
            >
              <ArrowUpDown aria-hidden="true" className="size-3.5" />
            </span>
          </div>

          {/* Bold Display Metric */}
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xl sm:text-2xl font-extrabold tracking-tight text-[#1C1416] tabular-nums">
              1,000 Mbps
            </span>
            <span
              className="text-[11px] font-semibold"
              style={{ color: env.accentDark }}
            >
              Symmetrical CIR
            </span>
          </div>

          <Separator style={{ backgroundColor: env.border }} />

          {/* Download & Upload Flat Progress Rows */}
          <div className="flex flex-col gap-2">
            <div
              className="flex flex-col gap-1"
              style={
                {
                  "--bar-track": env.secondaryFill,
                  "--bar-fill": env.accent,
                } as React.CSSProperties
              }
            >
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span style={{ color: env.accentDark }}>Download (DL)</span>
                <span
                  className="font-mono font-bold tabular-nums"
                  style={{ color: env.accent }}
                >
                  1,000 Mbps
                </span>
              </div>
              <Progress
                value={100}
                className="gap-0 [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-[var(--bar-track)] [&_[data-slot=progress-indicator]]:bg-[var(--bar-fill)]"
              />
            </div>

            <div
              className="flex flex-col gap-1"
              style={
                {
                  "--bar-track": env.secondaryFill,
                  "--bar-fill": env.accentDark,
                } as React.CSSProperties
              }
            >
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span style={{ color: env.accentDark }}>Upload (UL)</span>
                <span
                  className="font-mono font-bold tabular-nums"
                  style={{ color: env.accentDark }}
                >
                  1,000 Mbps
                </span>
              </div>
              <Progress
                value={100}
                className="gap-0 [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-[var(--bar-track)] [&_[data-slot=progress-indicator]]:bg-[var(--bar-fill)]"
              />
            </div>
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}

/**
 * 2. Static IP Pool Included
 * Luminous peach stage + frosted-rim SceneAppWindow showing
 * Static IP Allocation rows (/29 IPv4 Subnet, /48 IPv6 Block, Reverse DNS • BGP)
 * with monospace tags and glassmorphic Peach pill Badges.
 */
export function StaticIpPoolScene() {
  const env = PASTEL_ENVIRONMENTS.peach;
  const pillStyle = getGlassPillStyle(env);

  const rows = [
    { label: "IPv4 Subnet", value: "/29 Public", status: "6 Usable" },
    { label: "IPv6 Block", value: "/48 Routed", status: "Active" },
    { label: "Reverse DNS", value: "PTR • BGP", status: "Verified" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Static IP allocation console showing /29 IPv4 subnet, /48 IPv6 block, and Reverse DNS with BGP ready"
      env={env}
    >
      <SceneAppWindow domain="ipam.sashbroadband.com" env={env}>
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-lg border bg-white"
                style={{
                  borderColor: env.border,
                  color: env.accentDark,
                }}
              >
                <Globe aria-hidden="true" className="size-3.5" />
              </span>
              <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-[#1C1416]">
                Static IP Pool
              </span>
            </div>
            <Badge
              variant="outline"
              className="sash-glass-pill h-6 px-2.5 text-[10px] font-semibold"
              style={pillStyle}
            >
              Included
            </Badge>
          </div>

          <Separator style={{ backgroundColor: env.border }} />

          {/* Allocation Table Rows */}
          <div className="flex flex-col gap-1.5">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-2 rounded-xl border bg-white px-2.5 py-1.5"
                style={{ borderColor: env.border }}
              >
                <span
                  className="truncate text-[11px] sm:text-xs font-semibold"
                  style={{ color: env.accentDark }}
                >
                  {row.label}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className="rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums"
                    style={{
                      backgroundColor: env.tileTint,
                      borderColor: env.border,
                      color: env.accentDark,
                    }}
                  >
                    {row.value}
                  </span>
                  <Badge
                    variant="outline"
                    className="sash-glass-pill h-5.5 px-2.5 text-[9.5px] font-semibold"
                    style={pillStyle}
                  >
                    {row.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}

/**
 * 3. Proactive SLA & Fast MTTR
 * Luminous mint stage + frosted-rim SceneAppWindow showing
 * SASH 24/7 NOC metrics (99.5%+ Uptime, < 2 hrs MTTR, 0% Packet Loss),
 * flat Mint optical health bar strip, and glassmorphic Mint pill Badges.
 */
export function ProactiveSlaScene() {
  const env = PASTEL_ENVIRONMENTS.mint;
  const pillStyle = getGlassPillStyle(env);

  const metrics = [
    { value: "99.5%+", label: "Uptime" },
    { value: "< 2 hrs", label: "MTTR" },
    { value: "0%", label: "Loss" },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="SASH 24/7 NOC SLA console displaying 99.5 percent plus uptime, MTTR under 2 hours, and 0 percent packet loss"
      env={env}
    >
      <SceneAppWindow domain="noc.sashbroadband.com" env={env}>
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-lg border bg-white"
                style={{
                  borderColor: env.border,
                  color: env.accentDark,
                }}
              >
                <ShieldCheck aria-hidden="true" className="size-3.5" />
              </span>
              <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-[#1C1416]">
                SASH 24/7 NOC
              </span>
            </div>
            <Badge
              variant="outline"
              className="sash-glass-pill h-6 px-2.5 text-[10px] font-semibold"
              style={pillStyle}
            >
              SLA Active
            </Badge>
          </div>

          {/* 3 Clean Metric Tiles */}
          <div className="grid grid-cols-3 gap-2">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center justify-center rounded-xl border bg-white px-2 py-2 text-center"
                style={{ borderColor: env.border }}
              >
                <span
                  className="font-mono text-xs sm:text-sm font-extrabold leading-tight tabular-nums"
                  style={{ color: env.accentDark }}
                >
                  {m.value}
                </span>
                <span
                  className="mt-0.5 text-[10px] font-semibold"
                  style={{ color: env.accent }}
                >
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          {/* Flat Mint Telemetry Strip */}
          <div
            className="flex flex-col gap-1.5 rounded-xl border bg-white px-2.5 py-2"
            style={{ borderColor: env.border }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold"
                style={{ color: env.accentDark }}
              >
                <Activity aria-hidden="true" className="size-3 shrink-0" />
                <span className="truncate">SNMP &amp; Optical Watch</span>
              </span>
              <Badge
                variant="outline"
                className="sash-glass-pill h-5 px-2 text-[9.5px] font-semibold"
                style={pillStyle}
              >
                Live
              </Badge>
            </div>
            <div aria-hidden="true" className="flex items-center gap-1">
              {Array.from({ length: 16 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-2.5 flex-1 rounded-[2px]"
                  style={{ backgroundColor: env.accent }}
                />
              ))}
            </div>
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}

/**
 * 4. Scalable up to 1 Gbps+
 * Luminous lilac pink stage + frosted-rim SceneAppWindow showing
 * Bandwidth Scaling Console (200 Mbps -> 1 Gbps+), tier steps, flat Progress bar,
 * and glassmorphic Lilac Pink "Scale Port" Button & Badge.
 */
export function ScalableGbpsScene() {
  const env = PASTEL_ENVIRONMENTS.lilacPink;
  const pillStyle = getGlassPillStyle(env);

  const tiers = [
    { label: "10M", active: false, target: false },
    { label: "100M", active: false, target: false },
    { label: "200M", active: true, target: false },
    { label: "1G+", active: false, target: true },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Bandwidth scaling console upgrading from 200 Mbps to 1 Gbps plus with Scale Port action"
      env={env}
    >
      <SceneAppWindow domain="ports.sashbroadband.com" env={env}>
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-lg border bg-white"
                style={{
                  borderColor: env.border,
                  color: env.accentDark,
                }}
              >
                <Zap aria-hidden="true" className="size-3.5" />
              </span>
              <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-[#1C1416]">
                Scale to 1 Gbps+
              </span>
            </div>
            <Badge
              variant="outline"
              className="sash-glass-pill h-6 px-2.5 text-[10px] font-semibold"
              style={pillStyle}
            >
              10G SFP+
            </Badge>
          </div>

          {/* Current -> Target + Tier Steps */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
              <span style={{ color: env.accentDark }}>
                Current <span className="font-mono font-bold tabular-nums">200M</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 shrink-0"
                style={{ color: env.accent }}
              />
              <span style={{ color: env.accent }}>
                Target <span className="font-mono font-bold tabular-nums">1 Gbps+</span>
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {tiers.map((tier) => (
                <div
                  key={tier.label}
                  className="rounded-lg border py-1 text-center font-mono text-[10.5px] font-bold tabular-nums"
                  style={
                    tier.target
                      ? {
                          backgroundColor: env.accent,
                          borderColor: env.accent,
                          color: "#FFFFFF",
                        }
                      : tier.active
                        ? {
                            backgroundColor: env.secondaryFill,
                            borderColor: env.border,
                            color: env.accentDark,
                          }
                        : {
                            backgroundColor: "#FFFFFF",
                            borderColor: env.border,
                            color: env.accentDark,
                          }
                  }
                >
                  {tier.label}
                </div>
              ))}
            </div>

            <div
              style={
                {
                  "--scale-track": env.secondaryFill,
                  "--scale-fill": env.accent,
                } as React.CSSProperties
              }
            >
              <Progress
                value={85}
                className="gap-0 [&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-[var(--scale-track)] [&_[data-slot=progress-indicator]]:bg-[var(--scale-fill)]"
              />
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between gap-2">
            <span
              className="truncate text-[10.5px] font-semibold"
              style={{ color: env.accentDark }}
            >
              Zero Recabling • Instant CIR
            </span>
            <Button
              type="button"
              tabIndex={-1}
              variant="outline"
              size="xs"
              className="sash-glass-pill pointer-events-none h-7 min-h-0 px-3.5 text-[11px] font-semibold"
              style={pillStyle}
            >
              Scale Port
            </Button>
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}
