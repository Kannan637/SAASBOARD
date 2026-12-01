import { createHash, createHmac, createSign, timingSafeEqual } from "node:crypto";

export interface LeadRecord {
  leadId: string;
  timestamp: string;
  fullName: string;
  mobile: string;
  selectedPlan: string;
  email: string;
  message: string;
  sourcePage: string;
  receivedAt: string;
  leadQuality?: "New" | "Contacted" | "Process" | "Lost";
}

export type GoogleSheetsProvider = "sheets-api" | "apps-script" | "none";

export interface GoogleSheetsSyncResult {
  synced: boolean;
  provider: GoogleSheetsProvider;
  error?: string;
}

interface SheetsApiCredentials {
  spreadsheetId: string;
  serviceAccountEmail: string;
  privateKey: string;
  range: string;
}

interface CachedAccessToken {
  cacheKey: string;
  accessToken: string;
  expiresAtMs: number;
}

interface OAuthTokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
}

const GOOGLE_SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const GOOGLE_OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";
const DEFAULT_SHEETS_RANGE = "Leads!A:J";
const TOKEN_EXPIRY_BUFFER_MS = 60_000;
const REQUEST_TIMEOUT_MS = 12_000;
const MAX_REDIRECT_HOPS = 5;
const DISALLOWED_APPS_SCRIPT_HOST_ERROR =
  "Blocked disallowed Apps Script redirect/target host.";

const LEAD_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const LEAD_RATE_LIMIT_MAX_REQUESTS = 5;
export const MAX_BUCKETS = 5000;
const LEAD_RATE_LIMIT_MAX_ENTRIES = MAX_BUCKETS;

export const WEBHOOK_SIGNATURE_MAX_AGE_SECONDS = 300;
const TURNSTILE_SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_TIMEOUT_MS = 5_000;

export interface TurnstileVerificationResult {
  success: boolean;
  errorCodes?: string[];
}

export interface LeadRateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
  remaining: number;
}

const leadRateLimitStore = new Map<string, number[]>();

export function getClientIpFromHeaders(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp;
  }

  return "127.0.0.1";
}

export function checkLeadRateLimit(
  clientIp: string,
  nowMs: number = Date.now()
): LeadRateLimitResult {
  const key = clientIp.trim() || "127.0.0.1";
  const cutoff = nowMs - LEAD_RATE_LIMIT_WINDOW_MS;

  for (const [ip, timestamps] of leadRateLimitStore.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      leadRateLimitStore.delete(ip);
    } else if (active.length !== timestamps.length) {
      leadRateLimitStore.set(ip, active);
    }
  }

  const recent = leadRateLimitStore.get(key) ?? [];
  if (recent.length >= LEAD_RATE_LIMIT_MAX_REQUESTS) {
    const oldestTimestamp = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestTimestamp + LEAD_RATE_LIMIT_WINDOW_MS - nowMs) / 1000)
    );
    return {
      allowed: false,
      retryAfterSeconds,
      remaining: 0,
    };
  }

  if (
    !leadRateLimitStore.has(key) &&
    leadRateLimitStore.size >= LEAD_RATE_LIMIT_MAX_ENTRIES
  ) {
    const oldestKey = leadRateLimitStore.keys().next().value;
    if (oldestKey !== undefined) {
      leadRateLimitStore.delete(oldestKey);
    }
  }

  const updated = [...recent, nowMs];
  leadRateLimitStore.delete(key);
  leadRateLimitStore.set(key, updated);

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: LEAD_RATE_LIMIT_MAX_REQUESTS - updated.length,
  };
}

export function resetLeadRateLimiter(): void {
  leadRateLimitStore.clear();
}

export function isAllowedAppsScriptUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") {
      return false;
    }
    if (parsed.username || parsed.password) {
      return false;
    }
    const hostname = parsed.hostname.toLowerCase();
    return (
      hostname === "script.google.com" ||
      hostname === "script.googleusercontent.com" ||
      hostname.endsWith(".googleusercontent.com")
    );
  } catch {
    return false;
  }
}

/**
 * Matches strings that Google Sheets USER_ENTERED mode or spreadsheet viewers
 * could interpret as formulas (`=`, `+`, `-`, `@`, leading tabs/CR/LF, or
 * leading whitespace before a formula operator).
 *
 * Prefixing with `'` forces Google Sheets to store the cell as literal text
 * (stripping the escape apostrophe visually), which prevents both CSV/Sheet
 * formula injection (`=CMD()`) and `+91...` phone `#ERROR!` parsing bugs.
 */
const FORMULA_INJECTION_PREFIX_REGEX = /^(?:[=+\-@\t\r\n]|\s+[=+\-@])/;

let cachedToken: CachedAccessToken | null = null;

function stripUnsafeControlChars(value: string): string {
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

export function sanitizeSheetCell(value: string): string {
  if (!value) {
    return "";
  }
  const str = stripUnsafeControlChars(String(value));
  if (!str) {
    return "";
  }
  if (FORMULA_INJECTION_PREFIX_REGEX.test(str)) {
    return `'${str}`;
  }
  return str;
}

export function canonicalizeWebhookPayload(
  payload: Record<string, unknown> | string
): string {
  if (typeof payload === "string") {
    return payload;
  }
  const sorted: Record<string, unknown> = {};
  for (const key of Object.keys(payload).sort()) {
    const val = payload[key];
    if (val !== undefined) {
      sorted[key] = val;
    }
  }
  return JSON.stringify(sorted);
}

export function signWebhookPayload(
  payload: Record<string, unknown> | string,
  secret: string,
  timestampSeconds: number = Math.floor(Date.now() / 1000)
): { timestamp: number; signature: string; canonicalPayload: string } {
  const canonicalPayload = canonicalizeWebhookPayload(payload);
  const signature = createHmac("sha256", secret)
    .update(`${timestampSeconds}.${canonicalPayload}`)
    .digest("hex");

  return {
    timestamp: timestampSeconds,
    signature,
    canonicalPayload,
  };
}

export function verifyWebhookSignature(
  payload: Record<string, unknown> | string,
  signature: string,
  timestampSeconds: number,
  secret: string,
  nowSeconds: number = Math.floor(Date.now() / 1000),
  maxAgeSeconds: number = WEBHOOK_SIGNATURE_MAX_AGE_SECONDS
): boolean {
  if (
    !secret ||
    typeof signature !== "string" ||
    !/^[0-9a-f]{64}$/i.test(signature) ||
    typeof timestampSeconds !== "number" ||
    !Number.isFinite(timestampSeconds)
  ) {
    return false;
  }

  if (Math.abs(nowSeconds - timestampSeconds) > maxAgeSeconds) {
    return false;
  }

  const { signature: expected } = signWebhookPayload(
    payload,
    secret,
    timestampSeconds
  );

  const providedBuf = Buffer.from(signature.toLowerCase(), "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }

  return timingSafeEqual(providedBuf, expectedBuf);
}

export async function verifyTurnstileToken(
  token: string,
  remoteIp: string,
  secretKey: string = process.env.TURNSTILE_SECRET_KEY?.trim() || "",
  fetchImpl: typeof fetch = fetch
): Promise<TurnstileVerificationResult> {
  if (!secretKey) {
    return { success: true };
  }

  const trimmedToken = typeof token === "string" ? token.trim() : "";
  if (!trimmedToken || trimmedToken.length > 4096) {
    return { success: false, errorCodes: ["missing-input-response"] };
  }

  try {
    const formData = new URLSearchParams({
      secret: secretKey,
      response: trimmedToken,
      remoteip: remoteIp,
    });

    const response = await fetchImpl(TURNSTILE_SITEVERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
      signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
    });

    if (!response.ok) {
      return { success: false, errorCodes: [`http-${response.status}`] };
    }

    const parsed = (await response.json()) as {
      success?: unknown;
      "error-codes"?: unknown;
    };

    const errorCodes = Array.isArray(parsed["error-codes"])
      ? parsed["error-codes"].filter((c): c is string => typeof c === "string")
      : undefined;

    return {
      success: parsed.success === true,
      errorCodes,
    };
  } catch {
    return { success: false, errorCodes: ["verification-request-failed"] };
  }
}

export function clearGoogleSheetsTokenCache(): void {
  cachedToken = null;
}

function base64UrlEncode(input: string | Buffer): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : input;
  return buf
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function normalizePrivateKey(rawKey: string): string {
  let key = rawKey.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }
  return key.replace(/\\n/g, "\n").replace(/\r\n/g, "\n").trim();
}

function createServiceAccountJwt(
  serviceAccountEmail: string,
  privateKeyPem: string
): string {
  const nowSeconds = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const claimSet = {
    iss: serviceAccountEmail,
    scope: GOOGLE_SHEETS_SCOPE,
    aud: GOOGLE_OAUTH_TOKEN_URL,
    iat: nowSeconds,
    exp: nowSeconds + 3600,
  };

  const unsignedJwt = `${base64UrlEncode(JSON.stringify(header))}.${base64UrlEncode(
    JSON.stringify(claimSet)
  )}`;

  const signer = createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  signer.end();
  const signature = signer.sign(privateKeyPem);

  return `${unsignedJwt}.${base64UrlEncode(signature)}`;
}

async function getServiceAccountAccessToken(
  serviceAccountEmail: string,
  rawPrivateKey: string
): Promise<string> {
  const privateKey = normalizePrivateKey(rawPrivateKey);
  const keyHash = createHash("sha256").update(privateKey).digest("hex").slice(0, 16);
  const cacheKey = `${serviceAccountEmail}:${keyHash}`;

  if (
    cachedToken &&
    cachedToken.cacheKey === cacheKey &&
    Date.now() < cachedToken.expiresAtMs - TOKEN_EXPIRY_BUFFER_MS
  ) {
    return cachedToken.accessToken;
  }

  const assertion = createServiceAccountJwt(serviceAccountEmail, privateKey);
  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  });

  const response = await fetch(GOOGLE_OAUTH_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  const rawText = await response.text();
  let parsed: OAuthTokenResponse = {};
  try {
    parsed = JSON.parse(rawText) as OAuthTokenResponse;
  } catch {
    throw new Error(
      `OAuth token response was not valid JSON (status ${response.status}): ${rawText.slice(0, 200)}`
    );
  }

  if (!response.ok || !parsed.access_token) {
    const detail =
      parsed.error_description || parsed.error || rawText.slice(0, 200);
    throw new Error(
      `Google OAuth token exchange failed (status ${response.status}): ${detail}`
    );
  }

  const expiresInSeconds =
    typeof parsed.expires_in === "number" && parsed.expires_in > 0
      ? parsed.expires_in
      : 3600;

  cachedToken = {
    cacheKey,
    accessToken: parsed.access_token,
    expiresAtMs: Date.now() + expiresInSeconds * 1000,
  };

  return parsed.access_token;
}

function buildSheetRow(record: LeadRecord): string[] {
  return [
    sanitizeSheetCell(record.timestamp),
    sanitizeSheetCell(record.leadId),
    sanitizeSheetCell(record.fullName),
    sanitizeSheetCell(record.mobile),
    sanitizeSheetCell(record.selectedPlan),
    sanitizeSheetCell(record.email),
    sanitizeSheetCell(record.message),
    sanitizeSheetCell(record.sourcePage),
    sanitizeSheetCell(record.receivedAt),
    sanitizeSheetCell(record.leadQuality || "New"),
  ];
}

async function syncViaSheetsApi(
  record: LeadRecord,
  creds: SheetsApiCredentials
): Promise<GoogleSheetsSyncResult> {
  try {
    const accessToken = await getServiceAccountAccessToken(
      creds.serviceAccountEmail,
      creds.privateKey
    );

    const appendUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      creds.spreadsheetId
    )}/values/${encodeURIComponent(
      creds.range
    )}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

    const response = await fetch(appendUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        majorDimension: "ROWS",
        values: [buildSheetRow(record)],
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    const responseText = await response.text();

    if (response.status === 401) {
      clearGoogleSheetsTokenCache();
    }

    if (!response.ok) {
      const errorMessage = `Sheets API append failed with status ${response.status}: ${responseText.slice(
        0,
        300
      )}`;
      console.error("[SASH_GOOGLE_SHEETS_API_ERROR]", errorMessage);
      return {
        synced: false,
        provider: "sheets-api",
        error: errorMessage,
      };
    }

    console.info(
      `[SASH_GOOGLE_SHEETS_API_SUCCESS] status=${response.status} leadId=${record.leadId}`
    );

    return {
      synced: true,
      provider: "sheets-api",
    };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("[SASH_GOOGLE_SHEETS_API_ERROR]", errorMessage);
    return {
      synced: false,
      provider: "sheets-api",
      error: errorMessage,
    };
  }
}

async function postToAppsScriptWithRedirects(
  initialUrl: string,
  bodyString: string,
  extraHeaders: Record<string, string> = {}
): Promise<Response> {
  if (!isAllowedAppsScriptUrl(initialUrl)) {
    throw new Error(DISALLOWED_APPS_SCRIPT_HOST_ERROR);
  }

  let currentUrl = initialUrl;
  let method: "POST" | "GET" = "POST";
  let currentBody: string | undefined = bodyString;
  let currentHeaders: Record<string, string> = {
    "Content-Type": "text/plain;charset=utf-8",
    Accept: "application/json, text/plain, */*",
    ...extraHeaders,
  };

  for (let hop = 0; hop <= MAX_REDIRECT_HOPS; hop++) {
    if (!isAllowedAppsScriptUrl(currentUrl)) {
      throw new Error(DISALLOWED_APPS_SCRIPT_HOST_ERROR);
    }

    const response = await fetch(currentUrl, {
      method,
      headers: currentHeaders,
      body: currentBody,
      redirect: "manual",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    const isRedirect =
      response.status === 301 ||
      response.status === 302 ||
      response.status === 303 ||
      response.status === 307 ||
      response.status === 308;

    if (!isRedirect) {
      return response;
    }

    const locationHeader = response.headers.get("location");
    if (!locationHeader) {
      return response;
    }

    let resolvedRedirectUrl: string;
    try {
      resolvedRedirectUrl = new URL(locationHeader, currentUrl).toString();
    } catch {
      throw new Error(DISALLOWED_APPS_SCRIPT_HOST_ERROR);
    }

    if (!isAllowedAppsScriptUrl(resolvedRedirectUrl)) {
      throw new Error(DISALLOWED_APPS_SCRIPT_HOST_ERROR);
    }

    currentUrl = resolvedRedirectUrl;

    // Google Apps Script executes doPost(e) on the initial POST and responds
    // with 302 -> https://script.googleusercontent.com/macros/echo?... which
    // must be fetched via GET (301/302/303 convert POST to GET).
    if (
      response.status === 301 ||
      response.status === 302 ||
      response.status === 303
    ) {
      method = "GET";
      currentBody = undefined;
      currentHeaders = {
        Accept: "application/json, text/plain, */*",
      };
    }
  }

  throw new Error(
    `Exceeded maximum redirect hops (${MAX_REDIRECT_HOPS}) calling Google Apps Script`
  );
}

function isHtmlDocument(text: string): boolean {
  const trimmed = text.trim();
  return (
    /^(?:<!doctype\s+html|<html\b|<head\b|<body\b)/i.test(trimmed) ||
    trimmed.includes("accounts.google.com/ServiceLogin")
  );
}

async function syncViaAppsScript(
  record: LeadRecord,
  scriptUrl: string
): Promise<GoogleSheetsSyncResult> {
  if (!isAllowedAppsScriptUrl(scriptUrl)) {
    console.error(
      "[SASH_GOOGLE_SHEET_FORWARD_ERROR]",
      DISALLOWED_APPS_SCRIPT_HOST_ERROR
    );
    return {
      synced: false,
      provider: "apps-script",
      error: DISALLOWED_APPS_SCRIPT_HOST_ERROR,
    };
  }

  try {
    const sanitized = {
      leadId: sanitizeSheetCell(record.leadId),
      timestamp: sanitizeSheetCell(record.timestamp),
      fullName: sanitizeSheetCell(record.fullName),
      mobile: sanitizeSheetCell(record.mobile),
      selectedPlan: sanitizeSheetCell(record.selectedPlan),
      email: sanitizeSheetCell(record.email),
      message: sanitizeSheetCell(record.message),
      sourcePage: sanitizeSheetCell(record.sourcePage),
      receivedAt: sanitizeSheetCell(record.receivedAt),
      leadQuality: sanitizeSheetCell(record.leadQuality || "New"),
    };

    // Include canonical LeadRecord keys + common alias keys (name, phone, plan)
    // for seamless compatibility with both scripts/google-sheets-webhook.gs and custom scripts.
    const sheetPayload: Record<string, string> = {
      timestamp: sanitized.timestamp,
      leadId: sanitized.leadId,
      name: sanitized.fullName,
      fullName: sanitized.fullName,
      phone: sanitized.mobile,
      mobile: sanitized.mobile,
      plan: sanitized.selectedPlan,
      selectedPlan: sanitized.selectedPlan,
      email: sanitized.email,
      message: sanitized.message,
      sourcePage: sanitized.sourcePage,
      receivedAt: sanitized.receivedAt,
      leadQuality: sanitized.leadQuality,
    };

    const targetUrl = new URL(scriptUrl);

    const scriptSecret = process.env.GOOGLE_SCRIPT_SECRET?.trim();
    let postBody: string;
    const webhookHeaders: Record<string, string> = {};

    if (scriptSecret) {
      const { timestamp, signature } = signWebhookPayload(
        sheetPayload,
        scriptSecret
      );
      webhookHeaders["X-SASH-Timestamp"] = String(timestamp);
      webhookHeaders["X-SASH-Signature"] = signature;
      postBody = JSON.stringify({
        payload: sheetPayload,
        timestamp,
        signature,
      });
    } else {
      postBody = JSON.stringify(sheetPayload);
    }

    const response = await postToAppsScriptWithRedirects(
      targetUrl.toString(),
      postBody,
      webhookHeaders
    );

    const responseText = await response.text();
    const trimmed = responseText.trim();

    console.info(
      `[SASH_GOOGLE_SHEET_RESPONSE] status=${response.status} leadId=${record.leadId}`
    );

    if (!response.ok) {
      const errorMessage = `Apps Script webhook returned HTTP ${response.status}: ${trimmed.slice(
        0,
        200
      )}`;
      console.error("[SASH_GOOGLE_SHEET_FORWARD_ERROR]", errorMessage);
      return {
        synced: false,
        provider: "apps-script",
        error: errorMessage,
      };
    }

    if (!trimmed) {
      const errorMessage =
        "Apps Script webhook returned an empty response body.";
      console.error("[SASH_GOOGLE_SHEET_FORWARD_ERROR]", errorMessage);
      return {
        synced: false,
        provider: "apps-script",
        error: errorMessage,
      };
    }

    if (isHtmlDocument(trimmed)) {
      const errorMessage =
        "Apps Script returned an HTML page instead of JSON. Ensure the Web App is deployed with 'Who has access: Anyone' and has no script runtime errors.";
      console.error(
        "[SASH_GOOGLE_SHEET_FORWARD_ERROR]",
        errorMessage,
        trimmed.slice(0, 200)
      );
      return {
        synced: false,
        provider: "apps-script",
        error: errorMessage,
      };
    }

    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown>;
      if (parsed && typeof parsed === "object") {
        const resultStr =
          typeof parsed.result === "string" ? parsed.result.toLowerCase() : "";
        const statusStr =
          typeof parsed.status === "string" ? parsed.status.toLowerCase() : "";
        const hasExplicitFailure =
          parsed.ok === false ||
          parsed.success === false ||
          resultStr === "error" ||
          statusStr === "error" ||
          (Boolean(parsed.error) &&
            parsed.ok !== true &&
            resultStr !== "success");

        if (hasExplicitFailure) {
          const detail =
            (typeof parsed.error === "string" && parsed.error) ||
            (typeof parsed.message === "string" && parsed.message) ||
            trimmed.slice(0, 200);
          const errorMessage = `Apps Script reported failure: ${detail}`;
          console.error("[SASH_GOOGLE_SHEET_FORWARD_ERROR]", errorMessage);
          return {
            synced: false,
            provider: "apps-script",
            error: errorMessage,
          };
        }

        return {
          synced: true,
          provider: "apps-script",
        };
      }
    } catch {
      // Non-JSON plain text response (e.g. custom ContentService text output)
      if (/^(?:error\b|exception:)/i.test(trimmed)) {
        const errorMessage = `Apps Script returned error text: ${trimmed.slice(
          0,
          200
        )}`;
        console.error("[SASH_GOOGLE_SHEET_FORWARD_ERROR]", errorMessage);
        return {
          synced: false,
          provider: "apps-script",
          error: errorMessage,
        };
      }
    }

    return {
      synced: true,
      provider: "apps-script",
    };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("[SASH_GOOGLE_SHEET_FORWARD_ERROR]", errorMessage);
    return {
      synced: false,
      provider: "apps-script",
      error: errorMessage,
    };
  }
}

export async function syncLeadToGoogleSheet(
  record: LeadRecord
): Promise<GoogleSheetsSyncResult> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim() || "";
  const serviceAccountEmail =
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() || "";
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.trim() || "";
  const range =
    process.env.GOOGLE_SHEETS_RANGE?.trim() || DEFAULT_SHEETS_RANGE;

  const hasAnySheetsApiVar = Boolean(
    spreadsheetId || serviceAccountEmail || privateKey
  );
  const hasFullSheetsApiCreds = Boolean(
    spreadsheetId && serviceAccountEmail && privateKey
  );

  if (hasAnySheetsApiVar && !hasFullSheetsApiCreds) {
    console.warn(
      "[SASH_GOOGLE_SHEET_WARNING] Partial Google Sheets Service Account configuration detected. Ensure GOOGLE_SHEETS_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, and GOOGLE_PRIVATE_KEY are all set."
    );
  }

  const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL?.trim() || "";

  if (hasFullSheetsApiCreds) {
    const apiResult = await syncViaSheetsApi(record, {
      spreadsheetId,
      serviceAccountEmail,
      privateKey,
      range,
    });

    if (apiResult.synced) {
      return apiResult;
    }

    if (googleScriptUrl) {
      console.warn(
        "[SASH_GOOGLE_SHEET_FALLBACK] Direct Google Sheets API failed; attempting fallback to GOOGLE_SCRIPT_URL."
      );
      const fallbackResult = await syncViaAppsScript(record, googleScriptUrl);
      if (fallbackResult.synced) {
        return fallbackResult;
      }
      return {
        synced: false,
        provider: "apps-script",
        error: `Sheets API failed (${apiResult.error ?? "unknown"}); Apps Script fallback failed (${fallbackResult.error ?? "unknown"})`,
      };
    }

    return apiResult;
  }

  if (googleScriptUrl) {
    return syncViaAppsScript(record, googleScriptUrl);
  }

  console.warn(
    "[SASH_GOOGLE_SHEET_WARNING] No Google Sheets credentials configured. Set GOOGLE_SCRIPT_URL or Service Account env vars."
  );

  return {
    synced: false,
    provider: "none",
    error: "No Google Sheets credentials configured",
  };
}
