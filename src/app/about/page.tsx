import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileCheck2, FlaskConical, Leaf, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = createPageMetadata({
  title: "About Manufacturing & CPCB Compliance",
  description:
    "How PrakritiFold Compostables manufactures IS/ISO 17088:2021, CPCB-registered PBAT and cornstarch carry bags in Bengaluru for Indian retail and wholesale trade.",
  path: "/about",
  keywords: [
    "biodegradable carry bags manufacturer",
    "CPCB certified compostable bags India",
    "IS/ISO 17088:2021 manufacturer Bengaluru",
    "PBAT cornstarch resin extrusion India",
  ],
});

const CERT_ICON_MAP = {
  cpcb: ShieldCheck,
  iso: FileCheck2,
  cipet: FlaskConical,
  "food-safe": Leaf,
} as const;

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      {/* Header */}
      <header className="border-b border-fiber pb-8">
        <div className="max-w-[65ch]">
          <h1 className="font-display text-3xl font-semibold leading-tight text-soil sm:text-4xl">
            Made in India to end single-use plastic without disrupting everyday
            trade.
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-husk text-pretty">
            {siteConfig.brandName} supplies Indian kirana stores, sabzi mandis,
            supermarkets, sweet shops, and D2C brands with cornstarch-PBAT bags
            engineered for daily loads and wet conditions.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-moss tabular-nums">
            <span className="inline-flex items-center rounded-[4px] border border-fiber bg-kraft px-3 py-1">
              {siteConfig.contact.city}, {siteConfig.contact.state}
            </span>
            <span className="inline-flex items-center rounded-[4px] border border-fiber bg-kraft px-3 py-1">
              {siteConfig.compliance.cpcbCertificateNo}
            </span>
          </div>
        </div>
      </header>

      {/* 2-Column Practical Mission */}
      <section
        aria-label="Why bio-compostable film"
        className="mt-10 grid gap-6 md:grid-cols-2"
      >
        <div className="rounded-[6px] border border-fiber bg-kraft p-6">
          <h2 className="font-display text-xl font-semibold text-soil">
            Why paper bags fail Indian monsoons
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-husk">
            Uncoated paper tears when carrying chilled milk packets, damp
            vegetables, or hot takeaway containers during humid summers and
            monsoon showers. Cornstarch + PBAT film stays flexible and
            moisture-resistant from shop counter to kitchen.
          </p>
        </div>

        <div className="rounded-[6px] border border-fiber bg-kraft p-6">
          <h2 className="font-display text-xl font-semibold text-soil">
            Why banned polythene risks fines
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-husk">
            Municipal drives across Indian cities seize banned single-use
            polythene stocks and levy counter fines. Switching to IS/ISO 17088
            certified bags with printed CPCB QR codes keeps retail counters
            compliant without slowing checkout packing.
          </p>
        </div>
      </section>

      {/* Compact Capacity Metrics Bar */}
      <section
        aria-label="Plant capacity and compliance metrics"
        className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-fiber bg-fiber sm:grid-cols-4"
      >
        {siteConfig.capacityMetrics.map((metric) => (
          <div key={metric.label} className="bg-kraft p-5">
            <div className="font-display text-2xl font-semibold text-moss tabular-nums sm:text-3xl">
              {metric.value}
            </div>
            <div className="mt-1 text-xs font-medium text-husk">
              {metric.label}
            </div>
          </div>
        ))}
      </section>

      {/* 4-Step Manufacturing Strip */}
      <section
        aria-label="4-step manufacturing process"
        className="mt-12 border-t border-fiber pt-10"
      >
        <h2 className="font-display text-2xl font-semibold text-soil">
          How our compostable film is manufactured
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-husk">
          Controlled extrusion, water-based flexo marking, and seal-strength
          checks across every batch.
        </p>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.manufacturingSteps.map((item) => (
            <li
              key={item.step}
              className="rounded-[6px] border border-fiber bg-kraft p-5"
            >
              <span className="inline-flex rounded-[4px] border border-fiber bg-starch px-2.5 py-0.5 text-xs font-semibold text-moss tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-soil">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-husk text-pretty">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Compliance & Certifications */}
      <section
        aria-label="Compliance and certifications"
        className="mt-12 border-t border-fiber pt-10"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-soil">
              Compliance &amp; Certifications
            </h2>
            <p className="mt-1.5 text-sm text-husk">
              Compliance documentation ready for municipal inspection and buyer
              onboarding.
            </p>
          </div>

          <a
            href="/sample-cpcb-certificate.pdf"
            download="prakritifold-sample-cpcb-certificate.pdf"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-moss px-4 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Sample Certificate (PDF)</span>
          </a>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {siteConfig.certifications.map((cert) => {
            const Icon = CERT_ICON_MAP[cert.id];
            return (
              <div
                key={cert.id}
                className="rounded-[6px] border border-fiber bg-kraft p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-fiber bg-starch text-moss">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-soil">
                      {cert.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-2 text-xs font-semibold text-moss tabular-nums">
                  {cert.code}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-husk">
                  {cert.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-fiber bg-kraft p-6">
        <div className="max-w-xl">
          <h2 className="font-display text-xl font-semibold text-soil">
            Ready to test film strength for your store?
          </h2>
          <p className="mt-1 text-sm text-husk">
            Browse the 12-SKU catalogue or request a sample pack through our
            trade desk.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/products"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-moss px-5 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
          >
            Explore Bag Catalogue
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-fiber bg-starch px-4 py-2.5 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 hover:border-husk active:scale-[0.97]"
          >
            Contact Trade Desk
          </Link>
        </div>
      </section>
    </main>
  );
}
