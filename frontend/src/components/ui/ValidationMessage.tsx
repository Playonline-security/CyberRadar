export function ValidationMessage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-md border border-severity-critical-border bg-severity-critical-subtle px-3 py-2 text-sm text-severity-critical ${className}`}
      role="alert"
    >
      {children}
    </div>
  );
}

export function FormFieldError({ message }: { message: string }) {
  return (
    <span
      className="mt-1 flex items-center gap-1 text-[13px] font-medium text-severity-critical"
      role="alert"
    >
      {message}
    </span>
  );
}
