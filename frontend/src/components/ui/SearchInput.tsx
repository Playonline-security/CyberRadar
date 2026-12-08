import { Search, X } from "lucide-react";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  size?: "md" | "lg";
  ariaLabel?: string;
};

export function SearchInput({
  value,
  onChange,
  placeholder = "Buscar por título, tema o fuente…",
  size = "md",
  ariaLabel = "Buscar publicaciones",
}: SearchInputProps) {
  const tall = size === "lg";
  return (
    <div className="relative">
      <Search
        size={tall ? 20 : 18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
        aria-hidden="true"
      />
      <input
        type="text"
        role="searchbox"
        enterKeyHint="search"
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        autoComplete="off"
        className={`w-full rounded-md border border-border-strong bg-surface pl-12 pr-11 text-ink transition-colors duration-150 placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/10 ${
          tall ? "h-14 text-base" : "h-11 text-[15px]"
        }`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Limpiar búsqueda"
          className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-soft hover:text-ink"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
