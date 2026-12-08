"use client";

import React from "react";
import {
  Activity,
  Clock,
  Globe,
  Network,
  Route,
  Server,
  ShieldCheck,
} from "lucide-react";
import {
  PASTEL_ENVIRONMENTS,
  ServiceSceneStage,
} from "../ServiceCardScenes";

/**
 * 1. 1:1 Uncontended Bandwidth
 * Luminous Lavender stage featuring a 3D perspective tilted white analog dial
 * with a glowing Lavender-Violet swept energy arc, sparkling particles,
 * sculpted needle pointing to full 1:1 capacity, and a floating dedicated badge.
 */
const DIAL_SPARKLES = [
  { cx: 122, cy: 58, r: 1.5, op: 0.45 },
  { cx: 148, cy: 48, r: 1.8, op: 0.6 },
  { cx: 176, cy: 44, r: 2.1, op: 0.75 },
  { cx: 204, cy: 48, r: 1.6, op: 0.8 },
  { cx: 224, cy: 36, r: 2.2, op: 0.85 },
  { cx: 256, cy: 52, r: 2.0, op: 0.9 },
  { cx: 274, cy: 62, r: 1.7, op: 0.85 },
  { cx: 282, cy: 76, r: 1.4, op: 0.7 },
  { cx: 242, cy: 64, r: 1.5, op: 0.65 },
  { cx: 192, cy: 62, r: 1.3, op: 0.5 },
] as const;

export function UncontendedBandwidthScene() {
  const env = PASTEL_ENVIRONMENTS.lavender;

  return (
    <ServiceSceneStage
      ariaLabel="1:1 Uncontended Bandwidth 3D tilted analog dial with luminous violet swept energy arc and 1,000 Mbps dedicated indicator"
      env={env}
    >
      <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-2 pt-4 pb-8 sm:px-4">
        {/* 3D Perspective Tilted White Analog Dial */}
        <div className="relative -mt-3 flex w-full max-w-[372px] select-none flex-col items-center justify-center sm:max-w-[432px]">
          <svg
            viewBox="0 0 360 230"
            className="h-auto w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              {/* Soft Ground Shadow Beneath 3D Dial */}
              <radialGradient id="cir-dial-shadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(109, 40, 217, 0.20)" />
                <stop offset="65%" stopColor="rgba(139, 92, 246, 0.08)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
              </radialGradient>

              {/* 3D Extruded White Rim Side Wall */}
              <linearGradient id="cir-dial-side" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EDE9FE" />
                <stop offset="30%" stopColor="#FFFFFF" />
                <stop offset="70%" stopColor="#F5F3FF" />
                <stop offset="100%" stopColor="#DDD6FE" />
              </linearGradient>

              {/* Inner Recessed Dial Face */}
              <linearGradient id="cir-dial-face" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#F5F3FF" />
                <stop offset="55%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FAF8FF" />
              </linearGradient>

              {/* Glowing Swept Lavender-Violet Energy Trail */}
              <linearGradient id="cir-arc-trail" x1="15%" y1="75%" x2="92%" y2="30%">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0" />
                <stop offset="32%" stopColor="#A78BFA" stopOpacity="0.35" />
                <stop offset="70%" stopColor="#8B5CF6" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="1" />
              </linearGradient>

              {/* Soft Glow Filter for Swept Arc */}
              <filter id="cir-arc-glow" x="-20%" y="-30%" width="140%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Glossy Dark Violet Center Jewel */}
              <radialGradient id="cir-hub-jewel" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#6D28D9" />
                <stop offset="55%" stopColor="#3B0764" />
                <stop offset="100%" stopColor="#1E0538" />
              </radialGradient>
            </defs>

            {/* Ground Contact Shadow */}
            <ellipse cx="180" cy="182" rx="132" ry="38" fill="url(#cir-dial-shadow)" />

            {/* 3D Extruded Dial Base (Lower Side Wall) */}
            <ellipse
              cx="180"
              cy="144"
              rx="124"
              ry="70"
              fill="url(#cir-dial-side)"
              stroke="rgba(139, 92, 246, 0.16)"
              strokeWidth="1.2"
            />

            {/* Top Rim Surface */}
            <ellipse
              cx="180"
              cy="132"
              rx="124"
              ry="70"
              fill="#FFFFFF"
              stroke="rgba(255, 255, 255, 0.95)"
              strokeWidth="1.5"
            />

            {/* Inner Recessed Dial Well */}
            <ellipse
              cx="180"
              cy="133"
              rx="108"
              ry="59"
              fill="url(#cir-dial-face)"
              stroke="rgba(139, 92, 246, 0.12)"
              strokeWidth="1.2"
            />

            {/* Subtle Radial Analog Tick Marks Along Back & Right Arc */}
            <g stroke="rgba(124, 58, 237, 0.22)" strokeWidth="1.3" strokeLinecap="round">
              <line x1="112" y1="98" x2="122" y2="103" />
              <line x1="138" y1="86" x2="145" y2="93" />
              <line x1="168" y1="80" x2="170" y2="89" />
              <line x1="198" y1="81" x2="195" y2="90" />
              <line x1="226" y1="88" x2="219" y2="96" />
              <line x1="250" y1="101" x2="240" y2="107" />
              <line x1="266" y1="117" x2="255" y2="121" />
              <line x1="272" y1="135" x2="260" y2="136" />
            </g>

            {/* Glowing Swept Energy Ribbon Trailing Behind Needle */}
            <path
              d="M 76 116 C 98 66, 206 54, 272 86 L 262 96 C 204 70, 108 82, 86 122 Z"
              fill="url(#cir-arc-trail)"
              filter="url(#cir-arc-glow)"
            />

            {/* Sparkling Energy Particles Along Swept Arc */}
            {DIAL_SPARKLES.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.cx}
                cy={dot.cy}
                r={dot.r}
                fill={idx % 2 === 0 ? "#8B5CF6" : "#A78BFA"}
                opacity={dot.op}
              />
            ))}

            {/* Needle Soft Shadow on Dial Face */}
            <path
              d="M 180 138 L 268 96"
              stroke="rgba(109, 40, 217, 0.14)"
              strokeWidth="9"
              strokeLinecap="round"
            />

            {/* Sculpted White Analog Pointer Needle */}
            <path
              d="M 180 124 L 270 84"
              stroke="#FFFFFF"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <path
              d="M 180 124 L 270 84"
              stroke="rgba(139, 92, 246, 0.16)"
              strokeWidth="1"
              strokeLinecap="round"
            />

            {/* Raised 3D Center Hub Cap */}
            <ellipse
              cx="180"
              cy="130"
              rx="28"
              ry="16"
              fill="#EDE9FE"
              stroke="rgba(139, 92, 246, 0.16)"
              strokeWidth="1"
            />
            <ellipse
              cx="180"
              cy="124"
              rx="28"
              ry="16"
              fill="#FFFFFF"
              stroke="rgba(255, 255, 255, 0.95)"
              strokeWidth="1.2"
            />

            {/* Glossy Dark Violet Center Jewel */}
            <ellipse cx="180" cy="124" rx="11" ry="6.5" fill="url(#cir-hub-jewel)" />
            <ellipse cx="177" cy="122" rx="4" ry="2" fill="rgba(255,255,255,0.35)" />
          </svg>

          {/* Floating Dedicated Circular Badge Hovering Above the Swept Arc */}
          <div
            className="sash-glass-rim pointer-events-none absolute right-[20%] top-[10%] z-20 rounded-full"
            style={{ borderRadius: 9999, padding: 4 }}
          >
            <div
              className="flex size-10 items-center justify-center rounded-full border bg-white shadow-[0_8px_20px_-4px_rgba(124,58,237,0.30)] sm:size-11"
              style={{ borderColor: env.border }}
            >
              <span
                className="font-mono text-[11px] font-black tracking-tight sm:text-xs"
                style={{ color: env.accentDark }}
              >
                1:1
              </span>
            </div>
          </div>

          {/* Subtle Gradient 1,000 Mbps Pill Below the Dial */}
          <div className="mt-2 flex items-center gap-2">
            <span
              className="bg-clip-text text-[20px] font-medium leading-none tracking-tight text-transparent tabular-nums sm:text-[22px]"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #2E1065 0%, #6D28D9 55%, #8B5CF6 100%)",
              }}
            >
              1,000 Mbps
            </span>
            <span
              className="rounded-full border bg-white/80 px-2 py-0.5 font-mono text-[9.5px] font-semibold backdrop-blur-sm"
              style={{ borderColor: env.border, color: env.accent }}
            >
              Dedicated CIR
            </span>
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 2. Static IP Pool Included
 * Luminous Peach stage featuring a 3D isometric floating tile hub-and-spoke diagram
 * with dashed Peach routing paths connecting the central /29 Pool hub to
 * IPv4 /29, IPv6 /48, PTR DNS, and BGP Ready tiles.
 */
function IsometricIpTile({
  label,
  icon: Icon,
  topBg,
  borderColor,
  iconBg,
  iconColor,
  textColor,
  className,
  hub = false,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  topBg: string;
  borderColor: string;
  iconBg: string;
  iconColor: string;
  textColor: string;
  className: string;
  hub?: boolean;
}) {
  return (
    <div
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${className}`}
      style={{ perspective: "700px" }}
    >
      {/* Soft Luminous Vertical Drop-Glow Beneath Floating Tile (1:1 Dial Style) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[60%] h-11 w-18 -translate-x-1/2 rounded-b-2xl blur-lg"
        style={{
          background: hub
            ? "linear-gradient(180deg, rgba(234, 88, 12, 0.22) 0%, rgba(251, 146, 60, 0) 100%)"
            : "linear-gradient(180deg, rgba(251, 146, 60, 0.16) 0%, rgba(253, 186, 116, 0) 100%)",
        }}
      />

      {/* 3D Isometric Ceramic-White Tile Stack (Extruded Base + Satin Top Face) */}
      <div className="relative size-[78px] sm:size-[86px]">
        {/* Extruded 3D Sculpted Peach-White Base Wall */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[20px] border"
          style={{
            background:
              "linear-gradient(135deg, #FFEDD5 0%, #FFFFFF 45%, #FED7AA 100%)",
            borderColor: "rgba(234, 88, 12, 0.16)",
            transform: "translateY(10px) rotateX(55deg) rotateZ(-45deg)",
            boxShadow: hub
              ? "0 18px 34px rgba(154, 52, 18, 0.18)"
              : "0 12px 24px rgba(154, 52, 18, 0.11)",
          }}
        />

        {/* Top Satin Ceramic-White Face with Glossy Jewel Icon & Clean Label */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-[20px] border px-1.5 text-center"
          style={{
            background: topBg,
            borderColor,
            transform: "rotateX(55deg) rotateZ(-45deg)",
            boxShadow:
              "inset 0 2px 3px rgba(255, 255, 255, 0.98), inset 0 -1px 2px rgba(234, 88, 12, 0.08)",
          }}
        >
          <span
            className="flex size-7 items-center justify-center rounded-full sm:size-8"
            style={{
              background: iconBg,
              color: iconColor,
              boxShadow:
                "inset 0 1.5px 2px rgba(255, 255, 255, 0.55), 0 4px 10px rgba(234, 88, 12, 0.24)",
            }}
          >
            <Icon className="size-3.5 sm:size-4" strokeWidth={2.2} />
          </span>
          <span
            className="font-mono text-[9px] font-bold leading-none tracking-tight whitespace-nowrap sm:text-[9.5px]"
            style={{ color: textColor }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

export function StaticIpPoolScene() {
  const env = PASTEL_ENVIRONMENTS.peach;

  return (
    <ServiceSceneStage
      ariaLabel="Static IP Pool 3D isometric hub-and-spoke diagram connecting /29 Pool hub to IPv4 /29, IPv6 /48, PTR DNS, and BGP Ready tiles"
      env={env}
    >
      <div className="relative -mx-4 flex flex-1 items-center justify-center self-stretch overflow-hidden pt-8 pb-4 sm:-mx-5">
        <div className="relative h-[232px] w-full max-w-[380px] select-none sm:h-[252px] sm:max-w-[430px]">
          {/* Soft Luminous Isometric Dashed Connector Paths Behind Floating 3D Tiles */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 240"
            className="pointer-events-none absolute inset-0 size-full"
            fill="none"
          >
            {/* Center Hub (200,122) -> Top-Right IPv4 /29 (252,48) via right elbow */}
            <path
              d="M 228 112 L 298 78 Q 312 71 298 63 L 264 48"
              stroke="rgba(234, 88, 12, 0.34)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            {/* Center Hub (200,122) -> Bottom-Left IPv6 /48 (138,194) via left elbow */}
            <path
              d="M 172 134 L 102 168 Q 88 175 102 183 L 128 194"
              stroke="rgba(234, 88, 12, 0.34)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            {/* Center Hub (200,122) -> Left PTR DNS (44,96) */}
            <path
              d="M 168 114 L 74 98"
              stroke="rgba(234, 88, 12, 0.30)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            {/* Center Hub (200,122) -> Right BGP Ready (356,146) */}
            <path
              d="M 232 132 L 326 146"
              stroke="rgba(234, 88, 12, 0.30)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          </svg>

          {/* Top-Right Tile: IPv4 /29 */}
          <IsometricIpTile
            label="IPv4 /29"
            icon={ShieldCheck}
            topBg="linear-gradient(145deg, #FFFFFF 0%, #FFF7ED 100%)"
            borderColor="rgba(255, 255, 255, 0.95)"
            iconBg="radial-gradient(circle at 32% 28%, #FDBA74 0%, #FB923C 45%, #EA580C 100%)"
            iconColor="#FFFFFF"
            textColor={env.accentDark}
            className="left-[63%] top-[21%] z-10"
          />

          {/* Left Edge Tile: PTR DNS */}
          <IsometricIpTile
            label="PTR DNS"
            icon={Server}
            topBg="linear-gradient(145deg, #FFFFFF 0%, #FFF3E8 100%)"
            borderColor="rgba(255, 255, 255, 0.95)"
            iconBg="radial-gradient(circle at 32% 28%, #FED7AA 0%, #FB923C 50%, #EA580C 100%)"
            iconColor="#FFFFFF"
            textColor={env.accentDark}
            className="left-[12%] top-[40%] z-10"
          />

          {/* Center Hero Hub Tile: /29 Pool */}
          <IsometricIpTile
            label="/29 Pool"
            icon={Globe}
            topBg="linear-gradient(145deg, #FFFFFF 0%, #FFFBF7 100%)"
            borderColor="rgba(255, 255, 255, 0.98)"
            iconBg="radial-gradient(circle at 35% 30%, #EA580C 0%, #9A3412 58%, #431407 100%)"
            iconColor="#FFFFFF"
            textColor={env.accentDark}
            className="left-[50%] top-[51%] z-20"
            hub
          />

          {/* Right Edge Tile: BGP Ready */}
          <IsometricIpTile
            label="BGP Ready"
            icon={Route}
            topBg="linear-gradient(145deg, #FFFFFF 0%, #FFF3E8 100%)"
            borderColor="rgba(255, 255, 255, 0.95)"
            iconBg="radial-gradient(circle at 32% 28%, #FDBA74 0%, #EA580C 55%, #C2410C 100%)"
            iconColor="#FFFFFF"
            textColor={env.accentDark}
            className="left-[88%] top-[61%] z-10"
          />

          {/* Bottom-Left Tile: IPv6 /48 */}
          <IsometricIpTile
            label="IPv6 /48"
            icon={Network}
            topBg="linear-gradient(145deg, #FFFFFF 0%, #FFF7ED 100%)"
            borderColor="rgba(255, 255, 255, 0.95)"
            iconBg="radial-gradient(circle at 32% 28%, #FDBA74 0%, #FB923C 45%, #EA580C 100%)"
            iconColor="#FFFFFF"
            textColor={env.accentDark}
            className="left-[34%] top-[81%] z-10"
          />
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 3. Proactive SLA & Fast MTTR
 * Luminous Mint stage featuring a sculpted 3D ceramic-white infinity ribbon loop
 * (matching the 1:1 dial material style) with 3 floating rounded-pill SLA nodes:
 * 99.5%+ SLA (top-left), < 2h MTTR (bottom-left), and 24/7 NOC (right).
 */
export function ProactiveSlaScene() {
  const env = PASTEL_ENVIRONMENTS.mint;

  const pills = [
    {
      label: "99.5%+ SLA",
      icon: Activity,
      posClass: "left-[21%] top-[14%]",
    },
    {
      label: "< 2h MTTR",
      icon: Clock,
      posClass: "left-[4%] bottom-[14%]",
    },
    {
      label: "24/7 NOC",
      icon: ShieldCheck,
      posClass: "right-[3%] top-[46%]",
    },
  ] as const;

  return (
    <ServiceSceneStage
      ariaLabel="Proactive SLA and Fast MTTR 3D infinity monitoring loop featuring 99.5 percent plus SLA, under 2 hour MTTR, and 24/7 NOC"
      env={env}
    >
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 pt-6 pb-4 sm:px-4">
        <div className="relative flex h-[234px] w-full max-w-[388px] select-none items-center justify-center sm:h-[256px] sm:max-w-[446px]">
          {/* Soft Center Ambient Mint Glow Behind 3D Infinity Ribbon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse, rgba(16, 185, 129, 0.20) 0%, rgba(110, 231, 183, 0.12) 50%, rgba(255, 255, 255, 0) 76%)",
            }}
          />

          {/* Sculpted 3D Ceramic-White Infinity Loop (∞) Ribbon SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 200"
            className="h-auto w-full -translate-y-3 scale-[1.22] overflow-visible sm:-translate-y-4 sm:scale-[1.28]"
            fill="none"
          >
            <defs>
              {/* Soft Ground Shadow Beneath Infinity Loop */}
              <radialGradient id="sla-inf-shadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(5, 150, 105, 0.18)" />
                <stop offset="68%" stopColor="rgba(16, 185, 129, 0.06)" />
                <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
              </radialGradient>

              {/* Back Ribbon Soft Mint-Blended Translucent Gradient */}
              <linearGradient id="sla-ribbon-back" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#CDEFDC" stopOpacity="0.62" />
                <stop offset="45%" stopColor="#E3F6EC" stopOpacity="0.72" />
                <stop offset="80%" stopColor="#D1FAE5" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.48" />
              </linearGradient>

              {/* Front Ribbon Luminous Mint-White Blended Gradient */}
              <linearGradient id="sla-ribbon-front" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                <stop offset="48%" stopColor="#F1FBF5" stopOpacity="0.82" />
                <stop offset="82%" stopColor="#E3F6EC" stopOpacity="0.74" />
                <stop offset="100%" stopColor="#CDEFDC" stopOpacity="0.62" />
              </linearGradient>

              {/* Soft Blended Drop Shadow */}
              <filter id="sla-ribbon-drop" x="-15%" y="-20%" width="130%" height="145%">
                <feDropShadow
                  dx="0"
                  dy="8"
                  stdDeviation="8"
                  floodColor="#059669"
                  floodOpacity="0.10"
                />
              </filter>
            </defs>

            {/* Diffused Ground Contact Shadow */}
            <ellipse cx="182" cy="168" rx="124" ry="22" fill="url(#sla-inf-shadow)" />

            {/* Back Pass of 3D Twisted Infinity Loop (Lower-Left to Upper-Right) */}
            <path
              d="M 108 148 C 56 148, 48 64, 114 62 C 148 61, 166 90, 182 104 C 198 118, 222 148, 260 148 C 316 148, 320 60, 254 60 C 216 60, 194 86, 178 104 C 160 124, 140 148, 108 148 Z"
              stroke="url(#sla-ribbon-back)"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#sla-ribbon-drop)"
            />

            {/* Crisp Highlighted Outer Edge on Back Loops */}
            <path
              d="M 108 148 C 56 148, 48 64, 114 62 C 148 61, 166 90, 182 104 C 198 118, 222 148, 260 148 C 316 148, 320 60, 254 60 C 216 60, 194 86, 178 104 C 160 124, 140 148, 108 148 Z"
              stroke="url(#sla-ribbon-front)"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Center Over-Crossing Ribbon Segment with Soft Mint Depth Shadow */}
            <path
              d="M 122 63 C 154 64, 170 92, 185 107 C 201 123, 224 148, 258 148"
              stroke="rgba(5, 150, 105, 0.08)"
              strokeWidth="28"
              strokeLinecap="round"
              transform="translate(2, 5)"
            />
            <path
              d="M 122 63 C 154 64, 170 92, 185 107 C 201 123, 224 148, 258 148"
              stroke="url(#sla-ribbon-front)"
              strokeWidth="24"
              strokeLinecap="round"
            />
            {/* Top Specular Ceramic Highlight Line */}
            <path
              d="M 124 58 C 155 60, 171 87, 186 102 C 201 117, 223 142, 254 143"
              stroke="rgba(255, 255, 255, 0.92)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {/* 3 Floating Ceramic-White Pill Badges Around the Infinity Loop */}
          {pills.map((pill) => {
            const Icon = pill.icon;
            return (
              <div
                key={pill.label}
                className={`absolute z-20 ${pill.posClass}`}
              >
                <div
                  className="sash-glass-rim rounded-full"
                  style={{ borderRadius: 9999, padding: 4 }}
                >
                  <div
                    className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white py-2 pl-2.5 pr-4 shadow-[0_14px_28px_-8px_rgba(5,150,105,0.22)] sm:py-2.5 sm:pl-3 sm:pr-4.5"
                  >
                    <span
                      className="flex size-7 shrink-0 items-center justify-center rounded-full sm:size-8"
                      style={{
                        background:
                          "radial-gradient(circle at 35% 30%, #D1FAE5 0%, #A7F3D0 100%)",
                        color: env.accent,
                      }}
                    >
                      <Icon className="size-4 sm:size-4.5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span
                      className="whitespace-nowrap text-[12px] font-bold tracking-tight sm:text-[13px]"
                      style={{ color: env.accentDark }}
                    >
                      {pill.label}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ServiceSceneStage>
  );
}

/**
 * 4. Scalable up to 1 Gbps+
 * Luminous Lilac Pink stage with 5 ascending sculpted ceramic-white & glowing pink
 * vertical bars styled in the same 3D luminous material language as the 1:1 dial.
 */
const SCALABLE_BAR_TIERS = [
  {
    label: "50M",
    heightPct: 26,
    fill: "linear-gradient(180deg, #FFFFFF 0%, #FDF4FA 100%)",
    hero: false,
  },
  {
    label: "100M",
    heightPct: 42,
    fill: "linear-gradient(180deg, #FFFFFF 0%, #FCEBF6 100%)",
    hero: false,
  },
  {
    label: "200M",
    heightPct: 58,
    fill: "linear-gradient(180deg, #FFFFFF 0%, #FADCEF 100%)",
    hero: false,
  },
  {
    label: "500M",
    heightPct: 76,
    fill: "linear-gradient(180deg, #FFF9FC 0%, #F7C7E6 100%)",
    hero: false,
  },
  {
    label: "1G+",
    heightPct: 100,
    fill: "linear-gradient(180deg, #F472B6 0%, #DB2777 52%, #BE185D 100%)",
    hero: true,
  },
] as const;

export function ScalableGbpsScene() {
  const env = PASTEL_ENVIRONMENTS.lilacPink;

  return (
    <ServiceSceneStage
      ariaLabel="Scalable up to 1 Gbps plus vertical bandwidth bar chart showing 50M, 100M, 200M, 500M, and 1G plus tiers"
      env={env}
    >
      <div className="flex flex-1 items-end justify-center px-5 pt-14 pb-6 sm:px-8">
        <div className="relative mx-auto w-full max-w-[336px] select-none sm:max-w-[376px]">
          {/* Subtle Horizontal Reference Gridlines Floating Directly on Stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between"
          >
            <span className="w-full border-t border-dashed border-pink-400/18" />
            <span className="w-full border-t border-dashed border-pink-400/15" />
            <span className="w-full border-t border-dashed border-pink-400/15" />
            <span className="w-full border-t border-pink-400/25" />
          </div>

          {/* 5 Ascending Ceramic-White & Glowing Pink Bars */}
          <div className="relative z-10 grid h-[176px] grid-cols-5 items-end gap-3 sm:h-[196px] sm:gap-4">
            {SCALABLE_BAR_TIERS.map((bar) => (
              <div
                key={bar.label}
                className="flex h-full flex-col items-center justify-end gap-2"
              >
                <div className="relative flex w-full flex-1 items-end justify-center">
                  {bar.hero && (
                    <div
                      className="sash-glass-rim pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full"
                      style={{ borderRadius: 9999, padding: 3 }}
                    >
                      <span
                        className="block whitespace-nowrap rounded-full border border-white/95 bg-white px-2 py-0.5 font-mono text-[9px] font-bold shadow-[0_6px_16px_-4px_rgba(190,24,93,0.28)]"
                        style={{ color: env.accent }}
                      >
                        1 Gbps+
                      </span>
                    </div>
                  )}
                  <div
                    className="w-full rounded-t-2xl border transition-all"
                    style={{
                      height: `${bar.heightPct}%`,
                      background: bar.fill,
                      borderColor: bar.hero
                        ? "rgba(255, 255, 255, 0.72)"
                        : "rgba(255, 255, 255, 0.96)",
                      boxShadow: bar.hero
                        ? "0 16px 34px -6px rgba(219, 39, 119, 0.44), inset 0 2px 3px rgba(255,255,255,0.58)"
                        : "0 12px 24px -8px rgba(190, 24, 93, 0.14), inset 0 2px 3px rgba(255,255,255,0.98)",
                    }}
                  />
                </div>
                <span
                  className={`font-mono text-[10.5px] tabular-nums sm:text-[11px] ${
                    bar.hero ? "font-bold" : "font-semibold"
                  }`}
                  style={{
                    color: bar.hero ? env.accent : env.accentDark,
                  }}
                >
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ServiceSceneStage>
  );
}
