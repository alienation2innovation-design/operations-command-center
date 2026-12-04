import {
  BrainCircuit,
  Bot,
  FileText,
  ShieldCheck,
  ShieldHalf,
  Inbox,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { statusTextClass } from "@/lib/status";
import type { PulseItem } from "@/types/gary";

const icons: Record<PulseItem["icon"], LucideIcon> = {
  life: ShieldHalf,
  brain: BrainCircuit,
  claude: Bot,
  audit: ShieldCheck,
  documents: FileText,
  approvals: Inbox,
};

export function SystemPulse({ items }: { items: PulseItem[] }) {
  return (
    <section
      aria-label="System pulse"
      className="panel hairline-top grid grid-cols-2 gap-px overflow-hidden bg-border/40 sm:grid-cols-3 xl:grid-cols-6"
    >
      {items.map((item, index) => {
        const Icon = icons[item.icon];
        return (
          <div
            key={item.id}
            className="flex items-center gap-2.5 bg-surface/70 px-3.5 py-3 transition-colors hover:bg-surface-raised/70"
          >
            <Icon className={cn("h-4 w-4 shrink-0", statusTextClass[item.status])} aria-hidden />
            <div className="min-w-0">
              <p className="label-eyebrow text-[0.62rem] leading-none">{item.label}</p>
              <p
                className={cn(
                  "mt-1 flex items-center gap-1.5 truncate text-xs font-semibold tracking-wide uppercase",
                  statusTextClass[item.status],
                )}
              >
                <span
                  className="status-dot status-blip h-1.5 w-1.5"
                  style={{ animationDelay: `${index * 0.6}s` }}
                  aria-hidden
                />
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
