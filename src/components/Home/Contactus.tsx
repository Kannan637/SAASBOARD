"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollTriggerTitle } from "@/components/ui/scroll-trigger-title";
import MobileContactCta from "@/components/Home/MobileContactCta";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Home,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import {
  AppleReveal,
} from "@/components/ui/apple-scroll";
import { Button } from "@/components/ui/button";
import LoadingState from "@/components/ui/loading-state";
import { BUSINESS, getPrimaryGbpOffice } from "@/lib/site";
import { trackLead, trackPhoneClick } from "@/lib/analytics";

export const PLAN_DROPDOWN_OPTIONS = [
  "Personal Pack — 50 Mbps (₹650/month)",
  "Family Pack — 100 Mbps (₹799/month)",
  "Corporate Pack — Business Fibre (₹1,499/month)",
  "1:1 Dedicated Internet Leased Line",
  "SME Business Internet",
  "HD IP CCTV Surveillance",
  "Private Multi-Site Intranet",
] as const;

const primaryOffice = getPrimaryGbpOffice();

export const SASH_OFFICE_NAME = BUSINESS.legalName;
export const SASH_OFFICE_ADDRESS = primaryOffice.fullFormatted;

export const SASH_GOOGLE_MAPS_EMBED_URL = primaryOffice.mapsEmbedUrl;

export const SASH_GOOGLE_MAPS_SEARCH_URL = primaryOffice.mapsSearchUrl;

function resolveMatchingPlanOption(
  planHint?: string,
  interestHint?: string
): string {
  const combined = `${planHint ?? ""} ${interestHint ?? ""}`.toLowerCase();
  if (combined.includes("personal") || combined.includes("50 mbps")) {
    return PLAN_DROPDOWN_OPTIONS[0];
  }
  if (combined.includes("family") || combined.includes("100 mbps")) {
    return PLAN_DROPDOWN_OPTIONS[1];
  }
  if (combined.includes("corporate") || combined.includes("1,499")) {
    return PLAN_DROPDOWN_OPTIONS[2];
  }
  if (combined.includes("leased")) {
    return PLAN_DROPDOWN_OPTIONS[3];
  }
  if (combined.includes("sme") || combined.includes("business")) {
    return PLAN_DROPDOWN_OPTIONS[4];
  }
  if (combined.includes("cctv")) {
    return PLAN_DROPDOWN_OPTIONS[5];
  }
  if (combined.includes("intranet")) {
    return PLAN_DROPDOWN_OPTIONS[6];
  }
  return PLAN_DROPDOWN_OPTIONS[0];
}

type CustomerType = "home" | "company";

function resolveDefaultCustomerType(
  planHint?: string,
  interestHint?: string
): CustomerType {
  const combined = `${planHint ?? ""} ${interestHint ?? ""}`.toLowerCase();
  if (
    combined.includes("company") ||
    combined.includes("business") ||
    combined.includes("sme") ||
    combined.includes("corporate") ||
    combined.includes("leased") ||
    combined.includes("intranet")
  ) {
    return "company";
  }
  return "home";
}

interface FormState {
  customerType: CustomerType;
  fullName: string;
  mobile: string;
  selectedPlan: string;
  email: string;
  companyName: string;
  address: string;
  city: string;
  livesInApartment: "yes" | "no";
  message: string;
  website: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  selectedPlan?: string;
  email?: string;
  companyName?: string;
  address?: string;
  city?: string;
  captcha?: string;
  form?: string;
}

interface TurnstileRenderOptions {
  sitekey: string;
  theme?: "light" | "dark" | "auto";
  callback?: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SITE_KEY = (
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""
).trim();
const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export default function Contactus({
  defaultInterest = "Home broadband",
  defaultPlan = "",
}: {
  defaultInterest?: string;
  defaultPlan?: string;
}) {
  const pathname = usePathname();
  const isDedicatedContactPage = pathname === "/contact";
  const [form, setForm] = useState<FormState>({
    customerType: resolveDefaultCustomerType(defaultPlan, defaultInterest),
    fullName: "",
    mobile: "",
    selectedPlan: resolveMatchingPlanOption(defaultPlan, defaultInterest),
    email: "",
    companyName: "",
    address: "",
    city: "",
    livesInApartment: "no",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStage, setSubmitStage] = useState<"sending" | "confirming">(
    "sending"
  );
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [shouldLoadTurnstile, setShouldLoadTurnstile] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const contactSectionRef = useRef<HTMLElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const formLoadedAtRef = useRef<number | null>(null);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!isSubmitting) return;
    const timerId = window.setTimeout(() => {
      setSubmitStage("confirming");
    }, 1200);
    return () => {
      window.clearTimeout(timerId);
    };
  }, [isSubmitting]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || shouldLoadTurnstile) return;
    const el = contactSectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => {
        setShouldLoadTurnstile(true);
      });
      return () => window.cancelAnimationFrame(rafId);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadTurnstile(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadTurnstile]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !shouldLoadTurnstile) return;

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled) return;
      const container = turnstileContainerRef.current;
      if (!container || !window.turnstile) return;
      if (turnstileWidgetIdRef.current !== null) return;

      turnstileWidgetIdRef.current = window.turnstile.render(container, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "light",
        callback: (token: string) => {
          setCaptchaToken(token);
          setErrors((prev) =>
            prev.captcha ? { ...prev, captcha: undefined } : prev
          );
        },
        "expired-callback": () => {
          setCaptchaToken("");
          if (turnstileWidgetIdRef.current && window.turnstile) {
            window.turnstile.reset(turnstileWidgetIdRef.current);
          }
        },
        "error-callback": () => {
          setCaptchaToken("");
        },
      });
    };

    if (window.turnstile) {
      renderWidget();
      return () => {
        cancelled = true;
        if (turnstileWidgetIdRef.current !== null && window.turnstile) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${TURNSTILE_SCRIPT_SRC}"]`
    );

    const handleScriptLoad = () => {
      renderWidget();
    };

    const handleScriptError = () => {
      if (!cancelled) {
        setCaptchaToken("");
      }
    };

    if (existingScript) {
      existingScript.addEventListener("load", handleScriptLoad);
      existingScript.addEventListener("error", handleScriptError);
      return () => {
        cancelled = true;
        existingScript.removeEventListener("load", handleScriptLoad);
        existingScript.removeEventListener("error", handleScriptError);
        if (turnstileWidgetIdRef.current !== null && window.turnstile) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.dataset.turnstileScript = "true";
    script.addEventListener("load", handleScriptLoad);
    script.addEventListener("error", handleScriptError);
    document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener("load", handleScriptLoad);
      script.removeEventListener("error", handleScriptError);
      if (turnstileWidgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [shouldLoadTurnstile]);

  const handleFormFocusCapture = () => {
    if (TURNSTILE_SITE_KEY && !shouldLoadTurnstile) {
      setShouldLoadTurnstile(true);
    }
  };

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || shouldLoadMap) return;
    if (typeof IntersectionObserver === "undefined") {
      const rafId = window.requestAnimationFrame(() => {
        setShouldLoadMap(true);
      });
      return () => window.cancelAnimationFrame(rafId);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  // Sync optional query params (?plan=...&interest=...) when navigated from inner/other pages
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get("plan");
    const interestParam = params.get("interest");
    if (!planParam && !interestParam) return;

    const rafId = window.requestAnimationFrame(() => {
      setForm((prev) => ({
        ...prev,
        selectedPlan: resolveMatchingPlanOption(
          planParam || undefined,
          interestParam || undefined
        ),
      }));
    });

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Listen for plan selection events dispatched from Pricing / Business cards
  useEffect(() => {
    function handleSelectPlanEvent(e: Event) {
      const customEvent = e as CustomEvent<{
        planName?: string;
        price?: string;
        speed?: string;
        interest?: string;
      }>;
      if (customEvent.detail) {
        const { planName, interest } = customEvent.detail;
        setSubmittedSuccess(false);
        setForm((prev) => ({
          ...prev,
          customerType: resolveDefaultCustomerType(planName, interest),
          selectedPlan: resolveMatchingPlanOption(planName, interest),
        }));
      }
    }

    window.addEventListener("sash:select-plan", handleSelectPlanEvent);
    return () => {
      window.removeEventListener("sash:select-plan", handleSelectPlanEvent);
    };
  }, []);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your name.";
    }

    const cleanedMobile = form.mobile.replace(/[\s-]/g, "");
    if (!cleanedMobile) {
      newErrors.mobile = "Please enter your 10-digit mobile number.";
    } else if (!/^(?:\+91)?[6-9]\d{9}$/.test(cleanedMobile)) {
      newErrors.mobile =
        "Enter a valid 10-digit mobile number (e.g., 9003009353).";
    }

    if (!form.selectedPlan.trim()) {
      newErrors.selectedPlan = "Please select a plan option.";
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (form.customerType === "company") {
      if (!form.companyName.trim() || form.companyName.trim().length < 2) {
        newErrors.companyName = "Please enter your company name.";
      }
      if (!form.address.trim() || form.address.trim().length < 4) {
        newErrors.address = "Please enter your company address.";
      }
      if (!form.city.trim() || form.city.trim().length < 2) {
        newErrors.city = "Please enter your city.";
      }
    } else {
      if (!form.address.trim() || form.address.trim().length < 4) {
        newErrors.address = "Please enter your home address.";
      }
    }

    if (TURNSTILE_SITE_KEY && !captchaToken) {
      newErrors.captcha =
        "Please complete the verification check before submitting.";
    }

    return newErrors;
  };

  const resetCaptcha = () => {
    if (!TURNSTILE_SITE_KEY) return;
    setCaptchaToken("");
    if (turnstileWidgetIdRef.current !== null && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedSuccess(false);
      setErrors(validationErrors);
      return;
    }

    setSubmittedSuccess(false);
    setErrors({});
    setSubmitStage("sending");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerType: form.customerType,
          fullName: form.fullName.trim(),
          mobile: form.mobile.trim(),
          selectedPlan: form.selectedPlan,
          email: form.email.trim(),
          companyName:
            form.customerType === "company" ? form.companyName.trim() : "",
          address: form.address.trim(),
          city: form.customerType === "company" ? form.city.trim() : "",
          livesInApartment:
            form.customerType === "home" ? form.livesInApartment : undefined,
          message: form.message.trim(),
          sourcePage:
            typeof window !== "undefined" ? window.location.pathname : "/",
          website: form.website,
          formLoadedAt: formLoadedAtRef.current ?? Date.now(),
          consentTimestamp: new Date().toISOString(),
          ...(TURNSTILE_SITE_KEY ? { captchaToken } : {}),
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setErrors({
          form:
            data.error ||
            "Could not submit your request. Please call us at +91 90030 09353.",
        });
      } else {
        trackLead(form.selectedPlan);
        setSubmittedSuccess(true);
        formLoadedAtRef.current = Date.now();
        setForm({
          customerType: form.customerType,
          fullName: "",
          mobile: "",
          selectedPlan: PLAN_DROPDOWN_OPTIONS[0],
          email: "",
          companyName: "",
          address: "",
          city: "",
          livesInApartment: "no",
          message: "",
          website: "",
        });
      }
    } catch {
      setErrors({
        form: "Network error while submitting. Please call +91 90030 09353 or chat on WhatsApp.",
      });
    } finally {
      resetCaptcha();
      setIsSubmitting(false);
      setSubmitStage("sending");
    }
  };

  const baseInputClass = (hasError?: boolean) =>
    `w-full h-9.5 pl-9 pr-3 rounded-xl bg-white border text-base sm:text-sm font-normal text-brand-navy placeholder:text-neutral-600/55 transition-[border-color,box-shadow] duration-150 focus:outline-none focus:ring-3 ${hasError
      ? "border-brand-red focus:border-brand-red focus:ring-brand-red/15"
      : "border-brand-navy/15 hover:border-brand-navy/30 focus:border-brand-red focus:ring-brand-red/12"
    }`;

  return (
    <>
      {!isDedicatedContactPage && (
        <div className="lg:hidden">
          <MobileContactCta />
        </div>
      )}
      <section
        id="contact"
        ref={contactSectionRef}
        data-apple-manual="true"
        aria-labelledby="contact-heading"
        className={`${
          isDedicatedContactPage ? "block" : "hidden lg:block"
        } bg-white text-brand-navy section-padding`}
      >
      <div className="container-sash">
        {/* Centered Section Header */}
        <AppleReveal className="max-w-2xl mx-auto text-center flex flex-col items-center mb-8 sm:mb-16 lg:mb-20">
          <p className="eyebrow-label mb-3.5">Contact &amp; Location</p>
          <ScrollTriggerTitle
            as={isDedicatedContactPage ? "h1" : "h2"}
            id="contact-heading"
            text="Get connected with SASH Broadband"
            highlight="SASH Broadband"
            className="text-brand-navy text-3xl sm:text-4xl lg:text-[44px] text-balance mb-3.5"
          />
          <p className="text-neutral-600 text-sm sm:text-base font-normal leading-relaxed">
            Select your preferred plan or service below and send us a message.
            Our team in Tiruvallur District will reach out promptly.
          </p>
        </AppleReveal>

        {/* Unified Outer Container with Footer Background; Mobile: Form First, Company Info Bottom; Desktop: Info Left, Form Right */}
        <div className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] bg-brand-navy p-3 sm:p-6 lg:p-8 xl:p-9 mb-10 sm:mb-14 lg:mb-16 shadow-[0_16px_40px_rgba(1,13,59,0.18)]">
          {/* Footer-Matching Gradient & Arch Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          >
            <div className="absolute inset-0 bg-linear-to-b from-[#000000] via-[#010D3B] to-[#010722]" />
            <Image
              src="/Footer/footer-9-sash-bg.svg"
              alt=""
              fill
              quality={100}
              sizes="(max-width: 1440px) calc(100vw - 32px), 1376px"
              loading="eager"
              aria-hidden="true"
              className="object-cover select-none opacity-90"
            />
            <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[1000px] max-w-[130vw] h-[340px] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(222,3,2,0.75)_0%,rgba(255,59,58,0.4)_40%,transparent_75%)] blur-2xl" />
            <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/75 via-black/25 to-transparent" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 xl:gap-14 items-stretch">
            {/* Company Information Column (Bottom on mobile, Left on desktop) */}
            <div className="lg:col-span-6 flex order-2 lg:order-1">
              <div className="w-full p-2 sm:p-3 lg:p-4 flex flex-col justify-between divide-y divide-white/15 text-white">
                {/* Office Locations (Centralized from src/lib/site.ts) */}
                <div className="flex items-start gap-3.5 sm:gap-4 pb-4 sm:pb-5">
                  <div className="w-10 h-10 rounded-lg bg-brand-red text-white flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-3">
                    <h3 className="text-white !text-base sm:!text-lg font-semibold leading-snug tracking-normal">
                      {SASH_OFFICE_NAME}
                    </h3>
                    {BUSINESS.offices.map((office) => (
                      <div key={office.id} className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6B6A]">
                          {office.label}
                        </p>
                        <address className="not-italic text-white/80 text-sm leading-relaxed font-normal">
                          {office.fullFormatted}
                        </address>
                        <a
                          href={office.mapsSearchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-brand-red transition-colors underline underline-offset-4"
                        >
                          <span>Open {office.city} in Google Maps</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Phone (Tap to call) */}
                <div className="flex items-start gap-3.5 sm:gap-4 py-4 sm:py-5">
                  <div className="w-10 h-10 rounded-lg bg-brand-red text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white !text-base sm:!text-lg font-semibold leading-snug tracking-normal">
                      Phone (Tap to call)
                    </h3>
                    <p className="mt-1">
                      <a
                        href={BUSINESS.phoneTel}
                        onClick={trackPhoneClick}
                        className="text-white font-medium text-base sm:text-lg hover:underline tabular-nums"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5 sm:gap-4 py-4 sm:py-5">
                  <div className="w-10 h-10 rounded-lg bg-brand-red text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white !text-base sm:!text-lg font-semibold leading-snug tracking-normal">
                      Email Support &amp; Sales
                    </h3>
                    <p className="mt-1">
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="text-white/90 font-normal text-sm sm:text-base underline underline-offset-4 hover:text-white transition-colors break-all"
                      >
                        {BUSINESS.email}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Office Hours & 24/7 Support */}
                <div className="flex items-start gap-3.5 sm:gap-4 pt-4 sm:pt-5">
                  <div className="w-10 h-10 rounded-lg bg-brand-red text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white !text-base sm:!text-lg font-semibold leading-snug tracking-normal">
                      Office Hours &amp; Support
                    </h3>
                    <p className="text-white/80 text-sm mt-1 font-normal leading-relaxed">
                      Mon – Sat, 9:00 AM to 6:00 PM &bull; 24/7 Customer Support
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* White Form Container (First on mobile, Right on desktop) */}
            <div className="lg:col-span-6 flex order-1 lg:order-2">
              <div className="relative overflow-hidden w-full rounded-[22px] sm:rounded-[26px] bg-white border border-black/[0.06] p-4 sm:p-5 lg:p-6 flex flex-col shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
                {/* Form Header */}
                <div className="pb-3 mb-3.5 border-b border-brand-navy/10 flex items-center justify-between gap-2">
                  <h3 className="text-brand-navy !text-lg sm:!text-xl font-semibold tracking-normal leading-snug">
                    Send us a message
                  </h3>
                  <span className="inline-flex min-h-6 items-center justify-center rounded-full bg-red-10 px-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-red-hover shrink-0">
                    Enquiry Form
                  </span>
                </div>

                {/* Accessible Live Status Region */}
                {(submittedSuccess || errors.form) && (
                  <div aria-live="polite" aria-atomic="true" className="mb-5">
                    {submittedSuccess && (
                      <div
                        role="status"
                        className="p-4 sm:p-5 rounded-xl bg-brand-navy text-white border border-brand-red/60"
                      >
                        <div className="flex items-start gap-3">
                          <span className="w-8 h-8 rounded-lg bg-brand-red text-white flex items-center justify-center shrink-0 mt-0.5">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-sm sm:text-base font-medium text-white">
                              Thank you! Your message has been sent.
                            </p>
                            <p className="text-xs sm:text-sm text-white/85 mt-1 font-normal">
                              Our team will contact you shortly, or call us
                              directly at{" "}
                              <a
                                href="tel:+919003009353"
                                className="font-medium underline text-white"
                              >
                                +91 90030 09353
                              </a>
                              .
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {errors.form && (
                      <div
                        role="alert"
                        className="p-4 rounded-lg bg-red-10 border border-brand-red/40 text-brand-red font-medium text-sm"
                      >
                        {errors.form}
                      </div>
                    )}
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  onFocusCapture={handleFormFocusCapture}
                  noValidate
                  aria-busy={isSubmitting}
                  className="relative flex-1 flex flex-col justify-between gap-3.5"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] w-px h-px opacity-0 pointer-events-none overflow-hidden"
                  >
                    <input
                      type="text"
                      name="sash_hp_check"
                      tabIndex={-1}
                      autoComplete="new-password"
                      value={form.website}
                      onChange={(e) =>
                        setForm({ ...form, website: e.target.value })
                      }
                    />
                  </div>
                  <fieldset
                    disabled={isSubmitting}
                    className="space-y-2.5 min-w-0 transition-opacity duration-200 disabled:opacity-60"
                  >
                    {/* 0: Home / Company Animated Slider Toggle */}
                    <div
                      role="radiogroup"
                      aria-label="Connection Type"
                      className="relative grid grid-cols-2 p-1 rounded-full bg-neutral-100 border border-brand-navy/10"
                    >
                      {/* Sliding active indicator pill */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-brand-red shadow-sm transition-transform duration-250 ease-[var(--ease-out)] ${
                          form.customerType === "company"
                            ? "translate-x-full"
                            : "translate-x-0"
                        }`}
                      />
                      <button
                        type="button"
                        role="radio"
                        aria-checked={form.customerType === "home"}
                        onClick={() => {
                          setForm((prev) => ({
                            ...prev,
                            customerType: "home",
                          }));
                          setErrors((prev) => ({
                            ...prev,
                            companyName: undefined,
                            city: undefined,
                            address: undefined,
                          }));
                        }}
                        className={`relative z-10 inline-flex h-8.5 items-center justify-center gap-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                          form.customerType === "home"
                            ? "text-white"
                            : "text-brand-navy/75 hover:text-brand-navy"
                        }`}
                      >
                        <Home className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Home</span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={form.customerType === "company"}
                        onClick={() => {
                          setForm((prev) => ({
                            ...prev,
                            customerType: "company",
                          }));
                          setErrors((prev) => ({
                            ...prev,
                            companyName: undefined,
                            city: undefined,
                            address: undefined,
                          }));
                        }}
                        className={`relative z-10 inline-flex h-8.5 items-center justify-center gap-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                          form.customerType === "company"
                            ? "text-white"
                            : "text-brand-navy/75 hover:text-brand-navy"
                        }`}
                      >
                        <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Company</span>
                      </button>
                    </div>

                    {/* 1 & 2: Name + Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div>
                        <label
                          htmlFor="lead-fullName"
                          className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                        >
                          Name <span className="text-brand-red">*</span>
                        </label>
                        <div className="relative">
                          <User
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                            aria-hidden="true"
                          />
                          <input
                            id="lead-fullName"
                            name="fullName"
                            type="text"
                            required
                            maxLength={100}
                            autoComplete="name"
                            value={form.fullName}
                            onChange={(e) => {
                              setForm({ ...form, fullName: e.target.value });
                              if (errors.fullName)
                                setErrors({ ...errors, fullName: undefined });
                            }}
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={
                              errors.fullName ? "error-fullName" : undefined
                            }
                            placeholder="Enter your name"
                            className={baseInputClass(Boolean(errors.fullName))}
                          />
                        </div>
                        {errors.fullName && (
                          <p
                            id="error-fullName"
                            role="alert"
                            className="mt-1 text-xs font-medium text-brand-red"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="lead-mobile"
                          className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                        >
                          Number <span className="text-brand-red">*</span>
                        </label>
                        <div className="relative">
                          <Phone
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                            aria-hidden="true"
                          />
                          <input
                            id="lead-mobile"
                            name="mobile"
                            type="tel"
                            inputMode="tel"
                            required
                            maxLength={20}
                            autoComplete="tel"
                            value={form.mobile}
                            onChange={(e) => {
                              setForm({ ...form, mobile: e.target.value });
                              if (errors.mobile)
                                setErrors({ ...errors, mobile: undefined });
                            }}
                            aria-invalid={Boolean(errors.mobile)}
                            aria-describedby={
                              errors.mobile ? "error-mobile" : undefined
                            }
                            placeholder="+91 90030 09353"
                            className={baseInputClass(Boolean(errors.mobile))}
                          />
                        </div>
                        {errors.mobile && (
                          <p
                            id="error-mobile"
                            role="alert"
                            className="mt-1 text-xs font-medium text-brand-red"
                          >
                            {errors.mobile}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 3 & 4: Dropdown Plan Options + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div>
                        <label
                          htmlFor="lead-selectedPlan"
                          className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                        >
                          Plan Options <span className="text-brand-red">*</span>
                        </label>
                        <div
                          className={`relative flex items-center justify-between gap-2 w-full h-9.5 px-3 rounded-xl bg-white border transition-[border-color,box-shadow] duration-150 focus-within:ring-3 ${errors.selectedPlan
                              ? "border-brand-red focus-within:border-brand-red focus-within:ring-brand-red/15"
                              : "border-brand-navy/15 hover:border-brand-navy/30 focus-within:border-brand-red focus-within:ring-brand-red/12"
                            }`}
                        >
                          <span className="min-w-0 flex-1 truncate text-base sm:text-sm font-normal text-brand-navy select-none">
                            {form.selectedPlan}
                          </span>
                          <ChevronDown
                            className="w-4 h-4 shrink-0 text-brand-navy/55 pointer-events-none"
                            aria-hidden="true"
                          />
                          <select
                            id="lead-selectedPlan"
                            name="selectedPlan"
                            value={form.selectedPlan}
                            onChange={(e) => {
                              setForm({ ...form, selectedPlan: e.target.value });
                              if (errors.selectedPlan)
                                setErrors({
                                  ...errors,
                                  selectedPlan: undefined,
                                });
                            }}
                            aria-invalid={Boolean(errors.selectedPlan)}
                            aria-describedby={
                              errors.selectedPlan
                                ? "error-selectedPlan"
                                : undefined
                            }
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-base sm:text-sm"
                          >
                            {PLAN_DROPDOWN_OPTIONS.map((planOption) => (
                              <option
                                key={planOption}
                                value={planOption}
                                className="bg-white text-brand-navy"
                              >
                                {planOption}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.selectedPlan && (
                          <p
                            id="error-selectedPlan"
                            role="alert"
                            className="mt-1 text-xs font-medium text-brand-red"
                          >
                            {errors.selectedPlan}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="lead-email"
                          className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                        >
                          Email
                        </label>
                        <div className="relative">
                          <Mail
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                            aria-hidden="true"
                          />
                          <input
                            id="lead-email"
                            name="email"
                            type="email"
                            maxLength={254}
                            autoComplete="email"
                            value={form.email}
                            onChange={(e) => {
                              setForm({ ...form, email: e.target.value });
                              if (errors.email)
                                setErrors({ ...errors, email: undefined });
                            }}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                              errors.email ? "error-email" : undefined
                            }
                            placeholder="you@example.com"
                            className={baseInputClass(Boolean(errors.email))}
                          />
                        </div>
                        {errors.email && (
                          <p
                            id="error-email"
                            role="alert"
                            className="mt-1 text-xs font-medium text-brand-red"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 4b: Conditional Fields based on Home vs Company */}
                    {form.customerType === "company" ? (
                      <div className="space-y-3.5 sm:space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                          <div>
                            <label
                              htmlFor="lead-companyName"
                              className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                            >
                              Company Name{" "}
                              <span className="text-brand-red">*</span>
                            </label>
                            <div className="relative">
                              <Building2
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                                aria-hidden="true"
                              />
                              <input
                                id="lead-companyName"
                                name="companyName"
                                type="text"
                                required
                                maxLength={150}
                                autoComplete="organization"
                                value={form.companyName}
                                onChange={(e) => {
                                  setForm({
                                    ...form,
                                    companyName: e.target.value,
                                  });
                                  if (errors.companyName)
                                    setErrors({
                                      ...errors,
                                      companyName: undefined,
                                    });
                                }}
                                aria-invalid={Boolean(errors.companyName)}
                                aria-describedby={
                                  errors.companyName
                                    ? "error-companyName"
                                    : undefined
                                }
                                placeholder="Enter company name"
                                className={baseInputClass(
                                  Boolean(errors.companyName)
                                )}
                              />
                            </div>
                            {errors.companyName && (
                              <p
                                id="error-companyName"
                                role="alert"
                                className="mt-1 text-xs font-medium text-brand-red"
                              >
                                {errors.companyName}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="lead-city"
                              className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                            >
                              City <span className="text-brand-red">*</span>
                            </label>
                            <div className="relative">
                              <MapPin
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                                aria-hidden="true"
                              />
                              <input
                                id="lead-city"
                                name="city"
                                type="text"
                                required
                                maxLength={100}
                                autoComplete="address-level2"
                                value={form.city}
                                onChange={(e) => {
                                  setForm({ ...form, city: e.target.value });
                                  if (errors.city)
                                    setErrors({ ...errors, city: undefined });
                                }}
                                aria-invalid={Boolean(errors.city)}
                                aria-describedby={
                                  errors.city ? "error-city" : undefined
                                }
                                placeholder="e.g., Thiruvallur, Chennai"
                                className={baseInputClass(Boolean(errors.city))}
                              />
                            </div>
                            {errors.city && (
                              <p
                                id="error-city"
                                role="alert"
                                className="mt-1 text-xs font-medium text-brand-red"
                              >
                                {errors.city}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="lead-company-address"
                            className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                          >
                            Company Address{" "}
                            <span className="text-brand-red">*</span>
                          </label>
                          <div className="relative">
                            <MapPin
                              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                              aria-hidden="true"
                            />
                            <input
                              id="lead-company-address"
                              name="address"
                              type="text"
                              required
                              maxLength={300}
                              autoComplete="street-address"
                              value={form.address}
                              onChange={(e) => {
                                setForm({ ...form, address: e.target.value });
                                if (errors.address)
                                  setErrors({ ...errors, address: undefined });
                              }}
                              aria-invalid={Boolean(errors.address)}
                              aria-describedby={
                                errors.address ? "error-address" : undefined
                              }
                              placeholder="Office / industrial building street address"
                              className={baseInputClass(
                                Boolean(errors.address)
                              )}
                            />
                          </div>
                          {errors.address && (
                            <p
                              id="error-address"
                              role="alert"
                              className="mt-1 text-xs font-medium text-brand-red"
                            >
                              {errors.address}
                            </p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3.5 sm:space-y-4">
                        <div>
                          <label
                            htmlFor="lead-home-address"
                            className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                          >
                            Home Address{" "}
                            <span className="text-brand-red">*</span>
                          </label>
                          <div className="relative">
                            <MapPin
                              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                              aria-hidden="true"
                            />
                            <input
                              id="lead-home-address"
                              name="address"
                              type="text"
                              required
                              maxLength={300}
                              autoComplete="street-address"
                              value={form.address}
                              onChange={(e) => {
                                setForm({ ...form, address: e.target.value });
                                if (errors.address)
                                  setErrors({ ...errors, address: undefined });
                              }}
                              aria-invalid={Boolean(errors.address)}
                              aria-describedby={
                                errors.address ? "error-address" : undefined
                              }
                              placeholder="Door no, street, locality, landmark"
                              className={baseInputClass(
                                Boolean(errors.address)
                              )}
                            />
                          </div>
                          {errors.address && (
                            <p
                              id="error-address"
                              role="alert"
                              className="mt-1 text-xs font-medium text-brand-red"
                            >
                              {errors.address}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-brand-navy/12 bg-neutral-100/70 px-3.5 py-2.5">
                          <span className="text-xs sm:text-sm font-medium text-brand-navy">
                            Do you live in an apartment?
                          </span>
                          <div
                            role="radiogroup"
                            aria-label="Do you live in an apartment?"
                            className="inline-flex items-center gap-1.5 shrink-0"
                          >
                            {(["yes", "no"] as const).map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                role="radio"
                                aria-checked={form.livesInApartment === opt}
                                onClick={() =>
                                  setForm((prev) => ({
                                    ...prev,
                                    livesInApartment: opt,
                                  }))
                                }
                                className={`h-8 min-w-[60px] px-3.5 rounded-full text-xs font-medium transition-colors duration-150 cursor-pointer ${
                                  form.livesInApartment === opt
                                    ? "bg-brand-red text-white shadow-xs"
                                    : "bg-white text-brand-navy border border-brand-navy/15 hover:border-brand-navy/30"
                                }`}
                              >
                                {opt === "yes" ? "Yes" : "No"}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 5: Message */}
                    <div>
                      <label
                        htmlFor="lead-message"
                        className="block text-xs sm:text-sm font-medium text-brand-navy mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="lead-message"
                        name="message"
                        rows={2}
                        maxLength={2000}
                        enterKeyHint="send"
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        placeholder="Write your message or installation notes..."
                        className="w-full min-h-[58px] p-2.5 rounded-xl bg-white border border-brand-navy/15 hover:border-brand-navy/30 focus:border-brand-red focus:ring-3 focus:ring-brand-red/12 focus:outline-none text-base sm:text-sm font-normal text-brand-navy placeholder:text-neutral-600/55 transition-[border-color,box-shadow] duration-150 resize-none"
                      />
                    </div>
                  </fieldset>

                  {/* Send Message Submit CTA Button */}
                  <div className="pt-2 space-y-3">
                    {TURNSTILE_SITE_KEY ? (
                      <div className="space-y-1.5">
                        <div
                          ref={turnstileContainerRef}
                          className="min-h-[65px] flex items-center"
                        />
                        {errors.captcha && (
                          <p
                            id="error-captcha"
                            role="alert"
                            className="text-xs font-medium text-brand-red"
                          >
                            {errors.captcha}
                          </p>
                        )}
                      </div>
                    ) : null}
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="w-full h-10.5 min-h-[42px] text-sm sm:text-base group/primary cursor-pointer font-medium rounded-full disabled:opacity-90 disabled:cursor-wait"
                    >
                      {isSubmitting ? (
                        <LoadingState
                          variant="Drive"
                          tone="inverted"
                          label={
                            submitStage === "confirming"
                              ? "Confirming with SASH team..."
                              : "Sending your enquiry..."
                          }
                          labelClassName="text-base font-medium"
                        />
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ChevronRight
                            className="size-4 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/primary:translate-x-0.5 motion-reduce:transition-none"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </Button>
                    <p className="text-[11px] sm:text-xs text-neutral-600 leading-relaxed text-center">
                      By submitting this form, you consent to SASH Broadband
                      contacting you via phone, SMS, or WhatsApp regarding plans
                      and availability in accordance with our{" "}
                      <Link
                        href="/privacy-policy"
                        className="underline hover:text-brand-red transition-colors"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 12-Column Interactive Map Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <AppleReveal className="lg:col-span-12">
            <div className="rounded-[32px] overflow-hidden border border-black/[0.06] bg-neutral-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white px-5 py-3.5 border-b border-black/[0.06]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg bg-red-10 text-brand-red shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-brand-navy truncate">
                    {SASH_OFFICE_ADDRESS}
                  </p>
                </div>
                <a
                  href={SASH_GOOGLE_MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy hover:bg-navy-80 px-3.5 py-1.5 text-xs font-medium text-white transition-colors shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div
                ref={mapContainerRef}
                className="relative h-[320px] sm:h-[380px] w-full bg-neutral-100"
              >
                {shouldLoadMap ? (
                  <iframe
                    title={`SASH Broadband Private Limited Map Location - ${SASH_OFFICE_ADDRESS}`}
                    src={SASH_GOOGLE_MAPS_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full bg-white"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-neutral-600">
                    Loading Tiruvallur office map...
                  </div>
                )}
              </div>
            </div>
          </AppleReveal>
        </div>
      </div>
    </section>
    </>
  );
}
