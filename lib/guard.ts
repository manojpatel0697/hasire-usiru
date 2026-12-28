import { createHash } from "node:crypto";

/**
 * Spam limits and duplicate-send protection for the form endpoints.
 *
 * Vercel runs many short-lived copies of the app, so the counters belong in a
 * shared Redis. Without one (local development, or before it is connected)
 * each copy counts for itself, which slows spam down but does not cap it.
 */
type Reply = string | number | null;
type Redis = (...command: (string | number)[]) => Promise<Reply>;

export function redisFromEnv(env: Record<string, string | undefined> = process.env): Redis | null {
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return async (...command) => {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(command),
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) throw new Error(`Redis replied ${res.status}`);
    return ((await res.json()) as { result: Reply }).result;
  };
}

const HOUR = 60 * 60;
const MAX_KEYS = 5000;
const counts = new Map<string, { n: number; until: number }>();

function countInMemory(key: string, seconds: number, now = Date.now()): number {
  const current = counts.get(key);
  const next = current && current.until > now ? { ...current, n: current.n + 1 } : { n: 1, until: now + seconds * 1000 };
  counts.delete(key);
  counts.set(key, next);
  if (counts.size > MAX_KEYS) counts.delete(counts.keys().next().value!);
  return next.n;
}

/** Allows `limit` requests per window. The address is hashed, so it is never stored as is. */
export async function allowRequest(who: string, limit = 5, seconds = HOUR, redis = redisFromEnv()): Promise<boolean> {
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

const sent = new Map<string, Promise<void>>();

function onceInMemory(key: string, send: () => Promise<void>): Promise<void> {
  const existing = sent.get(key);
  if (existing) return existing;
  const run = send();
  sent.set(key, run);
  run.catch(() => sent.delete(key));
  if (sent.size > MAX_KEYS) sent.delete(sent.keys().next().value!);
  return run;
}

/** Runs `send` once per key, so a double click or a retry cannot send twice. Failures can be retried. */
export function once(key: string, send: () => Promise<void>, redis = redisFromEnv()): Promise<void> {
  return onceInMemory(key, async () => {
    if (!redis) return send();
    let claimed: Reply;
    try {
      claimed = await redis("SET", `once:${key}`, "sending", "NX", "EX", 60);
      if (claimed === null) {
        if ((await redis("GET", `once:${key}`)) === "sent") return;
        throw new Busy();
      }
    } catch (error) {
      if (error instanceof Busy) throw error;
      return send(); // Redis is down: a rare duplicate is better than a lost registration.
    }
    try {
      await send();
    } catch (error) {
      await redis("DEL", `once:${key}`).catch(() => {});
      throw error;
    }
    await redis("SET", `once:${key}`, "sent", "EX", 24 * HOUR).catch(() => {});
  });
}

/** Another copy of the app is still sending this one; the visitor is asked to try again. */
class Busy extends Error {
  name = "Busy";
}

/** Vercel (and Caddy, on a server) replaces this header, so visitors cannot forge the last entry. */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}

/** Browsers cannot forge Origin or Host, so a mismatch means another site is posting to us. */
export function sameOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  if (!origin || !URL.canParse(origin)) return false;
  return new URL(origin).host === headers.get("host");
}

export async function readLimited(request: Request, maxBytes: number): Promise<string | null> {
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}
