import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-fiber bg-kraft text-soil">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-8 border-b border-fiber pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold text-soil">
              {siteConfig.brandName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-husk">
              {siteConfig.tagline} {siteConfig.compliance.supplyNote}.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-moss tabular-nums">
              <span className="rounded-[4px] border border-fiber bg-starch px-2.5 py-1">
                {siteConfig.compliance.cpcbCertificateNo}
              </span>
              <span className="rounded-[4px] border border-fiber bg-starch px-2.5 py-1">
                {siteConfig.compliance.standard}
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-husk">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 font-medium text-soil transition-colors duration-150 hover:text-moss"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-husk">
              Factory &amp; Trade Desk
            </p>
            <address className="mt-3 space-y-1.5 text-sm not-italic text-soil">
              <p className="leading-relaxed text-husk">
                {siteConfig.contact.address}
              </p>
              <p className="tabular-nums">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-medium text-soil underline decoration-fiber hover:text-moss"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="font-medium text-soil underline decoration-fiber hover:text-moss"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p className="text-xs text-husk tabular-nums">
                {siteConfig.contact.hours}
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-xs text-husk tabular-nums">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>
            GSTIN: {siteConfig.compliance.gstin} / {siteConfig.compliance.labVerification}
          </p>
        </div>
      </div>
    </footer>
  );
}
