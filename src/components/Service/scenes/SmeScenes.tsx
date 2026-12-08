"use client";

import React from "react";
import Image from "next/image";
import {
  Activity,
  Clock,
  Cloud,
  CreditCard,
  Globe,
  Lock,
  MapPin,
  PhoneCall,
  Router,
  ShieldCheck,
  Video,
  Wifi,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  PASTEL_ENVIRONMENTS,
  SASH_CARD_COLORS,
  SceneAppWindow,
  ServiceSceneStage,
  getGlassPillStyle,
} from "../ServiceCardScenes";

/**
 * 1. "Business Traffic Priority Routing"
 * Radial QoS Priority Routing wheel floating directly on the Luminous Peach stage,
 * highlighting P1 POS & UPI at 12 o'clock with surrounding business traffic nodes.
 */
export function TrafficPriorityScene() {
  const env = PASTEL_ENVIRONMENTS.peach;

  const leftNodes = [
    {
      tier: "P2",
      label: "Cloud ERP",
      icon: Globe,
      posClass: "left-[2px] top-[58px]",
    },
    {
      tier: "P2",
      label: "VoIP Calls",
      icon: PhoneCall,
      posClass: "left-[-8px] top-[102px]",
    },
    {
      tier: "P3",
      label: "CCTV Sync",
      icon: Video,
      posClass: "left-[2px] top-[146px]",
    },
  ] as const;

  const rightNodes = [
    {
      tier: "P2",
      label: "Cloud App",
      icon: Cloud,
      posClass: "right-[2px] top-[58px]",
    },
    {
      tier: "P2",
      label: "VPN Link",
      icon: ShieldCheck,
      posClass: "right-[-8px] top-[102px]",
    },
    {
      tier: "P3",
      label: "Office Wi-Fi",
      icon: Wifi,
      posClass: "right-[2px] top-[146px]",
    },
  ] as const;

  return (
    <ServiceSceneStage
      ariaLabel="Business Traffic Priority Routing radial QoS wheel highlighting P1 POS and UPI alongside Cloud ERP, VoIP Calls, CCTV Sync, Cloud App, VPN Link, and Office Wi-Fi"
      env={env}
      patternType="hexagon"
      gradientAngle={140}
      glowPos="center"
    >
      <div className="flex flex-1 items-center justify-center px-2 pt-8 pb-4 sm:px-4">
        <div className="relative h-[224px] w-[336px] shrink-0 select-none scale-[0.94] min-[380px]:scale-[1.02] sm:scale-[1.16]">
          {/* Center Radial Ring + Active Top Sector Wedge SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute left-1/2 top-[116px] size-[164px] -translate-x-1/2 -translate-y-1/2"
            fill="none"
          >
            {/* Outer Track Circle */}
            <circle
              cx="110"
              cy="110"
              r="76"
              fill="rgba(255, 255, 255, 0.36)"
              stroke="rgba(234, 88, 12, 0.20)"
              strokeWidth="2.5"
            />
            {/* Active Top Wedge (11 o'clock to 1 o'clock) */}
            <path
              d="M 110 110 L 72 44.2 A 76 76 0 0 1 148 44.2 Z"
              fill="rgba(234, 88, 12, 0.16)"
            />
            <path
              d="M 72 44.2 A 76 76 0 0 1 148 44.2"
              stroke={env.accent}
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Inner Center Hub Ring */}
            <circle
              cx="110"
              cy="110"
              r="26"
              fill="#FFFFFF"
              stroke={env.accent}
              strokeWidth="3.2"
            />
          </svg>

          {/* Center Core Icon inside Inner Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[116px] flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ color: env.accent }}
          >
            <Activity className="size-4.5" strokeWidth={2.4} />
          </div>

          {/* 12 o'clock Active Hero Pill ("POS & UPI · P1") + Active Icon Tile */}
          <div className="absolute left-1/2 top-[2px] z-20 flex -translate-x-1/2 flex-col items-center gap-2">
            <div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-bold text-white shadow-[0_8px_18px_-4px_rgba(234,88,12,0.45)] whitespace-nowrap"
              style={{ backgroundColor: env.accent }}
            >
              <span>POS &amp; UPI</span>
              <span className="inline-flex h-4 items-center justify-center rounded bg-white/95 px-1 font-mono text-[9px] font-extrabold text-[#EA580C]">
                P1
              </span>
            </div>

            <div
              className="flex size-9 items-center justify-center rounded-xl border-[1.8px] bg-white shadow-[0_8px_20px_-4px_rgba(234,88,12,0.28)]"
              style={{ borderColor: env.accent, color: env.accent }}
            >
              <CreditCard className="size-4.5" strokeWidth={2.2} aria-hidden="true" />
            </div>
          </div>

          {/* Left 3 Radial Nodes (Label Pill on Left + Icon Tile on Ring) */}
          {leftNodes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.label}
                className={`absolute z-10 flex items-center gap-1.5 ${node.posClass}`}
              >
                <div
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-2.5 py-1 text-[10px] font-semibold shadow-[0_4px_12px_-4px_rgba(124,45,18,0.12)] backdrop-blur-md whitespace-nowrap"
                  style={{ color: env.accentDark }}
                >
                  <span
                    className="inline-flex h-4 items-center justify-center rounded bg-[#FFF7ED] px-1 font-mono text-[8.5px] font-bold"
                    style={{ color: env.accent }}
                  >
                    {node.tier}
                  </span>
                  <span>{node.label}</span>
                </div>
                <div
                  className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-white/95 shadow-[0_8px_18px_-4px_rgba(124,45,18,0.14),inset_0_2px_2px_rgba(255,255,255,0.98)]"
                  style={{
                    background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                    color: env.accentDark,
                  }}
                >
                  <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                </div>
              </div>
            );
          })}

          {/* Right 3 Radial Nodes (Icon Tile on Ring + Label Pill on Right) */}
          {rightNodes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.label}
                className={`absolute z-10 flex items-center gap-1.5 ${node.posClass}`}
              >
                <div
                  className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-white/95 shadow-[0_8px_18px_-4px_rgba(124,45,18,0.14),inset_0_2px_2px_rgba(255,255,255,0.98)]"
                  style={{
                    background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                    color: env.accentDark,
                  }}
                >
                  <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                </div>
                <div
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-2.5 py-1 text-[10px] font-semibold shadow-[0_4px_12px_-4px_rgba(124,45,18,0.12)] backdrop-blur-md whitespace-nowrap"
                  style={{ color: env.accentDark }}
                >
                  <span>{node.label}</span>
                  <span
                    className="inline-flex h-4 items-center justify-center rounded bg-[#FFF7ED] px-1 font-mono text-[8.5px] font-bold"
                    style={{ color: env.accent }}
                  >
                    {node.tier}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Bottom 6 o'clock Compact Pill ("QoS · Auto") */}
          <div className="absolute bottom-[4px] left-1/2 z-10 -translate-x-1/2">
            <div
              className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/88 px-3 py-1 text-[10px] font-semibold shadow-[0_4px_12px_-4px_rgba(124,45,18,0.12)] backdrop-blur-md whitespace-nowrap"
              style={{ color: env.accentDark }}
            >
              <span>QoS</span>
              <span style={{ color: env.accent }}>•••</span>
            </div>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 2. "Unlimited Price Lock Protection"
 * Luminous Sky ServiceSceneStage with concentric background ripples mathematically
 * centered on a larger frosted-glass price circle showing bold ₹1,499/mo+ Price Lock.
 */
const PRICE_LOCK_RIPPLES = [
  { size: 204, opacity: 0.72, fill: "rgba(255, 255, 255, 0.34)", border: "rgba(2, 132, 199, 0.22)" },
  { size: 268, opacity: 0.56, fill: "rgba(255, 255, 255, 0.22)", border: "rgba(2, 132, 199, 0.16)" },
  { size: 332, opacity: 0.42, fill: "rgba(255, 255, 255, 0.14)", border: "rgba(2, 132, 199, 0.12)" },
  { size: 396, opacity: 0.28, fill: "rgba(255, 255, 255, 0.08)", border: "rgba(2, 132, 199, 0.09)" },
  { size: 460, opacity: 0.16, fill: "rgba(255, 255, 255, 0.04)", border: "rgba(2, 132, 199, 0.06)" },
] as const;

export function PriceLockProtectionScene() {
  const env = PASTEL_ENVIRONMENTS.sky;
  const pillStyle = getGlassPillStyle(env);

  return (
    <ServiceSceneStage
      ariaLabel="Unlimited Price Lock Protection showing a centered circle with ₹1,499 per month fixed tariff over concentric sky ripples"
      env={env}
      patternType="dot"
      gradientAngle={155}
      glowPos="center"
    >
      <div className="relative -mx-4 -mt-12 -mb-5 flex min-h-[290px] w-[calc(100%+2rem)] flex-1 self-stretch items-center justify-center overflow-hidden px-4 pt-10 pb-8 sm:-mx-5 sm:min-h-[330px] sm:w-[calc(100%+2.5rem)] sm:px-5">
        {/* Smooth Bottom White Fade Melting Ripples Seamlessly Into Card Title Area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 sm:h-24"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.88) 56%, #FFFFFF 90%, #FFFFFF 100%)",
          }}
        />

        {/* Shared Center Anchor: Ripples + Ambient Glow + Price Circle Locked Concentrically */}
        <div className="relative flex items-center justify-center select-none">
          {/* Soft Center Ambient Sky Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(56, 189, 248, 0.30) 0%, rgba(125, 211, 252, 0.16) 46%, rgba(255, 255, 255, 0) 74%)",
            }}
          />

          {/* Concentric Background Ripple Rings Centered Exactly on the Circle */}
          {PRICE_LOCK_RIPPLES.map((ring, idx) => (
            <span
              key={ring.size}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border animate-pulse motion-reduce:animate-none"
              style={{
                width: ring.size,
                height: ring.size,
                backgroundColor: ring.fill,
                borderColor: ring.border,
                opacity: ring.opacity,
                animationDuration: `${4.2 + idx * 0.7}s`,
                animationDelay: `${idx * 0.35}s`,
              }}
            />
          ))}

          {/* Larger Centered Frosted-Glass Price Circle */}
          <div className="relative z-20">
            <div
              className="sash-glass-rim rounded-full"
              style={{ borderRadius: 9999, padding: 9 }}
            >
              <div
                className="flex size-[156px] flex-col items-center justify-center rounded-full border text-center sm:size-[176px]"
                style={{
                  background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
                  borderColor: "rgba(255, 255, 255, 0.96)",
                  boxShadow: `0 22px 46px -10px ${env.shadowTint}, inset 0 2px 4px rgba(255,255,255,0.98)`,
                }}
              >
                <Badge
                  variant="outline"
                  className="sash-glass-pill mb-2 h-auto gap-1 px-2.5 py-0.5 text-[9.5px] font-bold sm:text-[10px]"
                  style={pillStyle}
                >
                  <Lock className="size-3 shrink-0" strokeWidth={2.4} />
                  <span>Price Lock</span>
                </Badge>

                <p
                  className="text-[30px] font-black leading-none tracking-tight tabular-nums sm:text-[34px]"
                  style={{ color: env.accentDark }}
                >
                  ₹1,499
                </p>

                <p
                  className="mt-1.5 text-[11px] font-bold leading-none sm:text-xs"
                  style={{ color: env.accent }}
                >
                  /mo+ · Fixed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 3. "24/7 Commercial Field Dispatch"
 * Flush-bottom obsidian #1C1416 iPhone frame inside Luminous Butter ServiceSceneStage
 * displaying satellite map `/Service/scenes/tiruvallur-satellite-map.jpg` with dispatch pin
 * and floating #F5F6FA bottom dispatch sheet with sash-glass-pill CTA & SLA badge.
 */
export function CommercialDispatchScene() {
  const env = PASTEL_ENVIRONMENTS.butter;
  const pillStyle = getGlassPillStyle(env);

  return (
    <ServiceSceneStage
      ariaLabel="24/7 Commercial Field Dispatch Tiruvallur satellite map in iPhone frame"
      env={env}
      patternType="grid"
      gradientAngle={130}
      glowPos="bottom-left"
      flushBottom
    >
      <div className="relative mt-auto mx-auto w-full max-w-[360px] sm:max-w-[400px] h-[220px] sm:h-[245px] flex items-end justify-center pt-1">
        {/* Flush-Bottom Obsidian #1C1416 iPhone Frame with Rounded Frosted Glass Halo */}
        <div
          className="sash-glass-rim relative z-10 h-full"
          style={{
            borderTopLeftRadius: 38,
            borderTopRightRadius: 38,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            padding: "6px 6px 0 6px",
          }}
        >
          <div
            className="relative w-[225px] sm:w-[255px] h-full rounded-t-[32px] p-[6px] pb-0 flex flex-col"
            style={{
              backgroundColor: SASH_CARD_COLORS.deviceDark,
              boxShadow: `0 20px 40px -8px ${env.shadowTint}, 0 8px 18px -4px rgba(1, 13, 59, 0.18)`,
            }}
          >
          {/* Inner Screen Bezel */}
          <div
            className="relative flex-1 w-full rounded-t-[26px] overflow-hidden flex flex-col"
            style={{ backgroundColor: SASH_CARD_COLORS.white }}
          >
            {/* Realistic iPhone Status Bar & Centered Dynamic Island */}
            <div
              className="relative z-20 flex items-center justify-between px-4 pt-2 pb-1.5 shrink-0"
              style={{ backgroundColor: SASH_CARD_COLORS.white }}
            >
              <span
                className="text-[9.5px] font-bold leading-none tracking-tight"
                style={{ color: SASH_CARD_COLORS.deviceDark }}
              >
                9:41
              </span>
              <div
                className="w-[54px] h-[14px] rounded-full flex items-center justify-end pr-1.5"
                style={{ backgroundColor: SASH_CARD_COLORS.deviceDark }}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: SASH_CARD_COLORS.navy80 }}
                />
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 30 12"
                className="w-7 h-3 shrink-0"
                fill="none"
              >
                <rect x="1" y="7" width="2" height="4" rx="0.6" fill={SASH_CARD_COLORS.deviceDark} />
                <rect x="4.5" y="5" width="2" height="6" rx="0.6" fill={SASH_CARD_COLORS.deviceDark} />
                <rect x="8" y="2.5" width="2" height="8.5" rx="0.6" fill={SASH_CARD_COLORS.deviceDark} />
                <rect
                  x="13.5"
                  y="2.5"
                  width="13"
                  height="7.5"
                  rx="2"
                  stroke={SASH_CARD_COLORS.deviceDark}
                  strokeWidth="1.2"
                />
                <rect x="15.2" y="4.2" width="9.2" height="4.1" rx="0.8" fill={SASH_CARD_COLORS.deviceDark} />
                <rect x="27.3" y="4.8" width="1.6" height="3" rx="0.6" fill={SASH_CARD_COLORS.deviceDark} />
              </svg>
            </div>

            {/* Real Tiruvallur Satellite Map */}
            <div className="relative flex-1 w-full overflow-hidden">
              <Image
                src="/Service/scenes/tiruvallur-satellite-map.jpg"
                alt="Tiruvallur commercial dispatch satellite map"
                fill
                sizes="260px"
                className="object-cover"
              />

              {/* Crisp Dispatch Pin & Route Marker Overlay (visible above bottom sheet) */}
              <div
                aria-hidden="true"
                className="absolute top-[22%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
              >
                <div
                  className="size-8 rounded-full flex items-center justify-center border-2"
                  style={{
                    backgroundColor: env.accent,
                    borderColor: SASH_CARD_COLORS.white,
                    boxShadow: `0 6px 16px ${env.shadowTint}`,
                  }}
                >
                  <MapPin
                    className="size-4"
                    style={{ color: SASH_CARD_COLORS.white }}
                    strokeWidth={2.4}
                  />
                </div>
                <span
                  className="mt-1 rounded-full px-2 py-0.5 text-[9px] font-bold border"
                  style={{
                    backgroundColor: SASH_CARD_COLORS.white,
                    borderColor: env.border,
                    color: env.accentDark,
                    boxShadow: env.chipShadow,
                  }}
                >
                  Tiruvallur NOC
                </span>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Floating Ceramic-White Bottom Dispatch Sheet with Glass Rim */}
        <div
          className="sash-glass-rim absolute left-1/2 -translate-x-1/2 bottom-2.5 w-[268px] sm:w-[302px] z-30"
          style={{ borderRadius: 22, padding: 6 }}
        >
          <div
            className="w-full rounded-[16px] p-3 border space-y-2"
            style={{
              background: `linear-gradient(145deg, #FFFFFF 0%, ${env.bgStart} 100%)`,
              borderColor: "rgba(255, 255, 255, 0.95)",
              boxShadow: `0 14px 32px -8px ${env.shadowTint}, inset 0 2px 3px rgba(255, 255, 255, 0.98)`,
            }}
          >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p
                className="text-xs sm:text-[13.5px] font-bold leading-tight truncate"
                style={{ color: SASH_CARD_COLORS.ink }}
              >
                Commercial Field NOC
              </p>
              <p
                className="text-[10px] sm:text-[11px] mt-0.5 leading-tight font-medium truncate"
                style={{ color: env.accentDark }}
              >
                ETA &lt; 4 hrs &bull; Engineer Assigned
              </p>
            </div>
            <Badge
              variant="outline"
              className="sash-glass-pill h-auto px-2 py-0.5 text-[9.5px] sm:text-[10px] font-bold gap-1 shrink-0"
              style={pillStyle}
            >
              <Clock className="size-3 shrink-0" strokeWidth={2.4} />
              <span>&lt; 4 hr SLA</span>
            </Badge>
          </div>

          <Button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            variant="secondary"
            size="sm"
            className="sash-glass-pill pointer-events-none w-full h-8 sm:h-9 min-h-0 text-[11px] sm:text-xs font-semibold"
            style={pillStyle}
          >
            Track Dispatch
          </Button>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 4. "Static IP & NVR Port Forwarding"
 * Airy Gateway & Port-Forwarding Rules UI inside Luminous Lavender ServiceSceneStage & frosted SceneAppWindow.
 */
export function StaticIpNvrForwardingScene() {
  const env = PASTEL_ENVIRONMENTS.lavender;
  const pillStyle = getGlassPillStyle(env);

  const rules = [
    { name: "Static IP", detail: "Public IPv4", icon: Globe },
    { name: "HTTPS :443", detail: "SSL Portal", icon: Lock },
    { name: "NVR :8000", detail: "CCTV Feed", icon: Video },
    { name: "VPN :51820", detail: "Branch Tunnel", icon: ShieldCheck },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Static IP and NVR Port Forwarding gateway rules console"
      env={env}
      patternType="striped"
      gradientAngle={145}
      glowPos="top-right"
    >
      <SceneAppWindow domain="gateway.sashbroadband.com" env={env}>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Router
                className="size-4 shrink-0"
                style={{ color: env.accent }}
                strokeWidth={2.3}
              />
              <span
                className="text-sm sm:text-base font-bold tracking-tight truncate"
                style={{ color: SASH_CARD_COLORS.ink }}
              >
                Port-Forwarding Rules
              </span>
            </div>
            <Badge
              variant="outline"
              className="sash-glass-pill h-auto px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold shrink-0"
              style={pillStyle}
            >
              4 Active
            </Badge>
          </div>

          <Separator style={{ backgroundColor: env.border }} />

          <div className="grid grid-cols-2 gap-2">
            {rules.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.name}
                  className="rounded-xl p-2 sm:p-2.5 border flex flex-col justify-between gap-1.5"
                  style={{
                    backgroundColor: SASH_CARD_COLORS.white,
                    borderColor: env.border,
                  }}
                >
                  <div className="flex items-center justify-between gap-1">
                    <Icon
                      className="size-3.5 shrink-0"
                      style={{ color: env.accent }}
                      strokeWidth={2.2}
                    />
                    <Badge
                      variant="outline"
                      className="sash-glass-pill h-auto px-2 py-0.5 text-[9.5px] font-semibold"
                      style={pillStyle}
                    >
                      Active
                    </Badge>
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-[11px] sm:text-xs font-mono font-bold leading-tight truncate"
                      style={{ color: env.accentDark }}
                    >
                      {rule.name}
                    </p>
                    <p
                      className="text-[10px] font-medium leading-tight mt-0.5 truncate"
                      style={{ color: env.accent }}
                    >
                      {rule.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}
