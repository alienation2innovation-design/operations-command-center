import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  icon?: LucideIcon;
  count?: number | string;
  countLabel?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  accent?: "violet" | "teal" | "neutral";
}

const accentClass = {
  violet: "text-primary-glow",
  teal: "text-teal",
  neutral: "text-muted-foreground",
};

export function MetricCard({
  title,
  icon: Icon,
  count,
  countLabel,
  children,
  footer,
  className,
  accent = "neutral",
}: MetricCardProps) {
  return (
    <section className={cn("panel panel-hover flex flex-col p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {Icon ? (
            <Icon className={cn("h-4 w-4 shrink-0", accentClass[accent])} aria-hidden />
          ) : null}
          <h2 className="label-eyebrow text-foreground/80">{title}</h2>
        </div>
        {count !== undefined ? (
          <span className="shrink-0 text-right">
            <span className="font-display text-2xl leading-none font-bold">{count}</span>
            {countLabel ? (
              <span className="ml-1 text-xs text-muted-foreground">{countLabel}</span>
            ) : null}
          </span>
        ) : null}
      </div>
      <div className="mt-4 flex-1">{children}</div>
      {footer ? <div className="mt-5">{footer}</div> : null}
    </section>
  );
}
