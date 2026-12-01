import { SITE_URL, BUSINESS } from "@/lib/site";

export const breadcrumbSchema = (
  items: { name: string; path: string }[]
): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

export const blogPostingSchema = (post: {
  slug: string;
  title: string;
  description: string;
  isoDate: string;
  imageSrc: string;
  authorName: string;
}): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.description,
  image: post.imageSrc.startsWith("http")
    ? post.imageSrc
    : `${SITE_URL}${post.imageSrc}`,
  datePublished: post.isoDate,
  dateModified: post.isoDate,
  author: {
    "@type": "Person",
    name: post.authorName,
  },
  publisher: {
    "@type": "Organization",
    name: BUSINESS.legalName,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/Logo/sashbroadband.png`,
    },
  },
  mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
});
