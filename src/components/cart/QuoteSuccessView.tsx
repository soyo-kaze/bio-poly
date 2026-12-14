"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, MessageSquare } from "lucide-react";

interface QuoteSuccessViewProps {
  referenceId: string;
  plainTextSummary: string;
  whatsappFallbackUrl: string;
  onDone: () => void;
}

export function QuoteSuccessView({
  referenceId,
  plainTextSummary,
  whatsappFallbackUrl,
  onDone,
}: QuoteSuccessViewProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopySummary() {
    let didCopy = false;

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(plainTextSummary);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy && typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = plainTextSummary;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        didCopy = document.execCommand("copy");
      } catch {
        didCopy = false;
      }
      document.body.removeChild(textarea);
    }

    if (didCopy) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-6 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6">
      <div className="min-w-0 space-y-5">
        <div className="rounded-[6px] border border-fiber bg-kraft p-5">
          <div className="flex items-center gap-2.5 text-moss">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-moss text-starch">
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold">Quote Requested</span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-semibold text-soil">
            Bulk quote requested
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-husk">
            Save this reference ID for phone or WhatsApp follow-up. Our trade
            desk replies with batch availability and dispatch timelines.
          </p>

          <div className="mt-4 rounded-[4px] border border-fiber bg-starch px-4 py-3">
            <div className="text-xs font-medium text-husk">Reference ID</div>
            <div
              data-testid="quote-reference-id"
              className="mt-0.5 font-display text-xl font-semibold text-soil tabular-nums"
            >
              {referenceId}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-moss px-4 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 ease-out hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied Quote Summary</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Quote Summary</span>
              </>
            )}
          </button>

          <a
            href={whatsappFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-fiber bg-kraft px-4 py-2.5 text-sm font-semibold text-soil transition-[transform,border-color,background-color] duration-150 ease-out hover:border-husk active:scale-[0.97]"
          >
            <MessageSquare className="h-4 w-4 text-moss" aria-hidden="true" />
            <span>Send Copy on WhatsApp</span>
          </a>
        </div>

        <div className="min-w-0 rounded-[6px] border border-fiber bg-starch p-4">
          <div className="text-xs font-semibold text-husk">
            Submitted Summary
          </div>
          <pre className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap [overflow-wrap:anywhere] font-sans text-xs leading-relaxed text-soil tabular-nums">
            {plainTextSummary}
          </pre>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-fiber pt-4 sm:flex-row">
        <Link
          href="/products"
          onClick={onDone}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[4px] border border-fiber bg-kraft px-4 py-2.5 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 hover:border-husk active:scale-[0.97]"
        >
          Browse Catalogue
        </Link>
        <button
          type="button"
          onClick={onDone}
          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-[4px] border border-fiber bg-starch px-4 py-2.5 text-sm font-semibold text-soil transition-[transform,background-color] duration-150 hover:bg-kraft active:scale-[0.97]"
        >
          Close Drawer
        </button>
      </div>
    </div>
  );
}
