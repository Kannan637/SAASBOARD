import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-brand-navy text-white section-padding min-h-[70vh] flex items-center">
      <div className="container-sash max-w-2xl text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-brand-red text-white text-xs font-semibold uppercase tracking-wider mb-6">
          Error 404 • Page Not Found
        </span>
        <h1 className="text-white mb-4">
          We couldn&apos;t find the page you were looking for.
        </h1>
        <p className="text-white/85 text-lg mb-8">
          The link may have moved or the URL might be mistyped. Our fibre network
          is online and ready—head back home or contact our Thiruvallur support
          team.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="group/cta inline-flex h-10 min-h-[40px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-5 sm:px-6 text-sm font-medium text-white outline-2 -outline-offset-2 outline-white/20 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
          >
            <span>Back to Home</span>
            <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
          <Link
            href="/contact"
            className="group/sec inline-flex h-10 min-h-[40px] items-center justify-center gap-1.5 px-2 text-sm font-medium text-white hover:text-white/80 transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
          >
            <span>Contact Support</span>
            <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/sec:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>
      </div>
    </section>
  );
}

