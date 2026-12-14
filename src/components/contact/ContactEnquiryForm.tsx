"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useQuoteCart } from "@/context/QuoteCartContext";
import {
  enquiryPayloadSchema,
  normalizeIndianPhone,
} from "@/lib/enquirySchema";

interface ContactFormState {
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  cityState: string;
  enquiryType: string;
  notes: string;
}

const INITIAL_CONTACT_FORM: ContactFormState = {
  fullName: "",
  businessName: "",
  phone: "",
  email: "",
  cityState: "",
  enquiryType: siteConfig.enquiryTypes[0],
  notes: "",
};

interface ContactSuccessState {
  referenceId: string;
  plainTextSummary: string;
  whatsappFallbackUrl: string;
}

export function ContactEnquiryForm() {
  const { items, itemCount, isHydrated, clearCart, openDrawer } =
    useQuoteCart();

  const [formState, setFormState] =
    useState<ContactFormState>(INITIAL_CONTACT_FORM);
  const [includeQuoteCart, setIncludeQuoteCart] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);
  const [dirtyFields, setDirtyFields] = useState<Record<string, boolean>>({});
  const [successData, setSuccessData] = useState<ContactSuccessState | null>(
    null
  );
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (successData) {
      successHeadingRef.current?.focus();
    }
  }, [successData]);

  const hasCartItems = isHydrated && itemCount > 0;
  const shouldAttachItems = hasCartItems && includeQuoteCart;

  const totalCartKg = useMemo(
    () =>
      items.reduce(
        (sum, item) => (item.unit === "kg" ? sum + item.quantity : sum),
        0
      ),
    [items]
  );

  function buildPayload() {
    return {
      source: "contact_form" as const,
      fullName: formState.fullName,
      businessName: formState.businessName,
      phone: formState.phone,
      email: formState.email,
      cityState: formState.cityState,
      enquiryType: formState.enquiryType,
      notes: formState.notes,
      items: shouldAttachItems
        ? items.map((item) => ({
            productId: item.productId,
            skuCode: item.skuCode,
            productName: item.productName,
            size: item.size,
            micron: item.micron,
            loadLabel: item.loadLabel,
            customPrint: item.customPrint,
            quantity: item.quantity,
            unit: item.unit,
          }))
        : [],
    };
  }

  function handleFieldChange(field: keyof ContactFormState, value: string) {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (!dirtyFields[field]) {
      setDirtyFields((prev) => ({ ...prev, [field]: true }));
    }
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

  function validateSingleField(field: keyof ContactFormState) {
    if (!dirtyFields[field] && !hasSubmittedOnce) {
      return;
    }

    const parsed = enquiryPayloadSchema.safeParse(buildPayload());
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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    setHasSubmittedOnce(true);

    const payload = buildPayload();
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
      setFormError("Fix the highlighted fields below, then send again.");

      const firstErrorField = [
        "fullName",
        "phone",
        "cityState",
        "email",
        "businessName",
        "notes",
      ].find((key) => nextErrors[key]);
      if (firstErrorField) {
        document.getElementById(`contact-${firstErrorField}`)?.focus();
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
          data.error ??
            "Enquiry did not go through. Check your details and try again."
        );
        return;
      }

      setSuccessData({
        referenceId: data.referenceId,
        plainTextSummary: data.plainTextSummary ?? "",
        whatsappFallbackUrl: data.whatsappFallbackUrl ?? "",
      });

      if (shouldAttachItems) {
        clearCart();
      }
      setFormState(INITIAL_CONTACT_FORM);
      setDirtyFields({});
      setHasSubmittedOnce(false);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setFormError(
          "Enquiry timed out after 15 seconds. Check your network and try again."
        );
      } else {
        setFormError(
          "Could not reach the enquiry server. Check your network and try again."
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  }

  async function handleCopySummary() {
    if (!successData?.plainTextSummary) return;
    let didCopy = false;

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(successData.plainTextSummary);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy && typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = successData.plainTextSummary;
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
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2500);
    }
  }

  if (successData) {
    return (
      <div className="rounded-[6px] border border-fiber bg-kraft p-6">
        <div className="flex items-center gap-2.5 text-moss">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-moss text-starch">
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold">Enquiry Requested</span>
        </div>

        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-3 font-display text-2xl font-semibold text-soil focus:outline-none"
        >
          Trade enquiry received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-husk">
          Save this reference ID for phone or WhatsApp follow-up. Our Bengaluru
          trade desk replies with dispatch timelines and sample availability.
        </p>

        <div className="mt-4 border-y border-fiber py-3">
          <div className="text-xs font-medium text-husk">Reference ID</div>
          <div
            data-testid="contact-reference-id"
            className="mt-0.5 font-display text-xl font-semibold text-soil tabular-nums"
          >
            {successData.referenceId}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-moss px-4 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color] duration-150 hover:bg-[var(--brand-moss-deep)] active:scale-[0.97]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied Enquiry Summary</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Enquiry Summary</span>
              </>
            )}
          </button>

          <a
            href={successData.whatsappFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-fiber bg-starch px-4 py-2.5 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 hover:border-husk active:scale-[0.97]"
          >
            <MessageSquare className="h-4 w-4 text-moss" aria-hidden="true" />
            <span>Send Copy on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setSuccessData(null)}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[4px] border border-fiber bg-starch px-4 py-2.5 text-sm font-semibold text-soil transition-[transform,border-color] duration-150 hover:border-husk active:scale-[0.97]"
          >
            Send Another Enquiry
          </button>
        </div>

        <div className="mt-5 border-t border-fiber pt-4">
          <div className="text-xs font-semibold text-husk">
            Submitted Summary
          </div>
          <pre className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap [overflow-wrap:anywhere] font-sans text-xs leading-relaxed text-soil tabular-nums">
            {successData.plainTextSummary}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-[6px] border border-fiber bg-kraft p-6"
    >
      <h2 className="font-display text-xl font-semibold text-soil">
        Direct Trade Enquiry
      </h2>

      {formError ? (
        <div
          role="alert"
          className="rounded-[4px] border border-clay-ink bg-starch px-3.5 py-2.5 text-xs font-medium text-soil"
        >
          {formError}
        </div>
      ) : null}

      {hasCartItems ? (
        <div className="border-y border-fiber py-3.5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <label className="flex min-h-[40px] min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-sm font-medium text-soil">
              <input
                type="checkbox"
                checked={includeQuoteCart}
                onChange={(e) => setIncludeQuoteCart(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded-[3px] border-fiber accent-moss"
              />
              <span className="tabular-nums">
                Include {itemCount} {itemCount === 1 ? "SKU" : "SKUs"}
                {totalCartKg > 0 ? ` (${totalCartKg} kg)` : ""} from my Quote
                Cart with this enquiry.
              </span>
            </label>
            <button
              type="button"
              onClick={openDrawer}
              className="min-h-[40px] cursor-pointer rounded-[4px] px-2.5 py-1 text-xs font-semibold text-moss underline decoration-fiber hover:bg-starch"
            >
              View Quote Cart
            </button>
          </div>
          {shouldAttachItems ? (
            <ul className="mt-2 flex flex-wrap gap-1.5 pl-6 text-xs text-husk tabular-nums">
              {items.map((item) => (
                <li
                  key={item.lineId}
                  className="rounded-[4px] border border-fiber bg-starch px-2 py-0.5"
                >
                  {item.skuCode}: {item.size} · {item.quantity} {item.unit}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-medium text-soil"
          >
            Full Name <span className="text-clay-ink">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "contact-fullName-error" : undefined
            }
            value={formState.fullName}
            onChange={(e) => handleFieldChange("fullName", e.target.value)}
            onBlur={() => validateSingleField("fullName")}
            placeholder="e.g. Rajesh Sharma"
            className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-starch px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
          />
          {fieldErrors.fullName ? (
            <p
              id="contact-fullName-error"
              className="mt-1 text-xs font-medium text-clay-ink"
            >
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-businessName"
            className="block text-sm font-medium text-soil"
          >
            Business / Shop Name
          </label>
          <input
            id="contact-businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            maxLength={160}
            aria-invalid={Boolean(fieldErrors.businessName)}
            aria-describedby={
              fieldErrors.businessName
                ? "contact-businessName-error"
                : undefined
            }
            value={formState.businessName}
            onChange={(e) => handleFieldChange("businessName", e.target.value)}
            onBlur={() => validateSingleField("businessName")}
            placeholder="e.g. Sri Annapurna Stores"
            className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-starch px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
          />
          {fieldErrors.businessName ? (
            <p
              id="contact-businessName-error"
              className="mt-1 text-xs font-medium text-clay-ink"
            >
              {fieldErrors.businessName}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-soil"
          >
            Phone / WhatsApp <span className="text-clay-ink">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            maxLength={24}
            required
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={
              fieldErrors.phone ? "contact-phone-error" : undefined
            }
            value={formState.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            onBlur={() => validateSingleField("phone")}
            placeholder="e.g. 98765 00108"
            className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-starch px-3.5 py-2 text-base text-soil tabular-nums placeholder:text-husk sm:text-sm"
          />
          {fieldErrors.phone ? (
            <p
              id="contact-phone-error"
              className="mt-1 text-xs font-medium text-clay-ink"
            >
              {fieldErrors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-soil"
          >
            Email <span className="text-xs font-normal text-husk">(optional)</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={160}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "contact-email-error" : undefined
            }
            value={formState.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            onBlur={() => validateSingleField("email")}
            placeholder="e.g. buyer@shopname.in"
            className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-starch px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
          />
          {fieldErrors.email ? (
            <p
              id="contact-email-error"
              className="mt-1 text-xs font-medium text-clay-ink"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-cityState"
            className="block text-sm font-medium text-soil"
          >
            City &amp; State <span className="text-clay-ink">*</span>
          </label>
          <input
            id="contact-cityState"
            name="cityState"
            type="text"
            autoComplete="address-level2"
            maxLength={120}
            required
            aria-invalid={Boolean(fieldErrors.cityState)}
            aria-describedby={
              fieldErrors.cityState ? "contact-cityState-error" : undefined
            }
            value={formState.cityState}
            onChange={(e) => handleFieldChange("cityState", e.target.value)}
            onBlur={() => validateSingleField("cityState")}
            placeholder="e.g. Bengaluru, Karnataka"
            className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-starch px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
          />
          {fieldErrors.cityState ? (
            <p
              id="contact-cityState-error"
              className="mt-1 text-xs font-medium text-clay-ink"
            >
              {fieldErrors.cityState}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-enquiryType"
            className="block text-sm font-medium text-soil"
          >
            Enquiry Type
          </label>
          <select
            id="contact-enquiryType"
            name="enquiryType"
            value={formState.enquiryType}
            onChange={(e) => handleFieldChange("enquiryType", e.target.value)}
            className="mt-1 block min-h-[44px] w-full rounded-[4px] border border-fiber bg-starch px-3.5 py-2 text-base text-soil transition-[border-color] duration-[180ms] ease-[var(--ease-out)] sm:text-sm"
          >
            {siteConfig.enquiryTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-notes"
          className="block text-sm font-medium text-soil"
        >
          Message &amp; Bag Requirements
        </label>
        <textarea
          id="contact-notes"
          name="notes"
          rows={4}
          maxLength={1000}
          aria-invalid={Boolean(fieldErrors.notes)}
          aria-describedby={
            fieldErrors.notes ? "contact-notes-error" : undefined
          }
          value={formState.notes}
          onChange={(e) => handleFieldChange("notes", e.target.value)}
          onBlur={() => validateSingleField("notes")}
          placeholder="Mention required bag sizes, micron gauge, monthly kg, or custom logo printing"
          className="mt-1 block min-h-[104px] w-full resize-y rounded-[4px] border border-fiber bg-starch px-3.5 py-2 text-base text-soil placeholder:text-husk sm:text-sm"
        />
        {fieldErrors.notes ? (
          <p
            id="contact-notes-error"
            className="mt-1 text-xs font-medium text-clay-ink"
          >
            {fieldErrors.notes}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-[4px] bg-moss px-5 py-2.5 text-sm font-semibold text-starch transition-[transform,background-color,opacity] duration-150 ease-[var(--ease-out)] hover:bg-[var(--brand-moss-deep)] active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
      >
        {isSubmitting ? "Sending Enquiry..." : "Send Trade Enquiry"}
      </button>
    </form>
  );
}
