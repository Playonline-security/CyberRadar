import { useMemo } from "react";
import type { FilterState, Publication } from "@/types";
import { PUBLICATIONS, getCategoryLabel } from "@/data/publications";

export const INITIAL_FILTER: FilterState = {
  query: "",
  categoria: "todas",
  fuente: "todas",
  fecha: "todas",
  sort: "recientes",
};

export const getFiltered = (filter: FilterState): Publication[] => {
  let result = [...PUBLICATIONS];

  if (filter.query.trim()) {
    const q = filter.query.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.titulo.toLowerCase().includes(q) ||
        p.resumen.toLowerCase().includes(q) ||
        p.contenido.toLowerCase().includes(q),
    );
  }
  if (filter.categoria !== "todas") {
    result = result.filter((p) => p.categoria === filter.categoria);
  }
  if (filter.fuente !== "todas") {
    result = result.filter((p) => p.fuente === filter.fuente);
  }
  if (filter.fecha !== "todas") {
    const days =
      filter.fecha === "7d" ? 7 : filter.fecha === "30d" ? 30 : 90;
    const latest = PUBLICATIONS.reduce(
      (max, p) => Math.max(max, new Date(p.fecha).getTime()),
      0,
    );
    const cutoff = new Date(latest - days * 24 * 60 * 60 * 1000);
    result = result.filter((p) => new Date(p.fecha) >= cutoff);
  }
  result.sort((a, b) => {
    const da = new Date(a.fecha).getTime();
    const db = new Date(b.fecha).getTime();
    return filter.sort === "recientes" ? db - da : da - db;
  });
  return result;
};

export function usePublications() {
  const sources = useMemo(() => {
    const seen = new Set<string>();
    return PUBLICATIONS.reduce((acc, p) => {
      if (!seen.has(p.fuente)) {
        seen.add(p.fuente);
        acc.push(p.fuente);
      }
      return acc;
    }, [] as string[]);
  }, []);

  return {
    publications: PUBLICATIONS,
    sources,
    getFiltered,
    getCategoryLabel,
    INITIAL_FILTER,
  };
}

export type { FilterState };
