/** One JSON object per line. Never pass names, emails or answers to this. */
export function log(level: "info" | "warn" | "error", event: string, data: Record<string, unknown> = {}) {
  console[level](JSON.stringify({ time: new Date().toISOString(), level, event, ...data }));
}
