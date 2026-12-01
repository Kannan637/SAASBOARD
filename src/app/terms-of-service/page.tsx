import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, getPrimaryGbpOffice } from "@/lib/site";

const primaryOffice = getPrimaryGbpOffice();

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Subscriber and Website Terms of Service for ${BUSINESS.legalName} fibre broadband, leased line, intranet, and CCTV installations in Tamil Nadu.`,
  alternates: {
    canonical: "/terms-of-service",
    languages: { "en-IN": "/terms-of-service" },
  },
};

export default function TermsOfServicePage() {
  return (
    <section className="bg-white text-brand-navy section-padding">
      <div className="container-sash max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-neutral-600 mb-4">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:underline text-brand-navy">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-brand-red font-medium">
              Terms of Service
            </li>
          </ol>
        </nav>

        <span className="inline-block px-3.5 py-1 rounded-full bg-red-10 text-brand-red text-xs font-semibold uppercase tracking-wider mb-4">
          Subscriber &amp; Website Terms
        </span>
        <h1 className="text-brand-navy font-semibold tracking-tight text-3xl sm:text-4xl mb-2">
          Terms of Service
        </h1>
        <p className="text-sm text-neutral-500 font-medium mb-8">
          Last Updated: December 2026
        </p>

        <div className="space-y-8 text-neutral-600 text-base font-normal leading-relaxed">
          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              1. Service Availability &amp; Line Feasibility
            </h2>
            <p>
              All Fibre-to-the-Home (FTTH) broadband, dedicated enterprise
              internet leased lines, private intranet links, and IP CCTV
              solutions offered by {BUSINESS.legalName} (&ldquo;{BUSINESS.name}
              &rdquo;) are subject to optical network coverage, port capacity,
              right-of-way clearance, and on-site technical line feasibility at
              the requested installation address in {primaryOffice.city}{" "}
              District and serviceable areas across Tamil Nadu. Submitting an
              online availability enquiry does not constitute a binding service
              agreement until feasibility is confirmed and subscriber KYC
              onboarding is completed.
            </p>
          </div>

          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              2. Tariffs, Taxes (GST) &amp; Price-Lock Terms
            </h2>
            <p className="mb-3">
              Published monthly broadband tariffs on this website — including
              Personal Pack (₹650/month for 50 Mbps), Family Pack (₹799/month
              for 100 Mbps), and Corporate Pack (₹1,499/month, custom bandwidth
              tier confirmed upon engineering feasibility) — are denominated in
              Indian Rupees (INR) and are subject to applicable Goods and
              Services Tax (GST) at prevailing statutory rates.
            </p>
            <p>
              Plan price-lock commitments (1-year price lock on Personal Pack,
              2-year price lock on Family Pack, and unlimited price lock on
              Corporate Pack) protect the base monthly plan tariff against
              upward tariff revisions for active subscribers who maintain
              continuous, timely renewals on the enrolled plan, excluding
              statutory changes in GST, regulatory levies, or optional
              value-added hardware upgrades.
            </p>
          </div>

          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              3. Customer Premises Equipment (CPE), Optical Network Unit (ONU)
              &amp; Installation
            </h2>
            <p className="mb-3">
              Eligible broadband plans include free standard installation
              covering standard last-mile fibre drop cabling and indoor optical
              termination at the subscriber&apos;s premises. Non-standard civil
              conduit work, extended internal structured cabling, or specialized
              mast/pole erections, if required, are quoted transparently prior
              to execution.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="font-medium text-brand-navy">
                  Custody &amp; Ownership:
                </span>{" "}
                Unless purchased outright under a separate tax invoice, the
                Optical Network Unit (ONU), Wi-Fi router, fibre termination box,
                and power adapter supplied by {BUSINESS.name} for service
                delivery remain the property of {BUSINESS.legalName} and are
                entrusted to the subscriber&apos;s custody solely for the
                duration of the active connection.
              </li>
              <li>
                <span className="font-medium text-brand-navy">
                  Care, Power &amp; Damage Responsibility:
                </span>{" "}
                Subscribers must keep the ONU/CPE in a ventilated indoor
                location with stable electrical power (surge protection or UPS
                recommended) and must not tamper with optical splices or device
                firmware. Repair or replacement costs arising from physical
                breakage, liquid ingress, fire, unauthorized modification, or
                electrical surge/lightning damage at the premises are borne by
                the subscriber.
              </li>
              <li>
                <span className="font-medium text-brand-navy">Relocation:</span>{" "}
                Subscribers shifting residence or office premises within{" "}
                {BUSINESS.name}&apos;s serviceable fibre footprint may request
                connection relocation by notifying support in advance, subject
                to technical line feasibility at the new address.
              </li>
              <li>
                <span className="font-medium text-brand-navy">
                  Equipment Return on Disconnection:
                </span>{" "}
                Upon voluntary disconnection, non-renewal, or termination of
                service, the subscriber must allow recovery of, or return, all{" "}
                {BUSINESS.name}-owned CPE/ONU units and power adapters in good
                working condition (fair wear and tear excepted), failing which
                applicable unreturned-equipment charges may apply.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              4. Acceptable Use &amp; Regulatory Compliance
            </h2>
            <p>
              Subscribers must use {BUSINESS.name} connectivity strictly in
              compliance with the Information Technology Act, 2000 (and rules
              framed thereunder), Department of Telecommunications (DoT) Class-B
              Internet Service Provider license conditions, and Telecom
              Regulatory Authority of India (TRAI) regulations. Subscribers
              shall not resell, sub-lease, or redistribute bandwidth outside the
              authorized installation premises without written authorization,
              operate unauthorized public Wi-Fi hotspots, spoof IP/MAC
              identifiers, transmit unlawful or malicious traffic, or infringe
              third-party intellectual property or privacy rights.{" "}
              {BUSINESS.legalName} reserves the right to suspend or terminate
              connections where required by law enforcement, court order, or DoT
              directives.
            </p>
          </div>

          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              5. Support, Governing Law &amp; Contact Information
            </h2>
            <p className="mb-4">
              These Terms of Service are governed by and construed in accordance
              with the laws of India. Any disputes arising out of or in
              connection with website usage or subscriber services shall be
              subject to the exclusive jurisdiction of the competent courts in{" "}
              {primaryOffice.city}, Tamil Nadu.
            </p>
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 text-sm sm:text-base space-y-1.5">
              <p className="font-semibold text-brand-navy">
                Registered Office &amp; Subscriber Support —{" "}
                {BUSINESS.legalName}
              </p>
              <p>
                <span className="font-medium text-brand-navy">Address:</span>{" "}
                {primaryOffice.fullFormatted}
              </p>
              <p>
                <span className="font-medium text-brand-navy">Phone:</span>{" "}
                <a
                  href={BUSINESS.phoneTel}
                  className="font-medium text-brand-navy underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-medium text-brand-navy">Email:</span>{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-medium text-brand-navy underline"
                >
                  {BUSINESS.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
