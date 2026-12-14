"use client";

import { useEffect, useRef } from "react";
import { Ruler, X } from "lucide-react";
import { products } from "@/data/products";

interface SizeGuideRow {
  size: string;
  bagStyle: string;
  load: string;
  micron: string;
  approxPcsPerKg: string;
}

const SIZE_GUIDE_ROWS: SizeGuideRow[] = products.flatMap((product) =>
  product.variants.map((variant) => ({
    size: variant.size,
    bagStyle: `${product.name} (${product.skuCode})`,
    load: variant.loadLabel,
    micron: variant.micron,
    approxPcsPerKg: variant.approxPcsPerKg,
  }))
);

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pointerDownOutsideRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      if (!dialog.open) {
        dialog.showModal();
      }
      const raf = window.requestAnimationFrame(() => {
        dialog.setAttribute("data-state", "open");
      });
      return () => window.cancelAnimationFrame(raf);
    }

    if (dialog.open) {
      dialog.setAttribute("data-state", "closed");
      closeTimerRef.current = window.setTimeout(() => {
        if (dialog.open) {
          dialog.close();
        }
        closeTimerRef.current = null;
      }, 170);

      return () => {
        if (closeTimerRef.current !== null) {
          window.clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
      };
    }
  }, [open]);

  const isOutsideDialog = (event: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      data-state="closed"
      aria-labelledby="size-guide-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onPointerDown={(event) => {
        pointerDownOutsideRef.current = isOutsideDialog(event);
      }}
      onPointerUp={(event) => {
        if (pointerDownOutsideRef.current && isOutsideDialog(event)) {
          onClose();
        }
        pointerDownOutsideRef.current = false;
      }}
      className="size-modal-dialog m-auto box-border hidden max-h-[88dvh] w-[calc(100%-24px)] max-w-4xl flex-col overflow-hidden rounded-[8px] border border-fiber bg-starch p-0 text-soil shadow-[0_16px_40px_-12px_rgba(27,33,26,0.18)] transition-[transform,opacity] ease-[var(--ease-out)] open:flex data-[state=closed]:scale-[0.96] data-[state=closed]:opacity-0 data-[state=closed]:duration-[160ms] data-[state=open]:scale-100 data-[state=open]:opacity-100 data-[state=open]:duration-[220ms] motion-reduce:transition-opacity motion-reduce:duration-150 motion-reduce:data-[state=closed]:scale-100"
    >
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-fiber bg-kraft px-5 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <Ruler className="h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
          <h2
            id="size-guide-title"
            className="truncate font-display text-lg font-semibold text-soil"
          >
            Indian Bag Size &amp; Capacity Guide
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Size Guide"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-fiber bg-starch text-soil transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-kraft active:scale-[0.97]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
        <p className="max-w-[65ch] text-sm leading-relaxed text-husk">
          Approximate bag count per kilogram derived directly from our 12-SKU
          IS/ISO 17088 compostable film specifications.
        </p>

        <div className="mt-4 overflow-x-auto rounded-[6px] border border-fiber bg-kraft">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-fiber bg-starch text-xs font-semibold text-husk">
                <th className="px-4 py-3">Inches (W × H)</th>
                <th className="px-4 py-3">SKU &amp; Format</th>
                <th className="px-4 py-3">Load / Volume</th>
                <th className="px-4 py-3">Gauge</th>
                <th className="px-4 py-3">Approx. Pcs / Kg</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-fiber">
              {SIZE_GUIDE_ROWS.map((row, index) => (
                <tr
                  key={`${row.bagStyle}-${row.size}-${index}`}
                  className="hover:bg-starch/60"
                >
                  <td className="px-4 py-2.5 font-semibold text-soil">
                    {row.size}
                  </td>
                  <td className="px-4 py-2.5 text-husk">{row.bagStyle}</td>
                  <td className="px-4 py-2.5 font-medium text-soil">
                    {row.load}
                  </td>
                  <td className="px-4 py-2.5 text-husk">{row.micron}</td>
                  <td className="px-4 py-2.5 font-semibold text-moss">
                    {row.approxPcsPerKg}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-fiber bg-kraft px-5 py-3.5 sm:px-6">
        <span className="text-xs text-husk">
          Standard plain MOQ starts at 25 kg per SKU.
        </span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] bg-moss px-4 py-2 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
        >
          Close Guide
        </button>
      </div>
    </dialog>
  );
}
