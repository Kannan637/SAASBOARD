import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Topbar from "@/components/Home/Topbar";
import Footer from "@/components/Home/Footer";
import { AppleSmoothScrollProvider } from "@/components/ui/apple-scroll";
import { SlowConnectionLoader } from "@/components/ui/loading-state";
import { LeadPopupModal } from "@/components/ui/lead-popup-modal";
import LeadChat from "@/components/LeadChat";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import JsonLd from "@/components/seo/JsonLd";
import {
  BUSINESS,
  SITE_URL,
  SOCIAL_LINKS,
  getPrimaryGbpOffice,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  adjustFontFallback: true,
});

const primaryOffice = getPrimaryGbpOffice();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#010D3B" },
    { media: "(prefers-color-scheme: dark)", color: "#010D3B" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Broadband in Tamil Nadu | SASH Broadband",
    template: "%s | SASH Broadband",
  },
  icons: {
    icon: "/Logo/Favicon.png",
    shortcut: "/Logo/Favicon.png",
    apple: "/Logo/Favicon.png",
  },
  description:
    "High-speed FTTH fiber broadband plans across Tamil Nadu with unlimited data, free installation, leased lines, SME internet & CCTV. Head office in Tiruvallur.",
  keywords: [
    "broadband in Tamil Nadu",
    "broadband connection",
    "fiber broadband",
    "broadband plans",
    "high-speed internet",
    "internet connection Tamil Nadu",
    "broadband in Tiruvallur",
    "unlimited broadband plans",
    "leased line Tamil Nadu",
    "SME business broadband",
    "SASH Broadband",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: "Broadband in Tamil Nadu | SASH Broadband",
    description:
      "High-speed FTTH fiber broadband plans across Tamil Nadu with unlimited data, free installation, and reliable home & business connectivity.",
    images: [
      {
        url: "/og-sash-broadband.png",
        width: 1200,
        height: 630,
        alt: "SASH Broadband: High-Speed Fiber Broadband Services Across Tamil Nadu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Broadband in Tamil Nadu | SASH Broadband",
    description:
      "High-speed FTTH fiber broadband plans across Tamil Nadu with unlimited data and free installation. Check broadband availability today.",
    images: ["/og-sash-broadband.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "googled594c6eef5138b0f",
  },
};

const ispJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "InternetServiceProvider",
      "@id": `${SITE_URL}/#isp`,
      name: BUSINESS.legalName,
      alternateName: BUSINESS.name,
      url: SITE_URL,
      logo: `${SITE_URL}/Logo/sashbroadband.png`,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      priceRange: "₹650 - ₹1,499+",
      address: {
        "@type": "PostalAddress",
        streetAddress: primaryOffice.street,
        addressLocality: primaryOffice.city,
        postalCode: primaryOffice.postalCode,
        addressRegion: primaryOffice.region,
        addressCountry: primaryOffice.country,
      },
      ...(SOCIAL_LINKS.length > 0
        ? { sameAs: SOCIAL_LINKS.map((s) => s.href) }
        : {}),
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: BUSINESS.phone,
          email: BUSINESS.email,
          contactType: "customer service",
          areaServed: "IN-TN",
          availableLanguage: ["English", "Tamil"],
        },
      ],
      areaServed: [
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "AdministrativeArea", name: "Tiruvallur" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Coimbatore" },
        { "@type": "City", name: "Tiruppur" },
        { "@type": "City", name: "Erode" },
        { "@type": "City", name: "Salem" },
        { "@type": "City", name: "Madurai" },
        { "@type": "City", name: "Trichy" },
        { "@type": "City", name: "Vellore" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "18:00",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BUSINESS.name,
      publisher: {
        "@id": `${SITE_URL}/#isp`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-transparent text-brand-navy font-normal relative">
        {/* Dedicated Fixed Viewport Diagonal Pinstripe Background Layer */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 pointer-events-none bg-[#F9F9FD] bg-fixed bg-[repeating-linear-gradient(135deg,rgba(50,65,110,0.035)_0px,rgba(50,65,110,0.035)_0.5px,transparent_0.5px,transparent_2.5px)]"
        />
        <JsonLd data={ispJsonLd} />
        <Topbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* Fixed Viewport Bottom Progressive Blur visible while scrolling (above page content z-0..z-30, below FloatingActions z-45) */}
        <ProgressiveBlur
          fixed
          position="bottom"
          height="72px"
          blurLevels={[1, 3, 6, 12]}
          className="fixed inset-x-0 bottom-0 z-35 pointer-events-none"
        />
        <AppleSmoothScrollProvider>{null}</AppleSmoothScrollProvider>
        <SlowConnectionLoader />
        <LeadPopupModal />
        <LeadChat />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
