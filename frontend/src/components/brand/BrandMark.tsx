import { RadarLogo } from "@/components/RadarLogo";

export function BrandMark({
  variant = "light",
  size = 38,
  withTagline = true,
}: {
  variant?: "light" | "dark";
  size?: number;
  withTagline?: boolean;
}) {
  const isDark = variant === "dark";
  return (
    <span className="flex items-center gap-3">
      <span
        className={`grid shrink-0 place-items-center rounded-[11px] ${
          isDark ? "bg-accent text-white" : "bg-ink text-accent"
        }`}
        style={{ width: size, height: size }}
      >
        <RadarLogo size={size * 0.72} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[19px] font-bold tracking-[-0.02em] ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          CyberRadar
        </span>
        {withTagline && (
          <span
            className={`mt-1 hidden text-[11px] font-medium tracking-[0.01em] min-[380px]:block ${
              isDark ? "text-white/60" : "text-ink-muted"
            }`}
          >
            Información para una empresa más segura
          </span>
        )}
      </span>
    </span>
  );
}
