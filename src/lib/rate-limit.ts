interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const ipMap = new Map<string, RateLimitEntry>();

// Clean up expired entries every 5 minutes
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of ipMap.entries()) {
      if (now > entry.resetTime) {
        ipMap.delete(ip);
      }
    }
  }, 5 * 60 * 1000);
}

export function checkRateLimit(
  identifier: string,
  limit: number = 10,
  windowMs: number = 60 * 1000
) {
  const now = Date.now();
  const entry = ipMap.get(identifier);

  if (!entry || now > entry.resetTime) {
    ipMap.set(identifier, {
      count: 1,
      resetTime: now + windowMs,
    });
    return {
      success: true,
      limit,
      remaining: limit - 1,
      resetSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (entry.count >= limit) {
    const resetSeconds = Math.ceil((entry.resetTime - now) / 1000);
    return {
      success: false,
      limit,
      remaining: 0,
      resetSeconds,
    };
  }

  entry.count += 1;
  const remaining = limit - entry.count;
  const resetSeconds = Math.ceil((entry.resetTime - now) / 1000);

  return {
    success: true,
    limit,
    remaining,
    resetSeconds,
  };
}
