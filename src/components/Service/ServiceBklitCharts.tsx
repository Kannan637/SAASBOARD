"use client";

import React, { useState } from "react";
import { Gauge } from "@/components/charts/gauge";
import { BarChart } from "@/components/charts/bar-chart";
import { Bar } from "@/components/charts/bar";
import { BarXAxis } from "@/components/charts/bar-x-axis";
import { LinearGradient } from "@/components/charts/gradients";
import { RingChart } from "@/components/charts/ring-chart";
import { Ring } from "@/components/charts/ring";
import type { RingData } from "@/components/charts/ring-context";
import { AreaChart, Area } from "@/components/charts/area-chart";

/**
 * Shared light-surface CSS variable overrides so Bklit UI chart labels,
 * tracks, and text stay crisp on floating white (`bg-white`) SaaS cards.
 */
const LIGHT_SURFACE_CHART_VARS: React.CSSProperties = {
  "--chart-foreground": "#010D3B",
  "--chart-foreground-muted": "#4A4F63",
  "--chart-label": "#4A4F63",
  "--border": "rgba(1, 13, 59, 0.10)",
  "--chart-grid": "rgba(1, 13, 59, 0.08)",
  "--chart-crosshair": "rgba(1, 13, 59, 0.22)",
} as React.CSSProperties;

/**
 * 1. Broadband Card 4 ("Instant Activation & Speed Test"):
 * Bklit notched Gauge showing 948 Mbps in SASH brand-red to amber on a crisp white card.
 */
export function SpeedTestBklitGauge() {
  return (
    <div
      style={LIGHT_SURFACE_CHART_VARS}
      className="relative flex h-[96px] w-full items-center justify-center overflow-hidden"
    >
      <div className="relative flex h-[112px] w-[156px] translate-y-2.5 items-center justify-center">
        <Gauge
          value={95}
          totalNotches={30}
          spacing={30}
          notchCornerRadius={2}
          startAngle={155}
          endAngle={385}
          width={156}
          height={112}
          notchLengthPercent={85}
          useGradient
          activeGradient={["#DE0302", "#F59E0B"]}
          inactiveFill="rgba(1, 13, 59, 0.10)"
          inactiveFillOpacity={1}
          activeFillOpacity={1}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-[20px] flex flex-col items-center">
          <span className="whitespace-nowrap text-[22px] font-extrabold leading-none tracking-tight text-[#010D3B] tabular-nums">
            948{" "}
            <span className="text-[11px] font-semibold text-[#4A4F63]">
              Mbps
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

const BANDWIDTH_TIER_DATA = [
  { tier: "10M", capacity: 28 },
  { tier: "100M", capacity: 50 },
  { tier: "500M", capacity: 74 },
  { tier: "1G+", capacity: 100 },
];

/**
 * 2. Leased Line Card 4 ("Scalable up to 1 Gbps+"):
 * Bklit BarChart showing stepped bandwidth tiers (10M, 100M, 500M, 1G+)
 * with crisp indigo-to-navy vertical gradient bars on a white card.
 */
export function BandwidthLadderBklitBarChart() {
  return (
    <div style={LIGHT_SURFACE_CHART_VARS} className="w-full">
      <BarChart
        data={BANDWIDTH_TIER_DATA}
        xDataKey="tier"
        aspectRatio="auto"
        className="h-[106px] w-full [&_span]:font-mono [&_span]:text-[10px] [&_span]:font-semibold [&_span]:text-[#4A4F63] [&_span]:tabular-nums"
        margin={{ top: 8, right: 8, bottom: 28, left: 8 }}
        barGap={0.3}
        animationDuration={900}
        enterTransition={{ type: "spring", stiffness: 220, damping: 22 }}
      >
        <LinearGradient
          id="sash-gbps-bar-grad"
          from="#4F46E5"
          to="#010D3B"
          fromOpacity={0.96}
          toOpacity={1}
        />
        <Bar
          dataKey="capacity"
          fill="url(#sash-gbps-bar-grad)"
          stroke="#312E81"
          lineCap={6}
          animationType="grow"
          fadedOpacity={0.35}
        />
        <BarXAxis showAllLabels maxLabels={4} />
      </BarChart>
    </div>
  );
}

const NVR_STORAGE_RINGS: RingData[] = [
  { label: "Local NVR", value: 78, maxValue: 100, color: "#7C3AED" },
  { label: "Cloud Mirror", value: 100, maxValue: 100, color: "#059669" },
];

/**
 * 3. CCTV Card 2 ("NVR Storage & Cloud Backup"):
 * Bklit RingChart showing concentric arcs for Local NVR (78%) and Cloud Mirror (100%)
 * over subtle navy-tinted tracks on a crisp white card.
 */
export function NvrStorageBklitRingChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeRing =
    hoveredIndex !== null ? NVR_STORAGE_RINGS[hoveredIndex] : NVR_STORAGE_RINGS[0];

  return (
    <div
      style={
        {
          ...LIGHT_SURFACE_CHART_VARS,
          "--border": "rgba(1, 13, 59, 0.08)",
        } as React.CSSProperties
      }
      className="flex w-full items-center justify-between gap-3"
    >
      <div className="relative flex size-[94px] shrink-0 items-center justify-center">
        <RingChart
          data={NVR_STORAGE_RINGS}
          size={94}
          strokeWidth={8}
          ringGap={5}
          baseInnerRadius={24}
          padding={3}
          hoveredIndex={hoveredIndex}
          onHoverChange={setHoveredIndex}
          enterTransition={{ type: "spring", stiffness: 180, damping: 22 }}
        >
          <Ring index={0} showGlow={false} lineCap="round" />
          <Ring index={1} showGlow={false} lineCap="round" />
        </RingChart>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-[13px] font-extrabold leading-none text-[#010D3B] tabular-nums">
            {activeRing?.value ?? 78}%
          </span>
          <span className="mt-0.5 font-mono text-[7.5px] font-semibold uppercase tracking-wider text-[#4A4F63]">
            {hoveredIndex === 1 ? "Cloud" : "NVR"}
          </span>
        </div>
      </div>

      {/* Compact Storage Legend */}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div
          onMouseEnter={() => setHoveredIndex(0)}
          onMouseLeave={() => setHoveredIndex(null)}
          className="flex items-center justify-between gap-2 rounded-[8px] border border-[#010D3B]/10 bg-[#F8FAFC] px-2.5 py-1.5 transition-colors hover:bg-[#F1F5F9]"
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="size-2 shrink-0 rounded-full bg-[#7C3AED]" />
            <span className="truncate text-[10.5px] font-semibold text-[#010D3B]">
              Local NVR
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap font-mono text-[10.5px] font-bold text-[#010D3B] tabular-nums">
            78%
          </span>
        </div>

        <div
          onMouseEnter={() => setHoveredIndex(1)}
          onMouseLeave={() => setHoveredIndex(null)}
          className="flex items-center justify-between gap-2 rounded-[8px] border border-emerald-600/20 bg-emerald-50/70 px-2.5 py-1.5 transition-colors hover:bg-emerald-50"
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="size-2 shrink-0 rounded-full bg-[#059669]" />
            <span className="truncate text-[10.5px] font-semibold text-[#010D3B]">
              Cloud Mirror
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap font-mono text-[10.5px] font-bold text-[#059669] tabular-nums">
            100%
          </span>
        </div>
      </div>
    </div>
  );
}

const NOC_TELEMETRY_24H = [
  { date: new Date("2026-01-01T00:00:00Z"), health: 96.4 },
  { date: new Date("2026-01-01T02:00:00Z"), health: 97.2 },
  { date: new Date("2026-01-01T04:00:00Z"), health: 96.8 },
  { date: new Date("2026-01-01T06:00:00Z"), health: 98.1 },
  { date: new Date("2026-01-01T08:00:00Z"), health: 97.5 },
  { date: new Date("2026-01-01T10:00:00Z"), health: 98.9 },
  { date: new Date("2026-01-01T12:00:00Z"), health: 98.4 },
  { date: new Date("2026-01-01T14:00:00Z"), health: 99.3 },
  { date: new Date("2026-01-01T16:00:00Z"), health: 98.7 },
  { date: new Date("2026-01-01T18:00:00Z"), health: 99.5 },
  { date: new Date("2026-01-01T20:00:00Z"), health: 99.1 },
  { date: new Date("2026-01-01T22:00:00Z"), health: 99.8 },
  { date: new Date("2026-01-01T23:59:00Z"), health: 99.98 },
];

/**
 * 4. Intranet Card 4 ("Managed by Local Network Engineers"):
 * Bklit AreaChart showing the smooth 24h NOC link telemetry curve (99.98% SLA · 0.7 ms)
 * with a crisp sky-blue stroke and soft fade-to-transparent fill on white.
 */
export function NocTelemetryBklitAreaChart() {
  return (
    <div style={LIGHT_SURFACE_CHART_VARS} className="w-full">
      <AreaChart
        data={NOC_TELEMETRY_24H}
        xDataKey="date"
        aspectRatio="auto"
        style={{ height: 58 }}
        className="w-full"
        margin={{ top: 6, right: 2, bottom: 2, left: 2 }}
        animationDuration={950}
      >
        <Area
          dataKey="health"
          fill="#38BDF8"
          stroke="#0284C7"
          strokeWidth={2}
          fillOpacity={0.22}
          fadeBottom={95}
          fadeEdges={{ left: 6, right: 6 }}
          showHighlight={false}
        />
      </AreaChart>
    </div>
  );
}
