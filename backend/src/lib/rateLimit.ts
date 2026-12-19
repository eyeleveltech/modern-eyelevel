import type { NextFunction, Request, Response } from "express";

interface Bucket {
  count: number;
  resetAt: number;
}

/**
 * Lightweight in-memory sliding-window rate limiter (zero extra dependencies).
 */
export function createRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  keyFn?: (req: Request) => string;
  message?: string;
}) {
  const buckets = new Map<string, Bucket>();
  const keyFn =
    options.keyFn ??
    ((req: Request) => req.ip || req.socket.remoteAddress || "unknown");

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    const key = keyFn(req);

    // Opportunistic cleanup when map grows large.
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) {
        if (v.resetAt <= now) buckets.delete(k);
      }
    }

    const existing = buckets.get(key);
    if (!existing || existing.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }

    existing.count += 1;
    if (existing.count > options.maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retryAfterSec));
      res.status(429).json({
        error: options.message || "Too many requests. Please try again later.",
      });
      return;
    }

    next();
  };
}

/**
 * Simple concurrency semaphore for memory-heavy single-record operations
 * (such as `?include=resumeBase64`).
 */
export function createConcurrencyGuard(maxConcurrent: number) {
  let active = 0;

  return {
    acquire(): boolean {
      if (active >= maxConcurrent) return false;
      active += 1;
      return true;
    },
    release(): void {
      active = Math.max(0, active - 1);
    },
  };
}
