import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Input from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Notification } from "@/components/ui/Notification";
import { AuthShell } from "@/components/auth/AuthShell";

export default function Register() {
  const navigate = useNavigate();
  const { register, isLoading } = useAuth();
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notify, setNotify] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validate = (): boolean => {
    const next = {
      nombre: "",
      email: "",
      password: "",
      confirmPassword: "",
    };
    let valid = true;
    if (!form.nombre.trim()) {
      next.nombre = "El nombre es obligatorio.";
      valid = false;
    } else if (form.nombre.trim().length < 2) {
      next.nombre = "El nombre debe tener al menos 2 caracteres.";
      valid = false;
    }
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
    } else if (form.password.length < 6) {
      next.password = "La contraseña debe tener al menos 6 caracteres.";
      valid = false;
    }
    if (!form.confirmPassword) {
      next.confirmPassword = "Confirma tu contraseña.";
      valid = false;
    } else if (form.confirmPassword !== form.password) {
      next.confirmPassword = "Las contraseñas no coinciden.";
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
    const ok = await register({
      nombre: form.nombre.trim(),
      email: form.email.trim(),
      password: form.password,
    });
    if (ok) {
      navigate("/explorar", { replace: true });
    } else {
      setNotify({
        message: "No se pudo completar el registro simulado. Intenta de nuevo.",
        type: "error",
      });
    }
  };

  return (
    <AuthShell
      eyebrow="Registro"
      title="Crea tu cuenta"
      description="Regístrate para consultar el radar de tu empresa. Es un registro simulado: no se guardan datos personales reales."
      footer={
        <p className="text-center text-sm text-ink-muted">
          ¿Ya tienes cuenta?{" "}
          <Link
            to="/login"
            className="font-semibold text-accent-strong transition-colors hover:text-accent-ink"
          >
            Iniciar sesión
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
        <Input
          label="Nombre completo"
          type="text"
          autoComplete="name"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          error={submitted ? errors.nombre || undefined : undefined}
          icon={<User size={18} />}
          placeholder="Nombre y apellido"
        />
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
        <Input
          label="Contraseña"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          error={submitted ? errors.password || undefined : undefined}
          helperText="Mínimo 6 caracteres."
          icon={<Lock size={18} />}
          placeholder="Crea una contraseña"
        />
        <Input
          label="Confirma tu contraseña"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
          error={submitted ? errors.confirmPassword || undefined : undefined}
          icon={<Lock size={18} />}
          placeholder="Repite la contraseña"
        />

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="rounded text-xs font-semibold text-accent-strong transition-colors hover:text-accent-ink"
          >
            {showPassword ? "Ocultar contraseñas" : "Mostrar contraseñas"}
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? "Creando cuenta…" : "Crear cuenta"}
        </Button>
      </form>

      <p className="mt-5 text-center text-[11px] leading-relaxed text-ink-muted">
        Registro simulado. No se almacenan contraseñas ni información personal
        real.
      </p>
    </AuthShell>
  );
}
