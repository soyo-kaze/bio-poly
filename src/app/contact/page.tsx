import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { createPageMetadata } from "@/lib/seo";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Factory & Bulk Trade Desk",
  description:
    "Request wholesale quotes, sample kits, or custom eco-ink branding from PrakritiFold Compostables in Jigani Industrial Area, Bengaluru.",
  path: "/contact",
  keywords: [
    "cornstarch polybag wholesale quote India",
    "custom printed compostable bags MOQ",
    "compostable carry bag manufacturer Bengaluru contact",
    "single use plastic ban alternative India supplier",
  ],
});

export default function ContactPage() {
  const whatsappDirectUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}`;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <header className="border-b border-fiber pb-8">
        <div className="max-w-[65ch]">
          <h1 className="font-display text-3xl font-semibold leading-tight text-soil sm:text-4xl">
            Contact Factory &amp; Trade Desk
          </h1>
          <p className="mt-3 text-base leading-relaxed text-husk text-pretty">
            Send your bag sizes, monthly kg volume, or dealership enquiry. Quote
            Cart selections can be attached directly below.
          </p>
          <p className="mt-4 inline-flex items-center rounded-[4px] border border-fiber bg-kraft px-3 py-1 text-xs font-medium text-moss tabular-nums">
            {siteConfig.compliance.supplyNote}
          </p>
        </div>
      </header>

      {/* Mobile Quick Call / WhatsApp Bar */}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
        <a
          href={siteConfig.contact.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-fiber bg-kraft px-3 py-2 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 hover:border-husk active:scale-[0.97]"
        >
          <Phone className="h-4 w-4 text-moss" aria-hidden="true" />
          <span>Call Trade Desk</span>
        </a>
        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-moss px-3 py-2 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactEnquiryForm />
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-[6px] border border-fiber bg-kraft p-6">
            <h2 className="font-display text-xl font-semibold text-soil">
              Direct Channels
            </h2>
            <dl className="mt-4 divide-y divide-fiber border-t border-fiber text-sm">
              <div className="flex items-start gap-3 py-3.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-husk">Phone</dt>
                  <dd className="mt-0.5 tabular-nums">
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-semibold text-soil underline decoration-fiber hover:text-moss"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <MessageSquare
                  className="mt-0.5 h-4 w-4 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-husk">WhatsApp</dt>
                  <dd className="mt-0.5 tabular-nums">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-moss underline decoration-fiber hover:text-soil"
                    >
                      Message on WhatsApp ({siteConfig.contact.phoneDisplay})
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-husk">Email</dt>
                  <dd className="mt-0.5 break-all">
                    <a
                      href={siteConfig.contact.emailHref}
                      className="font-semibold text-soil underline decoration-fiber hover:text-moss"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-husk">
                    Dispatch &amp; Office Hours
                  </dt>
                  <dd className="mt-0.5 font-medium text-soil tabular-nums">
                    {siteConfig.contact.hours}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Lightweight Location Card (flattened hairline rules, zero nested cards) */}
          <div className="rounded-[6px] border border-fiber bg-kraft p-6">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-moss"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h2 className="font-display text-lg font-semibold text-soil">
                  Factory &amp; Registered Office
                </h2>
                <address className="mt-1.5 text-sm not-italic leading-relaxed text-husk">
                  {siteConfig.contact.address}
                </address>
              </div>
            </div>

            <div className="mt-4 border-t border-fiber pt-3.5 text-xs text-husk tabular-nums">
              <div>CPCB Certificate: {siteConfig.compliance.cpcbCertificateNo}</div>
              <div className="mt-1">GSTIN: {siteConfig.compliance.gstin}</div>
            </div>

            <a
              href={siteConfig.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] border border-fiber bg-starch px-4 py-2 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 hover:border-husk active:scale-[0.97]"
            >
              Open in Google Maps
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
