import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Publication } from "@/types";
import { CategoryBadge } from "@/components/publication/CategoryBadge";
import { SeverityBadge } from "@/components/publication/SeverityBadge";
import { formatDateShort } from "@/utils/formatters";

export function PublicationRow({
  publication,
  compact = false,
}: {
  publication: Publication;
  compact?: boolean;
}) {
  return (
    <article className="group relative grid grid-cols-[104px_1fr] gap-4 border-b border-border py-5 last:border-0 sm:grid-cols-[168px_1fr] sm:gap-5">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-surface-soft">
        <img
          src={publication.imagen}
          alt={publication.imagenAlt ?? ""}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <CategoryBadge category={publication.categoria} />
          <SeverityBadge severity={publication.severidad} />
          <time className="text-xs font-medium text-ink-muted">
            {formatDateShort(publication.fecha)}
          </time>
        </div>

        <h3 className="text-base font-bold leading-snug text-ink transition-colors group-hover:text-accent-strong sm:text-[1.15rem]">
          <span className="line-clamp-2">{publication.titulo}</span>
        </h3>

        {!compact && (
          <p className="hidden text-sm leading-relaxed text-ink-muted line-clamp-2 sm:block">
            {publication.resumen}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-1">
          <span className="truncate text-xs text-ink-muted">
            {publication.fuente}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-accent-strong">
            Leer
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>

      <Link
        to={`/publicacion/${publication.slug}`}
        aria-label={`Leer publicación: ${publication.titulo}`}
        className="absolute inset-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      />
    </article>
  );
}
