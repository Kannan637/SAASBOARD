"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronRight, Headphones } from "lucide-react";

export default function Error7() {
  const router = useRouter();

  return (
    <section className="bg-white flex min-h-[calc(100vh-80px)] w-full flex-col overflow-hidden border-t border-black/[0.06] font-sans lg:flex-row">
      {/* Left 50% Visual Panel (error-7 split layout with SASH Broadband fibre artwork) */}
      <div className="bg-neutral-100 relative h-[320px] sm:h-[400px] lg:h-auto lg:min-h-[calc(100vh-80px)] w-full p-2.5 sm:p-3 lg:w-1/2">
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-brand-navy shadow-sm">
          <Image
            src="/Hero/broadband-hero-v2.png"
            alt="SASH Broadband high-speed fibre network"
            fill
            priority
            quality={75}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[72%_45%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-brand-navy/15 to-transparent"
          />
          <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <span className="size-2 rounded-full bg-emerald-400" />
              SASH Fibre Network Online
            </span>
            <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-md">
              404
            </span>
          </div>
        </div>
      </div>

      {/* Right 50% Content Panel with Subtle Diagonal Grid Overlay */}
      <div className="relative flex w-full flex-col justify-center px-6 py-14 sm:px-10 lg:w-1/2 lg:p-16 xl:p-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.06]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, #010D3B 0, #010D3B 1px, transparent 1px, transparent 20px),
              repeating-linear-gradient(-45deg, #010D3B 0, #010D3B 1px, transparent 1px, transparent 20px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 max-w-lg">
          <span className="mb-4 inline-flex items-center rounded-full border border-brand-red/20 bg-brand-red/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-brand-red">
            Error 404 • Page Not Found
          </span>

          <h1 className="text-brand-navy mb-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Page not Found
          </h1>

          <div className="mb-7 space-y-1.5 text-base font-medium text-neutral-600 md:text-lg">
            <p>Oops... this page seems to have wandered off.</p>
            <p className="text-sm font-normal text-neutral-500 md:text-base">
              The link may have moved or the URL might be mistyped. Head back home or contact our Thiruvallur support team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="group/cta inline-flex h-10 min-h-[40px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-5 sm:px-6 text-sm font-medium text-white outline-2 -outline-offset-2 outline-white/20 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
            >
              <span>Back to Home</span>
              <ChevronRight
                className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => router.back()}
              className="group/back inline-flex h-10 min-h-[40px] items-center justify-center gap-2 rounded-full border border-brand-navy/15 bg-white hover:bg-neutral-50 px-5 text-sm font-medium text-brand-navy transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer motion-reduce:transition-none"
            >
              <ArrowLeft
                className="size-3.5 stroke-[2.3] transition-transform duration-150 ease-[var(--ease-out)] group-hover/back:-translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
              <span>Go Back</span>
            </button>

            <Link
              href="/contact"
              className="group/sec inline-flex h-10 min-h-[40px] items-center justify-center gap-1.5 rounded-full px-3 text-sm font-medium text-brand-navy hover:text-brand-red transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
            >
              <Headphones className="size-3.5 text-brand-red" aria-hidden="true" />
              <span>Contact Support</span>
              <ChevronRight
                className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/sec:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
