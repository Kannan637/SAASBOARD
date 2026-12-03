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

const CARD_GRADIENT =
  "linear-gradient(100deg, #D80807 0%, #9E0303 28%, #540204 56%, #1D0103 80%, #090102 100%)";

const HIGHLIGHT_CARDS: HighlightItem[] = [
  {
    id: "fibre-family",
    title: "Join the SASH Fibre family",
    subtitle: "Trusted across Thiruvallur & TN",
    iconSrc: "/Hero/highlight-fibre-family.png",
    iconAlt: "Happy SASH Fibre Broadband customer holding laptop",
    gradient: CARD_GRADIENT,
    customerType: "home",
  },
  {
    id: "symmetrical-speeds",
    title: "Experience equal upload & download speeds",
    iconSrc: "/Service/Leased Line.webp",
    iconAlt: "SASH 1:1 Symmetrical Fibre Speed icon",
    gradient: CARD_GRADIENT,
    customerType: "company",
    selectedPlan: "1:1 Dedicated Internet Leased Line",
  },
  {
    id: "dual-band-wifi",
    title: "Get full home coverage with Dual-Band Wi-Fi",
    iconSrc: "/Hero/highlight-wifi-router.png",
    iconAlt: "SASH Dual-Band Wi-Fi 6 Router",
    gradient: CARD_GRADIENT,
    customerType: "home",
    selectedPlan: "Family Pack",
  },
];

export default function HeroHighlightStrip() {
  return (
    <div
      aria-label="SASH Broadband key highlights"
      className="relative z-20 w-full bg-white"
    >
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
              className="relative h-[88px] sm:h-[96px] w-full rounded-[18px] overflow-hidden flex items-center text-left cursor-pointer"
            >
              {/* Left Transparent Visual */}
              <div
                className={`relative w-[38%] h-full shrink-0 flex justify-center pl-2 pr-1 ${
                  card.id === "fibre-family" ? "items-end" : "items-center"
                }`}
              >
                <Image
                  src={card.iconSrc}
                  alt={card.iconAlt}
                  width={96}
                  height={96}
                  sizes="96px"
                  quality={100}
                  className={`relative z-10 object-contain select-none ${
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
