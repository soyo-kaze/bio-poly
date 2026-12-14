import { NextRequest, NextResponse } from "next/server";
import { enquiryPayloadSchema } from "@/lib/enquirySchema";
import { dispatchEnquiry } from "@/lib/enquiryDispatcher";

const MAX_BODY_BYTES = 65_536;

export async function POST(request: NextRequest) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Enquiry payload exceeds the 64 KB limit. Shorten notes or split items.",
        },
        { status: 413 }
      );
    }
  }

  let rawText: string;
  let rawBody: unknown;

  try {
    rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Enquiry payload exceeds the 64 KB limit. Shorten notes or split items.",
        },
        { status: 413 }
      );
    }
    rawBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  const parsed = enquiryPayloadSchema.safeParse(rawBody);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] ? String(issue.path[0]) : "form";
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: "Check the highlighted enquiry details and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  if (
    parsed.data.source === "quote_cart" &&
    parsed.data.items.length === 0
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "Add at least one bag to the Quote Cart before submitting.",
      },
      { status: 400 }
    );
  }

  try {
    const result = await dispatchEnquiry(parsed.data);

    return NextResponse.json(
      {
        success: true,
        referenceId: result.referenceId,
        channel: result.channel,
        submittedAt: result.submittedAt,
        plainTextSummary: result.plainTextSummary,
        whatsappFallbackUrl: result.whatsappFallbackUrl,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[/api/enquiry] Dispatch failure:", err);
    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to log the quote request right now. Retry or reach out directly by phone or WhatsApp.",
      },
      { status: 500 }
    );
  }
}
