"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ScrollTriggerTitle } from "@/components/ui/scroll-trigger-title";

interface ClientMapIcon {
  id: string;
  src: string;
  alt: string;
  className: string;
  shape: "circle" | "pill" | "large-circle";
}

const CLIENT_MAP_ICONS: ClientMapIcon[] = [
  {
    id: "client-1",
    src: "/Marquee/1.jpg",
    alt: "ETS GRE",
    className: "top-[16%] right-[8%] sm:right-[14%]",
    shape: "pill",
  },
  {
    id: "client-2",
    src: "/Marquee/2.jpg",
    alt: "DAS",
    className: "top-[22%] left-[44%] sm:left-[46%]",
    shape: "circle",
  },
  {
    id: "client-3",
    src: "/Marquee/3.jpg",
    alt: "Johnson Lifts & Escalators",
    className: "top-[38%] left-[14%] sm:left-[18%]",
    shape: "large-circle",
  },
  {
    id: "client-4",
    src: "/Marquee/4.jpg",
    alt: "Hwaseung HSI Auto",
    className: "top-[46%] left-[42%]",
    shape: "pill",
  },
  {
    id: "client-5",
    src: "/Marquee/5.jpg",
    alt: "Sakthi Ferro Alloys",
    className: "top-[48%] right-[10%] sm:right-[16%]",
    shape: "circle",
  },
  {
    id: "client-6",
    src: "/Marquee/6.jpg",
    alt: "Sanoh",
    className: "top-[64%] left-[46%]",
    shape: "pill",
  },
  {
    id: "client-7",
    src: "/Marquee/7.jpg",
    alt: "Indutch Composites Technology",
    className: "top-[70%] left-[24%] sm:left-[28%]",
    shape: "circle",
  },
  {
    id: "client-8",
    src: "/Marquee/8.jpg",
    alt: "Top Run Energy Solution",
    className: "top-[82%] left-[42%] sm:left-[46%]",
    shape: "pill",
  },
];

export default function Aboutus() {
  return (
    <section
      id="about"
      data-apple-manual="true"
      aria-labelledby="about-heading"
      className="bg-white text-brand-navy section-padding overflow-hidden"
    >
      {/* Increased Width Container (Max 1440px / 1520px on 2xl screens) matching Hero section */}
      <div className="w-full max-w-[1440px] 2xl:max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Center Container Card with Softly Blurred Tamil Nadu Temple Background */}
        <div className="relative w-full rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-[#14100C] px-6 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-24 min-h-[580px] lg:min-h-[660px] flex items-center overflow-hidden shadow-[0_18px_48px_rgba(1,13,59,0.16)]">
          {/* Full-Bleed Softly Blurred Background Image + Natural Neutral Contrast Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <Image
              src="/About Us/Gemini_Generated_Image_royhl8royhl8royh.png"
              alt=""
              fill
              quality={100}
              sizes="(max-width: 1440px) 100vw, 1520px"
              className="object-cover object-center blur-[3px] scale-105 select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/40 to-black/30" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center w-full">
            {/* Left Column (6 of 12 grid): Typographic & Value Proposition Content */}
            <div className="lg:col-span-6 flex flex-col items-start text-left z-10 py-4 lg:py-8">
              {/* Eyebrow Badge: ABOUT US */}
              <span className="inline-flex min-h-6 items-center justify-center rounded-full bg-brand-red px-3.5 py-1 text-xs leading-none font-medium text-white tracking-wide uppercase mb-5 sm:mb-6">
                ABOUT US
              </span>

              {/* Headline */}
              <ScrollTriggerTitle
                id="about-heading"
                text="Connecting Tamil Nadu to high-speed fiber"
                highlight="Tamil Nadu"
                highlightClassName="text-[#FF2E2D]"
                className="text-white text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] mb-5 sm:mb-6 text-left"
              />

              {/* Description */}
              <p className="text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 sm:mb-10 text-left max-w-xl">
                <strong className="font-semibold text-white">SASH Broadband Private Limited</strong> is an authorized{" "}
                <strong className="font-semibold text-white">Class–B Internet Service Provider</strong> operating resilient, high-availability optical ring infrastructure across Tamil Nadu. Delivering next-generation optical telecom, direct Tier-1 peering, and last-mile patching with dedicated 24/7 local engineering support.
              </p>

              {/* KPI Metrics Grid */}
              <div className="grid grid-cols-2 gap-8 sm:gap-12 mb-9 sm:mb-12 w-full max-w-md">
                <div>
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">100+</p>
                  <p className="text-xs sm:text-sm text-white/80 font-medium mt-1.5">Clients</p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">99%</p>
                  <p className="text-xs sm:text-sm text-white/80 font-medium mt-1.5">Success rate</p>
                </div>
              </div>

              {/* CTA Button: Official SASH Brand Red Pill Button */}
              <Link
                href="/contact"
                prefetch={false}
                className="group/cta inline-flex h-11 min-h-[44px] sm:h-12 sm:min-h-[48px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-6 sm:px-8 text-sm sm:text-base font-medium text-white outline-2 -outline-offset-2 outline-white/20 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
              >
                <span>Schedule a feasibility call</span>
                <ChevronRight className="size-4 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
            </div>

            {/* Right Column (6 of 12 grid): Tamil Nadu Halftone Silhouette Map with Static Client Icons */}
            <div className="lg:col-span-6 relative w-full h-[420px] sm:h-[500px] lg:h-[580px] xl:h-[640px] flex items-center justify-center select-none overflow-hidden">
              {/* Tamil Nadu Halftone Map Background Image */}
              <div className="relative w-full h-full max-w-[480px] max-h-[480px] sm:max-w-[520px] sm:max-h-[520px] lg:max-w-[580px] lg:max-h-[580px] xl:max-w-[620px] xl:max-h-[620px] flex items-center justify-center">
                <Image
                  src="/map/Tamil Nadu Halftone Silhouette.png"
                  alt="Tamil Nadu Halftone Optical Network Coverage Map"
                  fill
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 480px, 580px"
                  quality={100}
                  loading="lazy"
                  decoding="async"
                  className="object-contain object-center pointer-events-none select-none brightness-0 invert opacity-95 drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
                />
              </div>

              {/* Static Client Icons positioned across Tamil Nadu */}
              {CLIENT_MAP_ICONS.map((client) => (
                <div
                  key={client.id}
                  className={`absolute ${client.className} -translate-x-1/2 -translate-y-1/2 z-20`}
                >
                  {client.shape === "pill" ? (
                    <div className="rounded-full bg-white border border-neutral-200 px-3.5 py-1.5 sm:px-4 sm:py-2 flex items-center justify-center transition-transform duration-200 hover:scale-105">
                      <div className="relative w-14 sm:w-16 h-6 sm:h-7 flex items-center justify-center">
                        <Image
                          src={client.src}
                          alt={client.alt}
                          fill
                          sizes="(max-width: 640px) 56px, 64px"
                          quality={100}
                          loading="lazy"
                          decoding="async"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ) : client.shape === "large-circle" ? (
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white border border-neutral-200 p-2 flex items-center justify-center transition-transform duration-200 hover:scale-105">
                      <div className="relative w-8 sm:w-9 h-8 sm:h-9 flex items-center justify-center">
                        <Image
                          src={client.src}
                          alt={client.alt}
                          fill
                          sizes="(max-width: 640px) 32px, 36px"
                          quality={100}
                          loading="lazy"
                          decoding="async"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-neutral-200 p-1.5 flex items-center justify-center transition-transform duration-200 hover:scale-105">
                      <div className="relative w-7 sm:w-8 h-7 sm:h-8 flex items-center justify-center">
                        <Image
                          src={client.src}
                          alt={client.alt}
                          fill
                          sizes="(max-width: 640px) 28px, 32px"
                          quality={100}
                          loading="lazy"
                          decoding="async"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
