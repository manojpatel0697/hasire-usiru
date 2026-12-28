import { useEffect, useRef, useState } from "react";
import type { Field } from "@/lib/form-field";
import { submitForm, type Endpoint, type Errors } from "./submit-form";

type Answers = Record<string, string>;

const isMinor = (age = "") => /^\d+$/.test(age) && Number(age) < 18;

/** Everything a form does apart from how it looks: required checks, sending, retries and errors. */
export function useForm(endpoint: Endpoint, fields: Field[]) {
  const formRef = useRef<HTMLFormElement>(null);
  const submissionId = useRef("");
  const openedAt = useRef(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState("");
  const [minor, setMinor] = useState(false);

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  const answers = () => Object.fromEntries(new FormData(formRef.current!)) as Answers;
  const isRequired = (f: Field) => Boolean(f.required || (f.requiredUnder18 && minor));

  function findMissing(given: Answers): Errors {
    const missing: Errors = {};
    for (const f of fields) {
      if (isRequired(f) && !given[f.name]?.trim()) missing[f.name] = `${f.label} is required.`;
    }
    if (!given.consent) missing.consent = "Please tick the box to agree before sending.";
    return missing;
  }

  function showErrors(next: Errors) {
    setErrors(next);
    const first = [...fields.map((f) => f.name), "consent"].find((name) => next[name]);
    if (first) (formRef.current!.elements.namedItem(first) as HTMLElement | null)?.focus();
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    setFailure("");
    const given = answers();
    const missing = findMissing(given);
    if (Object.keys(missing).length) return showErrors(missing);

    setErrors({});
    setStatus("sending");
    submissionId.current ||= crypto.randomUUID(); // kept across retries, so a retry never sends twice
    const { website, consent, ...data } = given;
    const result = await submitForm(endpoint, {
      id: submissionId.current,
      website,
      elapsed: performance.now() - openedAt.current,
      data: { ...data, consent: consent === "on" },
    });
    if (result.ok) return setStatus("sent");
    setStatus("idle");
    if (result.errors) showErrors(result.errors);
    setFailure(result.message);
  }

  const onAgeChange = (age: string) => setMinor(isMinor(age));

  return { formRef, status, errors, failure, answers, isRequired, onSubmit, onAgeChange };
}
