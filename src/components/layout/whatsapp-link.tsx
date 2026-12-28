export function WhatsAppLink({ number }: { number: string }) {
  return (
    <aside aria-label="WhatsApp">
      <a
        href={`https://wa.me/${number}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary fixed right-4 bottom-4 z-30 shadow-lg"
      >
        Chat on WhatsApp
      </a>
    </aside>
  );
}
