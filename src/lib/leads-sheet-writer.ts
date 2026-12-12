import {
  auth as googleAuth,
  sheets as googleSheets,
} from "googleapis/build/src/apis/sheets";
import {
  LEAD_SHEET_HEADERS,
  formatIndianMobile,
  formatIstTimestamp,
  getLeadLocationUrl,
  sanitizeSheetCell,
  type LeadLocationPin,
} from "@/lib/lead-validation";

export const UNIFIED_LEADS_TAB = "Leads";

export interface UnifiedLeadRowInput {
  name: string;
  service: string;
  city: string;
  plan: string;
  area: string;
  locationPin?: LeadLocationPin;
  phone: string;
  email?: string;
  time?: string;
  notes?: string;
  consent?: string;
  sourceUrl?: string;
  status?: string;
  now?: Date;
}

function normalizeEnvValue(value?: string): string {
  if (!value) return "";
  return value.trim().replace(/^["']|["']$/g, "").trim();
}

function normalizeSpreadsheetId(raw?: string): string {
  const cleaned = normalizeEnvValue(raw);
  if (!cleaned) return "";
  const urlMatch = cleaned.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return urlMatch?.[1] ?? cleaned;
}

function normalizePrivateKey(raw?: string): string {
  const cleaned = normalizeEnvValue(raw);
  if (!cleaned) return "";
  return cleaned
    .replace(/\\r\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n");
}

export function getUnifiedSheetsClient() {
  const clientEmail = normalizeEnvValue(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
  );
  const privateKey = normalizePrivateKey(process.env.GOOGLE_PRIVATE_KEY);
  const spreadsheetId = normalizeSpreadsheetId(
    process.env.GOOGLE_SHEET_ID || process.env.GOOGLE_SHEETS_SPREADSHEET_ID
  );

  if (!clientEmail || !privateKey || !spreadsheetId) {
    return null;
  }

  const auth = new googleAuth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return {
    sheets: googleSheets({ version: "v4", auth }),
    spreadsheetId,
  };
}

let headerVerifiedForSheetId: string | null = null;
let locationHeaderVerifiedForSheetId: string | null = null;

async function ensureUnifiedLeadsHeader(
  sheets: ReturnType<typeof googleSheets>,
  spreadsheetId: string
): Promise<void> {
  if (headerVerifiedForSheetId === spreadsheetId) return;

  const existing = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${UNIFIED_LEADS_TAB}!A1:M1`,
  });

  const firstRow = existing.data.values?.[0];
  if (firstRow && firstRow.length > 0) {
    headerVerifiedForSheetId = spreadsheetId;
    return;
  }

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${UNIFIED_LEADS_TAB}!A1:M1`,
    valueInputOption: "RAW",
    requestBody: {
      values: [LEAD_SHEET_HEADERS.slice(0, -1)],
    },
  });

  const meta = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: "sheets.properties",
  });
  const leadsSheet = meta.data.sheets?.find(
    (s) => s.properties?.title === UNIFIED_LEADS_TAB
  );
  const sheetId = leadsSheet?.properties?.sheetId;

  if (typeof sheetId === "number") {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            updateSheetProperties: {
              properties: {
                sheetId,
                gridProperties: { frozenRowCount: 1 },
              },
              fields: "gridProperties.frozenRowCount",
            },
          },
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: 0,
                endRowIndex: 1,
                startColumnIndex: 0,
                endColumnIndex: LEAD_SHEET_HEADERS.length - 1,
              },
              cell: {
                userEnteredFormat: {
                  textFormat: { bold: true },
                },
              },
              fields: "userEnteredFormat.textFormat.bold",
            },
          },
        ],
      },
    });
  }

  headerVerifiedForSheetId = spreadsheetId;
}

/**
 * Appends a lead at Leads!A1. Pinned enquiries add a map link after the existing columns.
 */
export async function appendUnifiedLeadRow(
  input: UnifiedLeadRowInput
): Promise<{ synced: boolean; configured: boolean; errorCode?: string }> {
  const client = getUnifiedSheetsClient();
  if (!client) {
    return { synced: false, configured: false };
  }

  try {
    await ensureUnifiedLeadsHeader(client.sheets, client.spreadsheetId);

    let row = [
      formatIstTimestamp(input.now ?? new Date()),
      sanitizeSheetCell(input.name),
      sanitizeSheetCell(input.service),
      sanitizeSheetCell(input.city),
      sanitizeSheetCell(input.plan),
      sanitizeSheetCell(input.area),
      sanitizeSheetCell(formatIndianMobile(input.phone)),
      sanitizeSheetCell(input.email ?? ""),
      sanitizeSheetCell(input.time ?? "Any time"),
      sanitizeSheetCell(input.notes ?? ""),
      sanitizeSheetCell(input.consent ?? "Yes"),
      sanitizeSheetCell(input.sourceUrl ?? "/"),
      sanitizeSheetCell(input.status ?? "New"),
    ];

    if (input.locationPin) {
      if (locationHeaderVerifiedForSheetId !== client.spreadsheetId) {
        const range = `${UNIFIED_LEADS_TAB}!N1`;
        const header = LEAD_SHEET_HEADERS[LEAD_SHEET_HEADERS.length - 1];
        const existing = await client.sheets.spreadsheets.values.get({
          spreadsheetId: client.spreadsheetId,
          range,
        });
        const cell = existing.data.values?.[0]?.[0];
        if (cell && cell !== header) {
          return { synced: false, configured: true, errorCode: "LOCATION_COLUMN_IN_USE" };
        }
        if (!cell) {
          await client.sheets.spreadsheets.values.update({
            spreadsheetId: client.spreadsheetId,
            range,
            valueInputOption: "RAW",
            requestBody: { values: [[header]] },
          });
        }
        locationHeaderVerifiedForSheetId = client.spreadsheetId;
      }

      // USER_ENTERED activates the generated link. Quote all existing cells to keep them literal.
      const link = getLeadLocationUrl(input.locationPin);
      const literalCells = row.map((value) => (value ? "'" + value : ""));
      row = [...literalCells, `=HYPERLINK("${link}", "Open map")`];
    }

    await client.sheets.spreadsheets.values.append({
      spreadsheetId: client.spreadsheetId,
      range: `${UNIFIED_LEADS_TAB}!A1`,
      valueInputOption: input.locationPin ? "USER_ENTERED" : "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [row],
      },
    });

    return { synced: true, configured: true };
  } catch (err) {
    const errorCode =
      err && typeof err === "object" && "code" in err
        ? String((err as { code?: unknown }).code)
        : err && typeof err === "object" && "status" in err
          ? String((err as { status?: unknown }).status)
          : err instanceof Error
            ? err.name
            : "UNKNOWN";
    return { synced: false, configured: true, errorCode };
  }
}

/**
 * Infers the standardized Service label from a Contact Us / Popup plan string.
 */
export function inferServiceFromPlan(
  selectedPlan: string,
  customerType?: "home" | "company"
): string {
  const lower = selectedPlan.toLowerCase();
  if (lower.includes("leased")) return "Leased line";
  if (lower.includes("cctv")) return "CCTV surveillance";
  if (lower.includes("intranet")) return "Multi-branch network (intranet)";
  if (
    lower.includes("corporate") ||
    lower.includes("sme") ||
    lower.includes("business") ||
    customerType === "company"
  ) {
    return "Business internet (SME)";
  }
  return "Home broadband";
}
