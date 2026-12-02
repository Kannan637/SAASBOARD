const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (vercelProdUrl ? `https://${vercelProdUrl}` : "https://www.sashbroadband.com")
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
      id: "thiruvallur",
      label: "Registered Office & NOC",
      street: "184/12B, Jaya Nagar Main Road, Jaya Nagar",
      city: "Thiruvallur",
      district: "Thiruvallur District",
      region: "Tamil Nadu",
      postalCode: "602001",
      country: "IN",
      fullFormatted:
        "184/12B, Jaya Nagar Main Road, Jaya Nagar, Thiruvallur-602001.",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=184%2F12B%2C%20Jaya%20Nagar%20Main%20Road%2C%20Jaya%20Nagar%2C%20Thiruvallur-602001&t=&z=15&ie=UTF8&iwloc=&output=embed",
      mapsSearchUrl:
        "https://www.google.com/maps/search/?api=1&query=184%2F12B+Jaya+Nagar+Main+Road+Jaya+Nagar+Thiruvallur-602001",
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
