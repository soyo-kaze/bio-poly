import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd, buildFaqPageJsonLd } from "@/components/seo/JsonLd";
import {
  PRODUCT_CATEGORIES,
  products,
  type ProductCategory,
} from "@/data/products";
import { ProductVisualSvg } from "@/components/products/ProductVisualSvg";
import { ComplianceStrip } from "@/components/sections/ComplianceStrip";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import {
  DynamicCompostLifecycle,
  DynamicHeroBioBag,
} from "@/components/three/LandingThreeLoaders";

export const metadata: Metadata = createPageMetadata({
  title: `${siteConfig.brandName} — CPCB Certified Bio-Compostable Bags India`,
  absoluteTitle: true,
  description: siteConfig.seoDefaultDescription,
  path: "/",
  keywords: [
    "CPCB certified compostable bags India",
    "biodegradable carry bags manufacturer",
    "cornstarch polybag wholesale",
    "single use plastic ban alternative India",
    "IS/ISO 17088 carry bags India",
  ],
});

const CATEGORY_PREVIEW_META: Record<
  ProductCategory,
  { specLine: string }
> = {
  "W-Cut Carry Bags": { specLine: '10"×12" to 24"×30" / 1–15 kg' },
  "D-Cut Carry Bags": { specLine: '8"×10" to 16"×20" / Eco-ink print' },
  "Garbage Bags": { specLine: '17"×19" to 38"×48" / 10–120 L' },
  "Grocery & Kirana": { specLine: '8"×10" to 12"×16" / Pouches & rolls' },
  "Courier Mailers": { specLine: '8"×10" to 16"×20" / 60 micron peel-seal' },
  "Garment & Specialty": {
    specLine: "Apparel sleeves, biohazard, nursery bags",
  },
};

const COMPOST_FACTS = [
  {
    title: "Plant Origin",
    detail:
      "Extruded from cornstarch and certified biodegradable PBAT resin with zero polyethylene.",
  },
  {
    title: "Real Strength",
    detail:
      "Handles chilled dairy, wet sabzi, and monsoon deliveries without tearing like paper.",
  },
  {
    title: "Back to Earth",
    detail:
      "Microbes break down the film into non-toxic humus, water, and CO₂ within 90–180 days.",
  },
] as const;

export default function HomePage() {
  const categoryCards = PRODUCT_CATEGORIES.map((category) => {
    const representative = products.find((p) => p.category === category)!;
    const count = products.filter((p) => p.category === category).length;
    return {
      category,
      representative,
      count,
      specLine: CATEGORY_PREVIEW_META[category].specLine,
    };
  });

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <JsonLd data={buildFaqPageJsonLd()} />
      {/* Section 1: Split Asymmetric Hero */}
      <section
        aria-label="Hero"
        className="grid items-center gap-8 border-b border-fiber pb-12 lg:grid-cols-12 lg:gap-10 lg:pb-16"
      >
        <div className="min-w-0 lg:col-span-6">
          <h1 className="font-display text-4xl font-semibold leading-[1.06] text-soil sm:text-5xl">
            Carry bags made from cornstarch, not plastic.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-husk text-pretty sm:text-lg">
            Moisture-resilient PBAT and cornstarch bags built for Indian kirana
            counters, supermarkets, and D2C dispatches—starting at 25 kg MOQ.
          </p>

          <p className="mt-4 inline-flex items-center rounded-[4px] border border-fiber bg-kraft px-3 py-1 text-xs font-medium text-moss tabular-nums">
            CPCB Certified, IS/ISO 17088, Made in India
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-moss px-6 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
            >
              Explore Bags
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] border border-fiber bg-kraft px-5 py-2.5 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-husk active:scale-[0.97]"
            >
              Request Bulk Quote
            </Link>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <DynamicHeroBioBag />
        </div>
      </section>

      {/* Section 2: Compliance Strip */}
      <div className="py-10 sm:py-12">
        <ComplianceStrip />
      </div>

      {/* Section 3: Curated 6-Category Showcase */}
      <section
        aria-label="Compostable bag categories"
        className="border-t border-fiber py-12 sm:py-14"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-soil sm:text-3xl">
              Six bag formats for Indian retail and dispatch
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-husk">
              Select a category to inspect exact inch sizes, micron gauges, and
              bulk MOQ options.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex min-h-[42px] items-center justify-center rounded-[4px] border border-fiber bg-kraft px-4 py-2 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 hover:border-husk active:scale-[0.97]"
          >
            View All 12 SKUs
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categoryCards.map(({ category, representative, count, specLine }) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="group flex min-w-0 flex-col justify-between rounded-[6px] border border-fiber bg-kraft p-5 transition-[border-color,transform] duration-150 ease-[var(--ease-out)] hover:border-moss active:scale-[0.99]"
            >
              <div>
                <ProductVisualSvg
                  silhouette={representative.silhouette}
                  name={category}
                />
                <div className="mt-4 flex items-center justify-between gap-2 text-xs tabular-nums">
                  <span className="font-semibold text-moss">
                    {count} {count === 1 ? "SKU" : "SKUs"}
                  </span>
                  <span className="text-husk">MOQ {representative.moqKg} kg</span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-soil group-hover:text-moss">
                  {category}
                </h3>
                <p className="mt-1 text-xs text-husk tabular-nums">
                  {specLine}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 4: Interactive 180-Day Composting Section */}
      <section
        aria-label="180-day soil return lifecycle"
        className="border-t border-fiber py-12 sm:py-14"
      >
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <DynamicCompostLifecycle />
          </div>

          <div className="min-w-0 lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-soil sm:text-3xl">
              Built for the counter, engineered to return to soil
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-husk text-pretty">
              Scrub the timeline or click a milestone to inspect how our
              cornstarch-PBAT film breaks down in active soil without leaving
              microplastic residue.
            </p>

            <dl className="mt-6 divide-y divide-fiber border-y border-fiber">
              {COMPOST_FACTS.map((fact) => (
                <div key={fact.title} className="py-4">
                  <dt className="font-display text-base font-semibold text-soil">
                    {fact.title}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-husk text-pretty">
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Section 5: Indian Buyer Segments Strip */}
      <section
        aria-label="Indian buyer segments"
        className="border-t border-fiber py-12 sm:py-14"
      >
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-soil sm:text-3xl">
            Trusted across Indian trade counters
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-husk">
            Sized and gauged for everyday commercial loads across six primary
            sectors.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.buyerSegments.map((segment) => (
            <Link
              key={segment.id}
              href={`/products?category=${encodeURIComponent(
                segment.recommendedCategory
              )}`}
              className="flex min-w-0 flex-col justify-between rounded-[6px] border border-fiber bg-kraft p-5 transition-[border-color,transform] duration-150 ease-[var(--ease-out)] hover:border-moss active:scale-[0.99]"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-soil">
                  {segment.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-husk text-pretty">
                  {segment.useCase}
                </p>
              </div>
              <div className="mt-4 border-t border-fiber pt-3 text-xs font-semibold text-moss">
                {segment.recommendedCategory}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 6: 5-Question Indian Buyer FAQ Accordion + Closing CTA Band */}
      <section
        aria-label="Indian buyer frequently asked questions"
        className="border-t border-fiber py-12 sm:py-14"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold text-soil sm:text-3xl">
              Common buyer questions
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-husk">
              Plastic-ban legality, CPCB QR inspections, wet grocery strength,
              custom printing MOQ, and storage shelf life.
            </p>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>

        {/* Closing CTA Band */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-fiber bg-kraft p-6 sm:p-8">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-semibold text-soil sm:text-2xl">
              Build your bulk quote list with zero pricing guesswork
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-husk">
              {siteConfig.compliance.supplyNote}. Plain stock dispatches from
              Bengaluru across 25+ cities.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-moss px-5 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
            >
              Explore Bag Catalogue
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-[4px] border border-fiber bg-starch px-5 py-2.5 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-husk active:scale-[0.97]"
            >
              Contact Trade Desk
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
