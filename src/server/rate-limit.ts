import { createHash } from "node:crypto";
import { BoundedMap } from "./bounded-map.ts";

const HOUR = 60 * 60;
const counts = new BoundedMap<string, number>(5000);

/**
 * Allows `limit` requests per window. The address is hashed, so it is never kept as is.
 * One server runs the site, so its memory is enough; a restart starts the counts again.
 */
export function allowRequest(who: string, limit = 5, seconds = HOUR): boolean {
  const key = createHash("sha256").update(who).digest("hex");
  const n = (counts.get(key) ?? 0) + 1;
  // Forgotten on time even if nobody else posts, as the privacy policy promises.
  if (n === 1) setTimeout(() => counts.delete(key), seconds * 1000).unref();
  counts.set(key, n);
  return n <= limit;
}
