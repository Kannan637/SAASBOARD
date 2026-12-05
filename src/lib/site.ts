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
        "https://www.openstreetmap.org/export/embed.html?bbox=79.8845%2C13.1323%2C79.9045%2C13.1523&layer=mapnik&marker=13.1423%2C79.8945",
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
