import { readEnv } from "./env.ts";

export type Reply = string | number | null;
export type Redis = (...command: (string | number)[]) => Promise<Reply>;

/**
 * Vercel runs many short-lived copies of the app, so anything they must agree on
 * lives in a shared Redis. Returns null when none is connected (local development).
 */
export function connectRedis(settings = readEnv().redis): Redis | null {
  if (!settings) return null;
  return async (...command) => {
    const res = await fetch(settings.url, {
      method: "POST",
      headers: { Authorization: `Bearer ${settings.token}` },
      body: JSON.stringify(command),
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) throw new Error(`Redis replied ${res.status}`);
    return ((await res.json()) as { result: Reply }).result;
  };
}
