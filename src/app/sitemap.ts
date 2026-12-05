import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog-posts";
import { COVERAGE_AREAS } from "@/data/coverage";
import { TAMIL_NADU_LOCATIONS } from "@/data/locations";
import { SITE_URL } from "@/lib/site";

// Fixed non-future W3C ISO dates representing the last meaningful content update per route (never new Date())
const SITE_LAST_MODIFIED = "2026-12-05";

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
  { path: "/", lastModified: SITE_LAST_MODIFIED, changeFrequency: "weekly", priority: 1.0 },
  { path: "/broadband-services", lastModified: SITE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
  { path: "/lease-line", lastModified: SITE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
  { path: "/sme-internet", lastModified: SITE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
  { path: "/cctv", lastModified: SITE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/intranet", lastModified: SITE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", lastModified: SITE_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.7 },
  { path: "/about", lastModified: SITE_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.6 },
  { path: "/privacy-policy", lastModified: SITE_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms-of-service", lastModified: SITE_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.2 },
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
      lastModified: SITE_LAST_MODIFIED,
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

  const locationEntries: MetadataRoute.Sitemap = TAMIL_NADU_LOCATIONS.map(
    (loc) => ({
      url: `${SITE_URL}/${loc.slug}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: loc.isStatewide ? 0.9 : 0.8,
    })
  );

  // Exclude /coverage/thiruvallur since it permanently 301-redirects to /broadband-tiruvallur
  const coverageEntries: MetadataRoute.Sitemap = COVERAGE_AREAS.filter(
    (area) => area.slug !== "thiruvallur"
  ).map((area) => ({
    url: `${SITE_URL}/coverage/${area.slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const deduped = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of [
    ...staticEntries,
    ...locationEntries,
    ...blogEntries,
    ...coverageEntries,
  ]) {
    if (!deduped.has(entry.url)) {
      deduped.set(entry.url, entry);
    }
  }

  return Array.from(deduped.values());
}
