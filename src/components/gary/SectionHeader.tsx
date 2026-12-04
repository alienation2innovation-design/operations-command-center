import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  icon?: LucideIcon;
  hint?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({ title, icon: Icon, hint, action, className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 sm:flex sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {Icon ? <Icon className="h-4 w-4 shrink-0 text-primary-glow" aria-hidden /> : null}
        <h2 className="label-eyebrow truncate text-foreground/80">{title}</h2>
        {hint ? <span className="hidden text-xs text-muted-foreground sm:inline">{hint}</span> : null}
      </div>
      {action}
    </div>
  );
}
