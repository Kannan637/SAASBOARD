import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Footer9 } from "@/components/ui/footer-9";
import { FloatingActions } from "@/components/ui/floating-actions";
import { ManageCookiesButton } from "@/components/ui/cookie-consent";
import {
  BUSINESS,
  SOCIAL_LINKS,
  SOCIAL_PROFILES,
  getPrimaryGbpOffice,
} from "@/lib/site";
import { TAMIL_NADU_LOCATIONS } from "@/data/locations";

const primaryOffice = getPrimaryGbpOffice();

const FOOTER_SOCIAL_LINKS = [
  { label: BUSINESS.phoneDisplay, href: BUSINESS.phoneTel },
  {
    label: "WhatsApp Support",
    href: BUSINESS.whatsappUrl,
  },
  ...SOCIAL_LINKS,
  {
    label: `${primaryOffice.street}, ${primaryOffice.city}, TN ${primaryOffice.postalCode}`,
    href: "/contact",
  },
];

const FOOTER_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Plans", href: "/#plans" },
  { label: "Broadband", href: "/broadband-services" },
  { label: "Leased Line", href: "/lease-line" },
  { label: "SME Internet", href: "/sme-internet" },
  { label: "CCTV", href: "/cctv" },
  { label: "Intranet", href: "/intranet" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_LOCATION_LINKS = TAMIL_NADU_LOCATIONS.map((loc) => ({
  label: loc.shortLabel,
  href: `/${loc.slug}`,
}));

const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

export default function Footer() {
  return (
    <>
      <div className="[&_footer_a]:inline-flex [&_footer_a]:min-h-6 [&_footer_a]:items-center">
        <Footer9
          heading={"Ready for Faster\nFibre Connectivity?"}
          email={BUSINESS.email}
          emailHref={`mailto:${BUSINESS.email}`}
          socialLinks={FOOTER_SOCIAL_LINKS}
          socialIcons={SOCIAL_PROFILES}
          brandLogo={
            <Link
              href="/"
              prefetch={false}
              className="inline-flex items-center bg-white rounded-sm px-3.5 py-2"
              aria-label={`${BUSINESS.legalName} - Home`}
            >
              <Image
                src="/Logo/sashbroadband.png"
                alt="SASH Broadband - High Speed Networks"
                width={82}
                height={40}
                sizes="96px"
                quality={100}
                loading="lazy"
                decoding="async"
                className="h-10 w-auto object-contain"
              />
            </Link>
          }
          navLinks={FOOTER_NAV_LINKS}
          locationLinks={FOOTER_LOCATION_LINKS}
          locationDropdownLabel="Locations"
          copyright={`© 2026 ${BUSINESS.legalName}. All rights reserved`}
          legalLinks={FOOTER_LEGAL_LINKS}
          legalAction={<ManageCookiesButton />}
        />
      </div>

      {/* Floating Quick Action Buttons: Go to Top & WhatsApp */}
      <FloatingActions />
    </>
  );
}
