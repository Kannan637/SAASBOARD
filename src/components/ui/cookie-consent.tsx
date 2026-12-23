"use client";

import Link from "next/link";
import Script from "next/script";
import { Cookie } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  MANAGE_COOKIES_EVENT,
  NO_OPTIONAL_COOKIES,
  parseCookiePreferences,
  readCookiePreferences,
  saveCookiePreferences,
  subscribeCookiePreferences,
  type CookiePreferences,
} from "@/lib/cookie-consent";

const actionClass = "inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red motion-reduce:transition-none";
const serverSnapshot = () => undefined;

export function ManageCookiesButton() {
  return (
    <button
      type="button"
      className="min-h-6 cursor-pointer text-left underline-offset-2 hover:underline"
      onClick={() => window.dispatchEvent(new Event(MANAGE_COOKIES_EVENT))}
    >
      Manage cookies
    </button>
  );
}

function AnalyticsScripts({ measurementId }: { measurementId: string }) {
  return (
    <>
      <Script id="sash-analytics-init">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { window.dataLayer.push(arguments); };
          window.gtag('consent', 'default', {
            analytics_storage: 'granted', ad_storage: 'denied',
            ad_user_data: 'denied', ad_personalization: 'denied'
          });
          window.gtag('js', new Date());
          window.gtag('config', ${JSON.stringify(measurementId)}, {
            allow_google_signals: false, allow_ad_personalization_signals: false
          });
        `}
      </Script>
      <Script
        id="sash-analytics"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
    </>
  );
}

export function CookieConsent({ measurementId }: { measurementId?: string }) {
  const raw = useSyncExternalStore(subscribeCookiePreferences, readCookiePreferences, serverSnapshot);
  const preferences = parseCookiePreferences(raw);
  const [managing, setManaging] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const manageButton = useRef<HTMLElement | null>(null);
  const visible = raw !== undefined && (preferences === null || managing);

  useEffect(() => {
    function openPreferences() {
      manageButton.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setManaging(true);
    }
    window.addEventListener(MANAGE_COOKIES_EVENT, openPreferences);
    return () => window.removeEventListener(MANAGE_COOKIES_EVENT, openPreferences);
  }, []);

  useEffect(() => {
    if (managing) headingRef.current?.focus();
  }, [managing]);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!visible || !banner) return;
    const styles = document.documentElement.style;
    function setBannerHeight() {
      if (banner) styles.setProperty("--cookie-banner-height", `${banner.offsetHeight}px`);
    }
    setBannerHeight();
    const observer = new ResizeObserver(setBannerHeight);
    observer.observe(banner);
    return () => {
      observer.disconnect();
      styles.removeProperty("--cookie-banner-height");
    };
  }, [visible]);

  function closePreferences() {
    setManaging(false);
    manageButton.current?.focus({ preventScroll: true });
    manageButton.current = null;
  }

  function save(choice: CookiePreferences) {
    saveCookiePreferences(choice);
    closePreferences();
  }

  return (
    <>
      {measurementId && /^G-[A-Z0-9]+$/.test(measurementId) && preferences?.analytics && (
        <AnalyticsScripts measurementId={measurementId} />
      )}
      {visible && (
        <div
          ref={bannerRef}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[46] px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:px-6 sm:pb-[calc(1rem+env(safe-area-inset-bottom,0px))]"
        >
          <section
            aria-labelledby="cookie-consent-title"
            className="pointer-events-auto mx-auto grid max-h-[65dvh] max-w-[52rem] gap-3 overflow-y-auto rounded-[1.25rem] border border-brand-navy/12 bg-white p-3.5 text-brand-navy shadow-[0_12px_40px_rgba(1,13,59,0.2)] sm:gap-4 sm:p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-6 md:px-5"
          >
            <div className="flex items-start gap-3 sm:items-center">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-red/8 text-brand-red sm:size-11">
                <Cookie aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </span>
              <div>
                <h2 id="cookie-consent-title" ref={headingRef} tabIndex={-1} className="text-base font-semibold leading-tight tracking-tight sm:text-lg">
                  Your cookie choices
                </h2>
                <p className="mt-1 max-w-[42ch] text-sm leading-snug text-neutral-600">
                  Essential cookies keep the site working. Analytics cookies are optional.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 md:min-w-[16rem]">
              <button
                type="button"
                className={`${actionClass} bg-brand-red text-white hover:bg-brand-red-hover`}
                onClick={() => save({ ...NO_OPTIONAL_COOKIES, analytics: true })}
              >
                Accept
              </button>
              <button type="button" className={`${actionClass} border border-brand-navy/20 bg-white hover:bg-brand-navy/5`} onClick={() => save(NO_OPTIONAL_COOKIES)}>
                Deny
              </button>
              <Link href="/privacy-policy#cookies" className={`${actionClass} bg-brand-navy/5 underline-offset-4 hover:bg-brand-navy/10 hover:underline`}>
                Policy
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
