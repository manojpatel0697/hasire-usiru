"use client";

import { useEffect, useRef } from "react";
import { MailLink } from "@/components/ui/mail-link";
import type { Field } from "@/lib/form-field";
import { FormField } from "./form-field";
import type { Endpoint } from "./submit-form";
import { useForm } from "./use-form";
import { useToast } from "./use-toast";

type Props = {
  endpoint: Endpoint;
  fields: Field[];
  consent: React.ReactNode;
  submit: string;
  success: { title: string; text: string };
};

export function Form({ endpoint, fields, consent, submit, success }: Props) {
  const { formRef, status, errors, failure, answers, isRequired, onSubmit, onAgeChange } = useForm(endpoint, fields);
  const [toast, setToast] = useToast();

  async function copy() {
    const given = answers();
    try {
      await navigator.clipboard.writeText(fields.map((f) => `${f.label}: ${given[f.name]?.trim() || "-"}`).join("\n"));
      setToast("Your answers have been copied.");
    } catch {
      setToast("Copying was blocked by your browser. Please select the text by hand.");
    }
  }

  if (status === "sent") return <Success {...success} />;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid grid-cols-2 gap-x-5 gap-y-5">
      <p className="col-span-2 text-sm">Fields marked * are required.</p>
      {fields.map((f) => (
        <FormField
          key={f.name}
          field={f}
          required={isRequired(f)}
          error={errors[f.name]}
          onChange={f.name === "age" ? onAgeChange : undefined}
        />
      ))}

      {/* Honeypot: people never see it, simple bots fill it in. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="col-span-2">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 size-5 shrink-0 accent-forest"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <span>{consent}</span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1.5 text-sm font-semibold text-danger">
            {errors.consent}
          </p>
        )}
      </div>

      <div role="alert" className="col-span-2 empty:hidden">
        {failure && (
          <div className="rounded-lg border-2 border-danger p-4 text-ink">
            <p className="font-semibold">{failure}</p>
            <p className="mt-1">
              You can also copy your answers and email them to <MailLink />.
            </p>
          </div>
        )}
      </div>

      <div className="col-span-2 flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : submit}
        </button>
        <button type="button" className="btn btn-outline" onClick={copy}>
          Copy responses
        </button>
      </div>
      <div role="status" className="fixed bottom-6 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2">
        {toast && <p className="rounded-full bg-ink px-6 py-3 font-semibold text-paper shadow-lg">{toast}</p>}
      </div>
    </form>
  );
}

/** Takes the place of the form, and the focus, once it has been sent. */
function Success({ title, text }: Props["success"]) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div className="rounded-card border-2 border-leaf bg-mist p-8">
      <h2 ref={heading} tabIndex={-1} className="h2 outline-none">
        {title}
      </h2>
      <p className="mt-4">{text}</p>
    </div>
  );
}
