"use client";

import React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

/**
 * Two floating symmetrical speed UI cards (Download Speed near viewer-left / right hand,
 * Upload Speed near viewer-right / left hand) for the 1:1 Dedicated Leased Lines hero.
 */
export function LeasedLineSpeedCards() {
  return (
    <div
      aria-label="1:1 Symmetrical Upload and Download Speed"
      className="relative w-full h-full pointer-events-none select-none"
    >
      {/* Download Speed Card — positioned near viewer-left (subject's right hand) */}
      <div className="absolute left-0 xl:-left-4 bottom-[22%] xl:bottom-[24%] w-[196px] xl:w-[212px] rounded-2xl bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-[0_14px_36px_rgba(1,13,59,0.22)] p-3.5 text-brand-navy">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="inline-flex items-center gap-1.5">
            <span className="inline-flex size-6 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-600">
              Download
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            1:1 Live
          </span>
        </div>

        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-mono font-semibold tracking-tight text-brand-navy tabular-nums">
            1000
          </span>
          <span className="text-xs font-mono font-medium text-neutral-500">
            Mbps
          </span>
        </div>

        {/* Crisp SVG throughput bar */}
        <svg
          viewBox="0 0 180 18"
          className="mt-2 w-full h-3.5 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M2 13 C 24 12, 42 7, 66 8 C 90 9, 112 4, 138 5 C 156 5, 168 3, 178 3"
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="178" cy="3" r="3" fill="#10B981" />
        </svg>
      </div>

      {/* Upload Speed Card — positioned near viewer-right (subject's left hand) */}
      <div className="absolute right-0 xl:-right-2 bottom-[14%] xl:bottom-[16%] w-[196px] xl:w-[212px] rounded-2xl bg-white/95 backdrop-blur-md border border-black/[0.08] shadow-[0_14px_36px_rgba(1,13,59,0.22)] p-3.5 text-brand-navy">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="inline-flex items-center gap-1.5">
            <span className="inline-flex size-6 items-center justify-center rounded-lg bg-red-10 text-brand-red">
              <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-600">
              Upload
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-red-10 px-2 py-0.5 text-[10px] font-medium text-brand-red">
            <span className="size-1.5 rounded-full bg-brand-red animate-pulse" />
            Symmetric
          </span>
        </div>

        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-mono font-semibold tracking-tight text-brand-navy tabular-nums">
            1000
          </span>
          <span className="text-xs font-mono font-medium text-neutral-500">
            Mbps
          </span>
        </div>

        {/* Crisp SVG throughput bar */}
        <svg
          viewBox="0 0 180 18"
          className="mt-2 w-full h-3.5 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M2 14 C 28 11, 48 9, 72 8 C 98 7, 120 4, 144 4 C 160 4, 170 3, 178 3"
            fill="none"
            stroke="#DE0302"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="178" cy="3" r="3" fill="#DE0302" />
        </svg>
      </div>
    </div>
  );
}
