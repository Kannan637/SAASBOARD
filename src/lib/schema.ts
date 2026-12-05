import { SITE_URL, BUSINESS } from "@/lib/site";

export const breadcrumbSchema = (
  items: { name: string; path: string }[]
): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

export const blogPostingSchema = (post: {
  slug: string;
  title: string;
  description: string;
  isoDate: string;
  imageSrc: string;
  authorName: string;
}): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.description,
  image: post.imageSrc.startsWith("http")
    ? post.imageSrc
    : `${SITE_URL}${post.imageSrc}`,
  datePublished: post.isoDate,
  dateModified: post.isoDate,
  author: {
    "@type": "Person",
    name: post.authorName,
  },
  publisher: {
    "@type": "Organization",
    name: BUSINESS.legalName,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/Logo/sashbroadband.png`,
    },
  },
  mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
});

export const broadbandOffersSchema = (areaName = "Tamil Nadu"): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `Fiber Broadband Plans in ${areaName}`,
  serviceType: "Fiber Broadband Internet Service",
  provider: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#isp`,
    name: BUSINESS.legalName,
    url: SITE_URL,
  },
  areaServed: {
    "@type": areaName === "Tamil Nadu" ? "State" : "City",
    name: areaName,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `SASH Broadband Plans (${areaName})`,
    itemListElement: [
      {
        "@type": "Offer",
        name: "Personal Pack — 50 Mbps Fiber Broadband",
        description:
          "50 Mbps symmetrical FTTH fiber broadband with unlimited data, free installation, and 1-year price lock.",
        price: "650",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/broadband-services`,
      },
      {
        "@type": "Offer",
        name: "Family Pack — 100 Mbps Fiber Broadband",
        description:
          "100 Mbps symmetrical FTTH fiber broadband with unlimited data, free installation, and 2-year price lock.",
        price: "799",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/broadband-services`,
      },
      {
        "@type": "Offer",
        name: "Corporate Pack — Business Fiber Broadband",
        description:
          "Business fiber connectivity with priority routing, unlimited data, free installation, and unlimited price lock.",
        price: "1499",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/sme-internet`,
      },
    ],
  },
});

export const locationServiceSchema = (params: {
  cityName: string;
  slug: string;
  description: string;
  isStatewide?: boolean;
}): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `Broadband Services in ${params.cityName}`,
  serviceType: "Broadband and Fiber Internet Service Provider",
  description: params.description,
  url: `${SITE_URL}/${params.slug}`,
  provider: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#isp`,
    name: BUSINESS.legalName,
    url: SITE_URL,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
  },
  areaServed: {
    "@type": params.isStatewide ? "State" : "City",
    name: params.cityName,
  },
});
