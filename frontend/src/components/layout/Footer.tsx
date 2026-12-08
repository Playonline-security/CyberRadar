import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { useAuth } from "@/context/AuthContext";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (id: string) => {
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(scroll, 80);
    } else {
      scroll();
    }
  };

  return (
    <footer className="bg-navy text-white/70">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8">
        <div className="max-w-sm space-y-4">
          <BrandMark variant="dark" size={40} />
          <p className="text-sm leading-relaxed text-white/60">
            Un radar de información para que las pymes de Pereira sigan las
            amenazas, vulnerabilidades y alertas de ciberseguridad que les
            afectan.
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60">
            <ShieldCheck size={14} aria-hidden="true" />
            Prototipo con datos de demostración
          </p>
        </div>

        <nav aria-label="Enlaces del sitio" className="space-y-3">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70">
            Plataforma
          </h2>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Inicio
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goToSection("que-es")}
                className="transition-colors hover:text-white"
              >
                Qué es CyberRadar
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goToSection("beneficios")}
                className="transition-colors hover:text-white"
              >
                Beneficios
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => goToSection("como-funciona")}
                className="transition-colors hover:text-white"
              >
                Cómo funciona
              </button>
            </li>
            {isAuthenticated && (
              <li>
                <Link
                  to="/explorar"
                  className="transition-colors hover:text-white"
                >
                  Publicaciones
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="space-y-3">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70">
            Proyecto académico
          </h2>
          <p className="text-sm leading-relaxed text-white/60">
            Corporación Universitaria Iberoamericana
          </p>
          <p className="text-sm leading-relaxed text-white/60">
            CyberRadar se desarrolla como proyecto académico para el contexto
            de las pequeñas y medianas empresas de Pereira, Colombia.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col items-start justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} CyberRadar. Todos los derechos reservados.</p>
          <p>Pereira, Colombia · Información para una empresa más segura</p>
        </div>
      </div>
    </footer>
  );
}
