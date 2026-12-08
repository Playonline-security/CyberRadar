export function RadarLogo({
  size = 32,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Símbolo de CyberRadar"
    >
      <path
        d="M20 20 L20 3 A17 17 0 0 1 35.6 12.2 Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.6" opacity="0.45" />
      <circle cx="20" cy="20" r="10.5" stroke="currentColor" strokeWidth="1.6" opacity="0.75" />
      <circle cx="20" cy="20" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M20 20 L33.5 9.2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="33.5" cy="9.2" r="2.2" fill="currentColor" />
    </svg>
  );
}
