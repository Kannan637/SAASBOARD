"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ChevronLeft, ChevronRight, Star, User } from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/data/blog-posts";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import SingleClientMarquee from "@/components/Service/SingleClientMarquee";

const DEFAULT_CARDS_PER_PAGE = 8;

const BLOG_HERO_AVATAR_URLS = [
  { imageUrl: "/avatars/avatar-1.png", profileUrl: "#blog-feed" },
  { imageUrl: "/avatars/avatar-2.png", profileUrl: "#blog-feed" },
  { imageUrl: "/avatars/avatar-3.png", profileUrl: "#blog-feed" },
];

export function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="md:col-span-6 group/blog rounded-[28px] bg-white border border-black/[0.07] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Top Section: Article Cover Image (16:9 Aspect Ratio) */}
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className="relative block w-full aspect-video overflow-hidden bg-neutral-100 shrink-0"
      >
        <Image
          src={post.imageSrc}
          alt={post.imageAlt}
          fill
          quality={100}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center select-none transition-transform duration-500 ease-out group-hover/blog:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
        />
        <span className="absolute top-4 left-4 z-10 inline-flex items-center rounded-full bg-white/92 backdrop-blur-xs px-3 py-1 text-xs font-medium text-brand-navy border border-black/[0.06]">
          {post.category}
        </span>
      </Link>

      {/* Bottom Section: Details [Publisher Name, Date, Title, Description, Button] */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 lg:p-8 bg-white">
        <div>
          {/* Publisher Name & Published Date */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-neutral-500 mb-3.5">
            <span className="inline-flex items-center gap-1.5 font-medium text-brand-navy">
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-red-10 text-brand-red border border-brand-red/15 shrink-0">
                <User className="size-3.5" aria-hidden="true" />
              </span>
              <span>{post.publisherName}</span>
            </span>

            <span aria-hidden="true" className="text-neutral-300">
              •
            </span>

            <span className="inline-flex items-center gap-1.5 text-neutral-500">
              <Calendar className="size-3.5 text-neutral-400 shrink-0" aria-hidden="true" />
              <time dateTime={post.isoDate}>{post.publishedDate}</time>
            </span>
          </div>

          {/* Article Title */}
          <h3 className="text-brand-navy text-xl sm:text-2xl font-medium leading-[1.3] tracking-[-0.05px] mb-3 group-hover/blog:text-brand-red transition-colors">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          {/* Article Description */}
          <p className="text-neutral-600 text-sm sm:text-[15px] font-normal leading-relaxed mb-6 line-clamp-3">
            {post.description}
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2 border-t border-neutral-100 flex items-center justify-between gap-4 mt-auto">
          <Link
            href={`/blog/${post.slug}`}
            className="group/btn inline-flex h-11 min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-5 sm:px-6 text-sm font-medium text-white transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
          >
            <span>Read article</span>
            <ChevronRight className="size-4 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/btn:translate-x-0.5 motion-reduce:transition-none" />
          </Link>

          <span className="text-xs font-mono text-neutral-400 hidden sm:inline">
            {post.readTime}
          </span>
        </div>
      </div>
    </article>
  );
}

const hrefForPage = (n: number) => (n <= 1 ? "/blog" : `/blog?page=${n}`);

export default function BlogListingClient({
  posts = BLOG_POSTS,
  currentPage = 1,
  perPage = DEFAULT_CARDS_PER_PAGE,
}: {
  posts?: BlogPost[];
  currentPage?: number;
  perPage?: number;
}) {
  const totalPosts = posts.length;
  const totalPages = Math.max(1, Math.ceil(totalPosts / perPage));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const startIndex = (safePage - 1) * perPage;
  const endIndex = Math.min(startIndex + perPage, totalPosts);
  const paginatedPosts = posts.slice(startIndex, endIndex);

  return (
    <>
      {/* 1. Dedicated Full-Width Blog Hero Section */}
      <section
        data-apple-manual="true"
        aria-labelledby="blog-hero-heading"
        className="relative w-full min-h-[440px] sm:min-h-[480px] md:min-h-[500px] lg:min-h-0 lg:h-[600px] xl:h-[624px] flex flex-col overflow-hidden select-none font-sans antialiased bg-brand-navy"
      >
        {/* Full-Bleed Background Image + Readability Scrim */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0">
          <Image
            src="/Blog/blog-hero-bg.jpg"
            alt=""
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-center select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/60 pointer-events-none"
          />
        </div>

        {/* Centered Single-Column Foreground Content Container */}
        <div className="container-sash relative z-30 flex-1 w-full flex flex-col items-center justify-center text-center py-12 sm:py-14 lg:py-12">
          <div className="max-w-3xl w-full mx-auto flex flex-col items-center justify-center text-center">
            {/* Eyebrow Badge: Solid Red Pill with White Text matching Landing & Service Heroes */}
            <div className="inline-flex min-h-6 items-center justify-center gap-1.5 rounded-full bg-brand-red px-3.5 py-1 text-xs leading-none font-medium text-white tracking-wide uppercase">
              SASH ENGINEERING &amp; NETWORK INSIGHTS
            </div>

            {/* Headline: Clean, Crisp White Typography */}
            <h1
              id="blog-hero-heading"
              className="mt-3 sm:mt-4 text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] lg:leading-[54px] font-medium tracking-[-0.02em] text-white text-center text-balance"
            >
              <span>Insights built for </span>
              <span>faster networks.</span>
            </h1>

            {/* Subtitle Description */}
            <p className="mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base leading-relaxed font-normal text-white/90 tracking-[-0.05px] text-center">
              Field-tested guides on pure FTTH optical fibre, 1:1 enterprise leased lines, dual-band Wi-Fi coverage, and 4K IP CCTV security across Tamil Nadu.
            </p>

            {/* Action Buttons: Centered across all viewports */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
              <a
                href="#blog-feed"
                className="group/cta inline-flex h-10 min-h-[40px] items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-hover px-5 sm:px-6 text-sm font-medium text-white outline-2 -outline-offset-2 outline-white/20 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
              >
                <span>Browse Articles</span>
                <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/cta:translate-x-0.5 motion-reduce:transition-none" />
              </a>

              <Link
                href="/broadband-services"
                className="group/sec inline-flex h-10 min-h-[40px] items-center justify-center gap-1.5 px-2 text-sm font-medium text-white hover:text-white/80 transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none"
              >
                <span>Explore Fibre Plans</span>
                <ChevronRight className="size-3.5 stroke-[2.5] transition-transform duration-150 ease-[var(--ease-out)] group-hover/sec:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
            </div>

            {/* Social Proof Rating Row with AvatarCircles matching Landing & Service Heroes */}
            <div className="mt-6 sm:mt-8 flex items-center justify-center gap-3 w-full">
              <AvatarCircles
                numPeople={99}
                avatarUrls={BLOG_HERO_AVATAR_URLS}
              />
              <div className="flex items-center gap-1.5 text-sm font-normal text-white/90">
                <Star className="size-4 text-amber-400 fill-amber-400" />
                <span>4.8 engineering guides rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Magic UI ProgressiveBlur at Hero Bottom (above hero background z-0, below hero text & UI z-30) */}
        <ProgressiveBlur
          position="bottom"
          height="110px"
          blurLevels={[1, 3, 6, 12]}
          className="z-15"
        />
      </section>

      {/* Trusted Company Logos Grid below Blog Hero */}
      <SingleClientMarquee
        heading="Trusted by leading companies and institutions across Tamil Nadu"
        headingClassName="text-center text-xs sm:text-sm font-normal text-neutral-500 tracking-[-0.05px]"
        variant="grid"
        className="border-b border-black/[0.05] py-10 sm:py-14"
      />

      {/* 2. Blog Cards Grid Section (2 Horizontal Cards per Row, Paginated) */}
      <section
        id="blog-feed"
        aria-labelledby="blog-grid-heading"
        className="bg-neutral-100/55 text-brand-navy section-padding"
      >
        <div className="container-sash">
          {/* Section Header + Top Page Status */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14 pb-6 border-b border-neutral-200/80">
            <div className="max-w-2xl">
              <p className="eyebrow-label text-brand-red mb-3">
                LATEST PUBLICATIONS
              </p>
              <h2
                id="blog-grid-heading"
                className="text-brand-navy font-semibold text-3xl sm:text-4xl lg:text-[42px] tracking-normal leading-[1.15]"
              >
                Broadband, enterprise &amp;{" "}
                <span className="text-brand-red">network guides.</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-neutral-500 font-mono shrink-0">
              Showing {startIndex + 1}–{endIndex} of {totalPosts} articles
            </p>
          </div>

          {/* 12-Column Grid: 2 Cards Horizontally (md:col-span-6) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-9 items-stretch">
            {paginatedPosts.map((post) => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>

          {/* Crawlable Pagination UI with <Link href="/blog?page=N"> */}
          {totalPosts > perPage && (
            <nav
              aria-label="Blog pagination"
              className="mt-12 sm:mt-16 pt-8 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-5"
            >
              <p className="text-xs sm:text-sm text-neutral-500 order-2 sm:order-1">
                Page <span className="font-medium text-brand-navy">{safePage}</span>{" "}
                of <span className="font-medium text-brand-navy">{totalPages}</span>
              </p>

              <div className="flex items-center gap-2 order-1 sm:order-2">
                {/* Previous Page Link */}
                {safePage > 1 ? (
                  <Link
                    href={hrefForPage(safePage - 1)}
                    rel="prev"
                    aria-label="Previous page"
                    className="group/prev inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 sm:px-5 text-sm font-medium text-brand-navy transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-neutral-100 active:scale-[0.97] motion-reduce:transition-none"
                  >
                    <ChevronLeft className="size-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover/prev:-translate-x-0.5 motion-reduce:transition-none" />
                    <span>Previous</span>
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 sm:px-5 text-sm font-medium text-brand-navy opacity-40 pointer-events-none"
                  >
                    <ChevronLeft className="size-4" />
                    <span>Previous</span>
                  </span>
                )}

                {/* Crawlable Page Number Links */}
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalPages }, (_, idx) => {
                    const pageNum = idx + 1;
                    const isActive = pageNum === safePage;
                    return (
                      <Link
                        key={`blog-page-${pageNum}`}
                        href={hrefForPage(pageNum)}
                        aria-label={`Page ${pageNum}`}
                        aria-current={isActive ? "page" : undefined}
                        className={`inline-flex size-10 sm:size-11 items-center justify-center rounded-full text-sm font-medium transition-[background-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:transition-none ${isActive
                          ? "bg-brand-red text-white font-bold shadow-[0_4px_14px_rgba(222,3,2,0.28)]"
                          : "bg-white text-brand-navy border border-black/[0.08] hover:bg-neutral-100"
                          }`}
                      >
                        {pageNum}
                      </Link>
                    );
                  })}
                </div>

                {/* Next Page Link */}
                {safePage < totalPages ? (
                  <Link
                    href={hrefForPage(safePage + 1)}
                    rel="next"
                    aria-label="Next page"
                    className="group/next inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 sm:px-5 text-sm font-medium text-brand-navy transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-neutral-100 active:scale-[0.97] motion-reduce:transition-none"
                  >
                    <span>Next</span>
                    <ChevronRight className="size-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover/next:translate-x-0.5 motion-reduce:transition-none" />
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 sm:px-5 text-sm font-medium text-brand-navy opacity-40 pointer-events-none"
                  >
                    <span>Next</span>
                    <ChevronRight className="size-4" />
                  </span>
                )}
              </div>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
