import { useLayoutEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  ExternalLink,
  FileText,
} from "lucide-react";
import { SeverityBadge } from "@/components/publication/SeverityBadge";
import { CategoryBadge } from "@/components/publication/CategoryBadge";
import { PublicationRow } from "@/components/publication/PublicationRow";
import { Notification } from "@/components/ui/Notification";
import { formatDateES } from "@/utils/formatters";
import {
  getPublicationBySlug,
  getRelatedPublications,
} from "@/data/publications";

export default function PublicationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [sourceNotice, setSourceNotice] = useState(false);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const publication = slug ? getPublicationBySlug(slug) : undefined;

  if (!publication) {
    return <Navigate to="/explorar" replace />;
  }

  const related = getRelatedPublications(
    publication.relacionadaIds,
    publication.id,
  );

  const words = publication.contenido.trim().split(/\s+/).length;
  const readingMinutes = Math.max(2, Math.round(words / 200));

  return (
    <article className="pb-16">
      <div className="shell pt-6 md:pt-8">
        <Link
          to="/explorar"
          className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Volver al radar
        </Link>
      </div>

      <header className="shell mt-6 max-w-3xl md:mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={publication.categoria} />
          <SeverityBadge severity={publication.severidad} />
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <Clock size={13} aria-hidden="true" />
            {readingMinutes} min de lectura
          </span>
        </div>

        <h1 className="mt-5 text-[2rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.85rem]">
          {publication.titulo}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-soft md:text-xl">
          {publication.resumen}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-4 text-[13px] text-ink-muted">
          <span className="font-semibold text-ink-soft">{publication.fuente}</span>
          <span aria-hidden="true">·</span>
          <span>Publicado el {formatDateES(publication.fecha)}</span>
        </div>
      </header>

      <figure className="shell mt-8 max-w-5xl">
        <div className="relative overflow-hidden rounded-xl border border-border bg-surface-soft shadow-sm">
          <img
            src={publication.imagen}
            alt={publication.imagenAlt ?? publication.titulo}
            className="aspect-[16/9] w-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>
        <figcaption className="mt-2 text-xs text-ink-muted">
          Imagen ilustrativa del tema tratado. Los contenidos son simulados con
          fines académicos.
        </figcaption>
      </figure>

      <div className="shell mt-10 grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14">
        <div className="min-w-0">
          <div className="prose-editorial measure">
            {publication.contenido.split("\n\n").map((block, index) => (
              <p key={index}>{block}</p>
            ))}
          </div>

          <section
            aria-labelledby="fuente-title"
            className="mt-10 rounded-lg border border-border bg-surface p-5 md:p-6"
          >
            <h2
              id="fuente-title"
              className="flex items-center gap-2 text-lg font-bold text-ink"
            >
              <ExternalLink size={18} className="text-accent-strong" aria-hidden="true" />
              Fuente original (simulada)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Este prototipo no redirige a sitios externos ni atribuye
              contenido a organizaciones reales. La fuente citada es ficticia y
              se muestra únicamente para representar el flujo de consulta.
            </p>
            <button
              type="button"
              onClick={() => setSourceNotice(true)}
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-md border border-border-strong bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-surface-soft"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Abrir fuente (simulado)
            </button>
            {sourceNotice && (
              <div className="mt-4">
                <Notification
                  message="Simulación: en una versión real se abriría el sitio de la fuente citada."
                  type="info"
                  duration={6000}
                  onClose={() => setSourceNotice(false)}
                />
              </div>
            )}
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:h-fit">
          {publication.recomendaciones &&
            publication.recomendaciones.length > 0 && (
              <div className="rounded-lg border border-severity-low-border bg-severity-low-subtle p-5">
                <h2 className="flex items-center gap-2 text-sm font-bold text-severity-low">
                  <FileText size={16} aria-hidden="true" />
                  Recomendaciones prácticas
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {publication.recomendaciones.map((rec, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check
                        size={14}
                        strokeWidth={3}
                        className="mt-1 shrink-0 text-severity-low"
                        aria-hidden="true"
                      />
                      <span className="text-[13px] leading-relaxed text-ink-soft">
                        {rec}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="text-sm font-bold text-ink">Ficha rápida</h2>
            <dl className="mt-3 space-y-3 text-[13px]">
              <div>
                <dt className="font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Categoría
                </dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {publication.categoria.charAt(0).toUpperCase() +
                    publication.categoria.slice(1)}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Fecha
                </dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {formatDateES(publication.fecha)}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Fuente
                </dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {publication.fuente}
                </dd>
              </div>
            </dl>
            <Link
              to="/explorar"
              className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-accent-strong transition-colors hover:text-accent-ink"
            >
              Ver todo el radar
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section
          aria-labelledby="relacionadas-title"
          className="shell mt-14 max-w-3xl"
        >
          <h2
            id="relacionadas-title"
            className="text-xl font-bold text-ink md:text-2xl"
          >
            Publicaciones relacionadas
          </h2>
          <div className="mt-4">
            {related.map((item) => (
              <PublicationRow key={item.id} publication={item} compact />
            ))}
          </div>
        </section>
      )}

      <div className="shell mt-12 max-w-3xl border-t border-border pt-5">
        <p className="text-xs leading-relaxed text-ink-muted">
          Contenido simulado con fines académicos. No se inventan incidentes
          reales, identificadores CVE ni atribuciones a entidades reales.
        </p>
      </div>
    </article>
  );
}
