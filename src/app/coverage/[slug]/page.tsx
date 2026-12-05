import type { Metadata } from "next";
import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ChevronRight, Clock, MapPin } from "lucide-react";
import {
  COVERAGE_AREAS,
  getCoverageAreaBySlug,
} from "@/data/coverage";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import Contactus from "@/components/Home/Contactus";

export function generateStaticParams() {
  return COVERAGE_AREAS.map((area) => ({
    slug: area.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getCoverageAreaBySlug(slug);

  if (!area) {
    return { title: "Coverage Area Not Found" };
  }

  return {
    title: `Fibre Broadband & Leased Lines in ${area.name}`,
    description: `Check SASH Broadband FTTH fibre internet, 1:1 leased line, SME internet, and IP CCTV availability in ${area.name} (${area.pincodes.join(", ")}), ${area.district}.`,
    alternates: {
      canonical: `/coverage/${area.slug}`,
      languages: { "en-IN": `/coverage/${area.slug}` },
    },
  };
}

function CoverageAreaSkeleton() {
  return (
    <div className="bg-white text-brand-navy pt-12 sm:pt-16 pb-16 sm:pb-20">
      <div className="container-sash">
        <div className="max-w-3xl space-y-4 animate-pulse mb-12">
          <div className="h-4 w-32 rounded bg-neutral-200" />
          <div className="h-10 w-4/5 rounded bg-neutral-200" />
          <div className="h-5 w-full rounded bg-neutral-200" />
          <div className="h-5 w-2/3 rounded bg-neutral-200" />
        </div>
      </div>
    </div>
  );
}

async function CoverageAreaContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getCoverageAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: area.name, path: `/coverage/${area.slug}` },
        ])}
      />

      <section className="bg-white text-brand-navy pt-12 sm:pt-16 pb-16 sm:pb-20">
        <div className="container-sash">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-sm text-neutral-600 mb-6">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:underline text-brand-navy">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-brand-red font-medium">
                {area.name}
              </li>
            </ol>
          </nav>

          {/* Header */}
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-red mb-4">
              <MapPin className="size-3.5" aria-hidden="true" />
              <span>Serviceable Optical Corridor • {area.district}</span>
            </span>

            <h1 className="text-brand-navy text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.15] tracking-tight mb-4">
              Fibre Broadband &amp; Enterprise Leased Lines in {area.name}
            </h1>

            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed mb-6">
              {area.localNote}
            </p>

            {/* Pincodes & Installation Timeline */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-xs sm:text-sm font-medium text-brand-navy">
                <span>Serviceable Pincodes:</span>
                <span className="font-mono font-bold text-brand-red">
                  {area.pincodes.join(", ")}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-xs sm:text-sm font-medium text-brand-navy">
                <Clock className="size-4 text-brand-red" aria-hidden="true" />
                <span>Activation: {area.installTimeline}</span>
              </div>
            </div>
          </div>

          {/* Localities Grid */}
          <div className="rounded-[24px] bg-neutral-100/70 border border-black/[0.06] p-6 sm:p-8 mb-12">
            <h2 className="text-lg sm:text-xl font-semibold text-brand-navy mb-4">
              Nearby Covered Neighbourhoods &amp; Corridors
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {area.nearbyAreas.map((locality) => (
                <span
                  key={locality}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.08] px-3.5 py-1.5 text-sm font-medium text-brand-navy"
                >
                  <CheckCircle2
                    className="size-4 text-brand-red"
                    aria-hidden="true"
                  />
                  <span>{locality}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Services Available in Area */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-brand-navy mb-6">
              Available SASH Services in {area.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {area.services.map((svc) => (
                <div
                  key={svc.href}
                  className="rounded-[24px] bg-white border border-black/[0.08] p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-brand-navy mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                      {svc.summary}
                    </p>
                  </div>
                  <Link
                    href={svc.href}
                    className="group/explore inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-hover hover:underline transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
                  >
                    <span>Explore {svc.title}</span>
                    <ChevronRight className="size-4 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/explore:translate-x-0.5 motion-reduce:transition-none" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function CoverageAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={<CoverageAreaSkeleton />}>
        <CoverageAreaContent params={params} />
      </Suspense>
      <Contactus />
    </>
  );
}
