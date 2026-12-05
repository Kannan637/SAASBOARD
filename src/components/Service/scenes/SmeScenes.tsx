"use client";

import React from "react";
import Image from "next/image";
import {
  Activity,
  CheckCircle2,
  Clock,
  Globe,
  Lock,
  MapPin,
  Router,
  ShieldCheck,
  Video,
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
 * 1. "Business Traffic Priority Routing"
 * Airy SaaS QoS Priority Queue UI inside Luminous Peach ServiceSceneStage & frosted SceneAppWindow.
 */
export function TrafficPriorityScene() {
  const env = PASTEL_ENVIRONMENTS.peach;
  const pillStyle = getGlassPillStyle(env);

  const queues = [
    { tier: "P1", label: "POS & UPI", metric: "98%", value: 98 },
    { tier: "P2", label: "Cloud ERP & VoIP", metric: "86%", value: 86 },
    { tier: "P3", label: "Office Wi-Fi", metric: "54%", value: 54 },
  ];

  return (
    <ServiceSceneStage
      ariaLabel="Business Traffic Priority Routing QoS priority queues"
      env={env}
      patternType="hexagon"
      gradientAngle={140}
      glowPos="center"
    >
      <SceneAppWindow domain="qos.sashbroadband.com" env={env}>
        <div className="space-y-2.5 sm:space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Activity
                className="size-4 shrink-0"
                style={{ color: env.accent }}
                strokeWidth={2.3}
              />
              <span
                className="text-sm sm:text-base font-bold tracking-tight truncate"
                style={{ color: SASH_CARD_COLORS.ink }}
              >
                QoS Priority Routing
              </span>
            </div>
            <Badge
              variant="outline"
              className="sash-glass-pill h-auto px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold shrink-0"
              style={pillStyle}
            >
              P1 Active
            </Badge>
          </div>

          <Separator style={{ backgroundColor: env.border }} />

          <div className="space-y-2.5">
            {queues.map((q) => (
              <div key={q.tier} className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Badge
                      variant="outline"
                      className="sash-glass-pill h-auto px-2 py-0.5 text-[10px] font-bold shrink-0"
                      style={pillStyle}
                    >
                      {q.tier}
                    </Badge>
                    <span
                      className="text-xs sm:text-[13px] font-semibold truncate"
                      style={{ color: env.accentDark }}
                    >
                      {q.label}
                    </span>
                  </div>
                  <span
                    className="text-[11px] sm:text-xs font-mono font-bold tabular-nums shrink-0"
                    style={{ color: env.accent }}
                  >
                    {q.metric}
                  </span>
                </div>
                <Progress
                  value={q.value}
                  className="gap-0 [&_[data-slot=progress-track]]:h-2"
                  style={
                    {
                      "--primary": env.accent,
                      "--muted": env.secondaryFill,
                    } as React.CSSProperties
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </SceneAppWindow>
    </ServiceSceneStage>
  );
}

/**
 * 2. "Unlimited Price Lock Protection"
 * Airy editorial Commercial Tariff Guarantee UI inside Luminous Sky ServiceSceneStage & frosted SceneAppWindow.
 */
export function PriceLockProtectionScene() {
  const env = PASTEL_ENVIRONMENTS.sky;
  const pillStyle = getGlassPillStyle(env);

  return (
    <ServiceSceneStage
      ariaLabel="Unlimited Price Lock Protection commercial tariff guarantee"
      env={env}
      patternType="dot"
      gradientAngle={155}
      glowPos="top-right"
    >
      <SceneAppWindow domain="billing.sashbroadband.com" env={env}>
        <div className="space-y-2.5 sm:space-y-3">
          {/* Top Glass Pill Status Chips */}
          <div className="flex items-center justify-between gap-2">
            <Badge
              variant="outline"
              className="sash-glass-pill h-auto px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold gap-1"
              style={pillStyle}
            >
              <Lock className="size-3 shrink-0" strokeWidth={2.3} />
              <span>Price Locked</span>
            </Badge>
            <Badge
              variant="outline"
              className="sash-glass-pill h-auto px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold"
              style={pillStyle}
            >
              GST Billing
            </Badge>
          </div>

          {/* Bold Editorial Tariff Callout */}
          <div className="space-y-1.5">
            <p
              className="text-sm sm:text-base font-bold tracking-tight leading-tight"
              style={{ color: SASH_CARD_COLORS.ink }}
            >
              Fixed Monthly Tariff
            </p>
            <div className="flex items-center flex-wrap gap-2">
              <div
                className="relative inline-flex items-baseline gap-1 px-2.5 py-1 border-[1.5px]"
                style={{
                  borderColor: env.accent,
                  backgroundColor: SASH_CARD_COLORS.white,
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -left-1 size-2 border bg-white"
                  style={{ borderColor: env.accent }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 size-2 border bg-white"
                  style={{ borderColor: env.accent }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -left-1 size-2 border bg-white"
                  style={{ borderColor: env.accent }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 size-2 border bg-white"
                  style={{ borderColor: env.accent }}
                />
                <span
                  className="text-lg sm:text-xl font-extrabold tracking-tight tabular-nums"
                  style={{ color: env.accentDark }}
                >
                  ₹1,499
                </span>
                <span
                  className="text-[11px] font-semibold"
                  style={{ color: env.accent }}
                >
                  /mo+
                </span>
              </div>

              <Badge
                variant="outline"
                className="sash-glass-pill h-auto px-2.5 py-1 text-[10.5px] font-semibold"
                style={pillStyle}
              >
                Zero FUP
              </Badge>
            </div>
          </div>

          <Separator style={{ backgroundColor: env.border }} />

          <div className="flex items-center gap-3 text-[11px] sm:text-xs font-medium">
            <span className="inline-flex items-center gap-1" style={{ color: env.accentDark }}>
              <CheckCircle2 className="size-3.5 shrink-0" style={{ color: env.accent }} />
              <span>Unlimited Data</span>
            </span>
            <span className="inline-flex items-center gap-1" style={{ color: env.accentDark }}>
              <CheckCircle2 className="size-3.5 shrink-0" style={{ color: env.accent }} />
              <span>No Speed Caps</span>
            </span>
          </div>
        </div>
      </SceneAppWindow>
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
        {/* Flush-Bottom Obsidian #1C1416 iPhone Frame */}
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

        {/* Floating #F5F6FA Bottom Dispatch Sheet */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-2.5 w-[256px] sm:w-[290px] rounded-[16px] p-3 z-30 border space-y-2"
          style={{
            backgroundColor: "#F5F6FA",
            borderColor: env.border,
            boxShadow: `0 8px 24px ${env.shadowTint}`,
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
