import { createHash } from "node:crypto";
import { BoundedMap } from "./bounded-map.ts";
import { connectRedis } from "./redis.ts";

const HOUR = 60 * 60;
const counts = new BoundedMap<string, { n: number; until: number }>(5000);

function countInMemory(key: string, seconds: number): number {
  const now = Date.now();
  const current = counts.get(key);
  const next =
    current && current.until > now ? { ...current, n: current.n + 1 } : { n: 1, until: now + seconds * 1000 };
  counts.set(key, next);
  return next.n;
}

/**
 * Allows `limit` requests per window. The address is hashed, so it is never stored as is.
 * Without Redis each copy of the app counts for itself, which slows spam down but does not cap it.
 */
export async function allowRequest(who: string, limit = 5, seconds = HOUR, redis = connectRedis()): Promise<boolean> {
  const window = Math.floor(Date.now() / 1000 / seconds);
  const key = `rate:${createHash("sha256").update(`${window}:${who}`).digest("hex").slice(0, 32)}`;
  if (redis) {
    try {
      const n = Number(await redis("INCR", key));
      if (n === 1) await redis("EXPIRE", key, seconds);
      return n <= limit;
    } catch {
      // Redis is down: a weaker limit is better than refusing every visitor.
    }
  }
  return countInMemory(key, seconds) <= limit;
}
