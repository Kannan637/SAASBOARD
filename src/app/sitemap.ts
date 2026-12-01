import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog-posts";
import { COVERAGE_AREAS } from "@/data/coverage";
import { SITE_URL } from "@/lib/site";

// Fixed ISO dates representing the last meaningful content update per route (never new Date())
const STATIC_ROUTES: {
  path: string;
  lastModified: string;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority: number;
}[] = [
  { path: "", lastModified: "2026-11-24", changeFrequency: "weekly", priority: 1.0 },
  { path: "/broadband-services", lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.9 },
  { path: "/lease-line", lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.9 },
  { path: "/sme-internet", lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.9 },
  { path: "/cctv", lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
  { path: "/intranet", lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", lastModified: "2026-11-24", changeFrequency: "yearly", priority: 0.7 },
  { path: "/about", lastModified: "2026-11-24", changeFrequency: "yearly", priority: 0.6 },
  { path: "/privacy-policy", lastModified: "2026-11-24", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms-of-service", lastModified: "2026-11-24", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog`,
      lastModified: "2026-11-24",
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...BLOG_POSTS.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.isoDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const coverageEntries: MetadataRoute.Sitemap = COVERAGE_AREAS.map((area) => ({
    url: `${SITE_URL}/coverage/${area.slug}`,
    lastModified: "2026-11-24",
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticEntries, ...blogEntries, ...coverageEntries];
}
