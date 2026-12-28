import { BoundedMap } from "./bounded-map.ts";
import { connectRedis, type Redis, type Reply } from "./redis.ts";

const CLAIM_SECONDS = 60;
const REMEMBER_SECONDS = 24 * 60 * 60;
type Task = () => Promise<void>;

/** Another copy of the app is still sending this one; the visitor is asked to try again. */
class Busy extends Error {
  override name = "Busy";
}

const running = new BoundedMap<string, Promise<void>>(5000);

function onceInMemory(key: string, task: Task): Promise<void> {
  const existing = running.get(key);
  if (existing) return existing;
  const run = task();
  running.set(key, run);
  run.catch(() => running.delete(key));
  return run;
}

async function onceInRedis(key: string, task: Task, redis: Redis): Promise<void> {
  let claimed: Reply;
  let state: Reply = null;
  try {
    claimed = await redis("SET", key, "sending", "NX", "EX", CLAIM_SECONDS);
    if (claimed === null) state = await redis("GET", key);
  } catch {
    return task(); // Redis is down: a rare duplicate is better than a lost registration.
  }
  if (claimed === null) {
    if (state === "sent") return;
    throw new Busy();
  }

  try {
    await task();
  } catch (error) {
    await redis("DEL", key).catch(() => {});
    throw error;
  }
  await redis("SET", key, "sent", "EX", REMEMBER_SECONDS).catch(() => {});
}

/** Runs `task` once per key, so a double click or a retry cannot send twice. Failures can be retried. */
export function once(key: string, task: Task, redis = connectRedis()): Promise<void> {
  return onceInMemory(key, () => (redis ? onceInRedis(`once:${key}`, task, redis) : task()));
}
