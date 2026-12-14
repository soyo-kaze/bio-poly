"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { products } from "@/data/products";
import { useQuoteCart, type QuoteUnit } from "@/context/QuoteCartContext";
import {
  enquiryPayloadSchema,
  normalizeIndianPhone,
} from "@/lib/enquirySchema";
import { QuoteSuccessView } from "./QuoteSuccessView";

type DrawerStep = "items" | "form" | "success";

interface QuoteFormState {
  fullName: string;
  businessName: string;
  phone: string;
  cityState: string;
  email: string;
  notes: string;
}

interface QuoteSuccessData {
  referenceId: string;
  plainTextSummary: string;
  whatsappFallbackUrl: string;
}

const INITIAL_FORM_STATE: QuoteFormState = {
  fullName: "",
  businessName: "",
  phone: "",
  cityState: "",
  email: "",
  notes: "",
};

const productMap = new Map(products.map((product) => [product.id, product]));

export function QuoteCartDrawer() {
  const {
    items,
    itemCount,
    isOpen,
    updateQuantity,
    updateVariant,
    toggleCustomPrint,
    removeItem,
    clearCart,
    closeDrawer,
  } = useQuoteCart();

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);
  const pointerDownOutsideRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  const [step, setStep] = useState<DrawerStep>("items");
  const [formState, setFormState] = useState<QuoteFormState>(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<QuoteSuccessData | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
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
      }, 205);

      return () => {
        if (closeTimerRef.current !== null) {
          window.clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
      };
    }
  }, [isOpen]);

  const activeStep: DrawerStep =
    step === "success" && items.length > 0 ? "items" : step;

  useEffect(() => {
    if (activeStep === "form" && isOpen) {
      const id = window.requestAnimationFrame(() => {
        firstFieldRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [activeStep, isOpen]);

  const totalKgCount = useMemo(
    () =>
      items.reduce(
        (sum, item) => (item.unit === "kg" ? sum + item.quantity : sum),
        0
      ),
    [items]
  );

  function handleDismiss() {
    if (isSubmitting) return;
    if (step === "success") {
      setStep("items");
      setSuccessData(null);
    }
    closeDrawer();
  }

  function handleFieldChange(field: keyof QuoteFormState, value: string) {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formError) {
      setFormError(null);
    }
  }

  function validateSingleField(field: keyof QuoteFormState) {
    const candidate = {
      source: "quote_cart" as const,
      fullName: formState.fullName,
      businessName: formState.businessName,
      phone: formState.phone,
      cityState: formState.cityState,
      email: formState.email,
      notes: formState.notes,
      items: items.map((item) => ({
        productId: item.productId,
        skuCode: item.skuCode,
        productName: item.productName,
        size: item.size,
        micron: item.micron,
        loadLabel: item.loadLabel,
        customPrint: item.customPrint,
        quantity: item.quantity,
        unit: item.unit,
      })),
    };

    const parsed = enquiryPayloadSchema.safeParse(candidate);
    if (parsed.success) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
      return;
    }

    const issue = parsed.error.issues.find((entry) => entry.path[0] === field);
    if (issue) {
      setFieldErrors((prev) => ({ ...prev, [field]: issue.message }));
    } else {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmitQuote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const payload = {
      source: "quote_cart" as const,
      fullName: formState.fullName,
      businessName: formState.businessName,
      phone: formState.phone,
      cityState: formState.cityState,
      email: formState.email,
      notes: formState.notes,
      items: items.map((item) => ({
        productId: item.productId,
        skuCode: item.skuCode,
        productName: item.productName,
        size: item.size,
        micron: item.micron,
        loadLabel: item.loadLabel,
        customPrint: item.customPrint,
        quantity: item.quantity,
        unit: item.unit,
      })),
    };

    const parsed = enquiryPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] ? String(issue.path[0]) : "form";
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setFormError("Fix the highlighted fields below, then request your quote again.");

      const firstErrorField = ["fullName", "phone", "cityState", "email"].find(
        (key) => nextErrors[key]
      );
      if (firstErrorField) {
        const el = document.getElementById(`quote-${firstErrorField}`);
        el?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    setFieldErrors({});

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          ...payload,
          phone: normalizeIndianPhone(payload.phone),
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        referenceId?: string;
        plainTextSummary?: string;
        whatsappFallbackUrl?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.success || !data.referenceId) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(
          data.error ?? "Quote request did not go through. Check your details and try again."
        );
        return;
      }

      setSuccessData({
        referenceId: data.referenceId,
        plainTextSummary: data.plainTextSummary ?? "",
        whatsappFallbackUrl: data.whatsappFallbackUrl ?? "",
      });
      clearCart();
      setFormState(INITIAL_FORM_STATE);
      setStep("success");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setFormError(
          "Quote request timed out after 15 seconds. Check your network and try again."
        );
      } else {
        setFormError(
          "Could not reach the quote server. Check your network and try again."
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  }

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
      aria-labelledby="quote-drawer-title"
      onCancel={(event) => {
        event.preventDefault();
        handleDismiss();
      }}
      onPointerDown={(event) => {
        pointerDownOutsideRef.current = isOutsideDialog(event);
      }}
      onPointerUp={(event) => {
        if (pointerDownOutsideRef.current && isOutsideDialog(event)) {
          handleDismiss();
        }
        pointerDownOutsideRef.current = false;
      }}
      className="quote-drawer-dialog fixed inset-y-0 left-auto right-0 m-0 ml-auto box-border hidden h-dvh max-h-dvh w-full max-w-[460px] flex-col overflow-hidden border-l border-fiber bg-starch p-0 text-soil shadow-[0_16px_40px_-12px_rgba(27,33,26,0.16)] transition-[transform,opacity] ease-[var(--ease-drawer)] open:flex data-[state=closed]:translate-x-full data-[state=closed]:opacity-0 data-[state=closed]:duration-[200ms] data-[state=open]:translate-x-0 data-[state=open]:opacity-100 data-[state=open]:duration-[280ms] motion-reduce:transition-opacity motion-reduce:duration-150 motion-reduce:data-[state=closed]:translate-x-0"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-fiber bg-kraft px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <ShoppingBag
            className="h-4 w-4 shrink-0 text-moss"
            aria-hidden="true"
          />
          <h1
            id="quote-drawer-title"
            className="truncate font-display text-lg font-semibold text-soil"
          >
            {activeStep === "success"
              ? "Quote Requested"
              : activeStep === "form"
              ? "Dispatch Details"
              : "Quote Cart"}
          </h1>
          {activeStep !== "success" ? (
            <span className="inline-flex h-5 min-w-[20px] shrink-0 items-center justify-center rounded-[4px] bg-clay-ink px-1.5 text-xs font-semibold text-starch tabular-nums">
              {itemCount}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          disabled={isSubmitting}
          aria-label="Close Quote Cart drawer"
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-fiber bg-starch text-soil transition-[transform,background-color] duration-150 hover:bg-kraft active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Body */}
      {activeStep === "success" && successData ? (
        <QuoteSuccessView
          referenceId={successData.referenceId}
          plainTextSummary={successData.plainTextSummary}
          whatsappFallbackUrl={successData.whatsappFallbackUrl}
          onDone={handleDismiss}
        />
      ) : items.length === 0 ? (
        <div className="flex min-h-0 flex-1 flex-col items-start justify-center overflow-y-auto px-4 py-8 sm:px-6 sm:py-10">
          <div className="w-full rounded-[6px] border border-fiber bg-kraft p-6">
            <h2 className="font-display text-xl font-semibold text-soil">
              No bags added yet
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-husk">
              Pick bag sizes and kg quantities from the catalogue to build a
              bulk quote request.
            </p>
            <Link
              href="/products"
              onClick={handleDismiss}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-moss px-5 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 ease-out hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
            >
              Browse Bag Catalogue
            </Link>
          </div>
        </div>
      ) : activeStep === "items" ? (
        <>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
            <ul className="space-y-4">
              {items.map((item) => {
                const product = productMap.get(item.productId);
                const variants = product?.variants ?? [];
                const canCustomPrint = Boolean(product?.customPrintable);
                const customPrintMin = product?.customPrintMoqKg ?? 100;

                return (
                  <li
                    key={item.lineId}
                    className="min-w-0 rounded-[6px] border border-fiber bg-kraft p-3.5 sm:p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-husk tabular-nums">
                          {item.skuCode}
                        </div>
                        <h2 className="mt-0.5 [overflow-wrap:anywhere] font-display text-base font-semibold leading-snug text-soil">
                          {item.productName}
                        </h2>
                        <div className="mt-1 text-xs text-husk tabular-nums">
                          {item.loadLabel} / {item.micron}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.lineId)}
                        aria-label={`Remove ${item.productName} from quote list`}
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-fiber bg-starch text-husk transition-[transform,color,border-color] duration-150 hover:border-clay hover:text-clay active:scale-[0.97]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex min-w-0 flex-col gap-3 border-t border-fiber pt-3">
                      {/* Variant / Size selector */}
                      <div className="min-w-0">
                        <label
                          htmlFor={`variant-${item.lineId}`}
                          className="block text-xs font-medium text-husk"
                        >
                          Size &amp; Gauge
                        </label>
                        <select
                          id={`variant-${item.lineId}`}
                          value={item.size}
                          onChange={(e) =>
                            updateVariant(item.lineId, e.target.value)
                          }
                          className="mt-1 block min-h-[40px] w-full min-w-0 max-w-full rounded-[4px] border border-fiber bg-starch px-3 py-2 text-base text-soil transition-[border-color,background-color] duration-[180ms] ease-[var(--ease-out)] sm:text-sm"
                        >
                          {variants.map((variant) => (
                            <option key={variant.size} value={variant.size}>
                              {variant.size} — {variant.loadLabel} (
                              {variant.micron})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Print finish segmented toggle */}
                      <div className="min-w-0">
                        <span className="block text-xs font-medium text-husk">
                          Print Finish
                        </span>
                        {canCustomPrint ? (
                          <div className="mt-1 grid min-w-0 grid-cols-2 gap-1.5 rounded-[4px] border border-fiber bg-starch p-1">
                            <button
                              type="button"
                              aria-pressed={!item.customPrint}
                              onClick={() =>
                                toggleCustomPrint(item.lineId, false)
                              }
                              className={`min-h-[36px] min-w-0 cursor-pointer truncate rounded-[3px] px-2 py-1.5 text-xs font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
                                !item.customPrint
                                  ? "bg-moss text-starch"
                                  : "text-soil hover:bg-kraft"
                              }`}
                            >
                              Plain
                            </button>
                            <button
                              type="button"
                              aria-pressed={item.customPrint}
                              onClick={() =>
                                toggleCustomPrint(item.lineId, true)
                              }
                              className={`min-h-[36px] min-w-0 cursor-pointer truncate rounded-[3px] px-2 py-1.5 text-xs font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
                                item.customPrint
                                  ? "bg-moss text-starch"
                                  : "text-soil hover:bg-kraft"
                              }`}
                            >
                              Custom Brand Print
                            </button>
                          </div>
                        ) : (
                          <p className="mt-1 text-xs text-husk">
                            Plain CPCB-stamped film only
                          </p>
                        )}
                        {item.customPrint &&
                        item.unit === "kg" &&
                        item.quantity < customPrintMin ? (
                          <p className="mt-1 text-xs font-medium text-clay-ink tabular-nums">
                            Custom eco-ink printing starts at {customPrintMin}{" "}
                            kg MOQ.
                          </p>
                        ) : null}
                      </div>

                      {/* Quantity + unit */}
                      <div className="min-w-0">
                        <label
                          htmlFor={`qty-${item.lineId}`}
                          className="block text-xs font-medium text-husk"
                        >
                          Quantity
                        </label>
                        <div className="mt-1 flex min-w-0 items-center gap-2">
                          <div className="flex min-w-0 flex-1 items-center rounded-[4px] border border-fiber bg-starch focus-within:outline-2 focus-within:outline-offset-[-1px] focus-within:outline-moss">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.lineId,
                                  Math.max(1, item.quantity - 5)
                                )
                              }
                              aria-label={`Decrease quantity for ${item.productName}`}
                              className="inline-flex h-10 w-9 shrink-0 cursor-pointer items-center justify-center border-r border-fiber text-soil transition-colors duration-150 hover:bg-kraft active:scale-[0.97] sm:w-10"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <input
                              id={`qty-${item.lineId}`}
                              type="text"
                              inputMode="numeric"
                              value={item.quantity}
                              onChange={(e) => {
                                const parsed = parseInt(
                                  e.target.value.replace(/\D/g, ""),
                                  10
                                );
                                updateQuantity(
                                  item.lineId,
                                  Number.isNaN(parsed) ? 1 : parsed
                                );
                              }}
                              className="h-10 w-full min-w-0 flex-1 bg-transparent px-2 text-center text-base font-semibold text-soil tabular-nums focus:outline-none sm:text-sm"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.lineId, item.quantity + 5)
                              }
                              aria-label={`Increase quantity for ${item.productName}`}
                              className="inline-flex h-10 w-9 shrink-0 cursor-pointer items-center justify-center border-l border-fiber text-soil transition-colors duration-150 hover:bg-kraft active:scale-[0.97] sm:w-10"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <select
                            aria-label={`Unit for ${item.productName}`}
                            value={item.unit}
                            onChange={(e) =>
                              updateQuantity(
                                item.lineId,
                                item.quantity,
                                e.target.value as QuoteUnit
                              )
                            }
                            className="h-10 shrink-0 rounded-[4px] border border-fiber bg-starch px-2.5 text-base font-medium text-soil sm:text-sm"
                          >
                            <option value="kg">kg</option>
                            <option value="packs">packs</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="shrink-0 border-t border-fiber bg-kraft px-5 py-4 sm:px-6">
            <div className="flex items-center justify-between text-xs text-husk tabular-nums">
              <span>
                {itemCount} bag {itemCount === 1 ? "line" : "lines"} selected
              </span>
              {totalKgCount > 0 ? (
                <span>{totalKgCount} kg total</span>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setStep("form")}
              className="mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[4px] bg-moss px-5 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 ease-out hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
            >
              Continue to Dispatch Details
            </button>
          </div>
        </>
      ) : (
        <form
          onSubmit={handleSubmitQuote}
          noValidate
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
            <div className="flex items-center justify-between gap-2 border-b border-fiber pb-3">
              <span className="text-xs font-medium text-husk tabular-nums">
                Submitting {itemCount} bag{" "}
                {itemCount === 1 ? "item" : "items"}
              </span>
              <button
                type="button"
                onClick={() => setStep("items")}
                disabled={isSubmitting}
                className="cursor-pointer rounded-[4px] px-2 py-1 text-xs font-semibold text-moss underline decoration-fiber transition-colors hover:bg-kraft"
              >
                Edit Bag List
              </button>
            </div>

            {formError ? (
              <div
                role="alert"
                className="rounded-[4px] border border-clay bg-kraft px-3.5 py-2.5 text-xs font-medium text-soil"
              >
                {formError}
              </div>
            ) : null}

            <div>
              <label
                htmlFor="quote-fullName"
                className="block text-sm font-medium text-soil"
              >
                Full Name <span className="text-clay-ink">*</span>
              </label>
              <input
                ref={firstFieldRef}
                id="quote-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                maxLength={120}
                required
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={
                  fieldErrors.fullName ? "quote-fullName-error" : undefined
                }
                value={formState.fullName}
                onChange={(e) => handleFieldChange("fullName", e.target.value)}
                onBlur={() => validateSingleField("fullName")}
                placeholder="e.g. Rajesh Sharma"
                className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-kraft px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
              />
              {fieldErrors.fullName ? (
                <p
                  id="quote-fullName-error"
                  className="mt-1 text-xs font-medium text-clay-ink"
                >
                  {fieldErrors.fullName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="quote-businessName"
                className="block text-sm font-medium text-soil"
              >
                Business / Shop Name
              </label>
              <input
                id="quote-businessName"
                name="businessName"
                type="text"
                autoComplete="organization"
                maxLength={160}
                aria-invalid={Boolean(fieldErrors.businessName)}
                aria-describedby={
                  fieldErrors.businessName
                    ? "quote-businessName-error"
                    : undefined
                }
                value={formState.businessName}
                onChange={(e) =>
                  handleFieldChange("businessName", e.target.value)
                }
                onBlur={() => validateSingleField("businessName")}
                placeholder="e.g. Sri Annapurna Kirana & Provision Stores"
                className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-kraft px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
              />
              {fieldErrors.businessName ? (
                <p
                  id="quote-businessName-error"
                  className="mt-1 text-xs font-medium text-clay-ink"
                >
                  {fieldErrors.businessName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="quote-phone"
                className="block text-sm font-medium text-soil"
              >
                10-digit Indian Phone / WhatsApp{" "}
                <span className="text-clay-ink">*</span>
              </label>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={24}
                required
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={
                  fieldErrors.phone
                    ? "quote-phone-error"
                    : "quote-phone-helper"
                }
                value={formState.phone}
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                onBlur={() => validateSingleField("phone")}
                placeholder="9876500108"
                className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-kraft px-3.5 py-2 text-base text-soil tabular-nums placeholder:text-husk sm:text-sm"
              />
              {fieldErrors.phone ? (
                <p
                  id="quote-phone-error"
                  className="mt-1 text-xs font-medium text-clay-ink"
                >
                  {fieldErrors.phone}
                </p>
              ) : (
                <p id="quote-phone-helper" className="mt-1 text-xs text-husk">
                  Used to share your bulk quote and dispatch schedule.
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-cityState"
                className="block text-sm font-medium text-soil"
              >
                City &amp; State <span className="text-clay-ink">*</span>
              </label>
              <input
                id="quote-cityState"
                name="cityState"
                type="text"
                autoComplete="address-level2"
                maxLength={120}
                required
                aria-invalid={Boolean(fieldErrors.cityState)}
                aria-describedby={
                  fieldErrors.cityState ? "quote-cityState-error" : undefined
                }
                value={formState.cityState}
                onChange={(e) => handleFieldChange("cityState", e.target.value)}
                onBlur={() => validateSingleField("cityState")}
                placeholder="e.g. Bengaluru, Karnataka"
                className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-kraft px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
              />
              {fieldErrors.cityState ? (
                <p
                  id="quote-cityState-error"
                  className="mt-1 text-xs font-medium text-clay-ink"
                >
                  {fieldErrors.cityState}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="quote-email"
                className="block text-sm font-medium text-soil"
              >
                Email
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={160}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={
                  fieldErrors.email ? "quote-email-error" : undefined
                }
                value={formState.email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                onBlur={() => validateSingleField("email")}
                placeholder="buyer@shopname.in (optional)"
                className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-kraft px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
              />
              {fieldErrors.email ? (
                <p
                  id="quote-email-error"
                  className="mt-1 text-xs font-medium text-clay-ink"
                >
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="quote-notes"
                className="block text-sm font-medium text-soil"
              >
                Notes
              </label>
              <textarea
                id="quote-notes"
                name="notes"
                rows={2}
                maxLength={1000}
                aria-invalid={Boolean(fieldErrors.notes)}
                aria-describedby={
                  fieldErrors.notes ? "quote-notes-error" : undefined
                }
                value={formState.notes}
                onChange={(e) => handleFieldChange("notes", e.target.value)}
                onBlur={() => validateSingleField("notes")}
                placeholder="Custom print color count, delivery timeline, or sample kit request"
                className="mt-1 block min-h-[72px] w-full resize-y rounded-[4px] border border-fiber bg-kraft px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
              />
              {fieldErrors.notes ? (
                <p
                  id="quote-notes-error"
                  className="mt-1 text-xs font-medium text-clay-ink"
                >
                  {fieldErrors.notes}
                </p>
              ) : null}
            </div>
          </div>

          <div className="shrink-0 border-t border-fiber bg-kraft px-5 py-4 sm:px-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[4px] bg-moss px-5 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color,opacity] duration-150 ease-out hover:bg-[var(--brand-moss-deep)] active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting
                ? "Sending Quote Request..."
                : "Request Bulk Quote"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
