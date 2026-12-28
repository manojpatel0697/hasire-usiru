import { randomUUID } from "node:crypto";
import { z } from "zod";
import { allowRequest, clientIp, once, readLimited, sameOrigin } from "@/lib/guard";
import { log } from "@/lib/log";
import { sendEnquiry, sendRegistration } from "@/lib/mail";
import { enquirySchema, fieldErrors, registrationSchema } from "@/lib/schema";

// Three SES attempts of up to 8 seconds each, plus the acknowledgement.
export const maxDuration = 60;

const envelope = z.object({
  id: z.uuid(),
  website: z.string().max(200).optional(), // honeypot: hidden from people
  elapsed: z.number(),
  data: z.unknown(),
});

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  if (form !== "register" && form !== "enquiry") return reply(404, { message: "Not found." });

  const requestId = randomUUID();
  const started = performance.now();
  const done = (status: number, outcome: string, body: object) => {
    log(status >= 500 ? "error" : "info", "form", { requestId, form, status, outcome, ms: Math.round(performance.now() - started) });
    return reply(status, body);
  };

  if (!sameOrigin(request.headers)) return done(403, "origin", { message: "This request was blocked." });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return done(415, "type", { message: "Unsupported request." });

  const raw = await readLimited(request, 20_000);
  if (raw === null) return done(413, "size", { message: "Your answers are too long. Please shorten them." });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return done(400, "json", { message: "We could not read that request." });
  }
  const outer = envelope.safeParse(json);
  if (!outer.success) return done(400, "envelope", { message: "We could not read that request." });
  const { id, website, elapsed, data } = outer.data;

  // Look successful to bots, so they do not learn what gave them away.
  if (website || elapsed < 2000) return done(200, "bot", { ok: true });

  const parsed =
    form === "register"
      ? registrationSchema.safeParse(data)
      : enquirySchema.safeParse(data);
  if (!parsed.success) {
    return done(422, "invalid", { message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) });
  }

  if (!(await allowRequest(`${form}:${clientIp(request.headers)}`))) {
    return done(429, "limited", { message: "Too many messages from this connection. Please try again in an hour." });
  }

  try {
    await once(`${form}:${id}`, () =>
      "why" in parsed.data ? sendRegistration(parsed.data) : sendEnquiry(parsed.data),
    );
    return done(200, "sent", { ok: true });
  } catch (error) {
    return done(502, (error as Error).name, { message: "We could not send this just now. Your answers are still here." });
  }
}
