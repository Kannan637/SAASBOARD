"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ScrollTriggerTitle } from "@/components/ui/scroll-trigger-title";
import { openLeadPopup } from "@/components/ui/lead-popup-modal";
import {
  Briefcase,
  ChevronRight,
  Network,
  Server,
  Video,
  Wifi,
} from "lucide-react";
import {
  AppleReveal,
  AppleStagger,
  AppleStaggerItem,
  AppleScrollScale,
} from "@/components/ui/apple-scroll";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";

// 3 distinct columns with randomized brand logo placements to ensure variety across adjacent cards
const BRAND_LOGOS_COL1 = [
  "/brand-logos/rockstar-games.svg",
  "/brand-logos/linkedin-icon-2.svg",
  "/brand-logos/gta-grand-theft-auto.svg",
  "/brand-logos/instagram-2016-5.svg",
  "/brand-logos/myntra-2.svg",
  "/brand-logos/adobe-photoshop-2.svg",
  "/brand-logos/whatsapp-glyph-black.svg",
  "/brand-logos/amazon-prime-video-1.svg",
  "/brand-logos/claude-logo.svg",
  "/brand-logos/spotify-logo.svg",
  "/brand-logos/google-g-2015.svg",
  "/brand-logos/netflix-logo-icon.svg",
  "/brand-logos/youtube-icon-8.svg",
  "/brand-logos/deepseek-2.svg",
];

const BRAND_LOGOS_COL2 = [
  "/brand-logos/amazon-prime-video-1.svg",
  "/brand-logos/whatsapp-glyph-black.svg",
  "/brand-logos/claude-logo.svg",
  "/brand-logos/instagram-2016-5.svg",
  "/brand-logos/gta-grand-theft-auto.svg",
  "/brand-logos/adobe-photoshop-2.svg",
  "/brand-logos/google-g-2015.svg",
  "/brand-logos/linkedin-icon-2.svg",
  "/brand-logos/rockstar-games.svg",
  "/brand-logos/deepseek-2.svg",
  "/brand-logos/spotify-logo.svg",
  "/brand-logos/youtube-icon-8.svg",
  "/brand-logos/myntra-2.svg",
  "/brand-logos/netflix-logo-icon.svg",
];

const BRAND_LOGOS_COL3 = [
  "/brand-logos/deepseek-2.svg",
  "/brand-logos/spotify-logo.svg",
  "/brand-logos/rockstar-games.svg",
  "/brand-logos/adobe-photoshop-2.svg",
  "/brand-logos/netflix-logo-icon.svg",
  "/brand-logos/myntra-2.svg",
  "/brand-logos/youtube-icon-8.svg",
  "/brand-logos/linkedin-icon-2.svg",
  "/brand-logos/whatsapp-glyph-black.svg",
  "/brand-logos/instagram-2016-5.svg",
  "/brand-logos/gta-grand-theft-auto.svg",
  "/brand-logos/amazon-prime-video-1.svg",
  "/brand-logos/google-g-2015.svg",
  "/brand-logos/claude-logo.svg",
];

// 28 logos per column for an unbroken, infinite vertical flow covering the entire right section
const UPGRADE_MARQUEE_COLUMNS = [
  [...BRAND_LOGOS_COL1, ...BRAND_LOGOS_COL1],
  [...BRAND_LOGOS_COL2, ...BRAND_LOGOS_COL2],
  [...BRAND_LOGOS_COL3, ...BRAND_LOGOS_COL3],
];

const getServices = (fibreSpeedGbps: number) => [
  {
    title: "Broadband",
    description:
      `High-speed FTTH home internet up to ${fibreSpeedGbps} Gbps with unlimited monthly data and free router setup.`,
    href: "/broadband-services",
    icon: Wifi,
  },
  {
    title: "Leased Line",
    description:
      "Uncontended 1:1 dedicated enterprise bandwidth with guaranteed SLA uptime and static IP routing.",
    href: "/lease-line",
    icon: Network,
  },
  {
    title: "SME Internet",
    description:
      "Scalable business broadband designed for retail stores, clinics, offices, and cloud workflows.",
    href: "/sme-internet",
    icon: Briefcase,
  },
  {
    title: "CCTV Surveillance",
    description:
      "End-to-end HD IP camera installation with mobile live-view monitoring for homes and commercial buildings.",
    href: "/cctv",
    icon: Video,
  },
  {
    title: "Intranet Solutions",
    description:
      "Secure private LAN/WAN interconnections linking multiple offices, warehouses, and campuses.",
    href: "/intranet",
    icon: Server,
  },
];

const CONNECTION_USE_CASES = [
  {
    label: "Home",
    title: "4K Streaming & Smart Homes",
    description:
      "Connect TVs, phones, tablets, and smart appliances simultaneously with zero evening slowdowns.",
  },
  {
    label: "Work",
    title: "Crystal-Clear Video Calls",
    description:
      "Symmetrical upload speeds keep Zoom, Teams, VPNs, and large cloud file transfers effortless.",
  },
  {
    label: "Gaming",
    title: "Ultra-Low Ping & Fast Downloads",
    description:
      "Direct optical routing reduces packet loss and jitter for competitive multiplayer gaming.",
  },
  {
    label: "Security",
    title: "24/7 Cloud CCTV Access",
    description:
      "View live HD camera feeds from your home, shop, or warehouse anywhere on your smartphone.",
  },
];

function UseCaseCard({
  item,
}: {
  item: (typeof CONNECTION_USE_CASES)[number];
}) {
  return (
    <article
      data-apple-manual="true"
      className="h-full w-full rounded-[28px] bg-navy-80/75 backdrop-blur-md border border-white/15 p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 shadow-[0_4px_24px_rgba(0,0,0,0.12)]"
    >
      <div>
        {/* Red label with white text (passes WCAG AA contrast) */}
        <span className="inline-block px-3 py-0.5 rounded-full bg-brand-red text-white text-xs font-semibold uppercase tracking-wider mb-4">
          {item.label}
        </span>
        <h3 className="text-white font-semibold text-lg sm:text-xl mb-2 tracking-normal">
          {item.title}
        </h3>
        <p className="text-white/85 text-sm font-normal leading-relaxed">
          {item.description}
        </p>
      </div>
    </article>
  );
}

function ServiceCard({ service }: { service: ReturnType<typeof getServices>[number] }) {
  const IconComponent = service.icon;

  return (
    <Link
      href={service.href}
      prefetch={false}
      data-apple-manual="true"
      className="group relative w-full min-h-[290px] sm:min-h-[300px] h-full rounded-[22px] bg-[#F4F3F1] border border-black/[0.04] p-5 sm:p-5.5 flex flex-col justify-between overflow-hidden transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1.5 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_12px_28px_rgba(222,3,2,0.18)] active:scale-[0.98] cursor-pointer select-none"
    >
      {/* SASH Brand Gradient on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#F25C5B_0%,#DE0302_45%,#B80201_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-250 ease-[var(--ease-out)] z-0"
      />

      {/* Top: Direct Icon (No Background) in SASH Brand Red, transitions to White on Hover */}
      <div className="relative z-10">
        <IconComponent className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.75] text-brand-red group-hover:text-white group-hover:scale-105 transition-[color,transform] duration-200 ease-[var(--ease-out)]" />
      </div>

      {/* Bottom: Title, Description, and Read More Button */}
      <div className="relative z-10 mt-auto flex flex-col pt-4">
        <h3 className="text-brand-navy font-semibold text-sm min-[400px]:text-[15px] sm:text-base tracking-tight mb-1.5 group-hover:text-white transition-colors duration-200">
          {service.title}
        </h3>
        <p className="text-neutral-600 text-[11px] min-[400px]:text-xs sm:text-[12.5px] leading-snug line-clamp-3 mb-4 group-hover:text-white/95 transition-colors duration-200">
          {service.description}
        </p>

        {/* Read More Button */}
        <div className="pt-1">
          <span className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full bg-white text-brand-navy border border-black/[0.08] px-3.5 text-xs font-medium shadow-xs group-hover:bg-white group-hover:text-brand-red group-hover:border-transparent transition-[background-color,color,border-color] duration-200">
            <span>Read more</span>
            <ChevronRight className="size-3.5 stroke-[2.5] text-brand-red transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Service({ fibreSpeedGbps = 1 }: { fibreSpeedGbps?: number } = {}) {
  const services = getServices(fibreSpeedGbps);
  const [lifestyleApi, setLifestyleApi] = useState<CarouselApi>();
  const [activeSlide, setActiveSlide] = useState(0);

  const [servicesApi, setServicesApi] = useState<CarouselApi>();
  const [activeServiceSlide, setActiveServiceSlide] = useState(0);

  const bannerRef = useRef<HTMLDivElement>(null);
  const [showMarquee, setShowMarquee] = useState(false);

  useEffect(() => {
    if (showMarquee) return;
    const node = bannerRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => setShowMarquee(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowMarquee(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [showMarquee]);

  useEffect(() => {
    if (!servicesApi) return;

    const updateActive = () => {
      setActiveServiceSlide(servicesApi.selectedScrollSnap());
    };

    const rafId = window.requestAnimationFrame(updateActive);
    servicesApi.on("select", updateActive);
    servicesApi.on("reInit", updateActive);

    return () => {
      window.cancelAnimationFrame(rafId);
      servicesApi.off("select", updateActive);
      servicesApi.off("reInit", updateActive);
    };
  }, [servicesApi]);

  useEffect(() => {
    if (!lifestyleApi) return;

    const updateActive = () => {
      setActiveSlide(lifestyleApi.selectedScrollSnap());
    };

    const rafId = window.requestAnimationFrame(updateActive);
    lifestyleApi.on("select", updateActive);
    lifestyleApi.on("reInit", updateActive);

    return () => {
      window.cancelAnimationFrame(rafId);
      lifestyleApi.off("select", updateActive);
      lifestyleApi.off("reInit", updateActive);
    };
  }, [lifestyleApi]);

  return (
    <>
      {/* 5. Services Overview */}
      <section
        id="services"
        data-apple-manual="true"
        aria-labelledby="services-heading"
        className="bg-white text-brand-navy section-padding"
      >
        <div className="container-sash">
          {/* Header */}
          <div className="max-w-2xl mb-10 sm:mb-14">
            <AppleReveal>
              <p className="eyebrow-label text-brand-red-hover mb-3">
                Complete Network Portfolio
              </p>
              <ScrollTriggerTitle
                id="services-heading"
                text="Connectivity for every need"
                className="text-brand-navy text-3xl sm:text-4xl lg:text-[44px] mb-3"
              />
              <p className="text-neutral-600 text-sm sm:text-base font-normal leading-relaxed">
                From unlimited home fibre broadband to enterprise leased lines and
                premises CCTV surveillance across Tamil Nadu.
              </p>
            </AppleReveal>
          </div>

          {/* Mobile Carousel (< sm): Swipeable horizontal carousel without control buttons */}
          <div className="sm:hidden">
            <Carousel
              opts={{
                align: "start",
                containScroll: "trimSnaps",
              }}
              setApi={setServicesApi}
              className="w-full"
            >
              <CarouselContent className="-ml-3.5 pb-2 pt-1">
                {services.map((service) => (
                  <CarouselItem
                    key={service.title}
                    className="pl-3.5 basis-[82%] min-[400px]:basis-[76%] flex"
                  >
                    <ServiceCard service={service} />
                  </CarouselItem>
                ))}
              </CarouselContent>

              {/* Position indicator dots without control buttons */}
              <div
                className="mt-4 flex items-center justify-center gap-0.5"
                role="group"
                aria-label="Connectivity service slide indicators"
              >
                {services.map((service, idx) => (
                  <button
                    key={service.title}
                    type="button"
                    aria-current={activeServiceSlide === idx ? "true" : undefined}
                    aria-label={`Go to slide ${idx + 1}: ${service.title}`}
                    onClick={() => servicesApi?.scrollTo(idx)}
                    className="min-w-6 min-h-6 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ease-[var(--ease-out)] ${activeServiceSlide === idx
                          ? "w-6 bg-brand-red"
                          : "w-1.5 bg-neutral-300 hover:bg-neutral-400"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </Carousel>
          </div>

          {/* Desktop & Tablet Grid (>= sm): 5 cols on desktop, 3 on tablet, 2 on small screens */}
          <div className="hidden sm:block">
            <AppleStagger className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
              {services.map((service) => (
                <AppleStaggerItem key={service.title} className="flex">
                  <ServiceCard service={service} />
                </AppleStaggerItem>
              ))}
            </AppleStagger>
          </div>
        </div>
      </section>

      {/* 6. Get More From Your Connection (Uploaded light-trail backdrop, 4 content cards) */}
      <section
        data-apple-manual="true"
        aria-labelledby="use-cases-heading"
        className="relative overflow-hidden bg-brand-navy text-white section-padding"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <Image
            src="/Service/lifestyle-bg.jpg"
            alt=""
            fill
            quality={100}
            sizes="100vw"
            className="object-cover object-center select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-brand-navy/35 to-brand-navy/75" />
        </div>

        <div className="container-sash relative z-10">
          <AppleReveal className="max-w-2xl mx-auto text-center flex flex-col items-center mb-12 sm:mb-16 lg:mb-20">
            <p className="eyebrow-label text-white/80 mb-3.5">
              Built Around Your Lifestyle
            </p>
            <ScrollTriggerTitle
              id="use-cases-heading"
              text="Get more from your connection"
              className="text-white text-3xl sm:text-4xl lg:text-[44px] mb-3.5"
            />
            <p className="text-white/85 text-sm sm:text-base font-normal leading-relaxed">
              Whether your household streams in 4K or your office runs cloud POS
              systems, our fibre network adapts to every demand.
            </p>
          </AppleReveal>

          {/* Mobile & Tablet Carousel (< lg) */}
          <div className="lg:hidden">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              setApi={setLifestyleApi}
              className="w-full"
            >
              <CarouselContent className="-ml-4 py-1">
                {CONNECTION_USE_CASES.map((item) => (
                  <CarouselItem
                    key={item.label}
                    className="pl-4 basis-[86%] sm:basis-1/2 flex"
                  >
                    <UseCaseCard item={item} />
                  </CarouselItem>
                ))}
              </CarouselContent>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <CarouselPrevious className="relative inset-0 size-10 rounded-full border border-white/25 bg-brand-navy/70 text-white hover:border-white hover:bg-white/15 hover:text-white transition-colors cursor-pointer" />
                  <CarouselNext className="relative inset-0 size-10 rounded-full border-transparent bg-linear-to-b from-brand-red to-brand-red-hover text-white shadow-[0_6px_20px_rgba(222,3,2,0.35)] outline-2 -outline-offset-2 outline-white/20 hover:from-brand-red-hover hover:to-brand-red-hover hover:text-white transition-all cursor-pointer" />
                </div>

                <div
                  className="flex items-center gap-0.5"
                  role="group"
                  aria-label="Lifestyle card slides"
                >
                  {CONNECTION_USE_CASES.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-current={activeSlide === idx ? "true" : undefined}
                      aria-label={`Show ${item.label}: ${item.title}`}
                      onClick={() => lifestyleApi?.scrollTo(idx)}
                      className="min-w-6 min-h-6 flex items-center justify-center cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 rounded-full transition-all duration-200 ${activeSlide === idx
                          ? "w-6 bg-brand-red"
                          : "w-2 bg-white/35 hover:bg-white/60"
                          }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </Carousel>
          </div>

          {/* Desktop Grid (>= lg) */}
          <AppleStagger className="hidden lg:grid lg:grid-cols-4 gap-6 sm:gap-7 lg:gap-8">
            {CONNECTION_USE_CASES.map((item) => (
              <AppleStaggerItem key={item.label} className="flex">
                <UseCaseCard item={item} />
              </AppleStaggerItem>
            ))}
          </AppleStagger>

          {/* 7. CTA Banner (Red background, White text, 32px rounded container with 3D Marquee on the right background) */}
          <AppleScrollScale className="mt-20 md:mt-28 lg:mt-32">
            <div
              ref={bannerRef}
              className="banner-sash relative overflow-hidden rounded-[32px] bg-brand-red text-white p-8 sm:p-12 lg:p-14 min-h-[360px] sm:min-h-[400px] lg:min-h-[420px] flex flex-col items-start justify-center gap-8 shadow-[0_16px_48px_rgba(222,3,2,0.22)]"
            >
              {/* 3D Marquee: Covers the entire right section of the card background with randomized logo placement */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-full sm:w-[68%] md:w-[62%] lg:w-[56%] h-full overflow-hidden select-none z-0 opacity-95 [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.25)_15%,rgba(0,0,0,0.85)_32%,black_100%)]"
              >
                {showMarquee ? (
                  <ThreeDMarquee
                    columnsData={UPGRADE_MARQUEE_COLUMNS}
                    speedMultiplier={1.3}
                    className="h-full w-full"
                    stageClassName="size-[850px] sm:size-[950px] lg:size-[1050px] translate-x-10 sm:translate-x-14 lg:translate-x-16"
                    cardClassName="w-24 sm:w-28 md:w-32 lg:w-36 aspect-[4/3] bg-white rounded-xl sm:rounded-2xl shadow-[0_6px_22px_rgba(0,0,0,0.15)] border border-black/[0.04]"
                  />
                ) : null}
              </div>

              {/* Gradient Scrim to ensure 100% text readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-red via-brand-red/95 to-transparent lg:from-brand-red lg:via-brand-red/80 lg:to-transparent z-10"
              />

              <div className="relative z-20 max-w-xl flex flex-col items-start gap-6">
                <div>
                  <ScrollTriggerTitle
                    text="Ready to upgrade your connection?"
                    className="text-white mb-3 text-2xl sm:text-3xl lg:text-4xl"
                  />
                  <p className="text-white/95 text-base md:text-lg font-normal leading-relaxed">
                    Check fibre availability in your street in Thiruvallur or anywhere
                    in Tamil Nadu and get free installation on your new plan.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => openLeadPopup()}
                    className="group/cta btn-pill bg-linear-to-b from-brand-navy to-navy-80 text-white outline-2 -outline-offset-2 outline-white/20 hover:from-navy-80 hover:to-navy-80 w-full sm:w-auto font-medium cursor-pointer"
                  >
                    <span>Check availability</span>
                    <ChevronRight className="size-4 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
                  </button>
                  <a
                    href="https://wa.me/919003009353?text=Hi%20SASH%20Broadband%2C%20I%20would%20like%20to%20check%20fibre%20availability%20at%20my%20location."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/wa btn-pill bg-white text-brand-navy hover:bg-neutral-100 border border-white w-full sm:w-auto font-semibold flex items-center justify-center gap-2.5 motion-reduce:transition-none"
                  >
                    <svg
                      className="w-5 h-5 text-[#25D366] fill-current shrink-0"
                      viewBox="0 0 32 32"
                      aria-hidden="true"
                    >
                      <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.257.589 4.46 1.708 6.404L3.092 28.8l6.556-1.72c1.883 1.028 4.004 1.57 6.356 1.57h.006c7.066 0 12.796-5.732 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054C22.638 4.532 19.422 3.2 16.004 3.2zm0 23.29h-.005c-1.994 0-3.95-.536-5.656-1.548l-.406-.24-4.212 1.105 1.124-4.106-.264-.42c-1.112-1.768-1.7-3.812-1.7-5.914 0-5.876 4.782-10.658 10.664-10.658 2.848 0 5.524 1.11 7.538 3.124 2.012 2.014 3.12 4.692 3.12 7.54 0 5.878-4.782 10.66-10.203 10.66zm5.848-7.984c-.32-.16-1.896-.936-2.19-1.042-.294-.108-.508-.16-.722.16-.214.32-.828 1.042-1.016 1.256-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.848-1.594-1.898-1.782-2.218-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.562.16-.186.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.738-.988-2.38-.26-.624-.526-.54-.722-.55-.186-.008-.4-.01-.614-.01-.214 0-.562.08-.856.4-.294.32-1.122 1.096-1.122 2.674s1.15 3.102 1.31 3.316c.16.214 2.262 3.454 5.48 4.844.766.33 1.364.528 1.83.676.768.244 1.468.21 2.02.128.616-.092 1.896-.776 2.164-1.524.268-.748.268-1.39.188-1.524-.08-.134-.294-.214-.614-.374z" />
                    </svg>
                    <span>Chat on WhatsApp</span>
                    <ChevronRight className="size-4 stroke-[2.5] text-brand-navy/60 transition-transform duration-150 ease-[var(--ease-out)] group-hover/wa:translate-x-0.5 motion-reduce:transition-none" />
                  </a>
                </div>
              </div>
            </div>
          </AppleScrollScale>
        </div>
      </section>
    </>
  );
}

