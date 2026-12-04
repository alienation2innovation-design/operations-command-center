import { CornerDownRight, Ban, Link2 } from "lucide-react";

import type { Dependency } from "@/types/gary";

export function DependencyList({ dependencies }: { dependencies: Dependency[] }) {
  return (
    <ul className="space-y-4">
      {dependencies.map((dep) => {
        const blocked = dep.relation === "blocked-by";
        const Icon = blocked ? Ban : Link2;
        return (
          <li key={dep.id} className="rounded-lg border border-border bg-muted/25 p-4">
            <div className="flex min-w-0 items-center gap-2">
              <Icon
                className={blocked ? "h-4 w-4 shrink-0 text-blocked" : "h-4 w-4 shrink-0 text-warning"}
                aria-hidden
              />
              <h3 className="truncate text-sm font-semibold">{dep.goal}</h3>
              <span className="ml-auto shrink-0 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                {blocked ? "Blocked by" : "Requires"}
              </span>
            </div>
            <ul className="mt-3 space-y-1.5 pl-1">
              {dep.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-foreground/85">
                  <CornerDownRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="min-w-0 truncate">{item}</span>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
