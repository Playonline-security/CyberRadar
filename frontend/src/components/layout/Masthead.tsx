import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

export function Masthead() {
  const { isAuthenticated, user, logout, isLoading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const goToSection = (id: string) => {
    setMobileOpen(false);
    const scroll = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(scroll, 80);
    } else {
      scroll();
    }
  };

  const handleLogout = () => {
    setMobileOpen(false);
    navigate("/", { replace: true });
    window.setTimeout(() => logout(), 60);
  };

  const initials = user?.nombre
    ? user.nombre
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("")
    : "US";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur-md supports-[backdrop-filter]:bg-surface/80">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <Link
          to="/"
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="CyberRadar — Inicio"
        >
          <BrandMark size={38} />
        </Link>

        {isAuthenticated ? (
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Navegación del portal"
          >
            <NavLink to="/explorar" active={location.pathname.startsWith("/explorar")}>
              Publicaciones
            </NavLink>
            <Link
              to="/"
              className="rounded-md px-3 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-surface-soft hover:text-ink"
            >
              Inicio
            </Link>
          </nav>
        ) : (
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Navegación pública"
          >
            <button
              type="button"
              onClick={() => goToSection("que-es")}
              className="rounded-md px-3 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-surface-soft hover:text-ink"
            >
              Qué es
            </button>
            <button
              type="button"
              onClick={() => goToSection("beneficios")}
              className="rounded-md px-3 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-surface-soft hover:text-ink"
            >
              Beneficios
            </button>
            <button
              type="button"
              onClick={() => goToSection("como-funciona")}
              className="rounded-md px-3 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-surface-soft hover:text-ink"
            >
              Cómo funciona
            </button>
          </nav>
        )}

        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated ? (
            <>
              <span className="flex items-center gap-2.5 rounded-full border border-border bg-surface py-1 pl-1 pr-3">
                <span
                  className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[12px] font-bold text-white"
                  aria-hidden="true"
                >
                  {initials}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="max-w-[10rem] truncate text-[13px] font-semibold text-ink">
                    {user?.nombre}
                  </span>
                  <span className="max-w-[10rem] truncate text-[11px] text-ink-muted">
                    {user?.email}
                  </span>
                </span>
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleLogout}
                disabled={isLoading}
              >
                <LogOut size={15} aria-hidden="true" />
                Cerrar sesión
              </Button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-md px-3 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface-soft hover:text-ink"
              >
                Iniciar sesión
              </Link>
              <Button variant="navy" size="sm" onClick={() => navigate("/registro")}>
                Crear cuenta
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border text-ink transition-colors hover:bg-surface-soft lg:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-surface lg:hidden"
        >
          <div className="shell space-y-4 py-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-soft px-3 py-3">
                <span
                  className="grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  {initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {user?.nombre}
                  </p>
                  <p className="truncate text-xs text-ink-muted">{user?.email}</p>
                </div>
              </div>
            ) : null}

            <nav className="flex flex-col" aria-label="Menú móvil">
              {isAuthenticated ? (
                <>
                  <MobileLink to="/explorar">Publicaciones</MobileLink>
                  <MobileLink to="/">Inicio</MobileLink>
                </>
              ) : (
                <>
                  <MobileLink to="/">Inicio</MobileLink>
                  <MobileSectionButton onClick={() => goToSection("que-es")}>
                    Qué es
                  </MobileSectionButton>
                  <MobileSectionButton onClick={() => goToSection("beneficios")}>
                    Beneficios
                  </MobileSectionButton>
                  <MobileSectionButton onClick={() => goToSection("como-funciona")}>
                    Cómo funciona
                  </MobileSectionButton>
                </>
              )}
            </nav>

            <div className="grid gap-2 border-t border-border pt-4">
              {isAuthenticated ? (
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={handleLogout}
                  disabled={isLoading}
                >
                  <LogOut size={16} aria-hidden="true" />
                  Cerrar sesión
                </Button>
              ) : (
                <>
                  <Button
                    variant="secondary"
                    className="w-full"
                    onClick={() => navigate("/login")}
                  >
                    Iniciar sesión
                  </Button>
                  <Button
                    variant="navy"
                    className="w-full"
                    onClick={() => navigate("/registro")}
                  >
                    Crear cuenta
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({
  to,
  active,
  children,
}: {
  to: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
        active
          ? "bg-accent-soft text-accent-ink"
          : "text-ink-muted hover:bg-surface-soft hover:text-ink"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="rounded-md px-3 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-surface-soft"
    >
      {children}
    </Link>
  );
}

function MobileSectionButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-md px-3 py-3 text-left text-[15px] font-semibold text-ink transition-colors hover:bg-surface-soft"
    >
      {children}
    </button>
  );
}
