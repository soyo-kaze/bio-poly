import { z } from "zod";

/**
 * Normalizes common Indian phone inputs (e.g., "+91 98765-00108", "0091 9876500108", "09876500108")
 * down to a raw 10-digit string when possible.
 */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 14 && digits.startsWith("0091")) {
    return digits.slice(4);
  }
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const enquiryItemSchema = z.object({
  productId: z.string().trim().min(1).max(80),
  skuCode: z.string().trim().min(1).max(40),
  productName: z.string().trim().min(1).max(160),
  size: z.string().trim().min(1).max(40),
  micron: z.string().trim().max(40).optional().default(""),
  loadLabel: z.string().trim().max(40).optional().default(""),
  customPrint: z.boolean(),
  quantity: z.number().finite().int().min(1).max(100000),
  unit: z.enum(["kg", "packs"]).default("kg"),
});

export const enquiryPayloadSchema = z.object({
  source: z.enum(["quote_cart", "contact_form"]).default("quote_cart"),
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  businessName: z
    .string()
    .trim()
    .max(160, "Business or shop name must be 160 characters or fewer.")
    .optional()
    .default(""),
  phone: z
    .string()
    .trim()
    .transform(normalizeIndianPhone)
    .refine(
      (val) => /^[6-9]\d{9}$/.test(val),
      "Enter a valid 10-digit Indian mobile or WhatsApp number (starting with 6–9)."
    ),
  cityState: z
    .string()
    .trim()
    .min(2, "Enter your city and state for dispatch routing.")
    .max(120, "City and state must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(160, "Shorten the email address to 160 characters or fewer.")
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Enter a valid email address or leave this field blank."
    )
    .optional()
    .default(""),
  enquiryType: z.string().trim().max(80).optional().default("Bulk Quote"),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be 1,000 characters or fewer.")
    .optional()
    .default(""),
  items: z
    .array(enquiryItemSchema)
    .max(50, "Maximum 50 line items per quote request.")
    .default([]),
});

export type EnquiryItemInput = z.infer<typeof enquiryItemSchema>;
export type EnquiryPayloadInput = z.input<typeof enquiryPayloadSchema>;
export type ValidatedEnquiryPayload = z.infer<typeof enquiryPayloadSchema>;
