import assert from "node:assert/strict";
import test from "node:test";
import { buildResponseHeaders, evaluateRequestOrigin } from "../src/lib/lead-cors.ts";
import {
  CONSENT_NO,
  CONSENT_YES,
  LEAD_SHEET_HEADERS,
  MemoryRateLimiter,
  buildLeadSheetRow,
  formatIndianMobile,
  formatIstTimestamp,
  leadSubmissionSchema,
  normalizeIndianMobile,
  sanitizeSheetCell,
} from "../src/lib/lead-validation.ts";

test("the shared enquiry CORS policy permits approved origins and preserves clients without Origin", () => {
  const site = "https://www.sashbroadband.com";
  const preview = "https://sashbroadband-example.vercel.app";
  const endpoint = `${preview}/api/leads`;

  for (const allowed of [site, preview]) {
    const result = evaluateRequestOrigin(new Request(endpoint, {
      headers: { Origin: allowed, Host: new URL(preview).host },
    }));
    assert.deepEqual(result, { allowed: true, matchedOrigin: allowed });
    assert.equal(buildResponseHeaders(result.matchedOrigin)["Access-Control-Allow-Origin"], allowed);
  }

  assert.deepEqual(evaluateRequestOrigin(new Request(endpoint)), { allowed: true, matchedOrigin: null });
  for (const rejected of ["https://example.invalid", "null"]) {
    assert.deepEqual(evaluateRequestOrigin(new Request(endpoint, { headers: { Origin: rejected } })), {
      allowed: false,
      matchedOrigin: null,
    });
  }
  assert.equal(buildResponseHeaders(site, undefined, true)["Access-Control-Allow-Methods"], "POST, OPTIONS");
  assert.equal(buildResponseHeaders(null)["Access-Control-Allow-Origin"], undefined);
});

test("normalizeIndianMobile & formatIndianMobile accept valid Indian mobile formats", () => {
  assert.equal(normalizeIndianMobile("9876543210"), "9876543210");
  assert.equal(normalizeIndianMobile("+91 98765-43210"), "9876543210");
  assert.equal(normalizeIndianMobile("919876543210"), "9876543210");
  assert.equal(normalizeIndianMobile("09876543210"), "9876543210");
  assert.equal(formatIndianMobile("+91-98765 43210"), "+91 98765 43210");

  assert.equal(normalizeIndianMobile("5876543210"), null);
  assert.equal(normalizeIndianMobile("98765"), null);
  assert.equal(normalizeIndianMobile("abcdefghij"), null);
});

test("sanitizeSheetCell protects against spreadsheet formula injection", () => {
  assert.equal(sanitizeSheetCell("=SUM(A1:A5)"), "'=SUM(A1:A5)");
  assert.equal(sanitizeSheetCell("+cmd|' /C calc'!A0"), "'+cmd|' /C calc'!A0");
  assert.equal(sanitizeSheetCell("-2+3"), "'-2+3");
  assert.equal(sanitizeSheetCell("@HYPERLINK(\"http://evil\")"), "'@HYPERLINK(\"http://evil\")");
  assert.equal(sanitizeSheetCell("  Arjun Kumar  "), "Arjun Kumar");
  assert.equal(sanitizeSheetCell(""), "");
});

test("leadSubmissionSchema validates happy path and maps Other town into City column", () => {
  const parsed = leadSubmissionSchema.safeParse({
    name: "Arjun Kumar",
    service: "Home broadband",
    city: "Other town",
    town: "Avadi",
    plan: "Family, 100 Mbps, ₹799",
    area: "600054",
    phone: "09876543210",
    email: "arjun@example.com",
    time: "Morning, 9 to 12",
    notes: "2 floors",
    consent: CONSENT_YES,
    sourceUrl: "https://sashbroadband.vercel.app/",
  });

  assert.equal(parsed.success, true);
  if (!parsed.success) return;

  const row = buildLeadSheetRow(parsed.data, new Date("2026-12-09T04:30:00Z"));
  assert.equal(row.length, LEAD_SHEET_HEADERS.length);
  assert.equal(row[0], formatIstTimestamp(new Date("2026-12-09T04:30:00Z")));
  assert.equal(row[1], "Arjun Kumar");
  assert.equal(row[2], "Home broadband");
  assert.equal(row[3], "Avadi");
  assert.equal(row[4], "Family, 100 Mbps, ₹799");
  assert.equal(row[5], "600054");
  assert.equal(row[6], "'+91 98765 43210");
  assert.equal(row[7], "arjun@example.com");
  assert.equal(row[8], "Morning, 9 to 12");
  assert.equal(row[9], "2 floors");
  assert.equal(row[10], "Yes");
  assert.equal(row[11], "https://sashbroadband.vercel.app/");
  assert.equal(row[12], "New");
  assert.equal(row[13], "");
});

test("a chat enquiry accepts an optional in-bounds pin and generates a map link", () => {
  const enquiry = {
    name: "Arjun Kumar",
    service: "Leased line",
    city: "Chennai",
    area: "600001",
    phone: "9876543210",
    time: "Any time",
    consent: CONSENT_YES,
  };
  const pinned = leadSubmissionSchema.parse({ ...enquiry, locationPin: "13.08,80.27" });
  assert.equal(
    buildLeadSheetRow(pinned)[13],
    "https://www.google.com/maps/search/?api=1&query=13.08%2C80.27"
  );
  for (const locationPin of ["91,80.27", "13.08,-181", "NaN,80.27", "https://example.com"]) {
    const invalid = leadSubmissionSchema.safeParse({ ...enquiry, locationPin });
    assert.equal(invalid.success, false, locationPin);
  }
});

test("leadSubmissionSchema skips plan requirement for Leased line, CCTV, and Intranet", () => {
  for (const service of [
    "Leased line",
    "CCTV surveillance",
    "Multi-branch network (intranet)",
  ] as const) {
    const parsed = leadSubmissionSchema.safeParse({
      name: "Priya",
      service,
      city: "Chennai",
      area: "Ambattur Industrial Estate",
      phone: "9876543210",
      time: "Any time",
      consent: CONSENT_YES,
    });
    assert.equal(parsed.success, true, `Expected ${service} without plan to pass`);
  }
});

test("leadSubmissionSchema blocks invalid phone, invalid email, missing town, and declined consent", () => {
  const invalidBase = leadSubmissionSchema.safeParse({
    name: "A",
    service: "Home broadband",
    city: "Chennai",
    plan: "Family, 100 Mbps, ₹799",
    area: "12",
    phone: "1234567890",
    email: "not-an-email",
    time: "Any time",
    consent: CONSENT_NO,
  });

  assert.equal(invalidBase.success, false);
  if (!invalidBase.success) {
    const fields = new Set(invalidBase.error.issues.map((i) => i.path[0]));
    assert.ok(fields.has("name"));
    assert.ok(fields.has("area"));
    assert.ok(fields.has("phone"));
    assert.ok(fields.has("email"));
    assert.ok(fields.has("consent"));
  }

  const invalidConditional = leadSubmissionSchema.safeParse({
    name: "Arjun Kumar",
    service: "Home broadband",
    city: "Other town",
    town: "",
    plan: "",
    area: "600054",
    phone: "9876543210",
    email: "",
    time: "Any time",
    consent: CONSENT_YES,
  });

  assert.equal(invalidConditional.success, false);
  if (!invalidConditional.success) {
    const fields = new Set(invalidConditional.error.issues.map((i) => i.path[0]));
    assert.ok(fields.has("town"));
    assert.ok(fields.has("plan"));
  }
});

test("MemoryRateLimiter enforces 5 requests per 10 minutes per IP", () => {
  const limiter = new MemoryRateLimiter(5, 10 * 60 * 1000);
  const t0 = 1_700_000_000_000;

  for (let i = 0; i < 5; i++) {
    const res = limiter.check("203.0.113.10", t0 + i * 1000);
    assert.equal(res.allowed, true);
  }

  const blocked = limiter.check("203.0.113.10", t0 + 6000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds > 0);

  // Different IP is still allowed
  const otherIp = limiter.check("203.0.113.11", t0 + 6000);
  assert.equal(otherIp.allowed, true);

  // After window expires, original IP is allowed again
  const afterWindow = limiter.check("203.0.113.10", t0 + 10 * 60 * 1000 + 1000);
  assert.equal(afterWindow.allowed, true);
});
