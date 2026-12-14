"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Ruler, Search, X } from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  products,
  type ProductCategory,
} from "@/data/products";
import { ProductCard } from "./ProductCard";
import { SizeGuideModal } from "./SizeGuideModal";

type CategoryFilter = "All" | ProductCategory;

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const rawCategoryParam = searchParams.get("category");
  const urlMatchedCategory = PRODUCT_CATEGORIES.find(
    (category) =>
      category.toLowerCase() === rawCategoryParam?.toLowerCase()
  );

  const [categoryOverride, setCategoryOverride] = useState<{
    param: string | null;
    value: CategoryFilter;
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyCustomPrintable, setOnlyCustomPrintable] = useState(false);
  const [onlyHeavyDuty, setOnlyHeavyDuty] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const selectedCategory: CategoryFilter =
    categoryOverride && categoryOverride.param === rawCategoryParam
      ? categoryOverride.value
      : urlMatchedCategory ?? "All";

  const query = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== "All" && product.category !== selectedCategory) {
      return false;
    }
    if (onlyCustomPrintable && !product.customPrintable) {
      return false;
    }
    if (onlyHeavyDuty && !product.heavyDuty) {
      return false;
    }
    if (!query) return true;

    const haystack = [
      product.name,
      product.skuCode,
      product.category,
      product.shortSpec,
      product.summary,
      ...product.colors,
      ...product.idealFor,
      ...product.variants.map((v) => `${v.size} ${v.loadLabel} ${v.micron}`),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });

  function handleSelectCategory(category: CategoryFilter) {
    setCategoryOverride({ param: rawCategoryParam, value: category });
  }

  function handleResetFilters() {
    setCategoryOverride({ param: rawCategoryParam, value: "All" });
    setSearchQuery("");
    setOnlyCustomPrintable(false);
    setOnlyHeavyDuty(false);
  }

  const hasActiveFilters =
    selectedCategory !== "All" ||
    searchQuery.trim() !== "" ||
    onlyCustomPrintable ||
    onlyHeavyDuty;

  return (
    <>
      <div className="mt-6 space-y-4 border-y border-fiber py-5">
        {/* Search & Size Guide Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <search className="relative flex-1 sm:max-w-md">
            <label htmlFor="catalogue-search" className="sr-only">
              Search compostable bags by name, SKU, size, or use case
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-husk"
              aria-hidden="true"
            />
            <input
              id="catalogue-search"
              name="q"
              type="search"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search kirana, 50 micron, 16x20..."
              className="block min-h-[44px] w-full rounded-[4px] border border-fiber bg-kraft py-2 pl-10 pr-11 text-base text-soil placeholder:text-husk sm:text-sm"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-0.5 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px] text-husk hover:bg-starch hover:text-soil"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </search>

          <button
            type="button"
            onClick={() => setSizeGuideOpen(true)}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-fiber bg-kraft px-4 py-2 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-husk active:scale-[0.97]"
          >
            <Ruler className="h-4 w-4 text-moss" aria-hidden="true" />
            <span>Size &amp; Pcs/Kg Guide</span>
          </button>
        </div>

        {/* Category Filter Pills — compact horizontal scroll rail on mobile so first card stays visible */}
        <div
          role="group"
          aria-label="Filter by bag category"
          className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {(["All", ...PRODUCT_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectCategory(category)}
                className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] border px-3.5 py-1.5 text-xs font-semibold transition-[background-color,color,border-color,transform] duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97] ${
                  active
                    ? "border-moss bg-moss text-starch"
                    : "border-fiber bg-kraft text-soil hover:border-husk"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Quick Chips & Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={onlyCustomPrintable}
              onClick={() => setOnlyCustomPrintable((prev) => !prev)}
              className={`min-h-[40px] cursor-pointer rounded-[4px] border px-3 py-1.5 text-xs font-semibold transition-[background-color,color,border-color,transform] duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97] ${
                onlyCustomPrintable
                  ? "border-clay-ink bg-clay-ink text-starch"
                  : "border-fiber bg-starch text-soil hover:border-husk"
              }`}
            >
              Custom Printable
            </button>

            <button
              type="button"
              aria-pressed={onlyHeavyDuty}
              onClick={() => setOnlyHeavyDuty((prev) => !prev)}
              className={`min-h-[40px] cursor-pointer rounded-[4px] border px-3 py-1.5 text-xs font-semibold transition-[background-color,color,border-color,transform] duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97] ${
                onlyHeavyDuty
                  ? "border-clay-ink bg-clay-ink text-starch"
                  : "border-fiber bg-starch text-soil hover:border-husk"
              }`}
            >
              Heavy Duty 5kg+
            </button>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[40px] cursor-pointer rounded-[4px] px-2.5 py-1.5 text-xs font-semibold text-moss underline decoration-fiber hover:bg-kraft"
              >
                Reset Filters
              </button>
            ) : null}
          </div>

          <p
            aria-live="polite"
            className="text-xs font-medium text-husk tabular-nums"
          >
            Showing {filteredProducts.length} of {products.length} SKUs
          </p>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-[6px] border border-fiber bg-kraft p-8">
          <h2 className="font-display text-xl font-semibold text-soil">
            No bags match those filters
          </h2>
          <p className="mt-2 max-w-lg text-sm text-husk">
            Clear your search text or reset category and duty filters to view all
            12 CPCB-certified compostable SKUs.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] bg-moss px-4 py-2 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </>
  );
}
