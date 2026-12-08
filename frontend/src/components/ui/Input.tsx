import { forwardRef, useId, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = "", id, icon, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const describedBy = error
      ? `${inputId}-error`
      : helperText
        ? `${inputId}-help`
        : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-semibold text-ink">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={`h-11 w-full rounded-md border bg-surface px-3 text-[15px] text-ink transition-colors duration-150 placeholder:text-ink-muted focus:outline-none focus:ring-4 ${
              icon ? "pl-10" : ""
            } ${
              error
                ? "border-severity-critical focus:border-severity-critical focus:ring-severity-critical/10"
                : "border-border-strong focus:border-accent focus:ring-accent/10"
            } ${className}`}
            {...props}
          />
        </div>
        {error ? (
          <span
            id={`${inputId}-error`}
            role="alert"
            className="text-[13px] font-medium text-severity-critical"
          >
            {error}
          </span>
        ) : helperText ? (
          <span id={`${inputId}-help`} className="text-[13px] text-ink-muted">
            {helperText}
          </span>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
