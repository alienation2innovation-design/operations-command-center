import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface StatTileProps {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: LucideIcon;
  tone?: "neutral" | "violet" | "teal" | "warning" | "urgent" | "healthy";
  className?: string;
}

const toneClass = {
  neutral: "text-foreground",
  violet: "text-primary-glow",
  teal: "text-teal",
  warning: "text-warning",
  urgent: "text-urgent",
  healthy: "text-healthy",
};

export function StatTile({
  label,
  value,
  hint,
  icon: Icon,
  tone = "neutral",
  className,
}: StatTileProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-muted/25 p-4 transition-colors hover:border-border-strong",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        {Icon ? <Icon className={cn("h-3.5 w-3.5 shrink-0", toneClass[tone])} aria-hidden /> : null}
        <span className="label-eyebrow text-muted-foreground">{label}</span>
      </div>
      <p className={cn("mt-2 font-display text-2xl leading-none font-bold", toneClass[tone])}>
        {value}
      </p>
      {hint ? <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
