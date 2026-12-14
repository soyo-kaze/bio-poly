import { siteConfig } from "@/data/siteConfig";

export function ComplianceStrip() {
  return (
    <section
      aria-label="Compliance and testing standards"
      className="grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-fiber bg-fiber sm:grid-cols-2 lg:grid-cols-4"
    >
      {siteConfig.complianceStrip.map((item) => (
        <div key={item.label} className="bg-kraft p-5">
          <div className="text-xs font-semibold text-moss tabular-nums">
            {item.code}
          </div>
          <h2 className="mt-1.5 font-display text-lg font-semibold text-soil">
            {item.label}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-husk text-pretty">
            {item.detail}
          </p>
        </div>
      ))}
    </section>
  );
}
