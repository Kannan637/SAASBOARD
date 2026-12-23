'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  type Variants,
} from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import {
  FaArrowUpRightFromSquare,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa6';

export interface Footer9SocialLink {
  label: string;
  href: string;
}

export interface Footer9SocialIconLink {
  id: 'instagram' | 'linkedin' | 'facebook';
  label: string;
  href: string;
}

export interface Footer9NavLink {
  label: string;
  href: string;
}

export interface Footer9LegalLink {
  label: string;
  href: string;
}

export interface Footer9Props {
  /** Large CTA heading text (multi-line supported) */
  heading?: string;
  /** Contact email displayed below the heading */
  email?: string;
  /** Href for the email link (e.g. mailto:) */
  emailHref?: string;
  /** Custom icon for email link */
  emailIcon?: ReactNode;
  /** Background image URL for the hero area */
  backgroundImage?: string;
  /** Social media links displayed on the right */
  socialLinks?: Footer9SocialLink[];
  /** Social media icon buttons (Instagram, LinkedIn, Facebook) */
  socialIcons?: Footer9SocialIconLink[];
  /** Brand logo or name element */
  brandLogo?: ReactNode;
  /** Navigation links shown in the bottom bar */
  navLinks?: Footer9NavLink[];
  /** City/location dropdown links shown inside footer navigation */
  locationLinks?: Footer9NavLink[];
  /** Label for the footer locations dropdown */
  locationDropdownLabel?: string;
  /** Copyright text */
  copyright?: string;
  /** Legal/policy links shown at the very bottom */
  legalLinks?: Footer9LegalLink[];
  legalAction?: ReactNode;
  /** Bottom credit line shown beneath copyright & legal links */
  credit?: string;
  /** Enable dynamic scroll-reactive background gradient (defaults to true) */
  enableScrollGradient?: boolean;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', duration: 0.8, bounce: 0 },
  },
};

const fadeRightVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', duration: 0.8, bounce: 0 },
  },
};

const fadeLeftVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', duration: 0.8, bounce: 0 },
  },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 },
  },
};

const lineSeparatorVariants: Variants = {
  hidden: { opacity: 0, scaleX: 0, originX: 0.5 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { type: 'spring', duration: 0.9, bounce: 0 },
  },
};

/**
 * Static Footer Background (Zero Animation)
 */
function StaticFooterBackground({
  backgroundImage,
}: {
  backgroundImage?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* 1. Base Deep Navy to Midnight Obsidian Foundation */}
      <div className="absolute inset-0 bg-linear-to-b from-[#000000] via-[#010D3B] to-[#010722]" />

      {/* 2. Static SVG Arch Background from footer-9-sash-bg.svg */}
      {backgroundImage && (
        <div className="absolute inset-0 h-full w-full">
          <Image
            src={backgroundImage}
            alt=""
            fill
            quality={100}
            sizes="100vw"
            loading="eager"
            aria-hidden="true"
            className="object-cover select-none opacity-90"
          />
        </div>
      )}

      {/* 3. Static SASH Brand Red Arc / Horizon Bloom */}
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[1100px] max-w-[130vw] h-[360px] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(222,3,2,0.75)_0%,rgba(255,59,58,0.45)_35%,rgba(184,2,1,0.2)_60%,transparent_75%)] blur-2xl pointer-events-none" />

      {/* 4. Ambient Top Vignette */}
      <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-black/85 via-black/35 to-transparent pointer-events-none" />
    </div>
  );
}

export function Footer9({
  heading = 'Ready to Build\nSomething Great?',
  email = 'sashbroadband@gmail.com',
  emailHref = 'mailto:sashbroadband@gmail.com',
  emailIcon,
  backgroundImage = '/Footer/footer-9-sash-bg.svg',
  socialLinks = [],
  socialIcons = [],
  brandLogo,
  navLinks = [],
  locationLinks = [],
  locationDropdownLabel = 'Locations',
  copyright = '© 2026 SASH Broadband Private Limited. All rights reserved',
  legalLinks = [],
  legalAction,
  credit = 'Design and developed by 💗',
}: Footer9Props) {
  const [locationsOpen, setLocationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!locationsOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLocationsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLocationsOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [locationsOpen]);
  return (
    <footer
      className="relative w-full overflow-hidden bg-brand-navy pt-12 pb-28 md:py-12 selection:bg-brand-red selection:text-white"
    >
      {/* Static Footer Background with Zero Animation */}
      <StaticFooterBackground backgroundImage={backgroundImage} />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20"
      >
        <div className="flex min-h-[420px] flex-col justify-between gap-10 pt-12 pb-10 sm:min-h-[460px] sm:pt-16 md:min-h-[500px] lg:flex-row lg:items-start lg:gap-16">
          <div className="flex flex-1 flex-col justify-between gap-8">
            <h2 className="text-primary-foreground max-w-2xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {heading.split('\n').map((line, i) => (
                <motion.span variants={itemVariants} key={i} className="block">
                  {line}
                </motion.span>
              ))}
            </h2>

            <motion.a
              variants={itemVariants}
              href={emailHref}
              className="group inline-flex items-center gap-2 self-start"
            >
              <span className="text-primary-foreground/80 group-hover:text-primary-foreground text-sm font-medium tracking-normal transition-colors duration-200 sm:text-base">
                {email}
              </span>
              <span className="text-primary-foreground/80 group-hover:text-primary-foreground flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                {emailIcon || (
                  <FaArrowUpRightFromSquare className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                )}
              </span>
            </motion.a>
          </div>

          {(socialLinks.length > 0 || socialIcons.length > 0) && (
            <motion.nav
              variants={fadeLeftVariants}
              aria-label="Social media and contact links"
              className="flex flex-col gap-4 lg:items-end lg:pt-2"
            >
              {socialLinks.length > 0 && (
                <div className="flex flex-row flex-wrap gap-4 lg:flex-col lg:items-end lg:gap-2.5">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-primary-foreground/70 hover:text-primary-foreground text-sm font-medium transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}

              {socialIcons.length > 0 && (
                <div className="flex items-center gap-2.5 pt-1">
                  {socialIcons.map((item) => {
                    const Icon =
                      item.id === 'instagram'
                        ? FaInstagram
                        : item.id === 'linkedin'
                          ? FaLinkedinIn
                          : FaFacebookF;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`SASH Broadband on ${item.label}`}
                        title={item.label}
                        className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/85 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/20 hover:text-white"
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              )}
            </motion.nav>
          )}
        </div>

        <div className="flex flex-col gap-5 pb-6 sm:gap-6 sm:pb-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center sm:gap-8">
            {brandLogo && (
              <motion.div variants={fadeRightVariants} className="shrink-0">
                {brandLogo}
              </motion.div>
            )}

            {navLinks.length > 0 && (
              <motion.nav
                variants={fadeLeftVariants}
                aria-label="Footer navigation"
                className="flex flex-wrap items-center gap-5 sm:gap-6 md:gap-8"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm font-medium text-white/90 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}

                {locationLinks.length > 0 && (
                  <div ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setLocationsOpen((prev) => !prev)}
                      aria-expanded={locationsOpen}
                      aria-haspopup="menu"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-white cursor-pointer"
                    >
                      <span>{locationDropdownLabel}</span>
                      <ChevronDown
                        className={`size-3.5 transition-transform duration-200 ${
                          locationsOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      role="menu"
                      aria-label="Tamil Nadu broadband locations"
                      className={`absolute bottom-full left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 mb-2.5 z-30 w-64 sm:w-72 rounded-2xl bg-white border border-black/10 p-2.5 shadow-[0_18px_44px_rgba(0,0,0,0.32)] transition-all duration-150 ${
                        locationsOpen
                          ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                          : 'opacity-0 translate-y-1 pointer-events-none invisible'
                      }`}
                    >
                      <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                        Tamil Nadu Coverage
                      </p>
                      <div className="grid grid-cols-2 gap-1">
                        {locationLinks.map((loc) => (
                          <Link
                            key={loc.href}
                            href={loc.href}
                            role="menuitem"
                            onClick={() => setLocationsOpen(false)}
                            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#010D3B] hover:bg-neutral-100 hover:text-[#DE0302] transition-colors"
                          >
                            <MapPin
                              className="size-3 text-brand-red shrink-0"
                              aria-hidden="true"
                            />
                            <span className="truncate">{loc.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.nav>
            )}
          </div>

          <motion.div variants={lineSeparatorVariants}>
            <Separator className="bg-primary-foreground/20" />
          </motion.div>

          <motion.div
            variants={fadeVariants}
            className="mx-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0"
          >
            {copyright && (
              <p className="text-xs text-white sm:text-sm">{copyright}</p>
            )}

            {copyright && (legalLinks.length > 0 || legalAction) && (
              <span className="hidden px-4 text-white/90 sm:inline">|</span>
            )}

            {(legalLinks.length > 0 || legalAction) && (
              <div className="flex flex-wrap items-center text-xs text-balance text-white/90 sm:text-sm">
                {legalLinks.map((link, index) => (
                  <span key={link.label} className="inline-flex items-center">
                    <Link
                      href={link.href}
                      className="hover:text-primary-foreground/80 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                    {(index < legalLinks.length - 1 || legalAction) && (
                      <span className="pr-1.5">,</span>
                    )}
                  </span>
                ))}
                {legalAction}
              </div>
            )}
          </motion.div>

          {credit && (
            <motion.p
              variants={fadeVariants}
              className="mx-auto text-center text-xs font-medium text-white/75 sm:text-sm"
            >
              {credit}
            </motion.p>
          )}
        </div>
      </motion.div>
    </footer>
  );
}
