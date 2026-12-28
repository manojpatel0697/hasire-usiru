export type Errors = Record<string, string>;
export type Endpoint = "register" | "enquiry";
type Submission = { id: string; website: string; elapsed: number; data: Record<string, unknown> };
type Result = { ok: true } | { ok: false; message: string; errors?: Errors };

/** Posts the answers and turns every outcome, including no connection, into something to show. */
export async function submitForm(endpoint: Endpoint, submission: Submission): Promise<Result> {
  try {
    const res = await fetch(`/api/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(45_000),
    });
    if (res.ok) return { ok: true };
    const body = await res.json().catch(() => ({}));
    return {
      ok: false,
      errors: body.errors,
      message: body.message ?? "We could not send this just now. Your answers are still here.",
    };
  } catch {
    return { ok: false, message: "We could not reach the server. Your answers are still here, so please try again." };
  }
}
