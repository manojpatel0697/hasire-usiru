import { randomUUID } from "node:crypto";
import { z } from "zod";
import { findForm } from "@/server/forms";
import { log } from "@/server/log";
import { once } from "@/server/once";
import { allowRequest } from "@/server/rate-limit";
import { clientIp, readLimited, sameOrigin, visitorKey } from "@/server/request";

const MAX_BYTES = 20_000;
const FASTEST_HUMAN_MS = 2000;
const MOST_PER_HOUR = 200; // from everyone together, so an attack from many addresses cannot run up the email bill

const envelope = z.object({
  id: z.uuid(),
  website: z.string().max(200).optional(), // honeypot: hidden from people
  elapsed: z.number(),
  data: z.unknown(),
});

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function parseEnvelope(raw: string) {
  try {
    return envelope.safeParse(JSON.parse(raw)).data;
  } catch {
    return undefined;
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  const check = findForm(form);
  if (!check) return reply(404, { message: "Not found." });

  const requestId = randomUUID();
  const started = performance.now();
  const done = (status: number, outcome: string, body: object) => {
    const ms = Math.round(performance.now() - started);
    log(status >= 500 ? "error" : "info", "form", { requestId, form, status, outcome, ms });
    return reply(status, body);
  };

  if (!sameOrigin(request.headers)) return done(403, "origin", { message: "This request was blocked." });
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return done(415, "type", { message: "Unsupported request." });
  }

  const raw = await readLimited(request, MAX_BYTES);
  if (raw === null) return done(413, "size", { message: "Your answers are too long. Please shorten them." });

  const submission = parseEnvelope(raw);
  if (!submission) return done(400, "envelope", { message: "We could not read that request." });

  // Look successful to bots, so they do not learn what gave them away.
  if (submission.website || submission.elapsed < FASTEST_HUMAN_MS) return done(200, "bot", { ok: true });

  const checked = check(submission.data);
  if ("errors" in checked) {
    return done(422, "invalid", { message: "Please check the highlighted fields.", errors: checked.errors });
  }

  if (!allowRequest(`${form}:${visitorKey(clientIp(request.headers))}`)) {
    return done(429, "limited", { message: "Too many messages from this connection. Please try again in an hour." });
  }
  if (!allowRequest("everyone", MOST_PER_HOUR)) {
    return done(429, "limited_all", { message: "We are receiving too many messages. Please try again in an hour." });
  }

  try {
    await once(`${form}:${submission.id}`, checked.deliver);
    return done(200, "sent", { ok: true });
  } catch (error) {
    return done(502, (error as Error).name, {
      message: "We could not send this just now. Your answers are still here.",
    });
  }
}
