import { products } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl } from "@/lib/seo";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Server-rendered JSON-LD script escaping '<' to prevent inline script breakout. */
export function JsonLd({ data }: JsonLdProps) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}

export function buildOrganizationAndLocalBusinessJsonLd(): Record<
  string,
  unknown
> {
  const homeUrl = canonicalUrl("/");
  const orgId = `${homeUrl}#organization`;
  const businessId = `${homeUrl}#localbusiness`;

  const postalAddress = {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 42, Phase-II Industrial Area, Jigani Link Road",
    addressLocality: siteConfig.contact.city,
    addressRegion: siteConfig.contact.state,
    postalCode: siteConfig.contact.postalCode,
    addressCountry: siteConfig.contact.country,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.brandName,
        alternateName: siteConfig.wordmark,
        url: homeUrl,
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phoneDisplay,
        address: postalAddress,
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        knowsAbout: [
          siteConfig.compliance.standard,
          siteConfig.compliance.labVerification,
          "CPCB Plastic Waste Management Rules",
          "Cornstarch PBAT bio-compostable film manufacturing",
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": businessId,
        name: siteConfig.brandName,
        url: homeUrl,
        telephone: siteConfig.contact.phoneDisplay,
        email: siteConfig.contact.email,
        address: postalAddress,
        areaServed: "IN",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:30",
            closes: "18:30",
          },
        ],
        parentOrganization: {
          "@id": orgId,
        },
      },
    ],
  };
}

export function buildFaqPageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildProductCatalogJsonLd(): Record<string, unknown> {
  const catalogUrl = canonicalUrl("/products");
  const orgId = `${canonicalUrl("/")}#organization`;

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.brandName} — Compostable Bag Catalogue`,
    url: catalogUrl,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        sku: product.skuCode,
        category: product.category,
        description: product.summary,
        material: "Cornstarch PBAT Bio-polymer",
        url: `${catalogUrl}?category=${encodeURIComponent(product.category)}#${product.slug}`,
        brand: {
          "@type": "Brand",
          name: siteConfig.brandName,
        },
        manufacturer: {
          "@id": orgId,
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Minimum Order Quantity (MOQ)",
            value: `${product.moqKg} kg`,
          },
          {
            "@type": "PropertyValue",
            name: "Compliance Standard",
            value: product.complianceStandard,
          },
          {
            "@type": "PropertyValue",
            name: "Specification Range",
            value: product.shortSpec,
          },
        ],
      },
    })),
  };
}
