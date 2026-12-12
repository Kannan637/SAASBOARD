const ALLOWED_PRODUCTION_ORIGINS = new Set([
  "https://www.sashbroadband.com",
  "https://sashbroadband.com",
]);
const ALLOWED_DEV_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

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

export function evaluateRequestOrigin(request: Request): OriginCheckResult {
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

export function buildResponseHeaders(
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
