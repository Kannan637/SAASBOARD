"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight, Phone, Wifi } from "lucide-react";
import { openLeadPopup } from "@/components/ui/lead-popup-modal";
import { BUSINESS } from "@/lib/site";
import { trackPhoneClick } from "@/lib/analytics";

export interface MobileContactCtaProps {
  heading?: string;
  subtitle?: string;
}

/**
 * SASH-branded editorial CTA banner matching the site's exact pill button styles,
 * brand-red/brand-navy palette, and Geist display typography.
 */
export default function MobileContactCta({
  heading = "Let's Get Your Fibre Connection Moving.",
  subtitle = "Whether it's home FTTH, SME broadband, or a 1:1 dedicated leased line, SASH Broadband is ready to get you connected across Tiruvallur & Tamil Nadu.",
}: MobileContactCtaProps = {}) {
  return (
    <section
      aria-labelledby="home-cta-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="container-sash">
        <div className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] bg-brand-navy border border-brand-navy/15 shadow-[0_20px_56px_rgba(1,13,59,0.22)]">
          {/* Background Image + Clean Dark Contrast Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src="/Hero/Gemini_Generated_Image_jla91ojla91ojla9.png"
              alt=""
              fill
              quality={100}
              sizes="(max-width: 1440px) calc(100vw - 32px), 1376px"
              className="object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-black/35" />
          </div>

          {/* Centered Editorial Stack */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-14 sm:px-10 sm:py-18 lg:py-22 min-h-[340px] sm:min-h-[380px] lg:min-h-[420px]">
            {/* Top SASH Brand Icon Badge */}
            <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-red text-white shadow-[0_10px_28px_rgba(222,3,2,0.45)] mb-5">
              <Wifi className="w-6 h-6 stroke-[2]" aria-hidden="true" />
            </div>

            {/* Display Heading */}
            <h2
              id="home-cta-heading"
              className="text-white text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.035em] leading-[1.04em] max-w-2xl text-balance"
            >
              {heading}
            </h2>

            {/* Subtitle */}
            <p className="mt-4 max-w-md sm:max-w-lg text-sm sm:text-base font-normal leading-relaxed text-white/85">
              {subtitle}
            </p>

            {/* Site-Consistent Pill CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full">
              <button
                type="button"
                onClick={() => openLeadPopup()}
                className="group/cta inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-6 sm:px-7 text-sm font-medium text-white outline-2 -outline-offset-2 outline-white/20 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none cursor-pointer"
              >
                <span>Check Availability</span>
                <ChevronRight
                  className="size-4 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </button>

              <a
                href={BUSINESS.phoneTel}
                onClick={trackPhoneClick}
                className="group/call inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-full bg-white hover:bg-neutral-100 px-6 sm:px-7 text-sm font-medium text-brand-navy shadow-sm transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
              >
                <Phone
                  className="size-4 text-brand-red shrink-0"
                  aria-hidden="true"
                />
                <span>Call {BUSINESS.phoneDisplay}</span>
                <ChevronRight
                  className="size-4 stroke-[2.5] text-brand-navy/60 transition-transform duration-150 ease-[var(--ease-out)] group-hover/call:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
