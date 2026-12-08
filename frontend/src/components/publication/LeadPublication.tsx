import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import type { Publication } from "@/types";
import { CategoryBadge } from "@/components/publication/CategoryBadge";
import { SeverityBadge } from "@/components/publication/SeverityBadge";
import { formatDateES } from "@/utils/formatters";

export function LeadPublication({ publication }: { publication: Publication }) {
  return (
    <article className="group relative grid overflow-hidden rounded-xl border border-border bg-surface shadow-sm lg:grid-cols-[1.12fr_1fr]">
      <div className="relative aspect-[16/10] bg-surface-soft lg:aspect-auto lg:min-h-[22rem]">
        <img
          src={publication.imagen}
          alt={publication.imagenAlt ?? ""}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          loading="eager"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/35 via-ink/5 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-4 p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={publication.categoria} />
          <SeverityBadge severity={publication.severidad} />
          <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <Clock size={13} aria-hidden="true" />
            {formatDateES(publication.fecha)}
          </span>
        </div>

        <h2 className="text-2xl font-bold leading-tight text-ink transition-colors group-hover:text-accent-strong md:text-[1.9rem]">
          {publication.titulo}
        </h2>

        <p className="line-clamp-3 text-[15px] leading-relaxed text-ink-soft">
          {publication.resumen}
        </p>

        <div className="mt-auto flex min-w-0 items-center justify-between gap-3 border-t border-border pt-4">
          <span className="min-w-0 truncate text-xs font-medium text-ink-muted">
            {publication.fuente}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-strong">
            Leer publicación
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>

      <Link
        to={`/publicacion/${publication.slug}`}
        aria-label={`Leer publicación: ${publication.titulo}`}
        className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      />
    </article>
  );
}
