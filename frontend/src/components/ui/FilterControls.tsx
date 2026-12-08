import { useCallback, useMemo, type ChangeEvent } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import type { Category, FilterState } from "@/types";
import { PUBLICATIONS, getCategoryLabel } from "@/data/publications";

type FilterControlsProps = {
  filter: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  resultCount: number;
  totalCount: number;
};

const DATE_OPTIONS: { value: FilterState["fecha"]; label: string }[] = [
  { value: "todas", label: "Todas las fechas" },
  { value: "7d", label: "Últimos 7 días" },
  { value: "30d", label: "Últimos 30 días" },
  { value: "90d", label: "Últimos 90 días" },
];

const SORT_OPTIONS: { value: FilterState["sort"]; label: string }[] = [
  { value: "recientes", label: "Más recientes" },
  { value: "antiguas", label: "Más antiguas" },
];

const CATEGORY_ORDER: Category[] = [
  "amenazas",
  "vulnerabilidades",
  "alertas",
  "recomendaciones",
];

const CATEGORY_COUNTS = PUBLICATIONS.reduce(
  (acc, p) => {
    acc[p.categoria] = (acc[p.categoria] ?? 0) + 1;
    return acc;
  },
  {} as Record<Category, number>,
);

export function FilterControls({
  filter,
  onChange,
  onReset,
  resultCount,
  totalCount,
}: FilterControlsProps) {
  const hasActiveFilters = useMemo(
    () =>
      filter.query.trim() !== "" ||
      filter.categoria !== "todas" ||
      filter.fuente !== "todas" ||
      filter.fecha !== "todas",
    [filter],
  );

  const setCategoria = useCallback(
    (categoria: Category | "todas") => onChange({ ...filter, categoria }),
    [filter, onChange],
  );

  const handleSelect = useCallback(
    (key: "fuente" | "fecha" | "sort") =>
      (e: ChangeEvent<HTMLSelectElement>) => {
        onChange({ ...filter, [key]: e.target.value } as FilterState);
      },
    [filter, onChange],
  );

  return (
    <div className="space-y-5">
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [mask-image:linear-gradient(to_right,#000_88%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Filtrar por categoría"
      >
        <CategoryChip
          label="Todas"
          count={PUBLICATIONS.length}
          active={filter.categoria === "todas"}
          onClick={() => setCategoria("todas")}
        />
        {CATEGORY_ORDER.map((cat) => (
          <CategoryChip
            key={cat}
            label={getCategoryLabel(cat)}
            count={CATEGORY_COUNTS[cat] ?? 0}
            active={filter.categoria === cat}
            onClick={() => setCategoria(cat)}
          />
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        <SelectField
          label="Fuente"
          value={filter.fuente}
          onChange={handleSelect("fuente")}
          options={[
            { value: "todas", label: "Todas las fuentes" },
            ...Array.from(new Set(PUBLICATIONS.map((p) => p.fuente))).map(
              (fuente) => ({ value: fuente, label: fuente }),
            ),
          ]}
        />
        <SelectField
          label="Antigüedad"
          value={filter.fecha}
          onChange={handleSelect("fecha")}
          options={DATE_OPTIONS}
        />
        <SelectField
          label="Ordenar"
          value={filter.sort}
          onChange={handleSelect("sort")}
          options={SORT_OPTIONS}
        />

        <div className="sm:ml-auto flex items-center gap-3 sm:pb-1.5">
          <p className="text-sm text-ink-muted" aria-live="polite">
            <span className="font-semibold text-ink">{resultCount}</span> de{" "}
            {totalCount} publicaciones
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-semibold text-accent-strong transition-colors hover:bg-accent-soft"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Restablecer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function CategoryChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors ${
        active
          ? "border-ink bg-ink text-white"
          : "border-border bg-surface text-ink-soft hover:border-border-strong hover:text-ink"
      }`}
    >
      {label}
      <span
        className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
          active ? "bg-white/15 text-white" : "bg-surface-soft text-ink-muted"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="flex w-full flex-col gap-1.5 sm:w-auto sm:min-w-[11rem]">
      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
        {label}
      </span>
      <span className="relative">
        <select
          value={value}
          onChange={onChange}
          className="h-11 w-full appearance-none rounded-md border border-border-strong bg-surface pl-3 pr-9 text-sm font-medium text-ink transition-colors hover:border-ink/25 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/10"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
      </span>
    </label>
  );
}
