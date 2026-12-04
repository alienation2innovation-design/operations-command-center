import { cn } from "@/lib/utils";
import { statusTextClass } from "@/lib/status";
import type { SystemHealthEntry } from "@/types/gary";

export function SystemHealthItem({ entry }: { entry: SystemHealthEntry }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/60 py-2.5 last:border-0">
      <span className="min-w-0 truncate text-sm text-muted-foreground">{entry.label}</span>
      <span
        className={cn(
          "inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-wide uppercase",
          statusTextClass[entry.status],
        )}
      >
        <span className="status-dot" aria-hidden />
        {entry.value}
      </span>
    </div>
  );
}
