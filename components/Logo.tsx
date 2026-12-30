/** ORSÓ jel: egy orsó felülnézetből – a szál körbeér. */
export function Spool({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="9.4" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2.4 2" />
      <circle cx="16" cy="16" r="3.4" fill="currentColor" />
      <path className="spool__thread" d="M26.2 6.4c2.8 1.2 3.6 3.2 2.6 5.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`wordmark ${className ?? ""}`}>
      <Spool className="wordmark__spool" />
      <span className="wordmark__text">ORSÓ</span>
    </span>
  );
}
