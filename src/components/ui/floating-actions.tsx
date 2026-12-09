"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Phone, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { openLeadPopup } from "@/components/ui/lead-popup-modal";
import { LeadChatLauncherButton } from "@/components/LeadChat";
import { BUSINESS } from "@/lib/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

function WhatsAppIcon({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.068 0-12.8 5.732-12.8 12.8 0 2.257.589 4.46 1.708 6.404L3.092 28.8l6.556-1.72c1.883 1.028 4.004 1.57 6.356 1.57h.006c7.066 0 12.796-5.732 12.796-12.8 0-3.42-1.332-6.636-3.75-9.054C22.638 4.532 19.422 3.2 16.004 3.2zm0 23.29h-.005c-1.994 0-3.95-.536-5.656-1.548l-.406-.24-4.212 1.105 1.124-4.106-.264-.42c-1.112-1.768-1.7-3.812-1.7-5.914 0-5.876 4.782-10.658 10.664-10.658 2.848 0 5.524 1.11 7.538 3.124 2.012 2.014 3.12 4.692 3.12 7.54 0 5.878-4.782 10.66-10.203 10.66zm5.848-7.984c-.32-.16-1.896-.936-2.19-1.042-.294-.108-.508-.16-.722.16-.214.32-.828 1.042-1.016 1.256-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.848-1.594-1.898-1.782-2.218-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.562.16-.186.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.738-.988-2.38-.26-.624-.526-.54-.722-.55-.186-.008-.4-.01-.614-.01-.214 0-.562.08-.856.4-.294.32-1.122 1.096-1.122 2.674s1.15 3.102 1.31 3.316c.16.214 2.262 3.454 5.48 4.844.766.33 1.364.528 1.83.676.768.244 1.468.21 2.02.128.616-.092 1.896-.776 2.164-1.524.268-.748.268-1.39.188-1.524-.08-.134-.294-.214-.614-.374z" />
    </svg>
  );
}

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      // Reveal desktop Go-to-Top button after 320px
      setIsVisible(y > 320);
      // Reveal mobile bottom navbar as soon as the user scrolls past the Hero top (one scroll)
      setShowMobileNav(y > 120);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Mobile Centered Floating Footer Stack (Go-to-Top Pill + Bottom Nav Bar) */}
      <AnimatePresence>
        {showMobileNav && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-[calc(0.875rem+env(safe-area-inset-bottom,0px))] left-1/2 -translate-x-1/2 z-45 flex flex-col items-center gap-2 w-[calc(100vw-1.5rem)] max-w-[380px] md:hidden"
          >
            {/* Compact Wide-Pill Go To Top Button centered above bottom navbar */}
            <AnimatePresence>
              {isVisible && (
                <motion.button
                  type="button"
                  onClick={scrollToTop}
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.95 }}
                  transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                  aria-label="Scroll to top of page"
                  className="self-end mr-1 inline-flex h-7 w-11 items-center justify-center rounded-full bg-white/95 hover:bg-brand-red text-brand-navy hover:text-white border border-brand-navy/15 hover:border-brand-red shadow-[0_4px_14px_rgba(1,13,59,0.14)] backdrop-blur-md transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-out)] active:scale-95 cursor-pointer"
                >
                  <ArrowUp className="size-3.5 stroke-[2.5] shrink-0" aria-hidden="true" />
                </motion.button>
              )}
            </AnimatePresence>

            <nav
              aria-label="Mobile quick contact bar"
              className="grid grid-cols-3 items-center gap-2 w-full rounded-full bg-white/95 backdrop-blur-md border border-brand-navy/12 shadow-[0_8px_28px_rgba(1,13,59,0.16)] p-2"
            >
              <a
                href={BUSINESS.phoneTel}
                onClick={trackPhoneClick}
                aria-label={`Call SASH Broadband at ${BUSINESS.phoneDisplay}`}
                className="inline-flex w-full h-13 min-h-[52px] items-center justify-center gap-1.5 rounded-full bg-brand-navy hover:bg-navy-80 px-2.5 text-[13px] font-medium text-white whitespace-nowrap transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
              >
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>

              <button
                type="button"
                onClick={() => openLeadPopup()}
                aria-label="Book SASH Broadband connection now"
                className="inline-flex w-full h-13 min-h-[52px] items-center justify-center gap-1.5 rounded-full bg-brand-red hover:bg-brand-red-hover px-2.5 text-[13px] font-medium text-white whitespace-nowrap shadow-xs transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer"
              >
                <Zap className="size-4 fill-current shrink-0" aria-hidden="true" />
                <span>Book Now</span>
              </button>

              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppClick}
                aria-label="Chat with SASH Broadband on WhatsApp"
                className="inline-flex w-full h-13 min-h-[52px] items-center justify-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] px-2.5 text-[13px] font-medium text-white whitespace-nowrap transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
              >
                <WhatsAppIcon className="size-4.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Bottom-Right Floating Quick Actions */}
      <aside
        aria-label="Floating quick actions"
        className="hidden md:flex fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-3 sm:bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:right-4 2xl:right-6 z-45 flex-col items-center gap-2.5"
      >
        {/* Go To Top Button (Positioned directly near and above WhatsApp button) */}
        <AnimatePresence>
          {isVisible && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 8 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              aria-label="Scroll to top of page"
              title="Go to top"
              className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-white/95 hover:bg-brand-red text-brand-navy hover:text-white border border-brand-navy/15 hover:border-brand-red shadow-[0_4px_16px_rgba(1,13,59,0.14)] hover:shadow-[0_6px_20px_rgba(222,3,2,0.32)] backdrop-blur-md transition-[transform,background-color,border-color,color,box-shadow] duration-160 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ArrowUp className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2.25]" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp Action Button */}
        <a
          href={BUSINESS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackWhatsAppClick}
          aria-label="Chat with SASH Broadband on WhatsApp"
          title="Chat on WhatsApp"
          className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_4px_16px_rgba(37,211,102,0.35)] transition-[transform,background-color] duration-160 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105 active:scale-95"
        >
          <WhatsAppIcon className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
        </a>

        {/* Floating LeadChat Gradient Launcher Button directly below WhatsApp */}
        <LeadChatLauncherButton />
      </aside>
    </>
  );
}

export default FloatingActions;
