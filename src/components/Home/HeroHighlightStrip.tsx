"use client";

import React from "react";
import Image from "next/image";
import { openLeadPopup, type LeadCustomerType } from "@/components/ui/lead-popup-modal";

interface HighlightItem {
  id: string;
  title: string;
  subtitle?: string;
  iconSrc: string;
  iconAlt: string;
  gradient: string;
  customerType: LeadCustomerType;
  selectedPlan?: string;
}

const HIGHLIGHT_CARDS: HighlightItem[] = [
  {
    id: "fibre-family",
    title: "Join the SASH Fibre family",
    subtitle: "Trusted across Thiruvallur & TN",
    iconSrc: "/Hero/highlight-fibre-family.png",
    iconAlt: "Happy SASH Fibre Broadband customer holding laptop",
    gradient:
      "linear-gradient(95deg, #B80706 0%, #6E0202 44%, #120203 78%, #070102 100%)",
    customerType: "home",
  },
  {
    id: "symmetrical-speeds",
    title: "Experience equal upload & download speeds",
    iconSrc: "/Service/Leased Line.webp",
    iconAlt: "SASH 1:1 Symmetrical Fibre Speed icon",
    gradient:
      "linear-gradient(95deg, #C82504 0%, #7E0302 44%, #140202 78%, #070102 100%)",
    customerType: "company",
    selectedPlan: "1:1 Dedicated Internet Leased Line",
  },
  {
    id: "dual-band-wifi",
    title: "Get full home coverage with Dual-Band Wi-Fi",
    iconSrc: "/Hero/highlight-wifi-router.png",
    iconAlt: "SASH Dual-Band Wi-Fi 6 Router",
    gradient:
      "linear-gradient(95deg, #8F0B19 0%, #56030C 44%, #120204 78%, #060102 100%)",
    customerType: "home",
    selectedPlan: "Family Pack",
  },
];

export default function HeroHighlightStrip() {
  return (
    <div
      aria-label="SASH Broadband key highlights"
      className="relative z-20 w-full"
    >
      {/* Split-tone backdrop matching reference strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#F3F4F7]"
      />

      <div className="container-sash relative z-10 py-5 sm:py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5">
          {HIGHLIGHT_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                openLeadPopup({
                  customerType: card.customerType,
                  selectedPlan: card.selectedPlan,
                })
              }
              style={{ backgroundImage: card.gradient }}
              className="group relative h-[88px] sm:h-[96px] w-full rounded-[18px] overflow-hidden flex items-center text-left shadow-[0_10px_24px_rgba(1,13,59,0.16)] border border-white/10 transition-transform duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
            >
              {/* Left Transparent Visual with subtle radial backlight */}
              <div
                className={`relative w-[38%] h-full shrink-0 flex justify-center pl-2 pr-1 ${
                  card.id === "fibre-family" ? "items-end" : "items-center"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22)_0%,rgba(255,90,78,0.12)_45%,transparent_72%)]"
                />
                <Image
                  src={card.iconSrc}
                  alt={card.iconAlt}
                  width={96}
                  height={96}
                  sizes="96px"
                  quality={100}
                  className={`relative z-10 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-105 select-none ${
                    card.id === "fibre-family"
                      ? "h-[84px] sm:h-[92px] w-auto object-bottom"
                      : "w-[72px] h-[72px] sm:w-[80px] sm:h-[80px]"
                  }`}
                />
              </div>

              {/* Right Copy */}
              <div className="relative z-10 flex-1 pr-4 sm:pr-5 pl-1">
                <p className="text-white text-sm sm:text-[15px] font-medium leading-snug tracking-[-0.01em]">
                  {card.title}
                </p>
                {card.subtitle ? (
                  <p className="text-white/75 text-[11px] font-normal mt-0.5">
                    {card.subtitle}
                  </p>
                ) : null}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
