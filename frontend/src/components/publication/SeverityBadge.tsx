import type { Severity } from "@/types";

type SeverityConfig = {
  bg: string;
  text: string;
  border: string;
  dot: string;
  label: string;
};

const SEVERITY_CONFIG: Record<Exclude<Severity, null>, SeverityConfig> = {
  critica: {
    bg: "bg-severity-critical-subtle",
    text: "text-severity-critical",
    border: "border-severity-critical-border",
    dot: "bg-severity-critical",
    label: "Crítica",
  },
  alta: {
    bg: "bg-severity-high-subtle",
    text: "text-severity-high",
    border: "border-severity-high-border",
    dot: "bg-severity-high",
    label: "Alta",
  },
  media: {
    bg: "bg-severity-medium-subtle",
    text: "text-severity-medium",
    border: "border-severity-medium-border",
    dot: "bg-severity-medium",
    label: "Media",
  },
  baja: {
    bg: "bg-severity-low-subtle",
    text: "text-severity-low",
    border: "border-severity-low-border",
    dot: "bg-severity-low",
    label: "Baja",
  },
};

export function SeverityBadge({ severity }: { severity?: Severity }) {
  if (!severity) return null;
  const config = SEVERITY_CONFIG[severity];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${config.bg} ${config.text} ${config.border}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  );
}
