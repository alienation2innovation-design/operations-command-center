import { HelpCircle, AlertTriangle, FileWarning } from "lucide-react";

import { cn } from "@/lib/utils";
import type { KnowledgeWarningItem } from "@/types/gary";

const config = {
  unknown: { icon: HelpCircle, className: "text-unknown border-border-strong bg-muted/40" },
  warning: { icon: AlertTriangle, className: "text-warning border-warning/30 bg-warning/8" },
  urgent: { icon: FileWarning, className: "text-urgent border-urgent/30 bg-urgent/8" },
};

export function KnowledgeWarning({ item }: { item: KnowledgeWarningItem }) {
  const { icon: Icon, className } = config[item.kind];
  return (
    <div className={cn("flex items-center gap-3 rounded-lg border px-3 py-3", className)}>
      <Icon className="h-4 w-4 shrink-0" aria-hidden />
      <span className="font-display text-xl leading-none font-bold">{item.count}</span>
      <span className="min-w-0 text-sm leading-snug text-foreground/85">{item.label}</span>
    </div>
  );
}
