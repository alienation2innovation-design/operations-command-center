import { FileText, GitBranch, Lightbulb, Milestone, Boxes } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { Activity } from "@/types/gary";

const icons: Record<Activity["icon"], LucideIcon> = {
  fact: Lightbulb,
  entity: Boxes,
  event: Milestone,
  document: FileText,
  workflow: GitBranch,
};

export function ActivityItem({ activity }: { activity: Activity }) {
  const Icon = icons[activity.icon];
  return (
    <li className="flex items-center gap-3 border-b border-border/60 py-2.5 last:border-0">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-border bg-muted/50">
        <Icon className="h-3.5 w-3.5 text-teal" aria-hidden />
      </span>
      <span className="min-w-0 flex-1 truncate text-sm text-foreground/90">{activity.label}</span>
      <span className="shrink-0 text-xs text-muted-foreground">{activity.timestamp}</span>
    </li>
  );
}
