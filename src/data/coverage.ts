export interface CoverageArea {
  slug: string;
  name: string;
  district: string;
  pincodes: string[];
  nearbyAreas: string[];
  services: {
    title: string;
    href: string;
    summary: string;
  }[];
  installTimeline: string;
  localNote: string;
}

/**
 * TODO: Fill with verified street/corridor coverage facts, exact feeder box areas,
 * and local installation SLAs before promoting these pages in navigation.
 */
export const COVERAGE_AREAS: CoverageArea[] = [
  {
    slug: "thiruvallur",
    name: "Thiruvallur Town & Jaya Nagar",
    district: "Thiruvallur District",
    pincodes: ["602001", "602003"],
    nearbyAreas: [
      "Jaya Nagar",
      "Bazaar Street",
      "Kakkalur",
      "Manavala Nagar",
      "Putlur",
    ],
    services: [
      {
        title: "Unlimited FTTH Home Broadband",
        href: "/broadband-services",
        summary:
          "Single-mode optical fibre to your home starting at ₹650/month with free installation and dual-band Wi-Fi router.",
      },
      {
        title: "1:1 Dedicated Internet Leased Line",
        href: "/lease-line",
        summary:
          "Symmetrical uncontended enterprise circuits with static IP pools and local NOC dispatch.",
      },
      {
        title: "SME Business Internet & CCTV",
        href: "/sme-internet",
        summary:
          "Priority QoS routing for retail shops, clinics, offices, and IP CCTV surveillance in Thiruvallur.",
      },
    ],
    installTimeline: "24 to 48 hours after doorstep optical feasibility check", // TODO: Verify exact SLA per locality
    localNote:
      "Served directly from our Kondancheri, Perambakkam Network Operations Centre (NOC) and local fusion splicing fleet.", // TODO: Add specific street/ward coverage notes
  },
  {
    slug: "perambakkam-kadambattur",
    name: "Perambakkam & Kadambattur",
    district: "Tiruvallur District",
    pincodes: ["631203"],
    nearbyAreas: [
      "Perambakkam",
      "Kadambattur",
      "Mappedu",
      "Vengathur",
    ],
    services: [
      {
        title: "Unlimited FTTH Home Broadband",
        href: "/broadband-services",
        summary:
          "Direct GPON optical fibre broadband for homes and gated communities across the Perambakkam–Kadambattur corridor.",
      },
      {
        title: "SME Business Internet",
        href: "/sme-internet",
        summary:
          "High-uptime commercial fibre for local businesses, warehouses, schools, and healthcare clinics.",
      },
      {
        title: "HD IP CCTV Surveillance",
        href: "/cctv",
        summary:
          "Turnkey IP67 outdoor and indoor CCTV camera installation with live mobile monitoring.",
      },
    ],
    installTimeline: "24 to 48 hours after doorstep optical feasibility check", // TODO: Verify exact SLA per locality
    localNote:
      "Supported by our Kondancheri, Perambakkam Network Operations Centre (NOC) and mobile field splicing team for rapid installation and maintenance.", // TODO: Add specific village/township coverage notes
  },
];

export function getCoverageAreaBySlug(slug: string): CoverageArea | undefined {
  return COVERAGE_AREAS.find((area) => area.slug === slug);
}
