import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { buildResponseHeaders, evaluateRequestOrigin } from "@/lib/lead-cors";
import {
  defaultLeadRateLimiter,
  formatIstTimestamp,
  leadSubmissionSchema,
  sanitizeSheetCell,
} from "@/lib/lead-validation";
import { appendUnifiedLeadRow } from "@/lib/leads-sheet-writer";
import { syncLeadToGoogleSheet } from "@/lib/google-sheets";

// Next.js 16 Route Handlers default to the Node.js runtime (compatible with cacheComponents).

const MIN_SUBMIT_TIME_MS = 5_000;
const MAX_BODY_BYTES = 16_384;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function forbiddenOrigin() {
  return NextResponse.json(
    { ok: false, error: "Forbidden request origin." },
    { status: 403, headers: buildResponseHeaders(null) }
  );
}

export async function OPTIONS(request: Request) {
  const origin = evaluateRequestOrigin(request);
  if (!origin.allowed) return forbiddenOrigin();

  return new NextResponse(null, {
    status: 204,
    headers: buildResponseHeaders(origin.matchedOrigin, undefined, true),
  });
}

export async function POST(request: Request) {
  const origin = evaluateRequestOrigin(request);
  if (!origin.allowed) return forbiddenOrigin();

  const response = await processLeadSubmission(request);
  for (const [header, value] of Object.entries(buildResponseHeaders(origin.matchedOrigin))) {
    response.headers.set(header, value);
  }
  return response;
}

async function processLeadSubmission(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Request payload is too large." },
        { status: 413 }
      );
    }

    const clientIp = getClientIp(request);
    const rate = defaultLeadRateLimiter.check(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many requests. Please wait a few minutes or call +91 90030 09353.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Request payload is too large." },
        { status: 413 }
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    // Honeypot check: silently succeed without saving if filled by a bot
    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      typeof (body as { website?: unknown }).website === "string" &&
      (body as { website: string }).website.trim().length > 0
    ) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // Minimum time-to-submit spam check (must be >= 5 seconds)
    const startedAt =
      body &&
      typeof body === "object" &&
      "startedAt" in body &&
      typeof (body as { startedAt?: unknown }).startedAt === "number"
        ? (body as { startedAt: number }).startedAt
        : null;

    const nowMs = Date.now();
    if (
      startedAt === null ||
      !Number.isFinite(startedAt) ||
      nowMs - startedAt < MIN_SUBMIT_TIME_MS
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please take a moment to review your details before submitting.",
        },
        { status: 400 }
      );
    }

    const parsed = leadSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const effectiveCity =
      data.city === "Other town" ? data.town.trim() : data.city;
    const effectivePlan =
      data.service === "Home broadband" ||
      data.service === "Business internet (SME)"
        ? data.plan.trim()
        : "";

    const writeResult = await appendUnifiedLeadRow({
      name: data.name,
      service: data.service,
      city: effectiveCity,
      plan: effectivePlan,
      area: data.area,
      locationPin: data.locationPin,
      phone: data.phone,
      email: data.email,
      time: data.time,
      notes: data.notes,
      consent: "Yes",
      sourceUrl: data.sourceUrl || "/",
      status: "New",
    });

    if (writeResult.synced) {
      return NextResponse.json(
        { ok: true },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (data.locationPin && (!writeResult.configured || writeResult.errorCode === "LOCATION_COLUMN_IN_USE")) {
      return NextResponse.json(
        {
          ok: false,
          error: "We couldn’t save the pin. Edit Installation location and choose Skip to submit using your locality or pincode.",
        },
        { status: 503 }
      );
    }

    if (!writeResult.configured) {
      if (process.env.GOOGLE_SCRIPT_URL?.trim()) {
        const messageParts = [
          `City: ${effectiveCity}`,
          `Area/Pincode: ${data.area}`,
          `Best time: ${data.time}`,
          data.notes ? `Notes: ${data.notes}` : "",
          "Consent: Yes",
        ].filter(Boolean);

        const fallbackResult = await syncLeadToGoogleSheet({
          leadId: `CHAT-${randomUUID().slice(0, 8).toUpperCase()}`,
          timestamp: formatIstTimestamp(),
          fullName: sanitizeSheetCell(data.name),
          mobile: sanitizeSheetCell(data.phone),
          selectedPlan: sanitizeSheetCell(effectivePlan || data.service),
          email: sanitizeSheetCell(data.email),
          message: sanitizeSheetCell(messageParts.join(" | ")),
          sourcePage: sanitizeSheetCell(data.sourceUrl || "/"),
          receivedAt: new Date().toISOString(),
          leadQuality: "New",
        });

        if (fallbackResult.synced) {
          return NextResponse.json({ ok: true }, { status: 200 });
        }

        console.error(
          `[api/leads] Apps Script fallback failed (provider=${fallbackResult.provider}).`
        );
        return NextResponse.json(
          {
            ok: false,
            error: "We could not save your enquiry right now. Please try again.",
          },
          { status: 500 }
        );
      }

      console.error("[api/leads] Google Sheets environment variables are missing.");
      return NextResponse.json(
        {
          ok: false,
          error: "Our enquiry desk is temporarily unavailable.",
        },
        { status: 503 }
      );
    }

    console.error(
      `[api/leads] Failed to append lead row (code=${writeResult.errorCode ?? "UNKNOWN"}).`
    );
    return NextResponse.json(
      {
        ok: false,
        error: "We could not save your enquiry right now. Please try again.",
      },
      { status: 500 }
    );
  } catch (err) {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code?: unknown }).code)
        : "UNKNOWN";
    console.error(`[api/leads] Failed to append lead row (code=${code}).`);
    return NextResponse.json(
      {
        ok: false,
        error: "We could not save your enquiry right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
