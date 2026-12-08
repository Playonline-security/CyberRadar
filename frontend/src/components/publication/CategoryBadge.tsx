import type { Category } from "@/types";
import { getCategoryLabel } from "@/data/publications";

const DOT: Record<Category, string> = {
  amenazas: "bg-severity-critical",
  vulnerabilidades: "bg-severity-high",
  alertas: "bg-severity-medium",
  recomendaciones: "bg-severity-low",
};

export function CategoryBadge({ category }: { category: Category }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-soft">
      <span
        className={`h-1.5 w-1.5 rounded-full ${DOT[category]}`}
        aria-hidden="true"
      />
      {getCategoryLabel(category)}
    </span>
  );
}
