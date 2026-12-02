import React from "react";
import Hero from "@/components/Home/Hero";
import Pricing from "@/components/Home/Pricing";
import WhySash from "@/components/Home/WhySash";
import Aboutus from "@/components/Home/Aboutus";
import Service from "@/components/Home/Service";
import Business from "@/components/Home/Business";
import Testimonial from "@/components/Home/Testimonial";
import Speed from "@/components/Home/Speed";
import Faq from "@/components/Home/Faq";
import Contactus from "@/components/Home/Contactus";
import JsonLd from "@/components/seo/JsonLd";
import { BUSINESS, SITE_URL } from "@/lib/site";

const homepageServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Fibre Broadband and Leased Line Internet",
  serviceType: "Internet service provider",
  description:
    "Unlimited FTTH fibre broadband plans, 1:1 dedicated internet leased lines, SME business fibre, private multi-branch intranet, and HD IP CCTV installation in Thiruvallur and Tamil Nadu.",
  provider: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#isp`,
    name: BUSINESS.legalName,
    url: SITE_URL,
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Thiruvallur" },
    { "@type": "State", name: "Tamil Nadu" },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={homepageServiceSchema} />
      <Hero />
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <Pricing />
      </div>
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <WhySash />
      </div>
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <Aboutus />
      </div>
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <Service />
      </div>
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <Business />
      </div>
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <Testimonial />
      </div>
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <Speed />
      </div>
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <Faq />
      </div>
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_700px]">
        <Contactus />
      </div>
    </>
  );
}
