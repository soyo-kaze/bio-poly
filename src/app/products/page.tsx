import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import {
  JsonLd,
  buildBreadcrumbJsonLd,
  buildProductCatalogJsonLd,
} from "@/components/seo/JsonLd";
import { ProductsCatalog } from "@/components/products/ProductsCatalog";

export const metadata: Metadata = createPageMetadata({
  title: "Bio-Compostable Bag Catalogue (12 SKUs)",
  description:
    "Browse 12 CPCB-certified, IS/ISO 17088 compostable polybag SKUs: W-cut kirana carry bags, D-cut boutique bags, star-seal garbage bags, courier mailers, and nursery bags.",
  path: "/products",
  keywords: [
    "IS/ISO 17088 garbage bags",
    "cornstarch polybag wholesale",
    "W-cut compostable carry bag supplier",
    "bio-compostable courier mailers India",
    "compostable kirana pouches bulk",
  ],
});

function CatalogLoadingFallback() {
  return (
    <div className="mt-8 rounded-[6px] border border-fiber bg-kraft p-6 text-sm text-husk">
      Loading bag catalogue...
    </div>
  );
}

export default function ProductsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <JsonLd data={buildProductCatalogJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
      <header className="pb-2">
        <div className="max-w-[65ch]">
          <h1 className="font-display text-3xl font-semibold leading-tight text-soil sm:text-4xl">
            Compostable Bag Catalogue
          </h1>
          <p className="mt-3 text-base leading-relaxed text-husk">
            Compare bag inches, micron gauges, and kg capacities across 12 Indian
            trade SKUs. Add selections to your Quote Cart to request bulk quotes
            and dispatch lead times.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-moss tabular-nums">
            <span className="inline-flex items-center rounded-[4px] border border-fiber bg-kraft px-3 py-1">
              {siteConfig.compliance.standard}
            </span>
            <span className="inline-flex items-center rounded-[4px] border border-fiber bg-kraft px-3 py-1">
              {siteConfig.compliance.supplyNote}
            </span>
          </div>
        </div>
      </header>

      <Suspense fallback={<CatalogLoadingFallback />}>
        <ProductsCatalog />
      </Suspense>
    </main>
  );
}
