import { NextResponse } from "next/server";
import {
  type LeadRecord,
  checkLeadRateLimit,
  getClientIpFromHeaders,
  syncLeadToGoogleSheet,
  verifyTurnstileToken,
} from "../../../lib/google-sheets";
import {
  appendUnifiedLeadRow,
  inferServiceFromPlan,
} from "@/lib/leads-sheet-writer";

interface LeadRequestPayload {
  fullName: string;
  mobile: string;
  selectedPlan: string;
  email?: string;
  message?: string;
  customerType?: "home" | "company";
  companyName?: string;
  address?: string;
  city?: string;
  livesInApartment?: "yes" | "no";
  sourcePage?: string;
  website?: string;
  captchaToken?: string;
  formLoadedAt?: number;
}

const MAX_BODY_BYTES = 16_384;
const MIN_FORM_FILL_MS = 800;

const ALLOWED_PRODUCTION_ORIGINS = new Set([
  "https://www.sashbroadband.com",
  "https://sashbroadband.com",
]);
const ALLOWED_DEV_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);
const THANK_YOU_MESSAGE =
  "Thank you! Your enquiry has been received. Our team will call you back shortly.";

function getConfiguredAllowedOrigins(): Set<string> {
  const origins = new Set<string>(ALLOWED_PRODUCTION_ORIGINS);

  if (process.env.NODE_ENV !== "production") {
    for (const devOrigin of ALLOWED_DEV_ORIGINS) {
      origins.add(devOrigin);
    }
  }

  const extraOrigins = process.env.ALLOWED_ORIGINS?.trim();
  if (extraOrigins) {
    for (const entry of extraOrigins.split(",")) {
      const candidate = entry.trim();
      if (!candidate || candidate === "*") {
        continue;
      }
      try {
        const parsed = new URL(candidate);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
          origins.add(parsed.origin.toLowerCase());
        }
      } catch {
        // Ignore malformed entries in ALLOWED_ORIGINS
      }
    }
  }

  return origins;
}

interface OriginCheckResult {
  allowed: boolean;
  matchedOrigin: string | null;
}

function evaluateRequestOrigin(request: Request): OriginCheckResult {
  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    return { allowed: true, matchedOrigin: null };
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(originHeader.trim());
  } catch {
    return { allowed: false, matchedOrigin: null };
  }

  const normalizedOrigin = parsedOrigin.origin.toLowerCase();
  const allowedOrigins = getConfiguredAllowedOrigins();

  if (allowedOrigins.has(normalizedOrigin)) {
    return { allowed: true, matchedOrigin: parsedOrigin.origin };
  }

  const hostHeader = request.headers.get("host")?.trim().toLowerCase();
  if (hostHeader && parsedOrigin.host.toLowerCase() === hostHeader) {
    const hostname = parsedOrigin.hostname.toLowerCase();
    if (
      parsedOrigin.protocol === "https:" &&
      (hostname === "sashbroadband.com" ||
        hostname.endsWith(".sashbroadband.com") ||
        hostname.endsWith(".vercel.app"))
    ) {
      return { allowed: true, matchedOrigin: parsedOrigin.origin };
    }
    if (
      parsedOrigin.protocol === "http:" &&
      process.env.NODE_ENV !== "production" &&
      (hostname === "localhost" || hostname === "127.0.0.1")
    ) {
      return { allowed: true, matchedOrigin: parsedOrigin.origin };
    }
  }

  return { allowed: false, matchedOrigin: null };
}

function buildResponseHeaders(
  matchedOrigin: string | null,
  extraHeaders?: Record<string, string>,
  includePreflightHeaders = false
): Record<string, string> {
  const headers: Record<string, string> = {
    Vary: "Origin",
    "Cache-Control": "no-store",
  };

  if (matchedOrigin) {
    headers["Access-Control-Allow-Origin"] = matchedOrigin;
  }

  if (includePreflightHeaders) {
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }

  if (extraHeaders) {
    Object.assign(headers, extraHeaders);
  }

  return headers;
}

function createJsonResponse(
  body: Record<string, unknown>,
  status: number,
  matchedOrigin: string | null,
  extraHeaders?: Record<string, string>
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: buildResponseHeaders(matchedOrigin, extraHeaders),
  });
}

function stripControlChars(value: string): string {
  let result = "";
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (
      (code >= 0x00 && code <= 0x08) ||
      code === 0x0b ||
      code === 0x0c ||
      (code >= 0x0e && code <= 0x1f) ||
      code === 0x7f
    ) {
      continue;
    }
    result += value[i];
  }
  return result;
}

function sanitizeTextInput(
  value: unknown,
  options: { allowNewlines?: boolean } = {}
): string {
  if (typeof value !== "string") {
    return "";
  }

  let cleaned = stripControlChars(value).replace(/<[^>]*>/g, "");

  if (options.allowNewlines) {
    cleaned = cleaned
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  } else {
    cleaned = cleaned.replace(/[\r\n\t\s]+/g, " ").trim();
  }

  return cleaned;
}

export async function OPTIONS(request: Request) {
  const originCheck = evaluateRequestOrigin(request);
  if (!originCheck.allowed) {
    return createJsonResponse(
      { error: "Forbidden request origin." },
      403,
      null
    );
  }

  return new NextResponse(null, {
    status: 204,
    headers: buildResponseHeaders(originCheck.matchedOrigin, undefined, true),
  });
}

export async function POST(request: Request) {
  let matchedOrigin: string | null = null;

  try {
    const originCheck = evaluateRequestOrigin(request);
    if (!originCheck.allowed) {
      return createJsonResponse(
        { error: "Forbidden request origin." },
        403,
        null
      );
    }
    matchedOrigin = originCheck.matchedOrigin;

    if (Number(request.headers.get("content-length") || "0") > MAX_BODY_BYTES) {
      return createJsonResponse(
        { error: "Request payload too large." },
        413,
        matchedOrigin
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return createJsonResponse(
        { error: "Request payload too large." },
        413,
        matchedOrigin
      );
    }

    let body: Partial<LeadRequestPayload>;
    try {
      const parsedBody: unknown = JSON.parse(rawBody);
      if (
        !parsedBody ||
        typeof parsedBody !== "object" ||
        Array.isArray(parsedBody)
      ) {
        return createJsonResponse(
          { error: "Invalid request payload." },
          400,
          matchedOrigin
        );
      }
      body = parsedBody as Partial<LeadRequestPayload>;
    } catch {
      return createJsonResponse(
        { error: "Invalid JSON payload." },
        400,
        matchedOrigin
      );
    }

    // Bot honeypot check: silently acknowledge without writing to Google Sheets
    if (
      typeof body.website === "string" &&
      body.website.trim().length > 0
    ) {
      return createJsonResponse(
        {
          ok: true,
          message: THANK_YOU_MESSAGE,
          leadId: "SASH-0",
          sheetSynced: false,
          sheetProvider: "none",
        },
        200,
        matchedOrigin
      );
    }

    // Optional elapsed-time sanity check (reject bot submissions faster than 800ms)
    if (
      body.formLoadedAt !== undefined &&
      body.formLoadedAt !== null
    ) {
      if (
        typeof body.formLoadedAt !== "number" ||
        !Number.isFinite(body.formLoadedAt) ||
        Date.now() - body.formLoadedAt < MIN_FORM_FILL_MS
      ) {
        return createJsonResponse(
          { error: "Submission was too fast. Please try again." },
          400,
          matchedOrigin
        );
      }
    }

    // Strictly extract and sanitize only allowlisted client fields; ignore any
    // unexpected properties (leadId, leadQuality, submittedAt, status, etc.)
    const fullName = sanitizeTextInput(body.fullName);
    const mobileRaw = sanitizeTextInput(body.mobile);
    const selectedPlan = sanitizeTextInput(body.selectedPlan);
    const email = sanitizeTextInput(body.email);
    const message = sanitizeTextInput(body.message, { allowNewlines: true });
    const rawCustomerType = sanitizeTextInput(body.customerType).toLowerCase();
    const customerType: "home" | "company" | "" =
      rawCustomerType === "home" || rawCustomerType === "company"
        ? rawCustomerType
        : "";
    const companyName = sanitizeTextInput(body.companyName);
    const address = sanitizeTextInput(body.address);
    const city = sanitizeTextInput(body.city);
    const rawApartment = sanitizeTextInput(body.livesInApartment).toLowerCase();
    const livesInApartment: "yes" | "no" | "" =
      rawApartment === "yes" || rawApartment === "no" ? rawApartment : "";
    const explicitSourcePage = sanitizeTextInput(body.sourcePage);
    const refererSource = sanitizeTextInput(
      request.headers.get("referer") ?? ""
    ).slice(0, 200);
    const sourcePage = explicitSourcePage || refererSource || "/";
    const captchaToken =
      typeof body.captchaToken === "string"
        ? stripControlChars(body.captchaToken).trim()
        : "";

    if (!fullName || fullName.length < 2) {
      return createJsonResponse(
        { error: "Please enter your name." },
        400,
        matchedOrigin
      );
    }
    if (fullName.length > 100) {
      return createJsonResponse(
        { error: "Name must be 100 characters or fewer." },
        400,
        matchedOrigin
      );
    }

    if (mobileRaw.length > 20) {
      return createJsonResponse(
        { error: "Mobile number must be 20 characters or fewer." },
        400,
        matchedOrigin
      );
    }

    const mobileNormalized = mobileRaw.replace(/[\s-]/g, "");
    const indianMobileRegex = /^(?:\+91)?[6-9]\d{9}$/;
    if (!indianMobileRegex.test(mobileNormalized)) {
      return createJsonResponse(
        {
          error:
            "Please enter a valid 10-digit Indian mobile number (optional +91 prefix).",
        },
        400,
        matchedOrigin
      );
    }

    if (!selectedPlan) {
      return createJsonResponse(
        { error: "Please select a plan option." },
        400,
        matchedOrigin
      );
    }
    if (selectedPlan.length > 120) {
      return createJsonResponse(
        { error: "Selected plan must be 120 characters or fewer." },
        400,
        matchedOrigin
      );
    }

    if (email.length > 254) {
      return createJsonResponse(
        { error: "Email address must be 254 characters or fewer." },
        400,
        matchedOrigin
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return createJsonResponse(
        { error: "Please enter a valid email address." },
        400,
        matchedOrigin
      );
    }

    if (message.length > 2000) {
      return createJsonResponse(
        { error: "Message must be 2000 characters or fewer." },
        400,
        matchedOrigin
      );
    }

    if (companyName.length > 150) {
      return createJsonResponse(
        { error: "Company name must be 150 characters or fewer." },
        400,
        matchedOrigin
      );
    }

    if (address.length > 300) {
      return createJsonResponse(
        { error: "Address must be 300 characters or fewer." },
        400,
        matchedOrigin
      );
    }

    if (city.length > 100) {
      return createJsonResponse(
        { error: "City must be 100 characters or fewer." },
        400,
        matchedOrigin
      );
    }

    if (customerType === "company") {
      if (!companyName || companyName.length < 2) {
        return createJsonResponse(
          { error: "Please enter your company name." },
          400,
          matchedOrigin
        );
      }
      if (!address || address.length < 4) {
        return createJsonResponse(
          { error: "Please enter your company address." },
          400,
          matchedOrigin
        );
      }
      if (!city || city.length < 2) {
        return createJsonResponse(
          { error: "Please enter your city." },
          400,
          matchedOrigin
        );
      }
    } else if (customerType === "home") {
      if (!address || address.length < 4) {
        return createJsonResponse(
          { error: "Please enter your home address." },
          400,
          matchedOrigin
        );
      }
    }

    if (sourcePage.length > 200) {
      return createJsonResponse(
        { error: "Source page must be 200 characters or fewer." },
        400,
        matchedOrigin
      );
    }

    const clientIp = getClientIpFromHeaders(request.headers);
    const rateLimit = checkLeadRateLimit(clientIp);
    if (!rateLimit.allowed) {
      return createJsonResponse(
        {
          error:
            "Too many enquiries submitted recently. Please wait a few minutes or call +91 90030 09353.",
        },
        429,
        matchedOrigin,
        {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        }
      );
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
    if (turnstileSecret) {
      const captchaResult = await verifyTurnstileToken(
        captchaToken,
        clientIp,
        turnstileSecret
      );
      if (!captchaResult.success) {
        return createJsonResponse(
          { error: "CAPTCHA verification failed. Please try again." },
          400,
          matchedOrigin
        );
      }
    }

    const now = new Date();
    const leadId = `SASH-${now.getTime()}`;
    const timestampFormatted = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const detailParts: string[] = [];
    if (customerType === "company") {
      detailParts.push("Type: Company");
      if (companyName) detailParts.push(`Company: ${companyName}`);
      if (address) detailParts.push(`Address: ${address}`);
      if (city) detailParts.push(`City: ${city}`);
    } else if (customerType === "home") {
      detailParts.push("Type: Home");
      if (address) detailParts.push(`Address: ${address}`);
      if (livesInApartment) {
        detailParts.push(
          `Apartment: ${livesInApartment === "yes" ? "Yes" : "No"}`
        );
      }
    }
    const structuredPrefix =
      detailParts.length > 0 ? `[${detailParts.join(" | ")}]` : "";
    const composedMessage = [structuredPrefix, message]
      .filter(Boolean)
      .join("\n");

    const record: LeadRecord = {
      leadId,
      timestamp: timestampFormatted,
      fullName,
      mobile: mobileNormalized,
      selectedPlan,
      email: email || "",
      message: composedMessage,
      sourcePage,
      receivedAt: now.toISOString(),
      leadQuality: "New",
    };

    const mobileMasked =
      mobileNormalized.slice(0, -4).replace(/\d/g, "*") +
      mobileNormalized.slice(-4);

    // Structured server log with PII redacted
    console.info(
      "[SASH_LEAD_SUBMISSION]",
      JSON.stringify({
        leadId: record.leadId,
        selectedPlan: record.selectedPlan,
        sourcePage: record.sourcePage,
        mobileMasked,
        hasEmail: Boolean(email),
        messageLength: message.length,
        receivedAt: record.receivedAt,
      })
    );

    const unifiedNotesParts: string[] = [];
    if (customerType === "company" && companyName) {
      unifiedNotesParts.push(`Company: ${companyName}`);
    }
    if (customerType === "home" && livesInApartment) {
      unifiedNotesParts.push(
        `Apartment: ${livesInApartment === "yes" ? "Yes" : "No"}`
      );
    }
    if (message) {
      unifiedNotesParts.push(message);
    }

    const unifiedResult = await appendUnifiedLeadRow({
      name: fullName,
      service: inferServiceFromPlan(selectedPlan, customerType || undefined),
      city: city || "",
      plan: selectedPlan,
      area: address || "",
      phone: mobileNormalized,
      email: email || "",
      time: "Any time",
      notes: unifiedNotesParts.join(" | "),
      consent: "Yes",
      sourceUrl: sourcePage || "/contact",
      status: "New",
      now,
    });

    let sheetSynced = unifiedResult.synced;
    let sheetProvider = unifiedResult.configured ? "sheets-api" : "none";

    if (!unifiedResult.synced) {
      const syncResult = await syncLeadToGoogleSheet(record);
      sheetSynced = syncResult.synced;
      sheetProvider = syncResult.provider;
    }

    return createJsonResponse(
      {
        ok: true,
        message: THANK_YOU_MESSAGE,
        leadId: record.leadId,
        sheetSynced,
        sheetProvider,
      },
      200,
      matchedOrigin
    );
  } catch (error) {
    const safeErrorName =
      error instanceof Error ? error.name : "UnknownError";
    console.error("[SASH_LEAD_ERROR]", safeErrorName);
    return createJsonResponse(
      {
        error:
          "Unable to submit your request right now. Please call us directly at +91 90030 09353.",
      },
      500,
      matchedOrigin
    );
  }
}
