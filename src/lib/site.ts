const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (vercelProdUrl
    ? `https://${vercelProdUrl}`
    : "https://sashbroadband.vercel.app")
).replace(/\/+$/, "");

export interface OfficeLocation {
  id: string;
  label: string;
  street: string;
  city: string;
  district: string;
  region: string;
  postalCode: string;
  country: string;
  fullFormatted: string;
  mapsEmbedUrl: string;
  mapsSearchUrl: string;
  isGoogleBusinessProfile: boolean;
}

export const BUSINESS = {
  name: "SASH Broadband",
  legalName: "SASH Broadband Private Limited",
  phone: "+91-90030-09353",
  phoneDisplay: "+91 90030 09353",
  phoneTel: "tel:+919003009353",
  whatsappUrl:
    "https://wa.me/919003009353?text=Hello%20SASH%20Broadband%2C%20I%20would%20like%20to%20enquire%20about%20a%20fibre%20internet%20connection.",
  email: "sashbroadband@gmail.com",
  offices: [
    {
      id: "tiruvallur",
      label: "Registered Office & NOC",
      street: "184/12b, Jaya Nagar",
      city: "Tiruvallur",
      district: "Tiruvallur District",
      region: "Tamil Nadu",
      postalCode: "602001",
      country: "IN",
      fullFormatted:
        "SASH Broadband Private Limited, 184/12b, Jaya Nagar, Tiruvallur, Tiruvaloor, Tamil Nadu 602001",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=SASH+Broadband+Private+Limited,+184/12b,+Jaya+Nagar,+Tiruvallur,+Tamil+Nadu+602001&t=k&z=18&ie=UTF8&iwloc=B&output=embed",
      mapsSearchUrl:
        "https://www.google.com/maps/search/?api=1&query=SASH+Broadband+Private+Limited+184%2F12b+Jaya+Nagar+Tiruvallur+Tiruvaloor+Tamil+Nadu+602001",
      isGoogleBusinessProfile: true,
    },
  ] satisfies OfficeLocation[],
};

export function getPrimaryGbpOffice(): OfficeLocation {
  return (
    BUSINESS.offices.find((o) => o.isGoogleBusinessProfile) ??
    BUSINESS.offices[0]
  );
}

/**
 * TODO: Add real social media profile URLs for SASH Broadband (e.g.
 * { label: "Facebook", href: "https://www.facebook.com/sashbroadband" }).
 * Kept empty until real profile URLs are provided so the footer never links to generic facebook.com / x.com root domains.
 */
export const SOCIAL_LINKS: { label: string; href: string }[] = [];

export const SOCIAL_PROFILES = [
  {
    id: "instagram" as const,
    label: "Instagram",
    href:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ||
      "https://www.instagram.com/",
  },
  {
    id: "linkedin" as const,
    label: "LinkedIn",
    href:
      process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
      "https://www.linkedin.com/",
  },
  {
    id: "facebook" as const,
    label: "Facebook",
    href:
      process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() ||
      "https://www.facebook.com/",
  },
];
