import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";

/** Visual connector: MISSION → ACTION → COMPLETION. */
export function FlowConnector({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 py-1" aria-hidden>
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-primary/35 bg-primary/12 text-primary-glow">
        <ArrowDown className="h-3.5 w-3.5" />
      </span>
      <span className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </span>
      <span
        className="h-px flex-1"
        style={{ background: "var(--gradient-accent-line)", opacity: 0.5 }}
      />
    </div>
  );
}

export function MissionFlow({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-2">{children}</div>;
}
