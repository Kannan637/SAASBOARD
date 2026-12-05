"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  getGlassPillStyle,
  PASTEL_ENVIRONMENTS,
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
 * 2. IsolatedVlanSecurityScene ("Isolated VLAN & Security")
 * ========================================================================== */

export function IsolatedVlanSecurityScene() {
  const lavenderEnv = PASTEL_ENVIRONMENTS.lavender;

  return (
    <ServiceSceneStage
      ariaLabel="Isolated VLAN and security visual featuring a luminous 3D hexagon security vault floating over a soft lavender honeycomb background"
      env={lavenderEnv}
      patternType="dot"
      gradientAngle={150}
      glowPos="center"
    >
      <div className="relative -mx-4 -mt-12 -mb-5 flex min-h-[290px] w-[calc(100%+2rem)] flex-1 self-stretch items-center justify-center overflow-hidden px-4 pt-12 pb-8 sm:-mx-5 sm:min-h-[330px] sm:w-[calc(100%+2.5rem)] sm:px-5">
        {/* Soft Center Ambient Lavender Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] size-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:size-[260px]"
          style={{
            background:
              "radial-gradient(circle, rgba(167, 139, 250, 0.34) 0%, rgba(196, 181, 253, 0.18) 45%, rgba(255, 255, 255, 0) 70%)",
          }}
        />

        {/* Medium-Size Light Honeycomb Background (Blends Gently Into Lavender & White) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
          style={{
            maskImage:
              "radial-gradient(ellipse 72% 54% at 50% 44%, rgba(0,0,0,0.92) 18%, rgba(0,0,0,0.28) 56%, transparent 88%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 72% 54% at 50% 44%, rgba(0,0,0,0.92) 18%, rgba(0,0,0,0.28) 56%, transparent 88%)",
          }}
        >
          <defs>
            <pattern
              id="vlan-honeycomb-medium"
              width="48"
              height="84"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M24 0 L48 14 L48 42 L24 56 L0 42 L0 14 Z"
                fill="rgba(255, 255, 255, 0.16)"
                stroke="rgba(124, 58, 237, 0.16)"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M24 56 L24 84"
                fill="none"
                stroke="rgba(124, 58, 237, 0.16)"
                strokeWidth="1.1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#vlan-honeycomb-medium)" />
        </svg>

        {/* Smooth Bottom White Fade Melting Media Seamlessly Into Card Title Area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 sm:h-28"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.88) 52%, #FFFFFF 86%, #FFFFFF 100%)",
          }}
        />

        {/* Center 3D Hexagon Security Box */}
        <div className="relative z-20 flex flex-col items-center justify-center select-none">
          {/* Diffused Floating Ground Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 h-7 w-36 rounded-full blur-xl sm:w-40"
            style={{ background: "rgba(109, 40, 217, 0.24)" }}
          />

          <div className="relative flex size-[228px] items-center justify-center sm:size-[254px]">
            <svg
              viewBox="0 0 220 220"
              className="size-full drop-shadow-[0_18px_28px_rgba(91,33,182,0.18)]"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                {/* 3D Isometric Cube Faces (Perfect Hexagon Silhouette) */}
                <linearGradient
                  id="vlan-hex-top"
                  x1="110"
                  y1="44"
                  x2="110"
                  y2="108"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EFE8FD" />
                </linearGradient>
                <linearGradient
                  id="vlan-hex-left"
                  x1="54"
                  y1="76"
                  x2="110"
                  y2="172"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#E4D9FB" />
                  <stop offset="100%" stopColor="#C8B4F5" />
                </linearGradient>
                <linearGradient
                  id="vlan-hex-right"
                  x1="166"
                  y1="76"
                  x2="110"
                  y2="172"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#C2ACF4" />
                  <stop offset="100%" stopColor="#9A7CE8" />
                </linearGradient>
                <linearGradient
                  id="vlan-hex-rim"
                  x1="110"
                  y1="26"
                  x2="110"
                  y2="190"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="rgba(255,255,255,0.68)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.18)" />
                </linearGradient>
              </defs>

              {/* Outer Frosted Glass Hexagon Rim */}
              <polygon
                points="110,26 181,67 181,149 110,190 39,149 39,67"
                fill="rgba(255, 255, 255, 0.26)"
                stroke="url(#vlan-hex-rim)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Top Isometric Face */}
              <polygon
                points="110,44 165.4,76 110,108 54.6,76"
                fill="url(#vlan-hex-top)"
                stroke="rgba(255, 255, 255, 0.9)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />

              {/* Left Isometric Face */}
              <polygon
                points="54.6,76 110,108 110,172 54.6,140"
                fill="url(#vlan-hex-left)"
                stroke="rgba(255, 255, 255, 0.65)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />

              {/* Right Isometric Face */}
              <polygon
                points="110,108 165.4,76 165.4,140 110,172"
                fill="url(#vlan-hex-right)"
                stroke="rgba(255, 255, 255, 0.55)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />

              {/* Specular Inner Bevel Highlight Along 3D Ridges */}
              <path
                d="M54.6 76 L110 108 L165.4 76 M110 108 L110 172"
                stroke="rgba(255, 255, 255, 0.85)"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Center Security Shield Medallion */}
            <div
              className="absolute flex size-12 items-center justify-center rounded-2xl border border-white/80 bg-white/85 shadow-[0_8px_20px_rgba(91,33,182,0.18)] backdrop-blur-md sm:size-[52px]"
              style={{ color: lavenderEnv.accentDark }}
            >
              <ShieldCheck aria-hidden="true" className="size-6" />
            </div>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/* ============================================================================
 * 3. LocalFileVoiceSharingScene ("High-Speed Local File & Voice Sharing")
 * ========================================================================== */

const LOCAL_TRANSFER_ITEMS = [
  {
    name: "Q4_CAD_Archive.pdf",
    meta: "3 GB · Document",
    status: "Done",
    alignClass: "w-[96%] sm:w-[90%] self-end",
    shadowClass:
      "shadow-[0_10px_28px_-10px_rgba(120,20,30,0.12),0_1px_3px_rgba(120,20,30,0.05)]",
  },
  {
    name: "VoIP_Call_Log.wav",
    meta: "100 MB · Audio",
    status: "Done",
    alignClass: "w-[96%] sm:w-[92%] self-start",
    shadowClass:
      "shadow-[0_16px_36px_-12px_rgba(120,20,30,0.18),0_2px_6px_rgba(120,20,30,0.06)]",
  },
  {
    name: "Site_Briefing.mp4",
    meta: "500 MB · Video",
    status: "Done",
    alignClass: "w-[94%] sm:w-[88%] self-end",
    shadowClass:
      "shadow-[0_10px_28px_-10px_rgba(120,20,30,0.12),0_1px_3px_rgba(120,20,30,0.05)]",
  },
] as const;

function RoundedCursorTag({
  name,
  cursorFill,
  className,
}: {
  name: string;
  cursorFill: string;
  className: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex items-start ${className}`}
    >
      {/* Slightly larger rounded-edge pointer cursor */}
      <svg
        viewBox="0 0 32 32"
        className="size-7 shrink-0 drop-shadow-[0_4px_10px_rgba(120,20,30,0.22)]"
        fill="none"
      >
        <path
          d="M6.4 5.2C5.5 4.8 4.6 5.6 4.9 6.6L10.3 25.1C10.6 26.2 12.1 26.4 12.7 25.4L16.3 19.3C16.6 18.8 17.1 18.5 17.7 18.4L24.8 17.4C25.9 17.2 26.3 15.8 25.4 15.1L6.4 5.2Z"
          fill={cursorFill}
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>

      {/* Name badge matched to the Blush pastel background */}
      <span
        className="sash-glass-pill -ml-1.5 mt-4 inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold leading-tight tracking-tight whitespace-nowrap"
        style={getGlassPillStyle(PASTEL_ENVIRONMENTS.blush)}
      >
        {name}
      </span>
    </div>
  );
}

export function LocalFileVoiceSharingScene() {
  return (
    <ServiceSceneStage
      ariaLabel="High-speed local file and voice sharing showing three 100 percent completed local transfers: Q4_CAD_Archive.pdf 3 GB document, VoIP_Call_Log.wav 100 MB audio, and Site_Briefing.mp4 500 MB video"
      env={PASTEL_ENVIRONMENTS.blush}
      patternType="grid"
      gradientAngle={140}
      glowPos="bottom-left"
    >
      <div className="flex flex-1 items-center justify-center px-3 pt-12 pb-8 sm:px-5">
        <div className="relative mx-auto flex w-full max-w-[368px] select-none flex-col gap-2.5">
          {/* Two organic rounded cursors positioned near the transfer pills */}
          <RoundedCursorTag
            name="Karthik"
            cursorFill="#E11D48"
            className="-top-5 left-2 sm:-top-4 sm:-left-5"
          />
          <RoundedCursorTag
            name="Priya"
            cursorFill="#FB7185"
            className="-bottom-5 right-2 sm:-bottom-4 sm:-right-5"
          />

          {LOCAL_TRANSFER_ITEMS.map((item) => (
            <div
              key={item.name}
              className={`sash-glass-rim ${item.alignClass}`}
              style={{ borderRadius: 9999, padding: 6 }}
            >
              <div
                className={`flex items-center justify-between gap-2.5 rounded-full border border-black/[0.06] bg-white py-2 pl-2 pr-3.5 ${item.shadowClass}`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {/* 100% Completed Circular Ring */}
                  <div className="relative flex size-[42px] shrink-0 items-center justify-center">
                    <svg
                      viewBox="0 0 44 44"
                      className="size-full -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="22"
                        cy="22"
                        r="18"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="3.2"
                      />
                      <circle
                        cx="22"
                        cy="22"
                        r="18"
                        fill="none"
                        stroke="#22C55E"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeDasharray="113.1"
                        strokeDashoffset="0"
                      />
                    </svg>
                    <span className="absolute text-[10px] font-bold tracking-tight text-[#010D3B] tabular-nums">
                      100%
                    </span>
                  </div>

                  {/* File Name & Size */}
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-bold leading-tight tracking-tight text-[#010D3B]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-medium leading-tight text-[#64748B] tabular-nums">
                      {item.meta}
                    </p>
                  </div>
                </div>

                {/* Completed Status Pill */}
                <Badge
                  variant="secondary"
                  className="shrink-0 rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-600 shadow-none hover:bg-emerald-50"
                >
                  {item.status}
                </Badge>
              </div>
            </div>
          ))}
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
