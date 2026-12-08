import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function EmptyState({
  title,
  description,
  actionLabel,
  onClickAction,
  icon,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onClickAction?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <section className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border-strong bg-surface/60 px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
        {icon ?? <SearchX size={30} aria-hidden="true" />}
      </div>
      <h2 className="mt-5 text-xl font-bold text-ink">{title}</h2>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-muted">
        {description}
      </p>
      {actionLabel && onClickAction && (
        <Button onClick={onClickAction} variant="secondary" className="mt-6">
          {actionLabel}
        </Button>
      )}
    </section>
  );
}
