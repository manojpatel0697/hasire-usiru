import type { Field } from "@/lib/form-field";

type Props = { field: Field; required: boolean; error?: string; onChange?: (value: string) => void };

/** One labelled question with its hint and error, joined up for screen readers. */
export function FormField({ field, required, error, onChange }: Props) {
  const { name, label, type = "text", half, hint, max, options = [], inputMode, autoComplete } = field;
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  const common = {
    id: name,
    name,
    required,
    className: "field",
    maxLength: max,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined,
  };

  return (
    <div className={half ? "col-span-2 sm:col-span-1" : "col-span-2"}>
      <label htmlFor={name} className="mb-1.5 block font-semibold text-ink">
        {label}
        {required && " *"}
      </label>
      {type === "textarea" && <textarea {...common} rows={3} />}
      {type === "select" && (
        <select {...common} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      )}
      {(type === "text" || type === "email") && (
        <input {...common} type={type} inputMode={inputMode} onChange={onChange && ((e) => onChange(e.target.value))} />
      )}
      {hint && (
        <p id={hintId} className="mt-1.5 text-sm">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
