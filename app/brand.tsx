type WelcomeLoopProps = {
  className?: string;
  label?: string;
};

export function WelcomeLoop({ className = "", label }: WelcomeLoopProps) {
  return (
    <svg
      className={`welcome-loop ${className}`.trim()}
      viewBox="0 0 48 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    >
      <path d="M21 7.5C33.5 3.5 43 10.7 43 22.8C43 29.1 40.3 34 35.7 37" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M27 50.5C14.5 54.5 5 47.3 5 35.2C5 28.9 7.7 24 12.3 21" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <circle cx="24" cy="29" r="2.8" fill="var(--salvete-mark-dot, #f9673d)" />
    </svg>
  );
}

export function SalveteLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`salvete-lockup ${compact ? "compact" : ""}`.trim()}>
      <WelcomeLoop />
      <span>
        Salvete
        {!compact && <small>HOSPITALITY TECHNOLOGY</small>}
      </span>
    </span>
  );
}
