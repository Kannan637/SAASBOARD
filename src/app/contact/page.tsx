import type { Metadata } from "next";
import Contactus from "@/components/Home/Contactus";
import { BUSINESS, getPrimaryGbpOffice } from "@/lib/site";

const primaryOffice = getPrimaryGbpOffice();

export const metadata: Metadata = {
  title: "Contact Us: Thiruvallur Support & Fibre Enquiries",
  description: `Contact ${BUSINESS.legalName} at ${primaryOffice.fullFormatted} Call ${BUSINESS.phoneDisplay}.`,
  alternates: {
    canonical: "/contact",
    languages: { "en-IN": "/contact" },
  },
};

export default function ContactPage() {
  return <Contactus />;
}
