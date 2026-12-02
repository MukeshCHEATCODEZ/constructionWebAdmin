import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const memoryStore = new Map<string, { count: number; resetAt: number }>();

function checkMemoryRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = memoryStore.get(key);
  if (!entry || now > entry.resetAt) {
    memoryStore.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getUpstashRedis(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export async function checkRateLimit(
  identifier: string,
  bucket: "enquiry" | "login" | "analytics" = "enquiry"
): Promise<{ allowed: boolean }> {
  const limits = {
    enquiry: { requests: 5, window: "15 m" as const, windowMs: 15 * 60 * 1000 },
    login: { requests: 10, window: "15 m" as const, windowMs: 15 * 60 * 1000 },
    analytics: { requests: 60, window: "1 m" as const, windowMs: 60 * 1000 },
  };

  const config = limits[bucket];
  const redis = getUpstashRedis();

  if (!redis) {
    return {
      allowed: checkMemoryRateLimit(`${bucket}:${identifier}`, config.requests, config.windowMs),
    };
  }

  try {
    const ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(config.requests, config.window),
      prefix: `rl:${bucket}`,
    });

    const result = await ratelimit.limit(identifier);
    return { allowed: result.success };
  } catch {
    return {
      allowed: checkMemoryRateLimit(`${bucket}:${identifier}`, config.requests, config.windowMs),
    };
  }
}
