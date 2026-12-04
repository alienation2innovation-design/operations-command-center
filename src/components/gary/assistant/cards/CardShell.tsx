import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { CardAction } from "@/types/assistant";

export function CardShell({
  icon: Icon,
  eyebrow,
  title,
  badge,
  children,
  actions,
  onAction,
  tone = "standard",
  className,
}: {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  badge?: ReactNode;
  children?: ReactNode;
  actions?: CardAction[];
  onAction?: ((action: CardAction) => void) | undefined;
  tone?: "standard" | "elevated" | "critical";
  className?: string;
}) {
  return (
    <article
      className={cn(
        "rounded-xl border p-4",
        tone === "standard" && "border-border bg-muted/25",
        tone === "elevated" && "panel-active",
        tone === "critical" &&
          "border-warning/45 bg-warning/[0.06] shadow-[0_0_0_1px_color-mix(in_oklab,var(--warning)_25%,transparent)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="label-eyebrow inline-flex items-center gap-1.5 text-[0.58rem]">
            <Icon className="h-3.5 w-3.5 text-primary-glow" aria-hidden />
            {eyebrow}
          </p>
          <h4 className="mt-1.5 font-display text-base leading-snug font-semibold">{title}</h4>
        </div>
        {badge ? <div className="shrink-0">{badge}</div> : null}
      </div>
      {children ? <div className="mt-3">{children}</div> : null}
      {actions && actions.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={() => onAction?.(action)}
              className={cn(
                "inline-flex items-center rounded-md px-3 py-1.5 text-[11px] font-semibold tracking-wide uppercase transition-colors",
                action.intent === "primary" &&
                  "border border-primary/50 bg-primary/18 text-primary-glow hover:bg-primary/28",
                action.intent === "danger" &&
                  "border border-urgent/50 bg-urgent/15 text-urgent hover:bg-urgent/25",
                (!action.intent || action.intent === "secondary") &&
                  "border border-border-strong text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {action.label}
            </button>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function KeyValue({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex gap-3 text-xs">
      <span className="w-[112px] shrink-0 text-muted-foreground">{label}</span>
      <span className="min-w-0 text-foreground/90">{value}</span>
    </div>
  );
}

export function Recommendation({ text }: { text: string }) {
  return (
    <div className="mt-3 rounded-lg border border-teal/30 bg-teal/[0.07] px-3 py-2.5">
      <p className="label-eyebrow text-[0.55rem] text-teal">Recommended next action</p>
      <p className="mt-1 text-sm text-foreground/90">{text}</p>
    </div>
  );
}
