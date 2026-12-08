"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  getGlassPillStyle,
  PASTEL_ENVIRONMENTS,
  SASH_CARD_COLORS,
  ServiceSceneStage,
} from "../ServiceCardScenes";

/* ============================================================================
 * 1. MultiBranchLinksScene ("Multi-Branch Point-to-Point Links")
 * ========================================================================== */

const MULTI_BRANCH_LINKS = [
  { label: "Factory · Standby", active: false },
  { label: "Warehouse · Linked", active: true },
  { label: "Branch · Standby", active: false },
  { label: "Campus · Standby", active: false },
] as const;

export function MultiBranchLinksScene() {
  return (
    <ServiceSceneStage
      ariaLabel="Multi-branch point-to-point links connecting HQ Core orb to Factory, Warehouse Linked, Branch, and Campus nodes"
      env={PASTEL_ENVIRONMENTS.butter}
      patternType="hexagon"
      gradientAngle={140}
      glowPos="center"
    >
      <div className="flex flex-1 items-center justify-center px-3 pt-10 pb-6 sm:px-5">
        <div className="mx-auto flex w-full max-w-[352px] select-none items-center sm:max-w-[392px]">
          {/* Left Luminous HQ Core Hub Orb */}
          <div className="flex shrink-0 flex-col items-center gap-1.5">
            <div className="rounded-full bg-gradient-to-br from-amber-300/85 via-white/80 to-amber-500/75 p-[1.5px] shadow-[0_10px_26px_-6px_rgba(180,83,9,0.20)]">
              <div className="rounded-full bg-white/30 p-2 backdrop-blur-sm">
                <div
                  className="size-[60px] rounded-full sm:size-[70px]"
                  style={{
                    background:
                      "radial-gradient(circle at 74% 58%, #F59E0B 0%, #FBBF24 28%, #FDE68A 54%, #FFFFFF 82%)",
                    boxShadow:
                      "inset 0 2px 8px rgba(255,255,255,0.92), 0 6px 16px rgba(180,83,9,0.14)",
                  }}
                />
              </div>
            </div>
            <span className="text-[10px] font-bold tracking-tight text-[#78350F]/80">
              HQ Core
            </span>
          </div>

          {/* Center 1-to-4 Rounded Branching Tree Connector */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 198"
            fill="none"
            className="h-[198px] w-[54px] shrink-0 sm:w-[70px]"
          >
            {/* Horizontal trunk from HQ Core orb */}
            <path
              d="M 6 99 L 40 99"
              stroke="rgba(217, 119, 6, 0.55)"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle cx="6" cy="99" r="2.8" fill="#D97706" />

            {/* Top branch (Row 1: y = 21) */}
            <path
              d="M 40 99 L 40 33 Q 40 21 52 21 L 74 21"
              stroke="rgba(180, 83, 9, 0.30)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="74" cy="21" r="2.5" fill="rgba(180, 83, 9, 0.45)" />

            {/* Active branch (Row 2: y = 73) */}
            <path
              d="M 40 99 L 40 85 Q 40 73 52 73 L 74 73"
              stroke="rgba(217, 119, 6, 0.72)"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="74" cy="73" r="2.8" fill="#D97706" />

            {/* Third branch (Row 3: y = 125) */}
            <path
              d="M 40 99 L 40 113 Q 40 125 52 125 L 74 125"
              stroke="rgba(180, 83, 9, 0.30)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="74" cy="125" r="2.5" fill="rgba(180, 83, 9, 0.45)" />

            {/* Bottom branch (Row 4: y = 177) */}
            <path
              d="M 40 99 L 40 165 Q 40 177 52 177 L 74 177"
              stroke="rgba(180, 83, 9, 0.30)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="74" cy="177" r="2.5" fill="rgba(180, 83, 9, 0.45)" />
          </svg>

          {/* Right 4 Stacked Ceramic-White Toggle Rows */}
          <div className="flex min-w-0 flex-1 flex-col gap-[10px]">
            {MULTI_BRANCH_LINKS.map((branch) => (
              <div
                key={branch.label}
                className={`flex h-[42px] items-center gap-2.5 rounded-[14px] px-3 backdrop-blur-md transition-colors ${
                  branch.active
                    ? "border border-white/95 shadow-[0_14px_28px_-6px_rgba(180,83,9,0.20),inset_0_2px_3px_rgba(255,255,255,0.98)]"
                    : "border border-white/85 shadow-[0_8px_18px_-8px_rgba(180,83,9,0.10),inset_0_1px_2px_rgba(255,255,255,0.95)]"
                }`}
                style={{
                  background: branch.active
                    ? "linear-gradient(145deg, #FFFFFF 0%, #FFFBEB 100%)"
                    : "linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(255,251,235,0.72) 100%)",
                }}
              >
                {/* Toggle Switch */}
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-9 shrink-0 items-center rounded-full p-[3px] ${
                    branch.active
                      ? "justify-end bg-emerald-50 border border-emerald-200/80 shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)]"
                      : "justify-start bg-amber-200/50"
                  }`}
                >
                  <span
                    className={`size-3.5 rounded-full ${
                      branch.active
                        ? "bg-emerald-500 shadow-[0_1px_4px_rgba(16,185,129,0.45)]"
                        : "bg-white shadow-xs"
                    }`}
                  />
                </span>

                {/* Branch Label */}
                <span
                  className={`truncate text-[11.5px] tracking-tight sm:text-[12.5px] ${
                    branch.active
                      ? "font-bold text-[#010D3B]"
                      : "font-medium text-[#78350F]/65"
                  }`}
                >
                  {branch.label}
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
                className={`flex items-center justify-between gap-2.5 rounded-full border border-white/95 py-2 pl-2 pr-3.5 ${item.shadowClass}`}
                style={{
                  background:
                    "linear-gradient(145deg, #FFFFFF 0%, #FFF5F6 100%)",
                  boxShadow:
                    "inset 0 2px 3px rgba(255,255,255,0.98), 0 12px 28px -10px rgba(120,20,30,0.14)",
                }}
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
 * 4. ManagedByEngineersScene ("Managed by Local Network Engineers")
 * ========================================================================== */

export function ManagedByEngineersScene() {
  const skyEnv = PASTEL_ENVIRONMENTS.sky;

  return (
    <ServiceSceneStage
      ariaLabel="Managed by local network engineers showing a flush-bottom iPhone displaying a SASH Broadband fiber engineer with a compact Thiruvallur NOC 99.98 percent SLA status pill above"
      env={skyEnv}
      patternType="striped"
      gradientAngle={135}
      glowPos="top-right"
      flushBottom
    >
      <div className="relative -mx-4 -mb-5 flex flex-1 flex-col items-center justify-end self-stretch overflow-hidden px-3 pt-5 pb-0 sm:-mx-5 sm:px-5">
        {/* Compact Sky-Styled NOC Status Pill Floating Above the iPhone Screen */}
        <div
          className="sash-glass-rim relative z-30 mb-2 w-full max-w-[272px] sm:max-w-[306px]"
          style={{ borderRadius: 9999, padding: 5 }}
        >
          <div
            className="flex items-center justify-between gap-2 rounded-full border py-1.5 pl-3 pr-2"
            style={{
              background: `linear-gradient(145deg, #FFFFFF 0%, ${skyEnv.bgStart} 100%)`,
              borderColor: "rgba(255, 255, 255, 0.96)",
              boxShadow: `0 12px 26px -6px ${skyEnv.shadowTint}, inset 0 2px 3px rgba(255, 255, 255, 0.98)`,
            }}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <MapPin
                aria-hidden="true"
                className="size-3.5 shrink-0"
                style={{ color: skyEnv.accent }}
              />
              <span
                className="truncate text-[11px] font-bold tracking-tight sm:text-xs"
                style={{ color: skyEnv.accentDark }}
              >
                Thiruvallur NOC
              </span>
            </div>
            <Badge
              variant="secondary"
              className="sash-glass-pill h-auto shrink-0 px-2.5 py-0.5 font-mono text-[10px] font-bold tabular-nums"
              style={getGlassPillStyle(skyEnv)}
            >
              99.98% SLA
            </Badge>
          </div>
        </div>

        {/* Larger Flush-Bottom Obsidian iPhone (~55% Visible, Melting Smoothly Into Bottom) */}
        <div
          className="sash-glass-rim relative z-10"
          style={{
            borderTopLeftRadius: 42,
            borderTopRightRadius: 42,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            padding: "7px 7px 0 7px",
          }}
        >
          <div
            className="h-[222px] w-[248px] overflow-hidden rounded-t-[35px] p-[7px] pb-0 sm:h-[246px] sm:w-[278px]"
            style={{
              backgroundColor: SASH_CARD_COLORS.deviceDark,
              boxShadow: `0 18px 36px -8px ${skyEnv.shadowTint}, 0 6px 14px -4px rgba(1,13,59,0.16)`,
            }}
          >
            {/* Inner iPhone Screen with Local Network Engineer Photo */}
            <div className="relative size-full overflow-hidden rounded-t-[28px] bg-white">
              <Image
                src="/Service/scenes/local-network-engineer.jpg"
                alt="Local SASH Broadband network engineer inspecting fiber-optic switch rack"
                fill
                sizes="280px"
                className="object-cover object-top"
              />

              {/* iOS Status Bar + Centered Dynamic Island */}
              <div className="relative z-20 flex items-center justify-between px-4 pt-2.5 pb-1">
                <span
                  className="rounded-full bg-white/90 px-1.5 py-0.5 text-[9.5px] font-bold backdrop-blur-xs"
                  style={{ color: SASH_CARD_COLORS.deviceDark }}
                >
                  9:41
                </span>
                <div
                  className="h-3.5 w-16 rounded-full sm:w-[70px]"
                  style={{ backgroundColor: SASH_CARD_COLORS.deviceDark }}
                />
                <div
                  className="flex h-2.5 w-5 items-center rounded-[3px] border bg-white/90 p-[1px]"
                  style={{ borderColor: SASH_CARD_COLORS.deviceDark }}
                >
                  <span
                    className="size-full rounded-[1px]"
                    style={{ backgroundColor: skyEnv.accent }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Bottom White Fade Melting iPhone & Sky Stage Seamlessly Into Card Title Area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 sm:h-16"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.72) 55%, #FFFFFF 95%, #FFFFFF 100%)",
          }}
        />
      </div>
    </ServiceSceneStage>
  );
}
