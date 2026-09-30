type WelcomeLoopProps = {
  className?: string;
  label?: string;
};

export function WelcomeLoop({ className = "", label }: WelcomeLoopProps) {
  return (
    <span
      className={`welcome-loop ${className}`.trim()}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    >
      <span className="welcome-loop-half welcome-loop-top" />
      <span className="welcome-loop-half welcome-loop-bottom" />
      <span className="welcome-loop-point" />
    </span>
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
