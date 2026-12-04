import { ArrowRight, FolderSearch } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCountUp } from "@/hooks/use-count-up";
import { cn } from "@/lib/utils";
import { statusTextClass } from "@/lib/status";
import type { EvidenceStat } from "@/types/gary";

function Stat({ stat }: { stat: EvidenceStat }) {
  const value = useCountUp(stat.count ?? 0);
  return (
    <div className="rounded-lg border border-border/70 bg-muted/20 px-3.5 py-3">
      <p className={cn("font-display text-2xl leading-none font-bold", statusTextClass[stat.kind])}>
        {stat.count === null ? "—" : value}
      </p>
      <p className="mt-1.5 text-xs leading-snug text-muted-foreground">{stat.label}</p>
    </div>
  );
}

export function EvidencePanel({ stats }: { stats: EvidenceStat[] }) {
  return (
    <section aria-label="Evidence status" className="panel panel-hover flex flex-col p-5">
      <div className="flex items-center gap-2">
        <FolderSearch className="h-4 w-4 text-domain-ai" aria-hidden />
        <h2 className="label-eyebrow text-foreground/80">Evidence Status</h2>
      </div>
      <div className="mt-4 grid flex-1 grid-cols-2 gap-2">
        {stats.map((stat) => (
          <Stat key={stat.id} stat={stat} />
        ))}
      </div>
      <Button variant="secondary" className="mt-4 w-full">
        Open Documents
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Button>
    </section>
  );
}
