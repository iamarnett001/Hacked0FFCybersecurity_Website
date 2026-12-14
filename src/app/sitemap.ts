import type { MetadataRoute } from "next";

import { site, sitemapEntries } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return sitemapEntries.map((entry) => ({
    url:
      entry.path === "/"
        ? `https://${site.domain}`
        : `https://${site.domain}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
