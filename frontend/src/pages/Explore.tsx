import { useMemo, useState } from "react";
import { BookOpen, Info, ShieldAlert } from "lucide-react";
import { FilterControls } from "@/components/ui/FilterControls";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchInput } from "@/components/ui/SearchInput";
import { LeadPublication } from "@/components/publication/LeadPublication";
import { PublicationRow } from "@/components/publication/PublicationRow";
import { useAuth } from "@/context/AuthContext";
import { PUBLICATIONS } from "@/data/publications";
import type { FilterState } from "@/types";
import { INITIAL_FILTER, getFiltered } from "@/hooks/usePublications";

const SEVERITY_GUIDE = [
  {
    dot: "bg-severity-critical",
    label: "Crítica",
    description: "Requiere atención inmediata.",
  },
  {
    dot: "bg-severity-high",
    label: "Alta",
    description: "Conviene actuar en el corto plazo.",
  },
  {
    dot: "bg-severity-medium",
    label: "Media",
    description: "Debe revisarse y monitorearse.",
  },
  {
    dot: "bg-severity-low",
    label: "Baja",
    description: "Riesgo acotado o informativo.",
  },
];

export default function Explore() {
  const [filter, setFilter] = useState<FilterState>(INITIAL_FILTER);
  const { user } = useAuth();

  const results = useMemo(() => getFiltered(filter), [filter]);
  const firstName = user?.nombre?.split(" ")[0];

  return (
    <div>
      <header className="border-b border-border bg-surface">
        <div className="shell py-10 md:py-12">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
                Portal de consulta
              </p>
              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.025em] text-ink md:text-[2.6rem]">
                {firstName
                  ? `Hola, ${firstName}. Este es el radar de hoy.`
                  : "Este es el radar de hoy."}
              </h1>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-muted">
                Consulta amenazas, vulnerabilidades, alertas y recomendaciones
                para tu pyme. Busca por tema o filtra por categoría, fuente y
                antigüedad.
              </p>
            </div>

            <div className="w-full lg:max-w-md">
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Buscar en el radar
              </span>
              <SearchInput
                value={filter.query}
                onChange={(query) => setFilter({ ...filter, query })}
                size="lg"
                ariaLabel="Buscar publicaciones por título, tema o fuente"
                placeholder="Phishing, contraseñas, respaldo…"
              />
              <p className="mt-2 text-xs text-ink-muted">
                Escríbelo como lo recordarías: tema, título o palabra clave.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="shell space-y-8 py-8 md:space-y-10 md:py-10">
        <section
          aria-label="Filtros y orden de publicaciones"
          className="rounded-xl border border-border bg-surface p-5 shadow-sm md:p-6"
        >
          <FilterControls
            filter={filter}
            onChange={setFilter}
            onReset={() => setFilter(INITIAL_FILTER)}
            resultCount={results.length}
            totalCount={PUBLICATIONS.length}
          />
        </section>

        <div className="flex items-start gap-3 rounded-lg border border-severity-medium-border bg-severity-medium-subtle px-4 py-3">
          <Info
            size={16}
            className="mt-0.5 shrink-0 text-severity-medium"
            aria-hidden="true"
          />
          <p className="text-[13px] leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">Prototipo académico.</span>{" "}
            Las publicaciones, fuentes y fechas son simuladas; no reportan
            incidentes reales.
          </p>
        </div>

        {results.length === 0 ? (
          <EmptyState
            title="No encontramos publicaciones con esos criterios"
            description="Prueba con otra palabra clave o cambia la categoría, la fuente o la antigüedad. También puedes restablecer los filtros para ver todo el radar."
            actionLabel="Restablecer filtros"
            onClickAction={() => setFilter(INITIAL_FILTER)}
          />
        ) : (
          <section aria-labelledby="resultados-title" className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border pb-3">
              <h2
                id="resultados-title"
                className="text-lg font-bold text-ink"
              >
                Radar de publicaciones
              </h2>
              <p className="text-[13px] text-ink-muted">
                Ordenadas por{" "}
                {filter.sort === "recientes" ? "más recientes" : "más antiguas"}
              </p>
            </div>

            <LeadPublication publication={results[0]} />

            {results.length > 1 && (
              <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[1fr_17rem]">
                <div>
                  <h3 className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    Más publicaciones
                  </h3>
                  <div>
                    {results.slice(1).map((publication) => (
                      <PublicationRow
                        key={publication.id}
                        publication={publication}
                      />
                    ))}
                  </div>
                </div>

                <aside className="hidden space-y-5 lg:sticky lg:top-24 lg:block lg:h-fit">
                  <div className="rounded-lg border border-border bg-surface p-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                      <ShieldAlert size={16} className="text-accent-strong" aria-hidden="true" />
                      Niveles de severidad
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {SEVERITY_GUIDE.map((level) => (
                        <li key={level.label} className="flex items-start gap-2.5">
                          <span
                            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${level.dot}`}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[13px] font-semibold text-ink">
                              {level.label}
                            </p>
                            <p className="text-xs leading-snug text-ink-muted">
                              {level.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-ink-muted">
                      La severidad siempre aparece con su etiqueta textual; no
                      depende solo del color.
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-surface p-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                      <BookOpen
                        size={16}
                        className="text-accent-strong"
                        aria-hidden="true"
                      />
                      Cómo leer una publicación
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-muted">
                      <li>
                        <span className="font-semibold text-ink-soft">
                          Categoría:
                        </span>{" "}
                        indica el tipo de información.
                      </li>
                      <li>
                        <span className="font-semibold text-ink-soft">
                          Severidad:
                        </span>{" "}
                        orienta la urgencia de la revisión.
                      </li>
                      <li>
                        <span className="font-semibold text-ink-soft">
                          Recomendaciones:
                        </span>{" "}
                        cierran con acciones concretas.
                      </li>
                    </ul>
                  </div>
                </aside>
              </div>
            )}
          </section>
        )}

        <p className="border-t border-border pt-5 text-xs leading-relaxed text-ink-muted">
          CyberRadar · Prototipo académico de la Corporación Universitaria
          Iberoamericana. La información presentada es simulada y se usa
          únicamente con fines educativos.
        </p>
      </div>
    </div>
  );
}
