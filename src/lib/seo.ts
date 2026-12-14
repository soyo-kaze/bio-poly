import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

interface PageSeoOptions {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: "/" | "/products" | "/about" | "/contact";
  keywords: string[];
}

export function canonicalUrl(path: string): string {
  const normalizedBase = siteConfig.domain.replace(/\/+$/, "");
  if (path === "/") return `${normalizedBase}/`;
  return `${normalizedBase}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  keywords,
}: PageSeoOptions): Metadata {
  const fullTitle = absoluteTitle
    ? title
    : `${title} | ${siteConfig.brandName}`;

  const mergedKeywords = Array.from(
    new Set([...keywords, ...siteConfig.seoKeywords])
  );

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName: siteConfig.brandName,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
