import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, Mail, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Input from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Notification } from "@/components/ui/Notification";
import { AuthShell } from "@/components/auth/AuthShell";

const DEMO_EMAIL = "demo@cyberradar.edu.co";
const DEMO_PASSWORD = "Demo1234";

export default function Login() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notify, setNotify] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validate = (): boolean => {
    const next = { email: "", password: "" };
    let valid = true;
    if (!form.email.trim()) {
      next.email = "El correo electrónico es obligatorio.";
      valid = false;
    } else if (!isValidEmail(form.email)) {
      next.email = "Ingresa un correo electrónico válido.";
      valid = false;
    }
    if (!form.password) {
      next.password = "La contraseña es obligatoria.";
      valid = false;
    }
    setErrors(next);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!validate()) return;
    setNotify(null);
    const ok = await login(form.email.trim(), form.password);
    if (ok) {
      navigate("/explorar", { replace: true });
    } else {
      setNotify({
        message:
          "Correo o contraseña incorrectos. Puedes usar la cuenta de demostración.",
        type: "error",
      });
    }
  };

  const handleDemoLogin = async () => {
    setSubmitted(false);
    setErrors({ email: "", password: "" });
    setNotify(null);
    const ok = await login(DEMO_EMAIL, DEMO_PASSWORD);
    if (ok) {
      navigate("/explorar", { replace: true });
    } else {
      setNotify({
        message:
          "No fue posible iniciar sesión con la cuenta de demostración.",
        type: "error",
      });
    }
  };

  return (
    <AuthShell
      eyebrow="Inicio de sesión"
      title="Accede a tu cuenta"
      description="Entra al portal para consultar las publicaciones y sus recomendaciones. Esta es una simulación académica."
      footer={
        <p className="text-center text-sm text-ink-muted">
          ¿No tienes cuenta?{" "}
          <Link
            to="/registro"
            className="font-semibold text-accent-strong transition-colors hover:text-accent-ink"
          >
            Crear una cuenta
          </Link>
        </p>
      }
    >
      {notify && (
        <Notification
          message={notify.message}
          type={notify.type}
          duration={notify.type === "error" ? 0 : 5000}
          onClose={() => setNotify(null)}
        />
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Button
          type="button"
          variant="navy"
          size="sm"
          onClick={handleDemoLogin}
          disabled={isLoading}
        >
          {isLoading ? "Iniciando sesión…" : "Ingresar con cuenta demo"}
        </Button>

        <Input
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          error={submitted ? errors.email || undefined : undefined}
          icon={<Mail size={18} />}
          placeholder="nombre@empresa.co"
        />

        <div>
          <Input
            label="Contraseña"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={submitted ? errors.password || undefined : undefined}
            icon={<Lock size={18} />}
            placeholder="Tu contraseña"
          />
          <div className="mt-1.5 flex justify-end">
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="rounded text-xs font-semibold text-accent-strong transition-colors hover:text-accent-ink"
            >
              {showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? "Iniciando sesión…" : "Iniciar sesión"}
        </Button>
      </form>

      <div className="mt-6 rounded-lg border border-border bg-surface p-4">
        <div className="flex items-center gap-2 text-ink">
          <AlertCircle size={15} className="text-accent-strong" aria-hidden="true" />
          <p className="text-[13px] font-semibold">Cuenta de demostración</p>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
          Correo: <span className="font-mono text-ink">{DEMO_EMAIL}</span>
          <br />
          Contraseña: <span className="font-mono text-ink">{DEMO_PASSWORD}</span>
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({ email: DEMO_EMAIL, password: DEMO_PASSWORD });
            setErrors({ email: "", password: "" });
            setSubmitted(false);
            setNotify(null);
          }}
          className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent/15"
        >
          Usar cuenta de demostración
        </button>
      </div>
    </AuthShell>
  );
}
