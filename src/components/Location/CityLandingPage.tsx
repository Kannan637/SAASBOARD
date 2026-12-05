import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Hero from "@/components/Home/Hero";
import Pricing from "@/components/Home/Pricing";
import WhySash from "@/components/Home/WhySash";
import Aboutus from "@/components/Home/Aboutus";
import Service from "@/components/Home/Service";
import Business from "@/components/Home/Business";
import Testimonial from "@/components/Home/Testimonial";
import Faq from "@/components/Home/Faq";
import MobileContactCta from "@/components/Home/MobileContactCta";
import JsonLd from "@/components/seo/JsonLd";
import type { LocationPageData } from "@/data/locations";
import {
  breadcrumbSchema,
  broadbandOffersSchema,
  locationServiceSchema,
} from "@/lib/schema";

export function buildLocationMetadata(location: LocationPageData): Metadata {
  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `/${location.slug}`,
      languages: { "en-IN": `/${location.slug}` },
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `/${location.slug}`,
      title: `${location.metaTitle} | SASH Broadband`,
      description: location.metaDescription,
      images: [
        {
          url: "/og-sash-broadband.png",
          width: 1200,
          height: 630,
          alt: `SASH Broadband fiber internet services in ${location.cityName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${location.metaTitle} | SASH Broadband`,
      description: location.metaDescription,
      images: ["/og-sash-broadband.png"],
    },
  };
}

/**
 * City-wise landing page reusing the exact existing Homepage landing page design
 * (Hero, Pricing, WhySash, Aboutus, Service, Business, Testimonial, Faq, MobileContactCta)
 * with location-specific SEO metadata, H1, FAQs, breadcrumbs, and internal links.
 */
export default function CityLandingPage({
  location,
}: {
  location: LocationPageData;
}) {
  const breadcrumbs = location.isStatewide
    ? [
        { name: "Home", path: "/" },
        { name: "Broadband in Tamil Nadu", path: `/${location.slug}` },
      ]
    : [
        { name: "Home", path: "/" },
        { name: "Broadband in Tamil Nadu", path: "/broadband-tamil-nadu" },
        { name: `Broadband in ${location.cityName}`, path: `/${location.slug}` },
      ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          locationServiceSchema({
            cityName: location.cityName,
            slug: location.slug,
            description: location.metaDescription,
            isStatewide: location.isStatewide,
          }),
          broadbandOffersSchema(location.cityName),
        ]}
      />

      {/* Compact accessible breadcrumb bar */}
      <nav
        aria-label="Breadcrumb"
        className="bg-white border-b border-black/[0.06] py-2.5 text-xs sm:text-sm text-neutral-600"
      >
        <div className="container-sash">
          <ol className="flex flex-wrap items-center gap-1.5">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.path} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {isLast ? (
                    <span
                      aria-current="page"
                      className="font-medium text-brand-red"
                    >
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.path}
                      className="text-brand-navy hover:underline"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      {/* Reuses exact existing Homepage landing page design */}
      <Hero
        initialSlideOverride={{
          eyebrow: location.eyebrow,
          headlinePrefix: location.h1Prefix,
          headlineHighlight: location.h1Highlight,
          subtitle: location.heroSubtitle,
          ctaText: "Check Availability",
          secondaryCtaText: "Explore Broadband Plans",
        }}
      />
      <Pricing
        heading={location.pricingHeading}
        subtitle={location.pricingSubtitle}
      />
      <WhySash />
      <Aboutus />
      <Service />
      <Business />
      <Testimonial />
      <Faq
        items={location.faqs}
        eyebrow={`${location.cityName} FAQs`}
        heading={`Broadband FAQs for ${location.cityName}`}
        description={`Answers about SASH Broadband plans, speeds, installation, and service availability enquiries in ${location.cityName}.`}
      />
      <MobileContactCta
        heading={location.ctaHeading}
        subtitle={location.ctaSubtitle}
      />
    </>
  );
}
