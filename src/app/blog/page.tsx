import type { Metadata } from "next";
import React from "react";
import BlogListingClient from "@/components/Blog/BlogListingClient";
import Contactus from "@/components/Home/Contactus";
import { BLOG_POSTS } from "@/data/blog-posts";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { BUSINESS, SITE_URL } from "@/lib/site";

const PER_PAGE = 8;

export const metadata: Metadata = {
  title: "Fibre Broadband, Leased Line & Network Engineering Blog",
  description:
    "Read technical guides and practical insights on FTTH fibre broadband, 1:1 enterprise leased lines, dual-band Wi-Fi optimization, and IP CCTV security from SASH Broadband engineers.",
  alternates: {
    canonical: "/blog",
    languages: { "en-IN": "/blog" },
  },
};

const blogPageJsonLd = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "SASH Broadband Engineering & Connectivity Blog",
    url: `${SITE_URL}/blog`,
    publisher: {
      "@type": "Organization",
      name: BUSINESS.legalName,
      url: SITE_URL,
    },
  },
];

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogPageJsonLd} />
      <BlogListingClient
        posts={BLOG_POSTS}
        currentPage={1}
        perPage={PER_PAGE}
      />
      <Contactus />
    </>
  );
}
