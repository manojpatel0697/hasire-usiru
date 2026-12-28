/** Describes one question on a form. Lists of these live with the page's words in src/content. */
export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "textarea" | "select";
  required?: boolean;
  requiredUnder18?: boolean;
  /** Takes half the width on larger screens. */
  half?: boolean;
  hint?: string;
  max?: number;
  options?: readonly string[];
  inputMode?: "numeric";
  autoComplete?: string;
};
