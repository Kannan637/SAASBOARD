import type { Metadata } from "next";
import React from "react";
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
import { broadbandOffersSchema } from "@/lib/schema";
import { BUSINESS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Broadband in Tamil Nadu | SASH Broadband",
  },
  description:
    "High-speed FTTH fiber broadband plans across Tamil Nadu with unlimited data, free installation, leased lines, SME internet & CCTV. Head office in Tiruvallur.",
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/" },
  },
};

const homepageServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Fiber Broadband and Leased Line Internet Across Tamil Nadu",
  serviceType: "Internet service provider",
  description:
    "Unlimited FTTH fiber broadband plans, 1:1 dedicated internet leased lines, SME business fiber, private multi-branch intranet, and HD IP CCTV installation across Tamil Nadu.",
  provider: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#isp`,
    name: BUSINESS.legalName,
    url: SITE_URL,
  },
  areaServed: [
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "AdministrativeArea", name: "Tiruvallur" },
  ],
};

export default function Home() {
  const fibreSpeedGbps = 10;

  return (
    <>
      <JsonLd data={[homepageServiceSchema, broadbandOffersSchema("Tamil Nadu")]} />
      <Hero />
      <Pricing />
      <WhySash fibreSpeedGbps={fibreSpeedGbps} />
      <Aboutus />
      <Service fibreSpeedGbps={fibreSpeedGbps} />
      <Business />
      <Testimonial />
      <Faq fibreSpeedGbps={fibreSpeedGbps} />
      <MobileContactCta />
    </>
  );
}
