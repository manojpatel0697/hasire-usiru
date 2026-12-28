/** Caddy replaces this header, so visitors cannot forge the last entry. */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}

/**
 * What the spam limit counts by. One home or phone holds a whole block of IPv6 addresses and can
 * switch between them freely, so the block (the first four groups) counts as one visitor.
 */
export function visitorKey(ip: string): string {
  if (!ip.includes(":") || /^::ffff:[\d.]+$/i.test(ip)) return ip.replace(/^::ffff:/i, "");
  const [head, tail] = ip
    .toLowerCase()
    .split("::")
    .map((part) => (part ? part.split(":") : []));
  const zeros = tail ? Array<string>(Math.max(0, 8 - head.length - tail.length)).fill("0") : [];
  return [...head, ...zeros, ...(tail ?? [])]
    .slice(0, 4)
    .map((group) => group.replace(/^0+(?=.)/, ""))
    .join(":");
}

/** Browsers cannot forge Origin or Host, so a mismatch means another site is posting to us. */
export function sameOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  if (!origin || !URL.canParse(origin)) return false;
  return new URL(origin).host === headers.get("host");
}

/** Reads the body as text, or returns null as soon as it passes `maxBytes`. */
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
