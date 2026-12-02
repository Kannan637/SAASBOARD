"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const SERVICE_LINKS = [
  {
    name: "Broadband",
    href: "/broadband-services",
    desc: "Unlimited home fibre up to 1 Gbps",
    icon: "/Service/BroadBand.webp",
  },
  {
    name: "Leased Line",
    href: "/lease-line",
    desc: "Dedicated 1:1 enterprise connectivity",
    icon: "/Service/Leased Line.webp",
  },
  {
    name: "SME Internet",
    href: "/sme-internet",
    desc: "High-uptime plans for growing businesses",
    icon: "/Service/SME Internet.webp",
  },
  {
    name: "CCTV Surveillance",
    href: "/cctv",
    desc: "HD IP cameras & remote premise monitoring",
    icon: "/Service/CCTV.webp",
  },
  {
    name: "Intranet Solutions",
    href: "/intranet",
    desc: "Private multi-branch LAN & MPLS networks",
    icon: "/Service/Intranet.webp",
  },
];

export default function Topbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuIconsReady, setMenuIconsReady] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  const isServicePage = SERVICE_LINKS.some((item) => item.href === pathname);

  // Close menus on route change
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setMobileMenuOpen(false);
      setServicesOpen(false);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  // Homepage scroll spy for responsive active link indicators
  useEffect(() => {
    if (typeof window === "undefined" || pathname !== "/") {
      return;
    }

    const sections = [
      { id: "contact", name: "contact" },
      { id: "plans", name: "plans" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) {
          setActiveSection("home");
          return;
        }

        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -50% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleTopScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleTopScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopScroll);
    };
  }, [pathname]);

  // Prevent background scroll when mobile menu is open & auto-close on desktop resize
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  // Outside click & escape key handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleDropdownMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setMenuIconsReady(true);
    setServicesOpen(true);
  };

  const handleDropdownMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 180);
  };

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileMenuOpen(false);
      setServicesOpen(false);

      if (href.startsWith("/#") && pathname === "/") {
        const hash = href.slice(2);
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [pathname]
  );

  return (
    <>
      {/* Skip to content link for WCAG 2.1 AA */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[10px] focus:bg-brand-red focus:px-6 focus:py-3 focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Top Utility Bar (Contact desk & office hours) */}
      <div
        role="region"
        aria-label="Contact and office hours information"
        className="bg-brand-navy text-white text-[11px] min-[360px]:text-xs sm:text-sm"
      >
        <div className="container-sash py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-6">
          {/* Left: Phone + Email */}
          <div className="flex items-center gap-3 sm:gap-6 min-w-0">
            <a
              href="tel:+919003009353"
              className="inline-flex min-h-6 items-center gap-1.5 sm:gap-2 font-medium text-white hover:underline py-0.5 shrink-0"
              aria-label="Call SASH Broadband at +91 90030 09353"
            >
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-brand-red"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="truncate">+91 90030 09353</span>
            </a>

            <span
              className="hidden md:inline-block h-3.5 w-px bg-white/20"
              aria-hidden="true"
            />

            <a
              href="mailto:sashbroadband@gmail.com"
              className="hidden md:inline-flex min-h-6 items-center gap-2 font-medium text-white/90 hover:text-white hover:underline py-0.5 truncate"
              aria-label="Email SASH Broadband at sashbroadband@gmail.com"
            >
              <svg
                className="w-4 h-4 shrink-0 text-white/80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>sashbroadband@gmail.com</span>
            </a>
          </div>

          {/* Right: Office Hours */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-white/90 font-medium shrink-0">
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-brand-red"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span className="sm:hidden">Mon–Sat, 9AM–6PM</span>
            <span className="hidden sm:inline">Mon–Sat, 9:00 AM–6:00 PM</span>
          </div>
        </div>
      </div>

      {/* Responsive Navbar (Borderless) */}
      <header className="relative z-50 bg-white">
        <div className="container-sash h-[62px] sm:h-[70px] flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link
            href="/"
            prefetch={false}
            onClick={() => handleNavClick("/")}
            className="inline-flex items-center py-1 shrink-0 transition-opacity hover:opacity-90"
            aria-label="SASH Broadband Private Limited - Home"
          >
            <Image
              src="/Logo/sashbroadband.png"
              alt="SASH Broadband - High Speed Networks"
              width={90}
              height={44}
              sizes="(max-width: 640px) 80px, 96px"
              quality={100}
              loading="eager"
              decoding="async"
              className="h-9 sm:h-10 md:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {/* Home */}
            <Link
              href="/"
              prefetch={false}
              onClick={() => handleNavClick("/")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors h-9 inline-flex items-center ${
                pathname === "/" && activeSection === "home"
                  ? "text-brand-red font-semibold"
                  : "text-brand-navy hover:text-brand-red"
              }`}
            >
              Home
            </Link>

            {/* Plans */}
            <Link
              href="/#plans"
              prefetch={false}
              onClick={() => handleNavClick("/#plans")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors h-9 inline-flex items-center ${
                pathname === "/" && activeSection === "plans"
                  ? "text-brand-red font-semibold"
                  : "text-brand-navy hover:text-brand-red"
              }`}
            >
              Plans
            </Link>

            {/* Services Dropdown (Hover + Click) */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <button
                type="button"
                onFocus={() => setMenuIconsReady(true)}
                onClick={() => {
                  setMenuIconsReady(true);
                  setServicesOpen((prev) => !prev);
                }}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors h-9 inline-flex items-center gap-1.5 cursor-pointer ${
                  servicesOpen || isServicePage
                    ? "text-brand-red font-semibold"
                    : "text-brand-navy hover:text-brand-red"
                }`}
              >
                <span>Services</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-brand-red" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {/* Animated Desktop Dropdown Panel (Origin-aware, GPU composited) */}
              <div
                role="menu"
                aria-label="SASH Broadband Services"
                aria-hidden={!servicesOpen}
                inert={!servicesOpen}
                className={`absolute left-0 mt-1.5 w-88 rounded-xl bg-white border border-brand-navy/10 p-2 shadow-[0px_8px_24px_rgba(5,5,6,0.08)] z-50 transition-[transform,opacity,visibility] duration-180 ease-[var(--ease-out)] origin-top-left ${
                  servicesOpen
                    ? "visible opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "invisible opacity-0 -translate-y-1.5 scale-[0.96] pointer-events-none"
                }`}
              >
                {SERVICE_LINKS.map((item) => {
                  const isActive = pathname === item.href;
                  const showMenuIcon = menuIconsReady || servicesOpen;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={false}
                      role="menuitem"
                      onClick={() => handleNavClick(item.href)}
                      className={`flex items-center gap-3.5 p-3 rounded-lg transition-colors group ${
                        isActive
                          ? "bg-red-10/70 border border-brand-red/30"
                          : "hover:bg-neutral-100"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-10 h-10 shrink-0 flex items-center justify-center"
                      >
                        {showMenuIcon && (
                          <Image
                            src={item.icon}
                            alt=""
                            width={40}
                            height={40}
                            sizes="40px"
                            quality={100}
                            loading="lazy"
                            decoding="async"
                            className="w-10 h-10 object-contain"
                          />
                        )}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`text-sm sm:text-base font-medium truncate ${
                            isActive
                              ? "text-brand-red"
                              : "text-brand-navy group-hover:text-brand-red"
                          }`}
                        >
                          {item.name}
                        </span>
                        <span className="text-xs text-neutral-600 truncate">
                          {item.desc}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* About */}
            <Link
              href="/about"
              prefetch={false}
              onClick={() => handleNavClick("/about")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors h-9 inline-flex items-center ${
                pathname === "/about"
                  ? "text-brand-red font-semibold"
                  : "text-brand-navy hover:text-brand-red"
              }`}
            >
              About
            </Link>

            {/* Blog */}
            <Link
              href="/blog"
              prefetch={false}
              onClick={() => handleNavClick("/blog")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors h-9 inline-flex items-center ${
                pathname === "/blog" || pathname.startsWith("/blog/")
                  ? "text-brand-red font-semibold"
                  : "text-brand-navy hover:text-brand-red"
              }`}
            >
              Blog
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              prefetch={false}
              onClick={() => handleNavClick("/contact")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors h-9 inline-flex items-center ${
                pathname === "/contact" ||
                (pathname === "/" && activeSection === "contact")
                  ? "text-brand-red font-semibold"
                  : "text-brand-navy hover:text-brand-red"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/#contact"
              prefetch={false}
              onClick={() => handleNavClick("/#contact")}
              className="group/cta btn-pill btn-primary-red text-base font-medium"
            >
              <span>Check availability</span>
              <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          </div>

          {/* Mobile Actions: Quick Call Button + Menu Toggle (lg:hidden) */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="tel:+919003009353"
              aria-label="Call SASH Broadband"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-red-10 text-brand-red hover:bg-brand-red hover:text-white transition-colors"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => {
                setMenuIconsReady(true);
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "Close main menu" : "Open main menu"}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-brand-navy/15 text-brand-navy hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Backdrop Overlay */}
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className={`lg:hidden fixed inset-0 top-[110px] sm:top-[126px] bg-brand-navy/40 backdrop-blur-xs z-40 transition-opacity duration-250 ease-[var(--ease-drawer)] ${
            mobileMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        />

        {/* Responsive Mobile Navigation Drawer (Animated with iOS drawer curve & overscroll-contain) */}
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal={mobileMenuOpen ? "true" : undefined}
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
          aria-label="Mobile navigation menu"
          className={`lg:hidden absolute top-full inset-x-0 max-h-[calc(100dvh-4.5rem)] sm:max-h-[calc(100dvh-5.5rem)] bg-white z-50 overflow-y-auto overscroll-contain border-t border-brand-navy/10 shadow-[0_20px_40px_rgba(1,13,59,0.18)] flex flex-col justify-between px-5 pt-4 pb-8 origin-top transition-[transform,opacity,visibility] duration-300 ease-[var(--ease-drawer)] ${
            mobileMenuOpen
              ? "visible opacity-100 translate-y-0 scale-y-100 pointer-events-auto"
              : "invisible opacity-0 -translate-y-2 scale-y-[0.98] pointer-events-none"
          }`}
        >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {/* Home */}
              <Link
                href="/"
                prefetch={false}
                onClick={() => handleNavClick("/")}
                className={`px-4 py-3 rounded-lg text-base font-medium min-h-[46px] flex items-center justify-between transition-colors ${
                  pathname === "/" && activeSection === "home"
                    ? "bg-red-10 text-brand-red"
                    : "text-brand-navy hover:bg-neutral-100"
                }`}
              >
                <span>Home</span>
              </Link>

              {/* Plans */}
              <Link
                href="/#plans"
                prefetch={false}
                onClick={() => handleNavClick("/#plans")}
                className={`px-4 py-3 rounded-lg text-base font-medium min-h-[46px] flex items-center justify-between transition-colors ${
                  pathname === "/" && activeSection === "plans"
                    ? "bg-red-10 text-brand-red"
                    : "text-brand-navy hover:bg-neutral-100"
                }`}
              >
                <span>Plans &amp; Pricing</span>
              </Link>

              {/* Mobile Services Accordion */}
              <div className="rounded-xl bg-neutral-100/80 border border-brand-navy/8 p-2 my-1">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className="w-full px-2.5 py-2 flex items-center justify-between text-xs font-mono uppercase tracking-wider font-semibold text-brand-navy cursor-pointer"
                >
                  <span className={isServicePage ? "text-brand-red font-semibold" : ""}>
                    Our Services
                  </span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180 text-brand-red" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {mobileServicesOpen && (
                  <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {SERVICE_LINKS.map((item) => {
                      const isActive = pathname === item.href;
                      const showMobileIcon = menuIconsReady || mobileMenuOpen;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          prefetch={false}
                          onClick={() => handleNavClick(item.href)}
                          className={`p-2.5 rounded-lg bg-white border min-h-[48px] flex items-center gap-3 transition-colors ${
                            isActive
                              ? "border-brand-red bg-red-10/40"
                              : "border-neutral-100 hover:border-brand-red/30"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-8 h-8 shrink-0 flex items-center justify-center"
                          >
                            {showMobileIcon && (
                              <Image
                                src={item.icon}
                                alt=""
                                width={32}
                                height={32}
                                sizes="32px"
                                quality={100}
                                loading="lazy"
                                decoding="async"
                                className="w-8 h-8 object-contain"
                              />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm truncate font-medium ${
                                isActive ? "text-brand-red" : "text-brand-navy"
                              }`}
                            >
                              {item.name}
                            </p>
                            <p className="text-xs text-neutral-600 truncate font-normal">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* About */}
              <Link
                href="/about"
                prefetch={false}
                onClick={() => handleNavClick("/about")}
                className={`px-4 py-3 rounded-lg text-base font-medium min-h-[46px] flex items-center justify-between transition-colors ${
                  pathname === "/about"
                    ? "bg-red-10 text-brand-red"
                    : "text-brand-navy hover:bg-neutral-100"
                }`}
              >
                <span>About Us</span>
              </Link>

              {/* Blog */}
              <Link
                href="/blog"
                prefetch={false}
                onClick={() => handleNavClick("/blog")}
                className={`px-4 py-3 rounded-lg text-base font-medium min-h-[46px] flex items-center justify-between transition-colors ${
                  pathname === "/blog" || pathname.startsWith("/blog/")
                    ? "bg-red-10 text-brand-red"
                    : "text-brand-navy hover:bg-neutral-100"
                }`}
              >
                <span>Blog</span>
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                prefetch={false}
                onClick={() => handleNavClick("/contact")}
                className={`px-4 py-3 rounded-lg text-base font-medium min-h-[46px] flex items-center justify-between transition-colors ${
                  pathname === "/contact" ||
                  (pathname === "/" && activeSection === "contact")
                    ? "bg-red-10 text-brand-red"
                    : "text-brand-navy hover:bg-neutral-100"
                }`}
              >
                <span>Contact</span>
              </Link>
            </nav>

            {/* Mobile Drawer Footer CTAs & Contact Details */}
            <div className="mt-6 pt-5 border-t border-brand-navy/10 flex flex-col gap-3">
              <Link
                href="/#contact"
                prefetch={false}
                onClick={() => handleNavClick("/#contact")}
                className="group/mcta btn-pill btn-primary-red w-full text-center text-sm sm:text-base font-medium flex items-center justify-center gap-2"
              >
                <span>Check availability</span>
                <ChevronRight className="size-4 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/mcta:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
              <a
                href="tel:+919003009353"
                className="btn-pill btn-ghost-white w-full text-center text-sm sm:text-base font-medium flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4 text-brand-red"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call +91 90030 09353</span>
              </a>

              <div className="pt-2 flex flex-col items-center gap-1 text-xs text-neutral-600 text-center">
                <a
                  href="mailto:sashbroadband@gmail.com"
                  className="font-medium text-brand-navy hover:underline"
                >
                  sashbroadband@gmail.com
                </a>
                <span>Mon–Sat, 9:00 AM–6:00 PM • Thiruvallur, TN</span>
              </div>
            </div>
        </div>
      </header>
    </>
  );
}
