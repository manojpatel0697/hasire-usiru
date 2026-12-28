import { site } from "@/config/site";

/** The team's email address, ready to click. */
export function MailLink({ className = "link" }: { className?: string }) {
  return (
    <a href={`mailto:${site.email}`} className={className}>
      {site.email}
    </a>
  );
}
