import { AlarmClock, Ban, Compass, FileSearch, Sparkles, Sunrise } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { defaultQuickActions } from "@/lib/assistant/adapter";
import { cn } from "@/lib/utils";
import type { QuickAction } from "@/types/assistant";

const icons: Record<string, LucideIcon> = {
  compass: Compass,
  ban: Ban,
  sunrise: Sunrise,
  fileSearch: FileSearch,
  alarm: AlarmClock,
};

export function QuickActionRow({
  onSelect,
  actions = defaultQuickActions,
  className,
}: {
  onSelect: (prompt: string) => void;
  actions?: QuickAction[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {actions.map((action) => {
        const Icon = icons[action.icon ?? ""] ?? Sparkles;
        return (
          <button
            key={action.id}
            type="button"
            onClick={() => onSelect(action.prompt)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/25 px-3.5 py-2 text-xs font-medium tracking-wide uppercase text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary-glow"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden />
            {action.label}
          </button>
        );
      })}
    </div>
  );
}
