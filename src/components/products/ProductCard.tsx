"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import type { CompostableProduct } from "@/data/products";
import { useQuoteCartActions } from "@/context/QuoteCartContext";
import { ProductVisualSvg } from "./ProductVisualSvg";

const PRESET_QUANTITIES = [25, 50, 100, 500] as const;

interface ProductCardProps {
  product: CompostableProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useQuoteCartActions();
  const [selectedSize, setSelectedSize] = useState(product.variants[0].size);
  const [customPrint, setCustomPrint] = useState(false);
  const [quantityMode, setQuantityMode] = useState<string>(
    String(product.moqKg)
  );
  const [customQtyDraft, setCustomQtyDraft] = useState<string>(
    String(product.moqKg)
  );
  const [moqNotice, setMoqNotice] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const activeVariant =
    product.variants.find((v) => v.size === selectedSize) ??
    product.variants[0];

  const effectiveMoq =
    customPrint && product.customPrintMoqKg
      ? Math.max(product.moqKg, product.customPrintMoqKg)
      : product.moqKg;

  const parsedCustom = parseInt(customQtyDraft, 10);
  const resolvedQuantity =
    quantityMode === "custom"
      ? Number.isNaN(parsedCustom)
        ? effectiveMoq
        : Math.max(effectiveMoq, Math.min(100000, parsedCustom))
      : Math.max(effectiveMoq, Number(quantityMode) || effectiveMoq);

  function handleCustomPrintToggle(checked: boolean) {
    setCustomPrint(checked);
    const nextMoq =
      checked && product.customPrintMoqKg
        ? Math.max(product.moqKg, product.customPrintMoqKg)
        : product.moqKg;

    const currentVal =
      quantityMode === "custom"
        ? parsedCustom || 0
        : Number(quantityMode) || 0;

    if (currentVal < nextMoq) {
      setQuantityMode(String(nextMoq));
      setCustomQtyDraft(String(nextMoq));
      setMoqNotice(
        checked
          ? `Adjusted quantity to ${nextMoq} kg minimum for Custom Logo Print.`
          : null
      );
    } else {
      setMoqNotice(null);
    }
  }

  function handleCustomQtyBlur() {
    if (customQtyDraft === "" || Number.isNaN(parsedCustom)) {
      setCustomQtyDraft(String(effectiveMoq));
      setMoqNotice(`Minimum order quantity is ${effectiveMoq} kg.`);
      return;
    }
    if (parsedCustom < effectiveMoq) {
      setCustomQtyDraft(String(effectiveMoq));
      setMoqNotice(`Minimum order quantity is ${effectiveMoq} kg.`);
      return;
    }
    if (parsedCustom > 100000) {
      setCustomQtyDraft("100000");
    }
    setMoqNotice(null);
  }

  function handleAddToQuote() {
    const qtyToAdd = resolvedQuantity;
    if (quantityMode === "custom" && (Number.isNaN(parsedCustom) || parsedCustom < effectiveMoq)) {
      setCustomQtyDraft(String(effectiveMoq));
      setMoqNotice(`Minimum order quantity is ${effectiveMoq} kg.`);
    } else {
      setMoqNotice(null);
    }

    addItem({
      productId: product.id,
      size: activeVariant.size,
      customPrint,
      quantity: qtyToAdd,
      unit: "kg",
      openOnAdd: false,
    });

    setJustAdded(true);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  }

  const presetValues = (
    PRESET_QUANTITIES.includes(
      product.moqKg as (typeof PRESET_QUANTITIES)[number]
    )
      ? [...PRESET_QUANTITIES]
      : [product.moqKg, ...PRESET_QUANTITIES.filter((q) => q > product.moqKg)]
  ).filter((qty) => qty >= effectiveMoq);

  return (
    <article className="flex min-w-0 flex-col justify-between rounded-[6px] border border-fiber bg-kraft p-5">
      <div className="min-w-0">
        <ProductVisualSvg
          silhouette={product.silhouette}
          name={product.name}
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
          <span className="font-semibold text-moss">{product.category}</span>
          <span className="text-husk">
            {product.skuCode} / MOQ {product.moqKg} kg
          </span>
        </div>

        <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-soil">
          {product.name}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-husk">
          {product.summary}
        </p>

        {/* Flattened Spec Strip (hairline-divided, zero nested card box) */}
        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-fiber py-2.5 text-xs tabular-nums">
          <div className="min-w-0">
            <dt className="text-xs text-husk">Load</dt>
            <dd className="mt-0.5 truncate font-semibold text-soil">
              {activeVariant.loadLabel}
            </dd>
          </div>
          <div className="min-w-0 border-l border-fiber pl-2.5">
            <dt className="text-xs text-husk">Gauge</dt>
            <dd className="mt-0.5 truncate font-semibold text-soil">
              {activeVariant.micron}
            </dd>
          </div>
          <div className="min-w-0 border-l border-fiber pl-2.5">
            <dt className="text-xs text-husk">Yield</dt>
            <dd className="mt-0.5 truncate font-semibold text-moss">
              {activeVariant.approxPcsPerKg}
            </dd>
          </div>
        </dl>

        {/* Available Film Colors & Buyer Sectors */}
        <p className="mt-3 text-xs text-husk">
          <span className="font-semibold text-soil">Film:</span>{" "}
          {product.colors.join(", ")}
        </p>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {product.idealFor.slice(0, 3).map((buyer) => (
            <span
              key={buyer}
              className="rounded-[4px] border border-fiber bg-starch px-2 py-0.5 text-xs font-medium text-husk"
            >
              {buyer}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Quote Controls */}
      <div className="mt-5 space-y-3 border-t border-fiber pt-4">
        <div className="grid gap-3 sm:grid-cols-12">
          <div className="min-w-0 sm:col-span-7">
            <label
              htmlFor={`size-${product.id}`}
              className="block text-xs font-medium text-husk"
            >
              Size (Inches)
            </label>
            <select
              id={`size-${product.id}`}
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="mt-1 block min-h-[44px] w-full min-w-0 rounded-[4px] border border-fiber bg-starch px-2.5 py-2 text-base text-soil tabular-nums transition-[border-color] duration-[180ms] ease-[var(--ease-out)] sm:text-sm"
            >
              {product.variants.map((variant) => (
                <option key={variant.size} value={variant.size}>
                  {variant.size} ({variant.loadLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0 sm:col-span-5">
            <label
              htmlFor={`qty-${product.id}`}
              className="block text-xs font-medium text-husk"
            >
              Order Quantity
            </label>
            <select
              id={`qty-${product.id}`}
              value={quantityMode}
              onChange={(e) => {
                setQuantityMode(e.target.value);
                setMoqNotice(null);
              }}
              className="mt-1 block min-h-[44px] w-full min-w-0 rounded-[4px] border border-fiber bg-starch px-2.5 py-2 text-base text-soil tabular-nums transition-[border-color] duration-[180ms] ease-[var(--ease-out)] sm:text-sm"
            >
              {presetValues.map((qty) => (
                <option key={qty} value={String(qty)}>
                  {qty === 500 ? "500 kg+" : `${qty} kg`}
                </option>
              ))}
              <option value="custom">Custom kg</option>
            </select>
          </div>
        </div>

        {quantityMode === "custom" ? (
          <div>
            <label
              htmlFor={`custom-qty-${product.id}`}
              className="block text-xs font-medium text-husk tabular-nums"
            >
              Custom Quantity (min {effectiveMoq} kg)
            </label>
            <input
              id={`custom-qty-${product.id}`}
              type="text"
              inputMode="numeric"
              value={customQtyDraft}
              onChange={(e) => {
                setCustomQtyDraft(e.target.value.replace(/\D/g, ""));
                if (moqNotice) setMoqNotice(null);
              }}
              onBlur={handleCustomQtyBlur}
              className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-starch px-3 py-1.5 text-base font-medium text-soil tabular-nums sm:text-sm"
            />
          </div>
        ) : null}

        {moqNotice ? (
          <p className="text-xs font-medium text-clay-ink tabular-nums">
            {moqNotice}
          </p>
        ) : null}

        {product.customPrintable ? (
          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 border-t border-fiber pt-2 text-xs font-medium text-soil select-none">
            <input
              type="checkbox"
              checked={customPrint}
              onChange={(e) => handleCustomPrintToggle(e.target.checked)}
              className="h-4 w-4 rounded-[3px] border-fiber accent-moss"
            />
            <span className="min-w-0 flex-1">
              Custom Logo Print{" "}
              <span className="text-husk tabular-nums">
                (MOQ {product.customPrintMoqKg ?? 100} kg)
              </span>
            </span>
          </label>
        ) : (
          <div className="flex min-h-[44px] items-center border-t border-fiber pt-2 text-xs text-husk">
            Plain CPCB-stamped film only
          </div>
        )}

        <button
          type="button"
          onClick={handleAddToQuote}
          className={`flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] px-4 py-2.5 text-sm font-semibold transition-[transform,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] ${
            justAdded
              ? "bg-[var(--brand-moss-deep)] text-starch"
              : "bg-moss text-starch hover:bg-[var(--brand-moss-deep)]"
          }`}
        >
          <span
            className="inline-flex items-center gap-2 transition-[opacity,transform] duration-[140ms] ease-[var(--ease-out)]"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Added to Quote Cart</span>
              </>
            ) : (
              <span>Add to Quote Cart</span>
            )}
          </span>
        </button>

        <div className="sr-only" aria-live="polite">
          {justAdded
            ? `${product.name} (${activeVariant.size}, ${resolvedQuantity} kg) added to Quote Cart.`
            : ""}
        </div>
      </div>
    </article>
  );
}
