"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { PLAN_DROPDOWN_OPTIONS } from "@/components/Home/Contactus";
import { Button } from "@/components/ui/button";
import LoadingState from "@/components/ui/loading-state";
import { trackLead } from "@/lib/analytics";

export type LeadCustomerType = "home" | "company";

export interface OpenLeadPopupOptions {
  customerType?: LeadCustomerType;
  selectedPlan?: string;
}

/**
 * Programmatically opens the global SASH Lead Popup Modal from any CTA button.
 */
export function openLeadPopup(options?: OpenLeadPopupOptions): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<OpenLeadPopupOptions>("sash:open-lead-popup", {
      detail: options ?? {},
    })
  );
}

interface PopupFormState {
  customerType: LeadCustomerType;
  fullName: string;
  mobile: string;
  selectedPlan: string;
  companyName: string;
  address: string;
  city: string;
  livesInApartment: "yes" | "no";
  website: string;
}

interface PopupFormErrors {
  fullName?: string;
  mobile?: string;
  companyName?: string;
  address?: string;
  city?: string;
  captcha?: string;
  form?: string;
}

const POPUP_SESSION_KEY = "sash_lead_popup_seen_v1";
const POPUP_DELAY_MS = 10_000;
const TURNSTILE_SITE_KEY = (
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""
).trim();
const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function resolvePopupPlan(hint?: string): string {
  if (!hint) return PLAN_DROPDOWN_OPTIONS[1];
  const exact = PLAN_DROPDOWN_OPTIONS.find((p) => p === hint);
  if (exact) return exact;
  const lower = hint.toLowerCase();
  if (lower.includes("personal") || lower.includes("50")) {
    return PLAN_DROPDOWN_OPTIONS[0];
  }
  if (lower.includes("family") || lower.includes("100")) {
    return PLAN_DROPDOWN_OPTIONS[1];
  }
  if (lower.includes("corporate") || lower.includes("1,499")) {
    return PLAN_DROPDOWN_OPTIONS[2];
  }
  if (lower.includes("leased")) {
    return PLAN_DROPDOWN_OPTIONS[3];
  }
  if (lower.includes("sme") || lower.includes("business")) {
    return PLAN_DROPDOWN_OPTIONS[4];
  }
  if (lower.includes("cctv")) {
    return PLAN_DROPDOWN_OPTIONS[5];
  }
  if (lower.includes("intranet")) {
    return PLAN_DROPDOWN_OPTIONS[6];
  }
  return PLAN_DROPDOWN_OPTIONS[1];
}

export function LeadPopupModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<PopupFormState>({
    customerType: "home",
    fullName: "",
    mobile: "",
    selectedPlan: PLAN_DROPDOWN_OPTIONS[1],
    companyName: "",
    address: "",
    city: "",
    livesInApartment: "no",
    website: "",
  });
  const [errors, setErrors] = useState<PopupFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");

  const formLoadedAtRef = useRef<number>(0);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  // Auto-open once per session after 10s (skip on /contact where full form is visible)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname === "/contact") return;
    if (window.sessionStorage.getItem(POPUP_SESSION_KEY) === "1") return;

    const timerId = window.setTimeout(() => {
      if (window.sessionStorage.getItem(POPUP_SESSION_KEY) === "1") return;
      window.sessionStorage.setItem(POPUP_SESSION_KEY, "1");
      formLoadedAtRef.current = Date.now();
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timerId);
  }, [pathname]);

  // Listen for CTA button triggers across the site
  useEffect(() => {
    function handleOpenEvent(event: Event) {
      const custom = event as CustomEvent<OpenLeadPopupOptions>;
      const detail = custom.detail;
      if (detail?.customerType || detail?.selectedPlan) {
        setForm((prev) => ({
          ...prev,
          customerType: detail.customerType ?? prev.customerType,
          selectedPlan: detail.selectedPlan
            ? resolvePopupPlan(detail.selectedPlan)
            : prev.selectedPlan,
        }));
      }
      setSubmittedSuccess(false);
      setErrors({});
      formLoadedAtRef.current = Date.now();
      setIsOpen(true);
    }

    window.addEventListener("sash:open-lead-popup", handleOpenEvent);
    return () =>
      window.removeEventListener("sash:open-lead-popup", handleOpenEvent);
  }, []);

  // Lock body scroll & close on Escape when open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Lazy-render Cloudflare Turnstile only when modal is open & site key exists
  useEffect(() => {
    if (!isOpen || !TURNSTILE_SITE_KEY || typeof window === "undefined") return;
    let isCancelled = false;

    const renderWidget = () => {
      if (
        isCancelled ||
        !turnstileContainerRef.current ||
        !window.turnstile ||
        turnstileWidgetIdRef.current !== null
      ) {
        return;
      }
      turnstileWidgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "light",
          callback: (token: string) => {
            setCaptchaToken(token);
            setErrors((prev) => ({ ...prev, captcha: undefined }));
          },
          "expired-callback": () => setCaptchaToken(""),
          "error-callback": () => setCaptchaToken(""),
        }
      );
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        `script[src="${TURNSTILE_SCRIPT_SRC}"]`
      );
      if (existingScript) {
        existingScript.addEventListener("load", renderWidget, { once: true });
      } else {
        const script = document.createElement("script");
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.addEventListener("load", renderWidget, { once: true });
        document.head.appendChild(script);
      }
    }

    return () => {
      isCancelled = true;
      if (turnstileWidgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const closePopup = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(POPUP_SESSION_KEY, "1");
    }
    setIsOpen(false);
  };

  const validate = (): PopupFormErrors => {
    const next: PopupFormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your name.";
    }
    const cleanedMobile = form.mobile.replace(/[\s-]/g, "");
    if (!cleanedMobile) {
      next.mobile = "Please enter your 10-digit mobile number.";
    } else if (!/^(?:\+91)?[6-9]\d{9}$/.test(cleanedMobile)) {
      next.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (form.customerType === "company") {
      if (!form.companyName.trim() || form.companyName.trim().length < 2) {
        next.companyName = "Please enter your company name.";
      }
      if (!form.address.trim() || form.address.trim().length < 4) {
        next.address = "Please enter your company address.";
      }
      if (!form.city.trim() || form.city.trim().length < 2) {
        next.city = "Please enter your city.";
      }
    } else {
      if (!form.address.trim() || form.address.trim().length < 4) {
        next.address = "Please enter your home address.";
      }
    }
    if (TURNSTILE_SITE_KEY && !captchaToken) {
      next.captcha = "Please complete the verification check.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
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
          companyName:
            form.customerType === "company" ? form.companyName.trim() : "",
          address: form.address.trim(),
          city: form.customerType === "company" ? form.city.trim() : "",
          livesInApartment:
            form.customerType === "home" ? form.livesInApartment : undefined,
          sourcePage:
            typeof window !== "undefined"
              ? `${window.location.pathname}#popup`
              : "/#popup",
          website: form.website,
          formLoadedAt: formLoadedAtRef.current || Date.now() - 2000,
          ...(TURNSTILE_SITE_KEY ? { captchaToken } : {}),
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setErrors({
          form:
            data.error ||
            "Could not submit your request. Please call +91 90030 09353.",
        });
      } else {
        trackLead(form.selectedPlan);
        setSubmittedSuccess(true);
      }
    } catch {
      setErrors({
        form: "Network error. Please call +91 90030 09353 or try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full h-9.5 pl-9 pr-3 rounded-xl bg-white border text-sm text-brand-navy placeholder:text-neutral-500/70 transition-[border-color,box-shadow] duration-150 focus:outline-none focus:ring-3 ${
      hasError
        ? "border-brand-red focus:border-brand-red focus:ring-brand-red/15"
        : "border-brand-navy/15 hover:border-brand-navy/30 focus:border-brand-red focus:ring-brand-red/12"
    }`;

  const sideImageSrc =
    form.customerType === "company"
      ? "/Hero/Gemini_Generated_Image_tq0ml1tq0ml1tq0m.png"
      : "/Hero/broadband-hero-v2.png";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-brand-navy/65 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePopup();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[88dvh] overflow-hidden rounded-[24px] bg-white border border-black/[0.08] shadow-[0_24px_64px_rgba(1,13,59,0.32)] grid grid-cols-1 md:grid-cols-12">
        {/* Close button */}
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close enquiry popup"
          className="absolute top-3 right-3 z-30 inline-flex items-center justify-center size-8 rounded-full bg-white/90 md:bg-neutral-100 text-brand-navy hover:bg-brand-red hover:text-white shadow-xs transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Left Side: Editorial Image Panel */}
        <div className="relative md:col-span-5 h-28 sm:h-32 md:h-auto md:min-h-[420px] bg-brand-navy overflow-hidden shrink-0">
          <Image
            src={sideImageSrc}
            alt={
              form.customerType === "company"
                ? "SASH Broadband SME & Enterprise Fibre Connectivity"
                : "SASH Broadband High-Speed Home Fibre Connectivity"
            }
            fill
            quality={100}
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover object-[72%_25%] select-none transition-all duration-300"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/35 to-black/20"
          />

          {/* Top Brand Pill */}
          <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5 md:p-6 text-white">
            <div className="inline-flex items-center self-start rounded-full bg-brand-red px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white shadow-xs">
              SASH Fibre · Tamil Nadu
            </div>

            <div className="hidden md:block space-y-3">
              <p className="text-xl lg:text-2xl font-normal tracking-[-0.035em] leading-[1.08em] text-white">
                {form.customerType === "company"
                  ? "Dedicated Fibre Built for Business."
                  : "Faster Speeds. Just for Your Home."}
              </p>
              <ul className="space-y-2 text-xs text-white/90">
                <li className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-brand-red shrink-0" aria-hidden="true" />
                  <span>Symmetrical speeds up to 1 Gbps</span>
                </li>
                <li className="flex items-center gap-2">
                  <Wifi className="w-3.5 h-3.5 text-brand-red shrink-0" aria-hidden="true" />
                  <span>Free installation &amp; unlimited data</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-red shrink-0" aria-hidden="true" />
                  <span>24/7 local Thiruvallur support team</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Side: Lead Form Panel */}
        <div className="md:col-span-7 overflow-y-auto max-h-[calc(88dvh-7rem)] md:max-h-[88dvh] p-4 sm:p-5 lg:p-5.5">
          {/* Header */}
          <div className="pr-9 mb-3">
            <span className="inline-flex items-center rounded-full bg-red-10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand-red mb-1.5">
              Free Installation · Instant Callback
            </span>
            <h2
              id="lead-popup-title"
              className="text-lg sm:text-xl font-normal tracking-[-0.035em] leading-[1.08em] text-brand-navy"
            >
              Check Fibre Availability
            </h2>
          </div>

          {submittedSuccess ? (
            <div className="py-8 text-center space-y-4">
              <div className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-brand-navy">
                  Enquiry Received!
                </h3>
                <p className="mt-1 text-sm text-neutral-600">
                  Thank you! Our team will reach out shortly to confirm
                  availability and schedule your free setup.
                </p>
              </div>
              <Button
                type="button"
                onClick={closePopup}
                className="w-full h-11 rounded-full cursor-pointer"
              >
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
              {/* Honeypot */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] w-px h-px opacity-0 pointer-events-none overflow-hidden"
              >
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm({ ...form, website: e.target.value })
                  }
                />
              </div>

              {errors.form && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-10 border border-brand-red/20 px-3.5 py-2.5 text-xs font-medium text-brand-red"
                >
                  {errors.form}
                </div>
              )}

              {/* Home / Company Animated Slider */}
              <div
                role="radiogroup"
                aria-label="Connection Type"
                className="relative grid grid-cols-2 p-1 rounded-full bg-neutral-100 border border-brand-navy/10"
              >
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
                    setForm((prev) => ({ ...prev, customerType: "home" }));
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
                  <Home className="w-4 h-4" aria-hidden="true" />
                  <span>Home</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={form.customerType === "company"}
                  onClick={() => {
                    setForm((prev) => ({ ...prev, customerType: "company" }));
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
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Company</span>
                </button>
              </div>

              {/* Name & Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="popup-fullName"
                    className="block text-xs font-medium text-brand-navy mb-1"
                  >
                    Name <span className="text-brand-red">*</span>
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                      aria-hidden="true"
                    />
                    <input
                      id="popup-fullName"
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
                      placeholder="Your name"
                      className={inputClass(Boolean(errors.fullName))}
                    />
                  </div>
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-[11px] text-brand-red">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="popup-mobile"
                    className="block text-xs font-medium text-brand-navy mb-1"
                  >
                    Mobile <span className="text-brand-red">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                      aria-hidden="true"
                    />
                    <input
                      id="popup-mobile"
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
                      placeholder="+91 90030 09353"
                      className={inputClass(Boolean(errors.mobile))}
                    />
                  </div>
                  {errors.mobile && (
                    <p role="alert" className="mt-1 text-[11px] text-brand-red">
                      {errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              {/* Plan Select */}
              <div>
                <label
                  htmlFor="popup-plan"
                  className="block text-xs font-medium text-brand-navy mb-1"
                >
                  Plan / Service
                </label>
                <div className="relative">
                  <select
                    id="popup-plan"
                    value={form.selectedPlan}
                    onChange={(e) =>
                      setForm({ ...form, selectedPlan: e.target.value })
                    }
                    className="w-full h-9.5 pl-3 pr-8 appearance-none rounded-xl bg-white border border-brand-navy/15 hover:border-brand-navy/30 focus:border-brand-red focus:ring-3 focus:ring-brand-red/12 focus:outline-none text-sm text-brand-navy cursor-pointer"
                  >
                    {PLAN_DROPDOWN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/55"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Conditional Home vs Company Fields */}
              {form.customerType === "company" ? (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="popup-companyName"
                        className="block text-xs font-medium text-brand-navy mb-1"
                      >
                        Company Name <span className="text-brand-red">*</span>
                      </label>
                      <div className="relative">
                        <Building2
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                          aria-hidden="true"
                        />
                        <input
                          id="popup-companyName"
                          type="text"
                          required
                          maxLength={150}
                          autoComplete="organization"
                          value={form.companyName}
                          onChange={(e) => {
                            setForm({ ...form, companyName: e.target.value });
                            if (errors.companyName)
                              setErrors({ ...errors, companyName: undefined });
                          }}
                          placeholder="Company name"
                          className={inputClass(Boolean(errors.companyName))}
                        />
                      </div>
                      {errors.companyName && (
                        <p
                          role="alert"
                          className="mt-1 text-[11px] text-brand-red"
                        >
                          {errors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-city"
                        className="block text-xs font-medium text-brand-navy mb-1"
                      >
                        City <span className="text-brand-red">*</span>
                      </label>
                      <div className="relative">
                        <MapPin
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                          aria-hidden="true"
                        />
                        <input
                          id="popup-city"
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
                          placeholder="Thiruvallur / Chennai"
                          className={inputClass(Boolean(errors.city))}
                        />
                      </div>
                      {errors.city && (
                        <p
                          role="alert"
                          className="mt-1 text-[11px] text-brand-red"
                        >
                          {errors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="popup-company-address"
                      className="block text-xs font-medium text-brand-navy mb-1"
                    >
                      Company Address <span className="text-brand-red">*</span>
                    </label>
                    <div className="relative">
                      <MapPin
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                        aria-hidden="true"
                      />
                      <input
                        id="popup-company-address"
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
                        placeholder="Office / industrial street address"
                        className={inputClass(Boolean(errors.address))}
                      />
                    </div>
                    {errors.address && (
                      <p
                        role="alert"
                        className="mt-1 text-[11px] text-brand-red"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div>
                    <label
                      htmlFor="popup-home-address"
                      className="block text-xs font-medium text-brand-navy mb-1"
                    >
                      Home Address <span className="text-brand-red">*</span>
                    </label>
                    <div className="relative">
                      <MapPin
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-navy/45"
                        aria-hidden="true"
                      />
                      <input
                        id="popup-home-address"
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
                        placeholder="Door no, street, locality"
                        className={inputClass(Boolean(errors.address))}
                      />
                    </div>
                    {errors.address && (
                      <p
                        role="alert"
                        className="mt-1 text-[11px] text-brand-red"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-brand-navy/12 bg-neutral-100/70 px-3 py-2">
                    <span className="text-xs font-medium text-brand-navy">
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
                          className={`h-7.5 min-w-[52px] px-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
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

              {TURNSTILE_SITE_KEY ? (
                <div className="space-y-1">
                  <div
                    ref={turnstileContainerRef}
                    className="min-h-[65px] flex items-center"
                  />
                  {errors.captcha && (
                    <p role="alert" className="text-[11px] text-brand-red">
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
                className="w-full h-10 rounded-full text-sm font-medium cursor-pointer"
              >
                {isSubmitting ? (
                  <LoadingState
                    variant="Drive"
                    tone="inverted"
                    label="Sending your enquiry..."
                    labelClassName="text-sm font-medium"
                  />
                ) : (
                  <>
                    <span>Get Free Callback</span>
                    <ChevronRight
                      className="size-4 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </>
                )}
              </Button>

              <p className="text-[11px] text-neutral-500 text-center leading-relaxed">
                By submitting, you agree to our{" "}
                <Link
                  href="/privacy-policy"
                  onClick={closePopup}
                  className="underline hover:text-brand-red"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
