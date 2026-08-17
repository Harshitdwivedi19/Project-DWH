/**
 * Sanitize string input to prevent XSS (Cross-Site Scripting) and code injection.
 */
export function sanitizeString(input: string): string {
  if (!input) return "";

  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=/gi, "")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .trim();
}

/**
 * Verify that incoming POST/PUT requests originate from the same site (CSRF Prevention).
 */
export function verifySameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const host = request.headers.get("host");

  if (!host) return true;

  if (origin) {
    try {
      const originUrl = new URL(origin);
      if (originUrl.host !== host && !host.includes("localhost")) {
        return false;
      }
    } catch {
      return false;
    }
  }

  if (referer) {
    try {
      const refererUrl = new URL(referer);
      if (refererUrl.host !== host && !host.includes("localhost")) {
        return false;
      }
    } catch {
      return false;
    }
  }

  return true;
}

/**
 * Enforce maximum payload size boundary (default 10KB) to prevent resource exhaustion attacks.
 */
export function isPayloadSizeValid(request: Request, maxBytes: number = 10 * 1024): boolean {
  const contentLength = request.headers.get("content-length");
  if (contentLength) {
    const bytes = parseInt(contentLength, 10);
    if (!isNaN(bytes) && bytes > maxBytes) {
      return false;
    }
  }
  return true;
}
