import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Home broadband",
  "Business internet (SME)",
  "Leased line",
  "CCTV surveillance",
  "Multi-branch network (intranet)",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const CITY_OPTIONS = [
  "Tiruvallur",
  "Chennai",
  "Coimbatore",
  "Tiruppur",
  "Erode",
  "Salem",
  "Madurai",
  "Trichy",
  "Vellore",
  "Other town",
] as const;

export type CityOption = (typeof CITY_OPTIONS)[number];

export const TIME_OPTIONS = [
  "Morning, 9 to 12",
  "Afternoon, 12 to 3",
  "Evening, 3 to 6",
  "Any time",
] as const;

export type TimeOption = (typeof TIME_OPTIONS)[number];

export const CONSENT_YES = "Yes, contact me" as const;
export const CONSENT_NO = "No, don't save my details" as const;

export const CONSENT_OPTIONS = [CONSENT_YES, CONSENT_NO] as const;

export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const LEAD_NAME_DIGIT_PATTERN = /\p{Decimal_Number}/u;
export const LEAD_NAME_DIGIT_ERROR = "Names can’t contain numbers.";

/**
 * Strips spaces, dashes, parentheses, +91, 91, or a leading 0 and returns
 * the 10-digit Indian mobile number if valid, otherwise null.
 */
export function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/[\s\-().+]/g, "");
  let normalized = digits;

  if (normalized.length === 12 && normalized.startsWith("91")) {
    normalized = normalized.slice(2);
  } else if (normalized.length === 11 && normalized.startsWith("0")) {
    normalized = normalized.slice(1);
  }

  return INDIAN_MOBILE_REGEX.test(normalized) ? normalized : null;
}

/**
 * Formats a 10-digit Indian mobile number as "+91 98765 43210".
 */
export function formatIndianMobile(raw: string): string {
  const digits = normalizeIndianMobile(raw);
  if (!digits) return raw.trim();
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

/**
 * Protects against spreadsheet formula injection (CSV/Sheets injection):
 * prefixes values starting with =, +, -, or @ with a single quote.
 */
export function sanitizeSheetCell(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

/**
 * Formats a Date in IST (Asia/Kolkata) as "DD-MMM-YYYY HH:mm".
 */
export function formatIstTimestamp(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${get("day")}-${get("month")}-${get("year")} ${get("hour")}:${get("minute")}`;
}

const trimmedString = (max: number) =>
  z
    .string()
    .transform((v) => v.trim())
    .pipe(z.string().max(max, `Keep this under ${max} characters.`));

export const leadLocationPinSchema = z
  .string()
  .regex(/^-?\d{1,3}(?:\.\d{1,6})?,-?\d{1,3}(?:\.\d{1,6})?$/)
  .transform((pin) => {
    const [latitude, longitude] = pin.split(",").map(Number);
    return { latitude, longitude };
  })
  .pipe(z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
  }));

export type LeadLocationPin = z.output<typeof leadLocationPinSchema>;

export function getLeadLocationUrl({ latitude, longitude }: LeadLocationPin): string {
  return `https://www.google.com/maps/search/?api=1&query=${latitude}%2C${longitude}`;
}

export const leadSubmissionSchema = z
  .object({
    name: trimmedString(120).pipe(
      z.string()
        .min(2, "Please enter your name (at least 2 characters).")
        .refine((name) => !LEAD_NAME_DIGIT_PATTERN.test(name), LEAD_NAME_DIGIT_ERROR)
    ),
    service: z.enum(SERVICE_OPTIONS, {
      error: "Please choose a service.",
    }),
    city: z.enum(CITY_OPTIONS, {
      error: "Please choose your city or town.",
    }),
    town: trimmedString(120).optional().default(""),
    plan: trimmedString(120).optional().default(""),
    area: trimmedString(120).pipe(
      z
        .string()
        .min(3, "Enter your locality or pincode (at least 3 characters).")
    ),
    locationPin: leadLocationPinSchema.optional(),
    phone: z
      .string()
      .transform((v) => v.trim())
      .refine((v) => normalizeIndianMobile(v) !== null, {
        message: "Enter a 10 digit Indian mobile number.",
      })
      .transform((v) => formatIndianMobile(v)),
    email: z
      .string()
      .transform((v) => v.trim())
      .refine(
        (v) =>
          v === "" ||
          (v.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)),
        { message: "Enter a valid email address, or skip this step." }
      )
      .optional()
      .default(""),
    time: z.enum(TIME_OPTIONS, {
      error: "Please pick a preferred call time.",
    }),
    notes: trimmedString(500).optional().default(""),
    consent: z.literal(CONSENT_YES, {
      error: "Consent is required before saving your enquiry.",
    }),
    sourceUrl: trimmedString(300).optional().default(""),
    website: z.string().optional().default(""),
    startedAt: z.number().finite().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.city === "Other town" && data.town.trim().length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["town"],
        message: "Please enter your town name.",
      });
    }

    const needsPlan =
      data.service === "Home broadband" ||
      data.service === "Business internet (SME)";

    if (needsPlan && data.plan.trim().length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["plan"],
        message: "Please select a plan option.",
      });
    }
  });

export type ValidatedLeadPayload = z.infer<typeof leadSubmissionSchema>;

export const LEAD_SHEET_HEADERS = [
  "Timestamp (IST)",
  "Name",
  "Service",
  "City",
  "Plan",
  "Area or pincode",
  "Mobile",
  "Email",
  "Best time",
  "Notes",
  "Consent",
  "Source page URL",
  "Status",
  "Installation map link",
] as const;

/**
 * Builds a single sanitized row array matching LEAD_SHEET_HEADERS in exact order.
 */
export function buildLeadSheetRow(
  lead: ValidatedLeadPayload,
  now: Date = new Date()
): string[] {
  const effectiveCity =
    lead.city === "Other town" ? lead.town.trim() : lead.city;
  const effectivePlan =
    lead.service === "Home broadband" ||
    lead.service === "Business internet (SME)"
      ? lead.plan.trim()
      : "";

  return [
    formatIstTimestamp(now),
    sanitizeSheetCell(lead.name),
    sanitizeSheetCell(lead.service),
    sanitizeSheetCell(effectiveCity),
    sanitizeSheetCell(effectivePlan),
    sanitizeSheetCell(lead.area),
    sanitizeSheetCell(lead.phone),
    sanitizeSheetCell(lead.email),
    sanitizeSheetCell(lead.time),
    sanitizeSheetCell(lead.notes),
    "Yes",
    sanitizeSheetCell(lead.sourceUrl),
    "New",
    lead.locationPin ? getLeadLocationUrl(lead.locationPin) : "",
  ];
}

/* -------------------------------------------------------------------------- *
 * In-memory per-IP rate limiter (5 requests per 10 minutes)
 * -------------------------------------------------------------------------- */

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export class MemoryRateLimiter {
  private readonly hits = new Map<string, number[]>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(
    maxRequests: number = RATE_LIMIT_MAX_REQUESTS,
    windowMs: number = RATE_LIMIT_WINDOW_MS
  ) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, now: number = Date.now()): {
    allowed: boolean;
    retryAfterSeconds: number;
  } {
    const cutoff = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0] ?? now;
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((oldest + this.windowMs - now) / 1000)
      );
      this.hits.set(key, recent);
      return { allowed: false, retryAfterSeconds };
    }

    recent.push(now);
    this.hits.set(key, recent);

    if (this.hits.size > 500) {
      for (const [entryKey, timestamps] of this.hits.entries()) {
        if (timestamps.every((ts) => ts <= cutoff)) {
          this.hits.delete(entryKey);
        }
      }
    }

    return { allowed: true, retryAfterSeconds: 0 };
  }

  reset(): void {
    this.hits.clear();
  }
}

export const defaultLeadRateLimiter = new MemoryRateLimiter();
