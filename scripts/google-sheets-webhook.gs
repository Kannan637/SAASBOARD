/**
 * SASH Broadband — Google Sheets Lead Capture Webhook
 *
 * Setup (under 2 minutes):
 * 1. Open your Google Sheet -> Extensions -> Apps Script
 * 2. Paste this entire file into Code.gs and click Save (Ctrl+S)
 * 3. (Optional) Select `setupSheet` in the toolbar and click Run to pre-create headers
 * 4. Click Deploy -> New deployment -> Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web app URL (.../exec) into Frontend/.env.local as GOOGLE_SCRIPT_URL
 * 6. (Optional — Recommended) In Project Settings -> Script Properties, add WEBHOOK_SECRET
 *    and set the matching GOOGLE_SCRIPT_SECRET in Frontend/.env.local to require HMAC-SHA256
 *    signed requests with a 300-second anti-replay window.
 */

var SPREADSHEET_ID = "1vMl4dkxK5GiglAySwE8oJZbQcOW9fWmtahjXByQ_0RQ";
var SHEET_NAME = "Leads";
var WEBHOOK_MAX_AGE_SECONDS = 300;

var LEAD_QUALITY_OPTIONS = ["New", "Contacted", "Process", "Lost"];

var HEADERS = [
  "Timestamp (IST)",
  "Lead ID",
  "Full Name",
  "Mobile",
  "Selected Plan",
  "Email",
  "Message",
  "Source Page",
  "Received At (ISO)",
  "Lead Quality"
];

/**
 * Run once from the Apps Script toolbar to initialize & format the "Leads" tab.
 */
function setupSheet() {
  var sheet = getOrCreateLeadsSheet_();
  Logger.log("SASH Leads sheet ('" + sheet.getName() + "') is ready.");
}

/**
 * Browser health check endpoint (GET .../exec).
 */
function doGet(e) {
  return jsonResponse_({
    ok: true,
    status: "SASH Leads Webhook Active"
  });
}

/**
 * Receives lead submissions from Next.js POST /api/lead.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  var hasLock = false;

  try {
    var rawBody = parseRawBody_(e);
    var expectedSecret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (expectedSecret && String(expectedSecret) !== "") {
      if (!verifyWebhookAuth_(rawBody, String(expectedSecret))) {
        return jsonResponse_({
          ok: false,
          result: "error",
          error: "Unauthorized webhook request"
        });
      }
    }

    var payload = extractLeadPayload_(rawBody, e);

    hasLock = lock.tryLock(10000);
    if (!hasLock) {
      return jsonResponse_({
        ok: false,
        result: "error",
        error: "Server busy: could not acquire Google Sheet script lock within 10s"
      });
    }

    var now = new Date();

    var timestamp = payload.timestamp || Utilities.formatDate(now, "Asia/Kolkata", "dd MMM yyyy, hh:mm:ss a");
    var leadId = payload.leadId || payload.id || ("LEAD-" + now.getTime());
    var fullName = payload.fullName || payload.name || "";
    var mobile = payload.mobile || payload.phone || "";
    var selectedPlan = payload.selectedPlan || payload.plan || "";
    var email = payload.email || "";
    var message = payload.message || "";
    var sourcePage = payload.sourcePage || payload.page || "/";
    var receivedAt = payload.receivedAt || now.toISOString();
    var leadQuality = payload.leadQuality || "New";

    if (!String(fullName).trim() && !String(mobile).trim()) {
      return jsonResponse_({
        ok: false,
        result: "error",
        error: "Missing required lead fields (fullName or mobile)"
      });
    }

    var sheet = getOrCreateLeadsSheet_();

    var row = [
      sanitizeCell_(timestamp),
      sanitizeCell_(leadId),
      sanitizeCell_(fullName),
      sanitizeCell_(mobile),
      sanitizeCell_(selectedPlan),
      sanitizeCell_(email),
      sanitizeCell_(message),
      sanitizeCell_(sourcePage),
      sanitizeCell_(receivedAt),
      sanitizeCell_(leadQuality)
    ];

    sheet.appendRow(row);

    // Ensure the Mobile cell stays Plain Text so +91... numbers never become #ERROR!
    var appendedRow = sheet.getLastRow();
    sheet.getRange(appendedRow, 4).setNumberFormat("@");
    applyLeadQualityDropdown_(sheet);

    return jsonResponse_({
      ok: true,
      result: "success",
      leadId: String(leadId),
      sheet: SHEET_NAME,
      row: appendedRow
    });
  } catch (err) {
    Logger.log("[SASH_WEBHOOK_ERROR] " + (err && err.message ? String(err.message) : String(err)));
    return jsonResponse_({
      ok: false,
      result: "error",
      error: "Unable to process webhook request"
    });
  } finally {
    if (hasLock) {
      lock.releaseLock();
    }
  }
}

/**
 * Parses the raw JSON POST body object, or returns an empty object if unavailable.
 */
function parseRawBody_(e) {
  if (e && e.postData && typeof e.postData.contents === "string") {
    var raw = e.postData.contents.trim();
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return parsed;
        }
      } catch (_parseErr) {
        // Fall through to empty object
      }
    }
  }
  return {};
}

/**
 * Produces deterministic JSON with sorted top-level keys to match backend HMAC signing.
 */
function canonicalizePayload_(obj) {
  var keys = Object.keys(obj).sort();
  var sorted = {};
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    if (obj[k] !== undefined) {
      sorted[k] = obj[k];
    }
  }
  return JSON.stringify(sorted);
}

/**
 * Converts a signed byte array from Utilities.computeHmacSha256Signature to lowercase hex.
 */
function bytesToHex_(bytes) {
  var hex = [];
  for (var i = 0; i < bytes.length; i++) {
    var b = bytes[i] < 0 ? bytes[i] + 256 : bytes[i];
    var h = b.toString(16);
    hex.push(h.length === 1 ? "0" + h : h);
  }
  return hex.join("");
}

/**
 * Constant-time string comparison to prevent timing side-channels.
 */
function constantTimeEqual_(a, b) {
  var strA = String(a || "");
  var strB = String(b || "");
  var diff = strA.length ^ strB.length;
  var maxLen = Math.max(strA.length, strB.length);
  for (var i = 0; i < maxLen; i++) {
    var codeA = i < strA.length ? strA.charCodeAt(i) : 0;
    var codeB = i < strB.length ? strB.charCodeAt(i) : 0;
    diff |= codeA ^ codeB;
  }
  return diff === 0 && strA.length > 0;
}

/**
 * Verifies HMAC-SHA256 signature + 300s anti-replay timestamp whenever `signature`
 * (or signed `payload` envelope) is present, with backward-compatible fallback
 * for legacy shared-secret payloads.
 */
function verifyWebhookAuth_(rawBody, expectedSecret) {
  var hasSignature =
    rawBody &&
    rawBody.signature !== undefined &&
    rawBody.signature !== null &&
    String(rawBody.signature) !== "";
  var hasSignedEnvelope =
    rawBody &&
    rawBody.payload &&
    typeof rawBody.payload === "object" &&
    !Array.isArray(rawBody.payload);

  if (hasSignature || hasSignedEnvelope) {
    var signature = String(rawBody.signature || "").trim();
    if (!/^[0-9a-f]{64}$/i.test(signature)) {
      return false;
    }

    var ts = Number(rawBody.timestamp);
    if (!isFinite(ts)) {
      return false;
    }

    var nowSec = Math.floor(Date.now() / 1000);
    if (Math.abs(nowSec - ts) > WEBHOOK_MAX_AGE_SECONDS) {
      return false;
    }

    var payloadObj;
    if (hasSignedEnvelope) {
      payloadObj = rawBody.payload;
    } else {
      payloadObj = {};
      for (var key in rawBody) {
        if (
          Object.prototype.hasOwnProperty.call(rawBody, key) &&
          key !== "signature" &&
          key !== "timestamp" &&
          key !== "webhookSecret" &&
          key !== "secret"
        ) {
          payloadObj[key] = rawBody[key];
        }
      }
    }

    var payloadStr = canonicalizePayload_(payloadObj);
    var hmacBytes = Utilities.computeHmacSha256Signature(
      String(ts) + "." + payloadStr,
      expectedSecret,
      Utilities.Charset.UTF_8
    );
    var expectedSig = bytesToHex_(hmacBytes);
    return constantTimeEqual_(signature.toLowerCase(), expectedSig);
  }

  // Legacy backward-compatible shared-secret check (when no HMAC signature is sent)
  var legacySecret = (rawBody && (rawBody.webhookSecret || rawBody.secret)) || "";
  return constantTimeEqual_(String(legacySecret), expectedSecret);
}

/**
 * Extracts lead fields from signed envelope (`rawBody.payload`) or falls back to
 * flat JSON body / e.parameter.
 */
function extractLeadPayload_(rawBody, e) {
  if (
    rawBody &&
    rawBody.payload &&
    typeof rawBody.payload === "object" &&
    !Array.isArray(rawBody.payload)
  ) {
    return rawBody.payload;
  }
  return parsePayload_(e);
}

/**
 * Parses JSON from e.postData.contents with automatic fallback to e.parameter.
 */
function parsePayload_(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var bodyData = {};

  if (e && e.postData && typeof e.postData.contents === "string") {
    var raw = e.postData.contents.trim();
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          bodyData = parsed;
        }
      } catch (_parseErr) {
        // Ignore JSON parse errors and fall back to URL/form parameters in e.parameter
      }
    }
  }

  var merged = {};
  var key;
  for (key in params) {
    if (Object.prototype.hasOwnProperty.call(params, key)) {
      merged[key] = params[key];
    }
  }
  for (key in bodyData) {
    if (Object.prototype.hasOwnProperty.call(bodyData, key) && bodyData[key] !== undefined && bodyData[key] !== null && bodyData[key] !== "") {
      merged[key] = bodyData[key];
    }
  }

  return merged;
}

/**
 * Gets or creates the target sheet tab and initializes & freezes row 1 headers if empty.
 */
function getOrCreateLeadsSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);
  if (!ss) {
    throw new Error("No active spreadsheet found. Open your Google Sheet -> Extensions -> Apps Script so this script is bound to the sheet.");
  }

  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  var firstRowValues = headerRange.getValues()[0];
  var needsHeader = firstRowValues.some(function (cell, idx) {
    return String(cell || "").trim() !== HEADERS[idx];
  });

  if (needsHeader) {
    headerRange.setValues([HEADERS]);
    headerRange
      .setFontWeight("bold")
      .setBackground("#010D3B")
      .setFontColor("#FFFFFF")
      .setHorizontalAlignment("left");
    sheet.setFrozenRows(1);

    var columnWidths = [180, 170, 180, 150, 160, 220, 300, 180, 200, 140];
    for (var i = 0; i < columnWidths.length; i++) {
      sheet.setColumnWidth(i + 1, columnWidths[i]);
    }
  }

  applyLeadQualityDropdown_(sheet);

  return sheet;
}

/**
 * Adds a dropdown (New, Contacted, Process, Lost) and color-coded conditional formatting
 * to Column J (Lead Quality) across rows 2..1000.
 */
function applyLeadQualityDropdown_(sheet) {
  var maxRows = Math.max(sheet.getMaxRows(), 1000);
  var statusRange = sheet.getRange(2, 10, maxRows - 1, 1);

  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(LEAD_QUALITY_OPTIONS, true)
    .setAllowInvalid(false)
    .build();
  statusRange.setDataValidation(rule);

  var rules = [
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("New")
      .setBackground("#DBEAFE")
      .setFontColor("#1E40AF")
      .setBold(true)
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Contacted")
      .setBackground("#FEF3C7")
      .setFontColor("#92400E")
      .setBold(true)
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Process")
      .setBackground("#DCFCE7")
      .setFontColor("#166534")
      .setBold(true)
      .setRanges([statusRange])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("Lost")
      .setBackground("#FEE2E2")
      .setFontColor("#991B1B")
      .setBold(true)
      .setRanges([statusRange])
      .build()
  ];
  sheet.setConditionalFormatRules(rules);
}

/**
 * Prevents Google Sheets formula injection (=, +, -, @, tab, CR) and #ERROR! on +91 mobile numbers.
 * Avoids double-prefixing if upstream backend already added a leading apostrophe.
 */
function sanitizeCell_(value) {
  if (value === null || value === undefined) {
    return "";
  }
  var str = String(value).trim();
  if (!str) {
    return "";
  }
  if (str.charAt(0) === "'" && str.length > 1 && /^[=+\-@\t\r]/.test(str.charAt(1))) {
    return str;
  }
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

/**
 * Returns a JSON HTTP response using Apps Script ContentService.
 */
function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
