import { type ButtonHTMLAttributes } from "react";

type ButtonVariant =
  | "primary"
  | "navy"
  | "secondary"
  | "ghost"
  | "soft"
  | "danger";

type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold leading-none transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-strong text-white shadow-xs hover:bg-accent-ink active:bg-navy-700",
  navy: "bg-ink text-white shadow-xs hover:bg-navy-800 active:bg-navy",
  secondary:
    "border border-border-strong bg-surface text-ink hover:border-ink/30 hover:bg-surface-soft",
  ghost: "text-ink-soft hover:bg-surface-soft hover:text-ink",
  soft: "bg-accent-soft text-accent-ink hover:bg-accent/15",
  danger:
    "bg-severity-critical text-white hover:bg-red-700 active:bg-red-800",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 py-1.5 text-[13px]",
  md: "min-h-11 px-4 py-2.5 text-sm",
  lg: "min-h-12 px-5 py-3 text-[15px]",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
}
