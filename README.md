# SASH Broadband Website (`Frontend`)

Production-ready, WCAG 2.1 AA accessible, SEO-optimised Next.js + Tailwind CSS v4 website for **SASH Broadband Private Limited** (Thiruvallur, Tamil Nadu).

---

## 1. Quick Start

```bash
cd Frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 2. How to Edit Plans & Prices

All broadband tariff cards and Schema.org Offer data are centrally managed in:

- **`src/components/Home/Pricing.tsx`** (`BROADBAND_PLANS` array)
- **`src/app/page.tsx`** (`homepageJsonLd` offers array)

> **Open Item Flagged (Section 11):** The **Corporate Pack (₹1,499/month)** speed is currently marked as `"Speed: To be confirmed"` in `src/components/Home/Pricing.tsx`. Once verified by the client, update the `speed` and `features` fields in `BROADBAND_PLANS`.

---

## 3. How to Update Contact Details & NAP

Real business NAP (Name, Address, Phone, Hours, Email) is configured in:

- **Top utility bar & sticky header:** `src/components/Home/Topbar.tsx`
- **Contact section & lead form:** `src/components/Home/Contactus.tsx`
- **Footer & floating WhatsApp button:** `src/components/Home/Footer.tsx`
- **Global Schema.org JSON-LD (`InternetServiceProvider`):** `src/app/layout.tsx`

Current verified details:
- **Address:** 184/12B, Jaya Nagar Main Road, Jaya Nagar, Thiruvallur, 602001, Tamil Nadu
- **Phone:** `+91 90030 09353`
- **Email:** `sashbroadband@gmail.com`
- **Hours:** Mon–Sat, 9:00 AM–6:00 PM (24/7 support for existing customers)

---

## 4. Lead-Capture Chatbot & Google Sheets Setup (`POST /api/leads`)

The site includes a guided lead-capture assistant (`src/components/LeadChat.tsx`) that saves leads server-side to Google Sheets via `src/app/api/leads/route.ts` (Node.js runtime, `valueInputOption: "RAW"`, Zod validation, formula-injection sanitization, honeypot, 5-second minimum submit check, and per-IP rate limiting).

### Step-by-step Google Sheets Configuration

1. **Create a Google Cloud Service Account**
   - Open [Google Cloud Console](https://console.cloud.google.com/) and create or select a project.
   - Go to **APIs & Services → Library**, search for **Google Sheets API**, and click **Enable**.
   - Go to **IAM & Admin → Service Accounts → Create Service Account**, give it a name (e.g. `sash-leads-writer`), and finish creating it.
   - Open the created service account → **Keys → Add Key → Create new key → JSON**. Download the JSON file.
   - Copy `client_email` (for `GOOGLE_SERVICE_ACCOUNT_EMAIL`) and `private_key` (for `GOOGLE_PRIVATE_KEY`).

2. **Create & Prepare the Google Sheet**
   - Create a new Google Sheet and rename the first worksheet tab to **`Leads`**.
   - Add the following **13-column header row** in Row 1 (bold and frozen — the API route also auto-creates this header row if Row 1 is empty):
     ```
     Timestamp (IST) | Name | Service | City | Plan | Area or pincode | Mobile | Email | Best time | Notes | Consent | Source page URL | Status
     ```
   - Click **Share** on the Google Sheet, paste your service account email (`client_email`), grant **Editor** access, and uncheck "Notify people".
   - Copy the spreadsheet ID from the sheet URL (`https://docs.google.com/spreadsheets/d/<GOOGLE_SHEET_ID>/edit`).

3. **Configure Environment Variables (Local & Vercel)**
   - Copy `.env.example` to `.env.local` for local development (never commit `.env.local`).
   - In **Vercel → Project Settings → Environment Variables**, add:
     - `GOOGLE_SERVICE_ACCOUNT_EMAIL` — the service account `client_email`
     - `GOOGLE_PRIVATE_KEY` — the full PEM key (escaped `\n` newlines are handled automatically)
     - `GOOGLE_SHEET_ID` — the target spreadsheet ID
   - Redeploy on Vercel after saving the variables.

---

## 5. Brand Tokens & Design System

Defined in `src/app/globals.css`:
- `--brand-red: #DE0302` (Hover: `#B80201`)
- `--brand-navy: #010D3B`
- `--white: #FFFFFF`
- `--black: #000000`
- `--navy-80: #1A2552`
- `--red-10: #FDEBEB`
- `--neutral-600: #4A4F63`
- `--neutral-100: #F3F4F7`

---

## 6. QA & Launch Checklist

- [x] **Strict Brand Palette:** Only `--brand-red`, `--brand-navy`, `--white`, `--black`, and approved tints used across all routes.
- [x] **WCAG 2.1 AA Contrast Verified:**
  - `#FFFFFF` on `#010D3B` (Navy): **18.7:1** (AAA)
  - `#FFFFFF` on `#DE0302` (Red): **5.1:1** (AA)
  - `#DE0302` on `#FFFFFF` (White): **5.1:1** (AA)
  - `#4A4F63` on `#FFFFFF` (White): **8.1:1** (AAA)
  - Red on Navy is restricted to large 24px+ display callouts (`1 Gbps`) or non-text accents.
- [x] **Keyboard & Focus Navigation:** 3px `#DE0302` outline with 3px offset on all interactive elements; Escape key closes mobile drawer and Services dropdown; skip-to-content link included.
- [x] **Responsive Viewports:** Verified for `360px`, `390px`, `768px`, `1280px`, and `1440px`.
- [x] **SEO & Structured Data:** `sitemap.xml` (`/sitemap.xml`), `robots.txt` (`/robots.txt`), `InternetServiceProvider`, `Offer`, `FAQPage`, `BreadcrumbList`, and `WebSite` JSON-LD schemas included.
