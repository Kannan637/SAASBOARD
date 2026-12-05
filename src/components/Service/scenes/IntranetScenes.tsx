"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  HardDrive,
  Lock,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  getGlassPillStyle,
  PASTEL_ENVIRONMENTS,
  SceneAppWindow,
  ServiceSceneStage,
} from "../ServiceCardScenes";

const NocTelemetryBklitAreaChart = dynamic(
  () =>
    import("../ServiceBklitCharts").then((mod) => ({
      default: mod.NocTelemetryBklitAreaChart,
    })),
  {
    ssr: false,
    loading: () => <div className="h-[58px] w-full" aria-hidden="true" />,
  }
);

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

const FLOATING_CARD =
  "w-full max-w-[332px] rounded-2xl border border-black/[0.08] bg-white p-3.5 sm:p-4 shadow-[0_10px_28px_-10px_rgba(1,13,59,0.12),0_1px_2px_rgba(1,13,59,0.05)] select-none";

/* ============================================================================
 * 1. MultiBranchLinksScene ("Multi-Branch Point-to-Point Links" — Restored HEAD)
 * ========================================================================== */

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
      <div className="flex flex-1 items-center justify-center px-4 pt-12 pb-8 sm:px-5">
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

          {/* Fixed-Proportion Hub-and-Spoke Topology Canvas */}
          <div className="relative h-[156px] w-full overflow-hidden rounded-xl border border-black/[0.06] bg-neutral-50">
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

            {/* HQ Core Center Node */}
            <div className="absolute left-1/2 top-[16px] z-10 inline-flex h-[30px] -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#010D3B]/15 bg-[#010D3B] px-3 text-[11.5px] font-semibold text-white shadow-xs">
              <ShieldCheck
                aria-hidden="true"
                className="size-3.5 shrink-0 text-sky-300"
              />
              <span>HQ Core</span>
            </div>

            {/* Endpoint Anchor Dots */}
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
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * 2. IsolatedVlanSecurityScene ("Isolated VLAN & Security" — Untouched)
 * ========================================================================== */

const VLAN_SEGMENTS = [
  { id: "VLAN 10", name: "Finance" },
  { id: "VLAN 20", name: "Operations" },
  { id: "VLAN 30", name: "CCTV" },
];

export function IsolatedVlanSecurityScene() {
  const lavenderEnv = PASTEL_ENVIRONMENTS.lavender;

  return (
    <ServiceSceneStage
      ariaLabel="L2 and L3 VLAN Segmentation table showing isolated VLAN 10 Finance, VLAN 20 Operations, and VLAN 30 CCTV on Private Optical Core"
      env={lavenderEnv}
      patternType="dot"
      gradientAngle={150}
      glowPos="top-right"
    >
      <SceneAppWindow domain="vlan.sashbroadband.com" env={lavenderEnv}>
        <div className="flex flex-col gap-2">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <div
                className="flex size-7 shrink-0 items-center justify-center rounded-lg border"
                style={{
                  backgroundColor: lavenderEnv.secondaryFill,
                  borderColor: lavenderEnv.border,
                  color: lavenderEnv.accentDark,
                }}
              >
                <ShieldCheck aria-hidden="true" className="size-4" />
              </div>
              <span className="truncate text-xs font-bold tracking-tight text-[#1C1416] sm:text-sm">
                L2/L3 VLAN Segmentation
              </span>
            </div>
            <Badge
              variant="outline"
              className="sash-glass-pill h-auto shrink-0 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold opacity-100"
              style={getGlassPillStyle(lavenderEnv)}
            >
              802.1Q
            </Badge>
          </div>

          <Separator style={{ backgroundColor: lavenderEnv.border }} />

          {/* VLAN Rows */}
          <div className="flex flex-col gap-1.5">
            {VLAN_SEGMENTS.map((vlan) => (
              <div
                key={vlan.id}
                className="flex items-center justify-between gap-2 rounded-xl border px-3 py-1.5"
                style={{
                  backgroundColor: lavenderEnv.bgStart,
                  borderColor: lavenderEnv.border,
                }}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="shrink-0 font-mono text-[11px] font-bold tabular-nums sm:text-xs"
                    style={{ color: lavenderEnv.accentDark }}
                  >
                    {vlan.id}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[11px]"
                    style={{ color: lavenderEnv.accent }}
                  >
                    •
                  </span>
                  <span
                    className="truncate text-[11px] font-semibold sm:text-xs"
                    style={{ color: lavenderEnv.accentDark }}
                  >
                    {vlan.name}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="sash-glass-pill h-auto shrink-0 px-2.5 py-0.5 text-[10px] font-semibold opacity-100"
                  style={getGlassPillStyle(lavenderEnv)}
                >
                  Isolated
                </Badge>
              </div>
            ))}
          </div>

          {/* Private Optical Core Footer */}
          <div
            className="flex items-center justify-between gap-2 rounded-xl px-3 py-1.5"
            style={{
              backgroundColor: lavenderEnv.accentDark,
              color: "#FFFFFF",
            }}
          >
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-semibold">
              <Lock aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="truncate">Private Optical Core</span>
            </span>
            <span className="shrink-0 font-mono text-[10.5px] font-semibold tabular-nums">
              0 Public Hops
            </span>
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * 3. LocalFileVoiceSharingScene ("High-Speed Local File & Voice Sharing" — Restored HEAD)
 * ========================================================================== */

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
      <div className="flex flex-1 items-center justify-center px-4 pt-12 pb-8 sm:px-5">
        <div className="mx-auto flex w-full max-w-[332px] select-none flex-col gap-2.5">
          {/* Card 1: Shared NAS Transfer */}
          <div className="flex flex-col gap-2 rounded-2xl border border-black/[0.08] bg-white p-3.5 shadow-[0_10px_28px_-10px_rgba(1,13,59,0.12),0_1px_2px_rgba(1,13,59,0.05)]">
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
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.08] bg-white p-3.5 shadow-[0_10px_28px_-10px_rgba(1,13,59,0.12),0_1px_2px_rgba(1,13,59,0.05)]">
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
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * 4. ManagedByEngineersScene ("Managed by Local Network Engineers" — Restored HEAD)
 * ========================================================================== */

export function ManagedByEngineersScene() {
  return (
    <ServiceSceneStage
      ariaLabel="24 hour NOC link telemetry area chart showing 99.98 percent SLA, 0.7 ms latency, and Thiruvallur NOC with under 2 hour MTTR"
      env={PASTEL_ENVIRONMENTS.sky}
      patternType="striped"
      gradientAngle={135}
      glowPos="top-right"
    >
      <div className="flex flex-1 items-center justify-center px-4 pt-12 pb-8 sm:px-5">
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
              <MapPin
                aria-hidden="true"
                className="size-3.5 shrink-0 text-sky-700"
              />
              <span className="truncate">Thiruvallur NOC</span>
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-bold text-[#010D3B] tabular-nums">
              &lt; 2 hr MTTR
            </span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}
