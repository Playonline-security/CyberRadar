import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

type NotificationProps = {
  message: string;
  type?: "success" | "error" | "info";
  duration?: number;
  onClose?: () => void;
};

const CONFIG = {
  success: {
    className: "border-severity-low-border bg-severity-low-subtle text-severity-low",
    Icon: CheckCircle2,
  },
  error: {
    className:
      "border-severity-critical-border bg-severity-critical-subtle text-severity-critical",
    Icon: AlertCircle,
  },
  info: {
    className: "border-severity-medium-border bg-severity-medium-subtle text-severity-medium",
    Icon: Info,
  },
} as const;

export function Notification({
  message,
  type = "success",
  duration = 5000,
  onClose,
}: NotificationProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    if (duration > 0) {
      const timer = setTimeout(() => setVisible(false), duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration]);

  if (!visible || !message) return null;

  const { className, Icon } = CONFIG[type];

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
      className={`mb-5 flex items-start gap-3 rounded-md border px-4 py-3 text-sm font-medium shadow-sm ${className}`}
    >
      <Icon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p className="flex-1 leading-snug">{message}</p>
      <button
        type="button"
        onClick={() => {
          setVisible(false);
          onClose?.();
        }}
        aria-label="Cerrar notificación"
        className="-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-current/10"
      >
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
