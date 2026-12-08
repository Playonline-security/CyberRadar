import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Layers,
  MousePointerClick,
  ShieldAlert,
  Lightbulb,
  Radar,
  MapPin,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const BENEFITS = [
  {
    icon: Layers,
    title: "Información centralizada",
    description:
      "Amenazas, vulnerabilidades, alertas y recomendaciones reunidas en un solo lugar, sin saltar entre decenas de fuentes.",
  },
  {
    icon: MousePointerClick,
    title: "Consulta sencilla",
    description:
      "Un portal claro para buscar, filtrar y leer según el tipo de riesgo y la antigüedad de la información.",
  },
  {
    icon: ShieldAlert,
    title: "Riesgos explicados",
    description:
      "Cada publicación describe el riesgo en lenguaje comprensible y señala su nivel de severidad cuando aplica.",
  },
  {
    icon: Lightbulb,
    title: "Recomendaciones aplicables",
    description:
      "Acciones concretas que una pyme puede adoptar sin depender de un equipo de seguridad dedicado.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Accede al portal",
    description:
      "Inicia sesión con tu cuenta o crea una nueva para entrar al espacio de consulta de CyberRadar.",
  },
  {
    number: "02",
    title: "Consulta y filtra",
    description:
      "Busca por palabra clave y organiza las publicaciones por categoría, fuente, antigüedad o fecha.",
  },
  {
    number: "03",
    title: "Actúa con criterio",
    description:
      "Lee el detalle, revisa las recomendaciones prácticas y comparte lo relevante con tu equipo.",
  },
];

const CATEGORY_TYPES = [
  {
    dot: "bg-severity-critical",
    title: "Amenazas",
    description:
      "Formas de ataque frecuentes y cómo reconocerlas antes de que afecten la operación.",
  },
  {
    dot: "bg-severity-high",
    title: "Vulnerabilidades",
    description:
      "Fallos de software o configuración que conviene revisar y corregir a tiempo.",
  },
  {
    dot: "bg-severity-medium",
    title: "Alertas",
    description:
      "Avisos de seguridad vigentes que requieren atención o seguimiento cercano.",
  },
  {
    dot: "bg-severity-low",
    title: "Recomendaciones",
    description:
      "Buenas prácticas y hábitos para fortalecer la seguridad del negocio día a día.",
  },
];

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_55%_at_82%_12%,rgba(8,145,178,0.3),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 h-[22rem] w-[22rem] rounded-full border border-white/10"
        />

        <div className="shell relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-cyan-300">
              <Radar size={14} aria-hidden="true" />
              Ciberseguridad para pymes · Pereira
            </span>

            <h1 className="mt-6 text-[clamp(2.35rem,11vw,2.6rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.75rem]">
              La ciberseguridad de tu pyme, <span className="text-cyan-300">en un solo radar</span>.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              CyberRadar reúne amenazas, vulnerabilidades, alertas y
              recomendaciones pensadas para las pequeñas y medianas empresas de
              Pereira, en un lenguaje claro y con acciones concretas.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {isAuthenticated ? (
                <Link
                  to="/explorar"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent-strong px-6 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Ir al portal
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent-strong px-6 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Acceder al portal
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/registro"
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Crear una cuenta
                  </Link>
                </>
              )}
            </div>

            <p className="mt-6 inline-flex items-center gap-2 text-[13px] text-white/50">
              <MapPin size={14} aria-hidden="true" />
              Proyecto académico · Pereira, Risaralda
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-2xl pb-10 lg:pb-0">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-lg">
              <img
                src="assets/images/landing-hero.webp"
                alt="Sala de servidores con iluminación azul"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                decoding="async"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent"
              />
            </div>

            <div className="absolute -bottom-2 left-4 right-4 rounded-lg border border-white/10 bg-navy-800/95 p-4 shadow-lg backdrop-blur sm:left-6 sm:right-auto sm:w-80">
              <div className="flex items-center gap-2 text-cyan-300">
                <Radar size={16} aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                  Señal del radar
                </span>
              </div>
              <p className="mt-2 text-sm leading-snug text-white/75">
                Cuatro tipos de información y recomendaciones para decidir con
                contexto.
              </p>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="shell grid grid-cols-1 divide-y divide-white/10 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              "4 categorías de información",
              "24 publicaciones de ejemplo",
              "Enfoque en pymes de Pereira",
            ].map((item) => (
              <p
                key={item}
                className="py-3 text-center text-[13px] font-medium text-white/60 sm:py-4"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        id="que-es"
        aria-labelledby="que-es-title"
        className="scroll-mt-24 py-16 md:py-24"
      >
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-xl border border-border shadow-sm">
              <img
                src="assets/images/landing-about.webp"
                alt="Equipo de trabajo reunido en una oficina"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-5 right-4 rounded-lg border border-border bg-surface px-4 py-3 shadow-md sm:right-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                Contexto local
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink">
                Pereira, Risaralda
              </p>
            </div>
          </div>

          <div className="order-1 max-w-xl lg:order-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
              Qué es CyberRadar
            </p>
            <h2
              id="que-es-title"
              className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-ink md:text-[2.5rem]"
            >
              Un punto de consulta pensado para la realidad de una pyme
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
              Las pequeñas y medianas empresas suelen enfrentar las mismas
              amenazas digitales que las grandes, pero con menos tiempo y menos
              recursos para mantenerse al día. La información existe, aunque
              está dispersa y cargada de tecnicismos.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
              CyberRadar organiza esa información en cuatro categorías y la
              presenta como un portal de consulta: qué está pasando, qué tan
              grave es y qué puedes hacer al respecto.
            </p>

            <ul className="mt-7 grid gap-3">
              {[
                "Contenido organizado por tipo de riesgo",
                "Explicaciones sin tecnicismos innecesarios",
                "Recomendaciones aplicables al día a día",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-[15px] font-medium text-ink-soft">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="beneficios"
        aria-labelledby="beneficios-title"
        className="scroll-mt-24 border-y border-border bg-surface py-16 md:py-24"
      >
        <div className="shell">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
              Beneficios
            </p>
            <h2
              id="beneficios-title"
              className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-ink md:text-[2.5rem]"
            >
              Menos ruido, más decisiones informadas
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-muted">
              El objetivo no es convertirte en experto en seguridad, sino darte
              el contexto suficiente para proteger tu negocio.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className="group flex flex-col rounded-lg border border-border bg-ground p-6 transition-colors hover:border-border-strong"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-md bg-accent-soft text-accent-strong">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span className="text-[13px] font-semibold tabular-nums text-border-strong">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[17px] font-bold text-ink">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="como-funciona"
        aria-labelledby="como-funciona-title"
        className="scroll-mt-24 py-16 md:py-24"
      >
        <div className="shell">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
              Cómo funciona
            </p>
            <h2
              id="como-funciona-title"
              className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-ink md:text-[2.5rem]"
            >
              Tres pasos para consultar el radar
            </h2>
          </div>

          <div className="relative mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold tabular-nums tracking-tight text-accent/25">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-border" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {step.description}
                </p>
                {index < STEPS.length - 1 && (
                  <ArrowRight
                    size={18}
                    className="absolute -right-3 top-2 hidden text-border-strong md:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="tipos-title"
        className="border-y border-border bg-surface py-16 md:py-24"
      >
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <div className="max-w-lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
                Tipos de información
              </p>
              <h2
                id="tipos-title"
                className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-ink md:text-[2.5rem]"
              >
                Cuatro categorías para leer el panorama
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-muted">
                Cada publicación pertenece a una categoría y, cuando
                corresponde, indica un nivel de severidad con etiqueta textual
                para que no dependas solo del color.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {CATEGORY_TYPES.map((category) => (
                <article
                  key={category.title}
                  className="rounded-lg border border-border bg-ground p-5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${category.dot}`}
                      aria-hidden="true"
                    />
                    <h3 className="text-[15px] font-bold text-ink">
                      {category.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {category.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="shell">
          <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-14 text-center text-white md:px-12 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(8,145,178,0.28),transparent_70%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] text-white md:text-4xl">
                Empieza a leer el radar de tu empresa
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-white/70">
                Accede con la cuenta de demostración o crea una cuenta para
                recorrer las publicaciones, filtros y recomendaciones del
                prototipo.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  to={isAuthenticated ? "/explorar" : "/login"}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent-strong px-6 text-[15px] font-semibold text-white transition-colors hover:bg-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {isAuthenticated ? "Ir al portal" : "Iniciar sesión"}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                {!isAuthenticated && (
                  <Link
                    to="/registro"
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Crear cuenta
                  </Link>
                )}
              </div>
              <p className="mt-6 text-xs text-white/50">
                Prototipo académico con datos y fuentes simulados.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
