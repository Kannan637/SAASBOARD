import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, getPrimaryGbpOffice } from "@/lib/site";

const primaryOffice = getPrimaryGbpOffice();

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${BUSINESS.legalName}, ${primaryOffice.city}, Tamil Nadu. Learn how we collect, protect, and process enquiry and subscriber personal data.`,
  alternates: {
    canonical: "/privacy-policy",
    languages: { "en-IN": "/privacy-policy" },
  },
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </li>
          </ol>
        </nav>

        <span className="inline-block px-3.5 py-1 rounded-full bg-red-10 text-brand-red text-xs font-semibold uppercase tracking-wider mb-4">
          Privacy &amp; Data Protection
        </span>
        <h1 className="text-brand-navy font-semibold tracking-tight text-3xl sm:text-4xl mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-neutral-500 font-medium mb-8">
          Last Updated: December 2026
        </p>

        <div className="space-y-8 text-neutral-600 text-base font-normal leading-relaxed">
          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              1. Data Fiduciary &amp; Controller Information
            </h2>
            <p>
              {BUSINESS.legalName} (&ldquo;{BUSINESS.name}&rdquo;), having its
              registered office at {primaryOffice.fullFormatted.replace(/\.$/, "")}, acts as the
              Data Fiduciary in respect of personal data collected through this
              website and during service enquiries. We are committed to
              protecting your personal information in accordance with the
              Digital Personal Data Protection Act, 2023 (DPDP Act), the
              Information Technology Act, 2000, and applicable Indian
              telecommunications regulations.
            </p>
          </div>

          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              2. Personal Data We Collect
            </h2>
            <p className="mb-3">
              When you submit a fibre availability check, plan enquiry, or
              callback request on our website, we collect only the details
              necessary to respond to your request:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Full name and 10-digit Indian mobile number;</li>
              <li>Optional email address;</li>
              <li>
                Installation street address, locality, pincode, or enquiry
                message;
              </li>
              <li>
                Selected broadband plan or service category (such as Home
                Broadband, Business Leased Line, Intranet, or IP CCTV); and
              </li>
              <li>
                Source page URL and the date/time stamp of your submission and
                consent.
              </li>
            </ul>
            <p className="mt-3">
              We do not collect payment card details, Aadhaar numbers, or
              government identity documents through our public website enquiry
              forms, and we do not persist personal form inputs in browser local
              storage beyond your active session.
            </p>
          </div>

          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              3. Purpose of Processing &amp; Legal Basis
            </h2>
            <p>
              We process the personal data you submit based on your explicit
              consent and to take pre-contractual steps at your request. Your
              details are used strictly to verify optical fibre or wireless line
              feasibility at your premises, share broadband, leased-line,
              intranet, or CCTV quotations, coordinate site surveys and
              installation scheduling, and deliver ongoing technical or billing
              support.
            </p>
          </div>

          <div id="cookies" className="scroll-mt-24">
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              4. Service Providers, Cookies &amp; Analytics
            </h2>
            <p className="mb-3">
              Website enquiries submitted through our contact forms are logged
              securely via Google Workspace (Google Sheets) under restricted,
              role-based access limited to authorized {BUSINESS.name}{" "}
              onboarding and field-engineering personnel. We also use Google
              Analytics 4 (GA4) after you select Accept on the cookie banner.
              We use it to measure website traffic and page
              performance and to improve site reliability and coverage information.
            </p>
            <p>
              Your choices are stored in this browser. Use Manage cookies in
              the footer to change your choice or turn off Analytics.
              Your browser settings can also remove cookies already stored on
              your device. {BUSINESS.legalName}
              does not sell, rent, or trade your personal data to third-party
              marketers or data brokers.
            </p>
          </div>

          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              5. DoT / TRAI Telecom Regulatory &amp; KYC Retention
            </h2>
            <p className="mb-3">
              Where a website enquiry converts into an active internet or
              leased-line subscription, {BUSINESS.legalName} is required as a
              licensed Internet Service Provider to complete statutory Customer
              Application Form (CAF) and Know Your Customer (KYC) subscriber
              verification prior to service activation. Subscriber KYC records,
              IP assignment logs, and billing records are retained and protected
              strictly in accordance with Department of Telecommunications (DoT)
              license conditions and Telecom Regulatory Authority of India
              (TRAI) directives.
            </p>
            <p>
              Website enquiry records that do not proceed to an active
              subscription are retained only for as long as reasonably required
              to complete service follow-up, address feasibility queries, and
              satisfy internal audit or legal obligations, after which they are
              securely purged or anonymized.
            </p>
          </div>

          <div>
            <h2 className="text-brand-navy text-xl sm:text-2xl font-semibold tracking-normal mb-2">
              6. Your Rights &amp; Grievance Redressal Officer
            </h2>
            <p className="mb-3">
              Under the Digital Personal Data Protection Act, 2023, you have the
              right to request confirmation and a summary of the personal data
              we hold about you, request correction or updating of inaccurate
              details, withdraw your consent for enquiry follow-ups, and request
              erasure of personal data that is no longer required to be retained
              under DoT, TRAI, or statutory tax laws.
            </p>
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 text-sm sm:text-base space-y-1.5">
              <p className="font-semibold text-brand-navy">
                Grievance Redressal &amp; Privacy Officer — {BUSINESS.legalName}
              </p>
              <p>
                <span className="font-medium text-brand-navy">Address:</span>{" "}
                {primaryOffice.fullFormatted}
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
              <p>
                <span className="font-medium text-brand-navy">Phone:</span>{" "}
                <a
                  href={BUSINESS.phoneTel}
                  className="font-medium text-brand-navy underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
