# SASH Broadband Security Baseline

This document describes the security controls enforced in the SASH Broadband Next.js 16 frontend (`Frontend/`), how optional runtime security features are configured, and the database/auth guardrails required when adding persistent storage or a customer portal.

## Architecture Summary

SASH Broadband is currently a **stateless Next.js 16 application** with a single public write endpoint (`POST /api/lead`) that forwards validated lead submissions to a Google Sheets Apps Script webhook. There is **no SQL/NoSQL database, no user authentication, and no per-user object store** in production today.

---

## 14-Control Security Matrix

| # | Control | Current Status | Enforcement & Evidence |
| --- | --- | --- | --- |
| 1 | **Row Level Security (RLS)** | Baseline ready (no DB yet) | Stateless app with zero unguarded DB/Supabase clients; mandatory PostgreSQL/Supabase RLS templates defined below. |
| 2 | **Never trust the frontend** | Enforced | `POST /api/lead` (`src/app/api/lead/route.ts`) validates all fields server-side and generates `leadId`, `leadQuality`, `submittedAt`, and status exclusively on the server, ignoring unexpected client fields. |
| 3 | **Rate limiting** | Enforced | Bounded in-memory sliding-window per-IP limiter (`5` requests / 10 min, `MAX_BUCKETS = 5000` with eviction) returning HTTP `429` and `Retry-After`. |
| 4 | **Sanitize user input** | Enforced | Control-character/null-byte stripping, HTML tag stripping, whitespace normalization, strict length bounds, and Google Sheets CSV/formula injection neutralization (`=`, `+`, `-`, `@`, `\t`, `\r` prefixed with `'`) in `src/lib/google-sheets.ts`. |
| 5 | **Parameterized queries** | Enforced (N/A today + guardrail) | Zero raw SQL, NoSQL, or shell string interpolation anywhere in `src/`. Parameterized query policy documented below for future DB adoption. |
| 6 | **Lockdown CORS** | Enforced | Explicit `OPTIONS` and `POST` origin allowlist in `src/app/api/lead/route.ts` (never `*`), returning `403` for disallowed origins, with `Vary: Origin` and `Cache-Control: no-store`. |
| 7 | **HTTPS everywhere** | Enforced | `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, production `upgrade-insecure-requests` CSP directive (when `VERCEL=1` or `FORCE_HTTPS=true`), HTTPS-only `images.remotePatterns`, and zero insecure `http://` external resource URLs in `src/`. |
| 8 | **Stop IDOR bugs** | Enforced (N/A today + guardrail) | No user/account IDs or private object endpoints exist (`src/app/api/lead` is write-only; `/blog/[slug]` serves public static content). Ownership-check guardrails defined below. |
| 9 | **Debug mode off in prod** | Enforced | `productionBrowserSourceMaps: false`, `poweredByHeader: false`, `devIndicators: false` in `next.config.ts`; `/api/lead` returns sanitized error messages without stack traces or internal URLs. |
| 10 | **CAPTCHA on public forms** | Enforced (optional Turnstile + honeypot) | Lazy-loaded Cloudflare Turnstile widget in `src/components/Home/Contactus.tsx` verified server-side in `POST /api/lead` when `TURNSTILE_SECRET_KEY` is configured; off-screen `website` honeypot and `formLoadedAt` timing check active as fallback. |
| 11 | **Update vulnerable packages** | Verified (`0` vulnerabilities) | `npm audit` and `npm audit --omit=dev` both report `0` vulnerabilities. Run on every dependency update and CI build. |
| 12 | **Security headers** | Enforced | Global `/(.*)` headers in `next.config.ts`: strict `Content-Security-Policy` (including `https://challenges.cloudflare.com`), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `Cross-Origin-Resource-Policy: same-origin`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`. |
| 13 | **Verify webhook signatures** | Enforced (when secret set) | Outbound HMAC-SHA256 signing (`${timestamp}.${canonicalPayloadJson}`) via `signWebhookPayload` / `verifyWebhookSignature` (`crypto.timingSafeEqual` + ±300s replay window) in `src/lib/google-sheets.ts` and constant-time verification in `scripts/google-sheets-webhook.gs`. |
| 14 | **Build & TypeScript gate** | Enforced | TypeScript strict typecheck (`tsc --noEmit`) and production `next build` must exit `0` before release. |

---

## Enabling Cloudflare Turnstile CAPTCHA

Turnstile is gated on environment variables so local development works cleanly while production forms get full bot protection without hurting initial Hero Lighthouse performance (the script loads lazily on viewport intersection or input focus).

1. Create a Turnstile widget in the Cloudflare Dashboard for your production domain (`www.sashbroadband.com`).
2. Add both keys to your deployment environment (never commit `.env` or `.env.local`):
   ```bash
   NEXT_PUBLIC_TURNSTILE_SITE_KEY="0x4AAAAAAA..."
   TURNSTILE_SECRET_KEY="0x4AAAAAAA..."
   ```
3. **Behavior:**
   - When `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set, `Contactus.tsx` renders the Turnstile widget above the Submit button and includes `captchaToken` in `POST /api/lead`.
   - When `TURNSTILE_SECRET_KEY` is set, `POST /api/lead` requires `captchaToken` and verifies it server-side against `https://challenges.cloudflare.com/turnstile/v0/siteverify` (5s timeout), returning HTTP `400` on missing or failed verification.
   - When unset, the form renders cleanly without widget clutter and falls back to the off-screen `website` honeypot field and `formLoadedAt` elapsed-time check.

---

## Enabling HMAC-SHA256 Webhook Signatures

To authenticate lead deliveries between Next.js (`src/lib/google-sheets.ts`) and Google Apps Script (`scripts/google-sheets-webhook.gs`):

1. Generate a high-entropy shared secret (at least 32 random bytes):
   ```bash
   openssl rand -hex 32
   ```
2. Configure the same secret in both places:
   - **Next.js deployment env:** `GOOGLE_SCRIPT_SECRET="<hex-secret>"`
   - **Google Apps Script:** Project Settings -> Script Properties -> `WEBHOOK_SECRET` = `<hex-secret>`
3. **Protocol:**
   - Next.js computes `HMAC-SHA256(secret, "${timestamp}.${canonicalPayloadJson}")` where `timestamp` is Unix epoch seconds.
   - `timestamp` and `signature` are sent in the JSON body and `X-SASH-Timestamp` / `X-SASH-Signature` headers (never in URL query parameters).
   - Both `verifyWebhookSignature` (`crypto.timingSafeEqual`) and Apps Script reject signatures that fail constant-time comparison or fall outside the `±300` second anti-replay window.

---

## Database, Parameterized Queries & IDOR Guardrails (Future Persistence)

SASH Broadband does not currently connect to a SQL/NoSQL database or manage user accounts. Before introducing PostgreSQL/Supabase or a customer portal, **all three guardrails below are mandatory**:

### 1. Row Level Security (RLS)
Every table containing customer, lead, billing, or ticket data must have RLS enabled and forced, with default-deny policies:

```sql
ALTER TABLE public.customer_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_tickets FORCE ROW LEVEL SECURITY;

CREATE POLICY "customers_read_own_tickets"
  ON public.customer_tickets
  FOR SELECT
  USING (auth.uid() = customer_id);

CREATE POLICY "customers_insert_own_tickets"
  ON public.customer_tickets
  FOR INSERT
  WITH CHECK (auth.uid() = customer_id);
```

- Never expose a `service_role` key to client bundles (`NEXT_PUBLIC_*` must only hold public publishable keys).
- Admin/NOC operations must run exclusively in authenticated server routes with explicit role checks.

### 2. Parameterized Queries Only
Never interpolate user input into SQL, NoSQL filters, or shell commands:

```ts
// SAFE: parameterized query
const result = await db.query(
  "SELECT id, plan_name, status FROM subscriptions WHERE customer_id = $1 AND id = $2",
  [session.userId, subscriptionId],
);

// FORBIDDEN: string interpolation
// await db.query(`SELECT * FROM subscriptions WHERE id = '${subscriptionId}'`);
```

### 3. IDOR (Insecure Direct Object Reference) Prevention
- Derive the acting principal exclusively from a verified server-side session/JWT — never trust a `userId` or `accountId` from request bodies, headers, or query params.
- Scope every `SELECT`, `UPDATE`, and `DELETE` by both resource ID and authenticated owner ID (`WHERE id = $1 AND customer_id = $2`).
- Use opaque UUIDs (`crypto.randomUUID()`) rather than sequential integer IDs for externally visible identifiers, and return `404` (not `403`) when a user queries a non-owned resource to prevent enumeration.

---

## Security Verification Commands

```bash
# 1. TypeScript check
node --max-old-space-size=4096 ./node_modules/typescript/bin/tsc --noEmit

# 2. Dependency vulnerability audit
npm audit
npm audit --omit=dev

# 3. Production build
npm run build
```
