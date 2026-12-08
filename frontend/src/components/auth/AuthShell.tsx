import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check, Radar } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";

const POINTS = [
  "Amenazas, vulnerabilidades, alertas y recomendaciones en un solo lugar",
  "Búsqueda y filtros por categoría, fuente y antigüedad",
  "Recomendaciones prácticas para el día a día de tu pyme",
];

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ground lg:grid lg:grid-cols-[1fr_1.08fr]">
      <aside className="relative hidden overflow-hidden bg-navy p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_20%_10%,rgba(8,145,178,0.28),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -right-32 h-[30rem] w-[30rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 h-[20rem] w-[20rem] rounded-full border border-white/10"
        />

        <Link
          to="/"
          className="relative w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label="CyberRadar — Inicio"
        >
          <BrandMark variant="dark" size={40} />
        </Link>

        <div className="relative max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-300">
            <Radar size={13} aria-hidden="true" />
            Portal de consulta
          </span>
          <h2 className="mt-5 text-[2.1rem] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            Un acceso, todo el radar de tu empresa.
          </h2>
          <ul className="mt-7 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-300">
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-white/70">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs leading-relaxed text-white/60">
          Corporación Universitaria Iberoamericana · Proyecto académico con
          datos simulados.
        </p>
      </aside>

      <main className="flex min-h-screen flex-col">
        <div className="flex items-center justify-between px-5 py-5 md:px-8">
          <Link
            to="/"
            className="rounded-md lg:hidden"
            aria-label="CyberRadar — Inicio"
          >
            <BrandMark size={34} withTagline={false} />
          </Link>
          <Link
            to="/"
            className="ml-auto text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
          >
            Volver al inicio
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-10 md:px-8">
          <div className="w-full max-w-[26rem]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
              {eyebrow}
            </p>
            <h1 className="mt-2 text-[1.75rem] font-bold tracking-[-0.02em] text-ink">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {description}
            </p>

            <div className="mt-7">{children}</div>

            {footer && <div className="mt-6">{footer}</div>}
          </div>
        </div>

        <p className="px-5 pb-3 text-center text-[11px] text-ink-muted">
          Autenticación simulada para fines académicos. No uses credenciales
          reales.
        </p>
      </main>
    </div>
  );
}
