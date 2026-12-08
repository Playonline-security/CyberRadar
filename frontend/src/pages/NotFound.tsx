import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Radar } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function NotFound() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="shell flex min-h-[68vh] flex-col items-center justify-center py-16 text-center">
      <div className="relative grid h-44 w-44 place-items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-border"
        />
        <div
          aria-hidden="true"
          className="absolute inset-6 rounded-full border border-border"
        />
        <div
          aria-hidden="true"
          className="absolute inset-12 rounded-full border border-accent/30"
        />
        <div
          aria-hidden="true"
          className="radar-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(8,145,178,0.18),transparent_45%)]"
        />
        <div className="relative flex flex-col items-center">
          <Radar size={26} className="text-accent-strong" aria-hidden="true" />
          <span className="mt-1 text-4xl font-bold tracking-[-0.04em] text-ink">
            404
          </span>
        </div>
      </div>

      <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
        Página no encontrada
      </p>
      <h1 className="mt-2 max-w-xl text-3xl font-bold leading-tight tracking-[-0.025em] text-ink md:text-4xl">
        Esta página se salió del radar
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-muted">
        La dirección que abriste no existe o la publicación ya no está
        disponible en este prototipo. Puedes volver al inicio o entrar al
        portal.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Volver al inicio
        </Link>
        <Link
          to={isAuthenticated ? "/explorar" : "/login"}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-surface-soft"
        >
          {isAuthenticated ? "Ir al radar" : "Iniciar sesión"}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
