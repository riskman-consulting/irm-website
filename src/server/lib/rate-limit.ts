import "server-only";

/**
 * Simple fixed-window rate limiter, kept in this server's memory.
 *
 * Good for a single long-running server. On serverless / multi-instance
 * hosting each instance has its own memory, so swap this for a shared store
 * (e.g. Upstash Redis) behind the same `rateLimit()` signature.
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const MAX_KEYS = 10_000;

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
): { ok: true } | { ok: false; retryAfterSeconds: number } {
  const now = Date.now();

  // Housekeeping: drop expired buckets so memory stays bounded.
  if (buckets.size > MAX_KEYS) {
    for (const [k, bucket] of buckets) if (bucket.resetAt <= now) buckets.delete(k);
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }

  bucket.count += 1;
  if (bucket.count > limit) {
    return { ok: false, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { ok: true };
}
