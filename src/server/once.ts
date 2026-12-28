import { BoundedMap } from "./bounded-map.ts";

const started = new BoundedMap<string, Promise<void>>(5000);

/** Runs `task` once per key, so a double click or a retry cannot send twice. Failures can be retried. */
export function once(key: string, task: () => Promise<void>): Promise<void> {
  const existing = started.get(key);
  if (existing) return existing;
  const run = task();
  started.set(key, run);
  run.catch(() => started.delete(key));
  return run;
}
