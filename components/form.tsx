"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "textarea" | "select";
  required?: boolean;
  requiredUnder18?: boolean;
  half?: boolean;
  hint?: string;
  max?: number;
  options?: readonly string[];
  inputMode?: "numeric";
  autoComplete?: string;
};

type Props = {
  endpoint: "register" | "enquiry";
  fields: Field[];
  consent: React.ReactNode;
  submit: string;
  success: { title: string; text: string };
};

export function Form({ endpoint, fields, consent, submit, success }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const id = useRef("");
  const opened = useRef(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const [toast, setToast] = useState("");
  const [minor, setMinor] = useState(false);

  useEffect(() => { opened.current = performance.now(); }, []);
  useEffect(() => { if (state === "sent") done.current?.focus(); }, [state]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  const values = () => Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
  const isRequired = (f: Field) => f.required || (f.requiredUnder18 && minor);

  function showErrors(next: Record<string, string>) {
    setErrors(next);
    const first = [...fields.map((f) => f.name), "consent"].find((n) => next[n]);
    if (first) (form.current!.elements.namedItem(first) as HTMLElement | null)?.focus();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setFailure("");
    const v = values();
    const missing: Record<string, string> = {};
    for (const f of fields) if (isRequired(f) && !v[f.name]?.trim()) missing[f.name] = `${f.label} is required.`;
    if (!v.consent) missing.consent = "Please tick the box to agree before sending.";
    if (Object.keys(missing).length) return showErrors(missing);

    setErrors({});
    setState("sending");
    id.current ||= crypto.randomUUID(); // kept across retries, so a retry never sends twice
    try {
      const { website, consent: agreed, ...data } = v;
      const res = await fetch(`/api/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id.current, website, elapsed: performance.now() - opened.current, data: { ...data, consent: agreed === "on" } }),
        signal: AbortSignal.timeout(45_000),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) return setState("sent");
      setState("idle");
      if (body.errors) showErrors(body.errors);
      setFailure(body.message ?? "We could not send this just now. Your answers are still here.");
    } catch {
      setState("idle");
      setFailure("We could not reach the server. Your answers are still here, so please try again.");
    }
  }

  async function copy() {
    const v = values();
    try {
      await navigator.clipboard.writeText(fields.map((f) => `${f.label}: ${v[f.name]?.trim() || "-"}`).join("\n"));
      setToast("Your answers have been copied.");
    } catch {
      setToast("Copying was blocked by your browser. Please select the text by hand.");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-card border-2 border-leaf bg-mist p-8">
        <h2 ref={done} tabIndex={-1} className="h2 outline-none">{success.title}</h2>
        <p className="mt-4">{success.text}</p>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="grid grid-cols-2 gap-x-5 gap-y-5">
      <p className="col-span-2 text-sm">Fields marked * are required.</p>
      {fields.map((f) => {
        const error = errors[f.name];
        const required = isRequired(f);
        const common = {
          id: f.name, name: f.name, required, className: "field", maxLength: f.max, autoComplete: f.autoComplete,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": [f.hint && `${f.name}-hint`, error && `${f.name}-error`].filter(Boolean).join(" ") || undefined,
        };
        return (
          <div key={f.name} className={f.half ? "col-span-2 sm:col-span-1" : "col-span-2"}>
            <label htmlFor={f.name} className="mb-1.5 block font-semibold text-ink">{f.label}{required && " *"}</label>
            {f.type === "textarea" ? <textarea {...common} rows={3} />
              : f.type === "select" ? (
                <select {...common} defaultValue=""><option value="" disabled>Choose one</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
              ) : (
                <input {...common} type={f.type ?? "text"} inputMode={f.inputMode}
                  onChange={f.name === "age" ? (e) => setMinor(/^\d+$/.test(e.target.value) && Number(e.target.value) < 18) : undefined} />
              )}
            {f.hint && <p id={`${f.name}-hint`} className="mt-1.5 text-sm">{f.hint}</p>}
            {error && <p id={`${f.name}-error`} className="mt-1.5 text-sm font-semibold text-danger">{error}</p>}
          </div>
        );
      })}

      <div className="hidden" aria-hidden="true">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="col-span-2">
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-1 size-5 shrink-0 accent-forest" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-error" : undefined} />
          <span>{consent}</span>
        </label>
        {errors.consent && <p id="consent-error" className="mt-1.5 text-sm font-semibold text-danger">{errors.consent}</p>}
      </div>

      <div role="alert" className="col-span-2 empty:hidden">
        {failure && (
          <div className="rounded-lg border-2 border-danger p-4 text-ink">
            <p className="font-semibold">{failure}</p>
            <p className="mt-1">You can also copy your answers and email them to <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </div>
        )}
      </div>

      <div className="col-span-2 flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary" aria-disabled={state === "sending"}>{state === "sending" ? "Sending…" : submit}</button>
        <button type="button" className="btn btn-outline" onClick={copy}>Copy responses</button>
      </div>
      <div role="status" className="fixed bottom-6 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2">
        {toast && <p className="rounded-full bg-ink px-6 py-3 font-semibold text-paper shadow-lg">{toast}</p>}
      </div>
    </form>
  );
}
