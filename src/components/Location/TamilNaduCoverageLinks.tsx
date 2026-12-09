import React from "react";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import { TAMIL_NADU_LOCATIONS } from "@/data/locations";
import { BUSINESS } from "@/lib/site";
import { LeadChatTriggerButton } from "@/components/LeadChat";

export interface TamilNaduCoverageLinksProps {
  currentSlug?: string;
  availabilityNote?: string;
}

export default function TamilNaduCoverageLinks({
  currentSlug,
  availabilityNote,
}: TamilNaduCoverageLinksProps) {
  const locations = TAMIL_NADU_LOCATIONS.filter(
    (loc) => loc.slug !== currentSlug
  );

  return (
    <section
      aria-labelledby="tn-coverage-heading"
      className="bg-white text-brand-navy py-12 sm:py-16 border-t border-black/[0.06]"
    >
      <div className="container-sash">
        <div className="rounded-[26px] border border-black/[0.07] bg-neutral-100/60 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="eyebrow-label text-brand-red-hover mb-2.5">
                Tamil Nadu Broadband Coverage &amp; Enquiries
              </p>
              <h2
                id="tn-coverage-heading"
                className="text-brand-navy text-2xl sm:text-3xl font-medium tracking-tight"
              >
                Explore broadband availability across Tamil Nadu
              </h2>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                {availabilityNote ??
                  "Headquartered in Tiruvallur, SASH Broadband serves residential and business fiber enquiries across Tamil Nadu. Select a city below or contact us to check availability at your address."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <LeadChatTriggerButton className="inline-flex h-11 min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-brand-red hover:bg-brand-red-hover px-5 text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer">
                <span>Check Availability</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </LeadChatTriggerButton>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-white border border-brand-navy/15 hover:border-brand-navy/35 px-4 text-xs sm:text-sm font-medium text-brand-navy transition-colors"
              >
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>

          <nav aria-label="Tamil Nadu broadband service locations">
            <ul className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.08] hover:border-brand-red/40 hover:text-brand-red px-3.5 py-1.5 text-xs sm:text-sm font-medium text-brand-navy transition-colors"
                  >
                    <MapPin
                      className="size-3.5 text-brand-red shrink-0"
                      aria-hidden="true"
                    />
                    <span>Broadband in {loc.shortLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-5 pt-4 border-t border-black/[0.06] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-neutral-600">
            <span className="font-medium text-brand-navy">Quick guides:</span>
            <Link
              href="/broadband-services"
              className="hover:text-brand-red underline-offset-4 hover:underline"
            >
              FTTH Broadband Plans
            </Link>
            <Link
              href="/lease-line"
              className="hover:text-brand-red underline-offset-4 hover:underline"
            >
              1:1 Dedicated Leased Lines
            </Link>
            <Link
              href="/sme-internet"
              className="hover:text-brand-red underline-offset-4 hover:underline"
            >
              SME Business Broadband
            </Link>
            <Link
              href="/blog"
              className="hover:text-brand-red underline-offset-4 hover:underline"
            >
              Broadband Guides &amp; Blog
            </Link>
            <Link
              href="/contact"
              className="hover:text-brand-red underline-offset-4 hover:underline"
            >
              Official Contact Page
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
