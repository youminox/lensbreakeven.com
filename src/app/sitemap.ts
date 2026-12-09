import type { MetadataRoute } from "next";
import { CLUSTERS, SITE_URL } from "@/lib/site";
import { getCompletedArticlesMeta } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/affiliate-disclosure`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/legal-notice`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  for (const c of CLUSTERS) {
    entries.push({
      url: `${SITE_URL}/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  for (const art of getCompletedArticlesMeta()) {
    entries.push({
      url: `${SITE_URL}/${art.cluster}/${art.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: art.type === "transactional" ? 0.8 : 0.7,
    });
  }

  return entries;
}
