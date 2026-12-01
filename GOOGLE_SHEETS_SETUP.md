# Google Sheets Lead Sync Setup Guide

Website contact form submissions (`POST /api/lead`) automatically log leads to Google Sheets. You can connect your sheet using **Option A (Google Apps Script Web App — under 2 minutes, no Google Cloud account needed)** or **Option B (Google Cloud Service Account — direct Sheets REST API v4)**.

---

## Option A: Google Apps Script Web App (Recommended — 2 Minutes)

1. **Create a Google Sheet**
   - Go to [Google Sheets](https://sheets.new) and create a new spreadsheet (for example, `SASH Broadband Leads`).

2. **Open Apps Script**
   - In the top menu of your Google Sheet, click **Extensions → Apps Script**.

3. **Paste the Webhook Script**
   - Delete any starter code in `Code.gs`, paste the entire contents of [`scripts/google-sheets-webhook.gs`](./scripts/google-sheets-webhook.gs), and save (`Ctrl+S`).
   - *(Optional)* Select **`setupSheet`** from the toolbar function dropdown and click **Run** once to grant permissions and pre-create the formatted **`Leads`** tab with frozen headers.

4. **Deploy as a Web App**
   - Click **Deploy → New deployment** (top right).
   - Click the gear icon next to **Select type** and choose **Web app**.
   - Set the deployment options carefully:
     - **Description:** `SASH Leads Webhook`
     - **Execute as:** **`Me`** (your Google account)
     - **Who has access:** **`Anyone`** *(Required so your Next.js server can POST without hitting a Google HTML login page)*
   - Click **Deploy**, authorize permissions when prompted (*Advanced → Go to project (unsafe) → Allow* if Google shows an unverified personal script prompt), and copy the **Web app URL** ending in `/exec`.

5. **Verify the Webhook URL in Your Browser**
   - Paste the copied Web app URL into a browser tab. You should see:
     ```json
     {"ok":true,"status":"SASH Leads Webhook Active"}
     ```

6. **Configure `.env.local` & Restart Dev Server**
   - Copy `.env.example` to `.env.local` (if you don't already have `.env.local`) and paste your Web app URL:
     ```env
     GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
     GOOGLE_SCRIPT_SECRET=
     ```
   - *(Recommended — HMAC-SHA256 Webhook Signing)* To authenticate every POST with an HMAC-SHA256 signature and 300-second anti-replay window:
     1. In Apps Script, open **Project Settings (gear icon) → Script Properties → Add script property** and set `WEBHOOK_SECRET` to a strong random string (e.g. 32+ random hex bytes).
     2. Set the identical string in `Frontend/.env.local` as `GOOGLE_SCRIPT_SECRET=<same-secret>`.
     3. The Next.js backend signs `${timestamp}.${canonicalPayloadJson}` with HMAC-SHA256 and sends `timestamp` (Unix seconds) and `signature` in the JSON body (and `X-SASH-Timestamp` / `X-SASH-Signature` headers) — never in URL query parameters. `scripts/google-sheets-webhook.gs` verifies both the ±300s timestamp window and constant-time HMAC signature.
     *(If `WEBHOOK_SECRET` is omitted from Script Properties, existing deployments continue working without signature enforcement.)*
   - *(Optional — Cloudflare Turnstile Bot Protection)* To require server-side CAPTCHA verification on `POST /api/lead`, add both keys from your Cloudflare Turnstile dashboard to `Frontend/.env.local`:
     ```env
     NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAAA...
     TURNSTILE_SECRET_KEY=0x4AAAAAAA...
     ```
     When `TURNSTILE_SECRET_KEY` is set, `/api/lead` requires a valid `captchaToken` in the request body and verifies it against `https://challenges.cloudflare.com/turnstile/v0/siteverify`.
   - Restart the Next.js server (`npm run dev`) and submit a test lead on the website contact form.

> **Updating the script later:** Whenever you edit `Code.gs` in Apps Script, click **Deploy → Manage deployments → Edit (pencil icon) → Version: New version → Deploy** so the live `/exec` endpoint uses your latest code.

---

## Option B: Google Cloud Service Account (Direct Sheets API v4)

Use this option if you prefer direct server-to-Google OAuth JWT authentication without Apps Script.

1. **Enable Google Sheets API**
   - In the [Google Cloud Console](https://console.cloud.google.com/), create or select a project and enable the **Google Sheets API** (*APIs & Services → Library → Google Sheets API → Enable*).

2. **Create a Service Account & JSON Key**
   - Go to **IAM & Admin → Service Accounts → Create Service Account** (e.g., `sash-sheets-writer`).
   - Open the created service account → **Keys** tab → **Add Key → Create new key → JSON** and download the `.json` file.

3. **Prepare & Share Your Google Sheet**
   - Create a Google Sheet and rename a tab to **`Leads`** (or update `GOOGLE_SHEETS_RANGE` accordingly).
   - *(Recommended)* Add the header row in `A1:J1`:
     `Timestamp (IST)` | `Lead ID` | `Full Name` | `Mobile` | `Selected Plan` | `Email` | `Message` | `Source Page` | `Received At (ISO)` | `Lead Quality`
   - Click **Share** on the Google Sheet and add the service account's `client_email` (from the JSON key) with **Editor** permission.

4. **Configure `.env.local` & Restart Dev Server**
   - Copy your **Spreadsheet ID** from the sheet URL: `https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`.
   - Set these variables in `Frontend/.env.local` using values from your downloaded JSON key (keep literal `\n` escapes inside quotes for `GOOGLE_PRIVATE_KEY`):
     ```env
     GOOGLE_SHEETS_SPREADSHEET_ID=1AbCdEfGhIjKlMnOpQrStUvWxYz1234567890
     GOOGLE_SERVICE_ACCOUNT_EMAIL=sash-sheets-writer@your-project.iam.gserviceaccount.com
     GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQE...\n-----END PRIVATE KEY-----\n"
     GOOGLE_SHEETS_RANGE=Leads!A:J
     ```
   - Restart `npm run dev` and submit a test lead.

---

## Sheet Columns (`Leads!A:J`)

| Column | Header | Example Value |
| :--- | :--- | :--- |
| **A** | `Timestamp (IST)` | `01 Dec 2026, 09:45:12 am` |
| **B** | `Lead ID` | `SASH-1764562512000` |
| **C** | `Full Name` | `Arun Kumar` |
| **D** | `Mobile` | `+919003009353` *(stored safely as plain text)* |
| **E** | `Selected Plan` | `100 Mbps Unlimited` |
| **F** | `Email` | `arun@example.com` |
| **G** | `Message` | `Need fiber installation in Anna Nagar` |
| **H** | `Source Page` | `/plans` |
| **I** | `Received At (ISO)` | `2026-12-01T04:15:12.000Z` |
| **J** | `Lead Quality` | `New` *(dropdown: `New`, `Contacted`, `Process`, `Lost`)* |

---

## Troubleshooting

- **`sheetSynced: false` with Apps Script HTML response:** Confirm **Who has access** on your Apps Script Web App deployment is set to **`Anyone`** (not *Only myself* or *Anyone with Google Account*) and that `GOOGLE_SCRIPT_URL` ends with `/exec` (not `/dev`).
- **`403 PERMISSION_DENIED` with Service Account:** Verify the Google Sheet is shared with `GOOGLE_SERVICE_ACCOUNT_EMAIL` as **Editor** and the **Google Sheets API** is enabled in that Google Cloud project.
- **`#ERROR!` on `+91` phone numbers:** Both the backend (`sanitizeSheetCell`) and `scripts/google-sheets-webhook.gs` automatically escape leading `+`, `=`, `-`, and `@` characters and format column `D` as plain text.
