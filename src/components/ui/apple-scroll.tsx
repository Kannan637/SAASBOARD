"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type gsapType from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

/**
 * Cubic-bezier tuple kept for Framer Motion carousel components (e.g. Hero)
 * alongside GSAP's `expo.out` curve.
 */
export const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface LoadedGsap {
  gsap: typeof gsapType;
  ScrollTrigger: typeof ScrollTriggerType;
}

type GsapTween = ReturnType<typeof gsapType.to>;
type GsapContext = ReturnType<typeof gsapType.context>;

let gsapLoadPromise: Promise<LoadedGsap> | null = null;
let gsapPluginsRegistered = false;

/**
 * Singleton async loader for GSAP + ScrollTrigger + ScrollToPlugin.
 * Keeps ~45KB gzipped of GSAP completely out of the synchronous root layout bundle.
 */
function loadGsap(): Promise<LoadedGsap> {
  if (!gsapLoadPromise) {
    gsapLoadPromise = Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("gsap/ScrollToPlugin"),
    ])
      .then(([gsapMod, scrollTriggerMod, scrollToMod]) => {
        const gsap = gsapMod.default;
        const { ScrollTrigger } = scrollTriggerMod;
        const { ScrollToPlugin } = scrollToMod;
        if (!gsapPluginsRegistered && typeof window !== "undefined") {
          gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
          ScrollTrigger.config({ ignoreMobileResize: true });
          gsapPluginsRegistered = true;
        }
        return { gsap, ScrollTrigger };
      })
      .catch((error) => {
        gsapLoadPromise = null;
        throw error;
      });
  }
  return gsapLoadPromise;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Schedules a callback after initial window load during settled browser idle time
 * (`3500ms` post-load settle + `requestIdleCallback` `{ timeout: 4000 }`) so GSAP
 * parse/init never competes with initial hydration, LCP, or Lighthouse Mobile TBT,
 * while scroll/wheel/touch/anchor interactions still load GSAP immediately in 0ms.
 */
function scheduleWhenIdle(callback: () => void): () => void {
  if (typeof window === "undefined") return () => { };

  let idleId: number | null = null;
  let timerId: ReturnType<typeof globalThis.setTimeout> | null = null;
  let loadListening = false;

  const enqueueIdle = () => {
    timerId = globalThis.setTimeout(() => {
      timerId = null;
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => callback(), {
          timeout: 4000,
        });
      } else {
        callback();
      }
    }, 3500);
  };

  const onWindowLoad = () => {
    loadListening = false;
    enqueueIdle();
  };

  if (document.readyState === "complete") {
    enqueueIdle();
  } else {
    loadListening = true;
    window.addEventListener("load", onWindowLoad, { once: true });
  }

  return () => {
    if (loadListening) {
      window.removeEventListener("load", onWindowLoad);
    }
    if (idleId !== null && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(idleId);
    }
    if (timerId !== null) {
      globalThis.clearTimeout(timerId);
    }
  };
}

/**
 * Triggers immediately if GSAP is already loaded/loading or as soon as the user
 * scrolls/interacts, otherwise waits quietly for post-load browser idle.
 */
function whenGsapReady(callback: () => void): () => void {
  if (typeof window === "undefined") return () => { };
  if (gsapLoadPromise !== null) {
    callback();
    return () => { };
  }

  let fired = false;
  let cancelIdle = () => { };

  const removeInteractionListeners = () => {
    window.removeEventListener("scroll", trigger);
    window.removeEventListener("wheel", trigger);
    window.removeEventListener("touchmove", trigger);
  };

  function trigger() {
    if (fired) return;
    fired = true;
    cancelIdle();
    removeInteractionListeners();
    callback();
  }

  window.addEventListener("scroll", trigger, { passive: true, once: true });
  window.addEventListener("wheel", trigger, { passive: true, once: true });
  window.addEventListener("touchmove", trigger, { passive: true, once: true });
  cancelIdle = scheduleWhenIdle(trigger);

  return () => {
    fired = true;
    cancelIdle();
    removeInteractionListeners();
  };
}

/**
 * Global GSAP Scroll & Route Section Choreographer
 * - Uses 100% native browser composited scrolling (zero blocking `wheel`
 *   hijacking so trackpads, notched mice, scrollbars, and sticky sections never snag).
 * - Smoothly scrolls same-page hash anchors via GSAP `ScrollToPlugin`.
 * - Defers GSAP loading until browser idle (or immediate anchor click) and debounces
 *   `ResizeObserver` refreshes (180ms) to avoid forced synchronous reflows.
 */
export function AppleSmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let gsapInstance: typeof gsapType | null = null;
    let scrollTriggerInstance: typeof ScrollTriggerType | null = null;
    let activeTween: GsapTween | null = null;
    let refreshTimerId: number | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const scheduleRefresh = () => {
      if (cancelled || !scrollTriggerInstance) return;
      if (refreshTimerId !== null) {
        window.clearTimeout(refreshTimerId);
      }
      refreshTimerId = window.setTimeout(() => {
        refreshTimerId = null;
        if (!cancelled && scrollTriggerInstance) {
          scrollTriggerInstance.refresh();
        }
      }, 180);
    };

    const attachResizeSync = () => {
      if (cancelled || resizeObserver || typeof ResizeObserver === "undefined") {
        return;
      }
      const mainEl = document.getElementById("main-content");
      if (!mainEl) return;

      let prevHeight: number | null = null;
      resizeObserver = new ResizeObserver((entries) => {
        const nextHeight = entries[0]?.contentRect.height ?? 0;
        if (prevHeight === null) {
          prevHeight = nextHeight;
          return;
        }
        if (Math.abs(nextHeight - prevHeight) < 1) return;
        prevHeight = nextHeight;
        scheduleRefresh();
      });
      resizeObserver.observe(mainEl);
    };

    const cancelIdle = whenGsapReady(() => {
      void loadGsap()
        .then(({ gsap, ScrollTrigger }) => {
          if (cancelled) return;
          gsapInstance = gsap;
          scrollTriggerInstance = ScrollTrigger;
          attachResizeSync();
        })
        .catch(() => { });
    });

    const onAnchorClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target instanceof Element ? e.target.closest("a") : null;
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      let hash = "";
      if (href.startsWith("#") && href.length > 1) {
        hash = href.slice(1);
      } else if (href.startsWith("/#") && pathname === "/") {
        hash = href.slice(2);
      }

      if (!hash) return;
      const hashEl = document.getElementById(hash);
      if (!hashEl) return;

      e.preventDefault();
      activeTween?.kill();

      if (prefersReducedMotion()) {
        const top = hashEl.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
        return;
      }

      const scrollWithGsap = (
        gsap: typeof gsapType,
        ScrollTrigger: typeof ScrollTriggerType
      ) => {
        if (cancelled) return;
        gsapInstance = gsap;
        scrollTriggerInstance = ScrollTrigger;
        attachResizeSync();
        activeTween?.kill();
        activeTween = gsap.to(window, {
          duration: 0.85,
          scrollTo: { y: hashEl, offsetY: 88, autoKill: true },
          ease: "power3.out",
          onComplete: () => ScrollTrigger.update(),
        });
      };

      if (gsapInstance && scrollTriggerInstance) {
        scrollWithGsap(gsapInstance, scrollTriggerInstance);
      } else {
        void loadGsap()
          .then(({ gsap, ScrollTrigger }) => {
            scrollWithGsap(gsap, ScrollTrigger);
          })
          .catch(() => {
            const top =
              hashEl.getBoundingClientRect().top + window.scrollY - 88;
            window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          });
      }
    };

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("load", scheduleRefresh);

    return () => {
      cancelled = true;
      cancelIdle();
      activeTween?.kill();
      if (refreshTimerId !== null) {
        window.clearTimeout(refreshTimerId);
      }
      resizeObserver?.disconnect();
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("load", scheduleRefresh);
    };
  }, [pathname]);

  return <>{children}</>;
}

export const GsapSmoothScrollProvider = AppleSmoothScrollProvider;

/**
 * AppleReveal: GSAP ScrollTrigger upward + scale + opacity entrance when scrolled into view
 */
export function AppleReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 32,
  scaleFrom = 0.97,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  scaleFrom?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || prefersReducedMotion()) return;

    let cancelled = false;
    let ctx: GsapContext | null = null;
    let cancelReady = () => { };

    const startAnimation = () => {
      cancelReady = whenGsapReady(() => {
        void loadGsap()
          .then(({ gsap }) => {
            if (cancelled || !ref.current) return;
            ctx = gsap.context(() => {
              gsap.fromTo(
                el,
                {
                  opacity: 0,
                  y: yOffset,
                  scale: scaleFrom,
                  willChange: "transform, opacity",
                },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.8,
                  delay,
                  ease: "expo.out",
                  clearProps: "willChange,transform",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    end: "bottom 10%",
                    toggleActions: "play pause resume pause",
                  },
                }
              );
            }, ref);
          })
          .catch(() => { });
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      startAnimation();
      return () => {
        cancelled = true;
        cancelReady();
        ctx?.revert();
      };
    }

    let isInitialCheck = true;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;
        const alreadyInInitialView =
          isInitialCheck &&
          entry.isIntersecting &&
          entry.boundingClientRect.top < viewportHeight * 0.88;
        isInitialCheck = false;

        if (!entry.isIntersecting) return;
        observer.disconnect();

        // Keep elements already visible above the fold crisp without flash of invisible content
        if (alreadyInInitialView) return;

        startAnimation();
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      cancelReady();
      ctx?.revert();
    };
  }, [delay, yOffset, scaleFrom]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * AppleStagger: GSAP ScrollTrigger container that staggers children cleanly
 */
export function AppleStagger({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || prefersReducedMotion()) return;

    let cancelled = false;
    let ctx: GsapContext | null = null;
    let cancelReady = () => { };

    const startAnimation = () => {
      cancelReady = whenGsapReady(() => {
        void loadGsap()
          .then(({ gsap }) => {
            if (cancelled || !ref.current) return;
            ctx = gsap.context(() => {
              const items = Array.from(
                el.querySelectorAll<HTMLElement>(
                  '[data-gsap-stagger-item="true"]'
                )
              ).filter(
                (item) => item.closest('[data-gsap-stagger-root="true"]') === el
              );

              if (items.length === 0) return;

              gsap.fromTo(
                items,
                {
                  opacity: 0,
                  y: 36,
                  scale: 0.96,
                  willChange: "transform, opacity",
                },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.8,
                  delay: 0.04,
                  stagger: 0.09,
                  ease: "expo.out",
                  clearProps: "willChange,transform",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    end: "bottom 10%",
                    toggleActions: "play pause resume pause",
                  },
                }
              );
            }, ref);
          })
          .catch(() => { });
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      startAnimation();
      return () => {
        cancelled = true;
        cancelReady();
        ctx?.revert();
      };
    }

    let isInitialCheck = true;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;
        const alreadyInInitialView =
          isInitialCheck &&
          entry.isIntersecting &&
          entry.boundingClientRect.top < viewportHeight * 0.88;
        isInitialCheck = false;

        if (!entry.isIntersecting) return;
        observer.disconnect();

        if (alreadyInInitialView) return;

        startAnimation();
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      cancelReady();
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={ref} data-gsap-stagger-root="true" className={className}>
      {children}
    </div>
  );
}

/**
 * AppleStaggerItem: Individual card/item inside an AppleStagger grid
 */
export function AppleStaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div data-gsap-stagger-item="true" className={className}>
      {children}
    </div>
  );
}

/**
 * AppleScrollScale: GSAP ScrollTrigger scrubbed scale + parallax entrance
 */
export function AppleScrollScale({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || prefersReducedMotion()) return;

    let cancelled = false;
    let ctx: GsapContext | null = null;
    let cancelReady = () => { };

    const startAnimation = () => {
      cancelReady = whenGsapReady(() => {
        void loadGsap()
          .then(({ gsap }) => {
            if (cancelled || !ref.current) return;
            ctx = gsap.context(() => {
              gsap.fromTo(
                el,
                {
                  scale: 0.95,
                  y: 28,
                  opacity: 0.5,
                  willChange: "transform, opacity",
                },
                {
                  scale: 1,
                  y: 0,
                  opacity: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 95%",
                    end: "top 42%",
                    scrub: 0.65,
                  },
                }
              );
            }, ref);
          })
          .catch(() => { });
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      startAnimation();
      return () => {
        cancelled = true;
        cancelReady();
        ctx?.revert();
      };
    }

    let isInitialCheck = true;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;
        const alreadyPastScrubZone =
          isInitialCheck &&
          entry.isIntersecting &&
          entry.boundingClientRect.top < viewportHeight * 0.42;
        isInitialCheck = false;

        if (!entry.isIntersecting) return;
        observer.disconnect();

        if (alreadyPastScrubZone) return;

        startAnimation();
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      cancelReady();
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * AppleParallax: Backwards-compatible alias / scrubbed vertical parallax wrapper
 */
export const AppleParallax = AppleScrollScale;
