import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";

const BUILD_LAST_MODIFIED = new Date("2026-12-14T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: canonicalUrl("/"),
      lastModified: BUILD_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: canonicalUrl("/products"),
      lastModified: BUILD_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/about"),
      lastModified: BUILD_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: canonicalUrl("/contact"),
      lastModified: BUILD_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
