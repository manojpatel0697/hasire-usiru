import { useEffect, useState } from "react";

/** A short message that clears itself. */
export function useToast(milliseconds = 5000) {
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), milliseconds);
    return () => clearTimeout(timer);
  }, [toast, milliseconds]);
  return [toast, setToast] as const;
}
