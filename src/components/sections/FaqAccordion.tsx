import { Plus } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function FaqAccordion() {
  return (
    <div className="divide-y divide-fiber rounded-[6px] border border-fiber bg-kraft">
      {siteConfig.faqs.map((faq, index) => (
        <details
          key={faq.id}
          open={index === 0}
          className="group px-5 py-4 sm:px-6"
        >
          <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-soil transition-colors duration-150 hover:text-moss sm:text-lg [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-fiber bg-starch text-moss transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-45">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-husk text-pretty">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
