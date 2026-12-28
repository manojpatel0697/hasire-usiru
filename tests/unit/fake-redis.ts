import type { Redis } from "../../src/server/redis.ts";

/** Just enough Redis to stand in for the shared store that Vercel copies of the app use. */
export function fakeRedis(): Redis {
  const data = new Map<string, string>();
  return async (cmd, key, value, ...flags) => {
    const k = String(key);
    if (cmd === "INCR") return data.set(k, String(Number(data.get(k) ?? 0) + 1)).get(k)!;
    if (cmd === "GET") return data.get(k) ?? null;
    if (cmd === "DEL") return Number(data.delete(k));
    if (cmd === "SET") return flags.includes("NX") && data.has(k) ? null : (data.set(k, String(value)), "OK");
    return 1;
  };
}

export const brokenRedis: Redis = async () => {
  throw new Error("down");
};

/** The three situations the limits must work in. A fresh set per call keeps tests apart. */
export const stores = () =>
  [
    ["memory", null],
    ["Redis", fakeRedis()],
    ["memory when Redis is down", brokenRedis],
  ] as const;
