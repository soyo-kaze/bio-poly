import { randomInt } from "node:crypto";
import { siteConfig } from "@/data/siteConfig";
import type { ValidatedEnquiryPayload } from "./enquirySchema";

export type EnquiryChannel = "console_store" | "email" | "whatsapp";

export interface DispatchedEnquiryResult {
  success: boolean;
  referenceId: string;
  channel: EnquiryChannel;
  submittedAt: string;
  plainTextSummary: string;
  htmlEmailSummary: string;
  whatsappFallbackUrl: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const code = randomInt(1000, 9999);
  return `PF-${year}-${code}`;
}

export function buildPlainTextSummary(
  referenceId: string,
  payload: ValidatedEnquiryPayload
): string {
  const lines: string[] = [
    `${siteConfig.brandName} — Bulk Quote Request`,
    `Reference ID: ${referenceId}`,
    `Source: ${payload.source === "quote_cart" ? "Quote Cart" : "Contact Form"}`,
    `Name: ${payload.fullName}`,
  ];

  if (payload.businessName) {
    lines.push(`Business: ${payload.businessName}`);
  }

  lines.push(`Phone / WhatsApp: +91 ${payload.phone}`);
  lines.push(`City & State: ${payload.cityState}`);

  if (payload.email) {
    lines.push(`Email: ${payload.email}`);
  }
  if (payload.enquiryType && payload.source === "contact_form") {
    lines.push(`Enquiry Type: ${payload.enquiryType}`);
  }

  if (payload.items.length > 0) {
    lines.push("");
    lines.push(`Requested Bags (${payload.items.length}):`);
    payload.items.forEach((item, index) => {
      const printLabel = item.customPrint ? "Custom Brand Print" : "Plain";
      const specBits = [item.size, item.micron, item.loadLabel]
        .filter(Boolean)
        .join(" / ");
      lines.push(
        `${index + 1}. ${item.productName} (${item.skuCode}) — ${specBits} — ${item.quantity} ${item.unit} — ${printLabel}`
      );
    });
  }

  if (payload.notes) {
    lines.push("");
    lines.push(`Notes: ${payload.notes}`);
  }

  return lines.join("\n");
}

export function buildHtmlEmailSummary(
  referenceId: string,
  payload: ValidatedEnquiryPayload
): string {
  const rowsHtml = payload.items
    .map((item) => {
      const printLabel = item.customPrint ? "Custom Brand Print" : "Plain";
      const specs = [item.size, item.micron, item.loadLabel]
        .filter(Boolean)
        .join(" / ");
      return `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #D6CEBE;">
            <strong>${escapeHtml(item.productName)}</strong><br />
            <span style="color:#5A6157;font-size:12px;">${escapeHtml(item.skuCode)}</span>
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #D6CEBE;">${escapeHtml(specs)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #D6CEBE;">${item.quantity} ${escapeHtml(item.unit)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #D6CEBE;">${printLabel}</td>
        </tr>`;
    })
    .join("");

  return `
    <div style="font-family:sans-serif;background:#F6F3EC;color:#1B211A;padding:24px;">
      <div style="max-width:640px;margin:0 auto;background:#EBE4D6;border:1px solid #D6CEBE;border-radius:6px;padding:24px;">
        <p style="margin:0 0 6px 0;font-size:12px;color:#255238;font-weight:600;">${escapeHtml(siteConfig.brandName)}</p>
        <h1 style="margin:0 0 16px 0;font-size:20px;">Quote Request ${escapeHtml(referenceId)}</h1>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
          <tr><td style="padding:4px 0;color:#5A6157;">Contact Name</td><td style="padding:4px 0;"><strong>${escapeHtml(payload.fullName)}</strong></td></tr>
          ${payload.businessName ? `<tr><td style="padding:4px 0;color:#5A6157;">Business</td><td style="padding:4px 0;">${escapeHtml(payload.businessName)}</td></tr>` : ""}
          <tr><td style="padding:4px 0;color:#5A6157;">Phone / WhatsApp</td><td style="padding:4px 0;">+91 ${escapeHtml(payload.phone)}</td></tr>
          <tr><td style="padding:4px 0;color:#5A6157;">City &amp; State</td><td style="padding:4px 0;">${escapeHtml(payload.cityState)}</td></tr>
          ${payload.email ? `<tr><td style="padding:4px 0;color:#5A6157;">Email</td><td style="padding:4px 0;">${escapeHtml(payload.email)}</td></tr>` : ""}
        </table>
        ${
          payload.items.length > 0
            ? `<table style="width:100%;border-collapse:collapse;background:#F6F3EC;border:1px solid #D6CEBE;font-size:13px;">
                <thead>
                  <tr style="background:#EBE4D6;text-align:left;">
                    <th style="padding:10px 12px;border-bottom:1px solid #D6CEBE;">Product</th>
                    <th style="padding:10px 12px;border-bottom:1px solid #D6CEBE;">Specs</th>
                    <th style="padding:10px 12px;border-bottom:1px solid #D6CEBE;">Qty</th>
                    <th style="padding:10px 12px;border-bottom:1px solid #D6CEBE;">Finish</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>`
            : ""
        }
        ${payload.notes ? `<p style="margin:16px 0 0 0;font-size:13px;"><strong>Notes:</strong> ${escapeHtml(payload.notes)}</p>` : ""}
      </div>
    </div>
  `.trim();
}

function resolveChannel(): EnquiryChannel {
  const raw = process.env.ENQUIRY_CHANNEL;
  if (raw === "email" || raw === "whatsapp") {
    return raw;
  }
  return "console_store";
}

export async function dispatchEnquiry(
  payload: ValidatedEnquiryPayload
): Promise<DispatchedEnquiryResult> {
  const channel = resolveChannel();
  const referenceId = generateReferenceId();
  const submittedAt = new Date().toISOString();
  const plainTextSummary = buildPlainTextSummary(referenceId, payload);
  const htmlEmailSummary = buildHtmlEmailSummary(referenceId, payload);
  const whatsappFallbackUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    plainTextSummary
  )}`;

  if (channel === "email") {
    // Ready-to-enable adapter for Resend or Nodemailer SMTP:
    // Read process.env.RESEND_API_KEY or SMTP credentials here and deliver `htmlEmailSummary`.
    console.info("[EnquiryDispatcher:email]", {
      referenceId,
      to: siteConfig.contact.email,
      replyTo: payload.email || undefined,
      submittedAt,
      itemCount: payload.items.length,
    });
  } else if (channel === "whatsapp") {
    // Ready-to-enable adapter for WhatsApp Cloud API:
    // POST `plainTextSummary` using process.env.WHATSAPP_CLOUD_TOKEN / PHONE_NUMBER_ID.
    console.info("[EnquiryDispatcher:whatsapp]", {
      referenceId,
      targetNumber: siteConfig.contact.whatsappNumber,
      submittedAt,
      itemCount: payload.items.length,
    });
  } else {
    console.info(
      "[EnquiryDispatcher:console_store]",
      JSON.stringify(
        {
          referenceId,
          submittedAt,
          channel,
          payload,
        },
        null,
        2
      )
    );
  }

  return {
    success: true,
    referenceId,
    channel,
    submittedAt,
    plainTextSummary,
    htmlEmailSummary,
    whatsappFallbackUrl,
  };
}
