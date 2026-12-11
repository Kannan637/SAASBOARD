"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Phone, Home } from "lucide-react";
import { BUSINESS } from "@/lib/site";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error digest only in production without exposing internals to users
    console.error("[SASH_APP_ERROR]", error.digest ?? "unexpected_render_error");
  }, [error]);

  return (
    <section
      aria-labelledby="error-heading"
      className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-white text-brand-navy"
    >
      <div className="max-w-lg w-full text-center rounded-[28px] border border-brand-navy/10 bg-[#F8F9FC] p-8 sm:p-10 shadow-sm">
        <p className="eyebrow-label text-brand-red mb-3">Something went wrong</p>
        <h1
          id="error-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-brand-navy"
        >
          We hit an unexpected issue loading this page
        </h1>
        <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
          Please try again in a moment, or call our Tiruvallur support desk
          directly at{" "}
          <a
            href={BUSINESS.phoneTel}
            className="font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-red"
          >
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-6 text-sm font-medium text-white transition-colors cursor-pointer"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            <span>Try again</span>
          </button>

          <Link
            href="/"
            className="inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-full border border-brand-navy/15 bg-white hover:border-brand-navy/35 px-6 text-sm font-medium text-brand-navy transition-colors"
          >
            <Home className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <a
            href={BUSINESS.phoneTel}
            className="inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-full border border-brand-navy/15 bg-white hover:border-brand-navy/35 px-5 text-sm font-medium text-brand-navy transition-colors"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span>Call Support</span>
          </a>
        </div>
      </div>
    </section>
  );
}
