import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  tone?: "neutral" | "unknown" | "blocked";
  className?: string;
}

const toneClass = {
  neutral: "text-muted-foreground border-border",
  unknown: "text-unknown border-border-strong",
  blocked: "text-blocked border-blocked/35",
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  tone = "neutral",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-2 rounded-lg border border-dashed bg-muted/25 px-4 py-5",
        toneClass[tone],
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 text-sm font-medium">
        <Icon className="h-4 w-4 shrink-0" aria-hidden />
        {title}
      </span>
      {description ? (
        <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
