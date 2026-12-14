import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const host = siteConfig.domain.replace(/\/+$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: canonicalUrl("/sitemap.xml"),
    host,
  };
}
