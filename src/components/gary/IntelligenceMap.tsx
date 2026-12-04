import { cn } from "@/lib/utils";
import { statusTextClass } from "@/lib/status";
import type { GraphEdge, GraphNode } from "@/types/gary";

const domainStroke: Record<GraphNode["domain"], string> = {
  legal: "var(--domain-legal)",
  medical: "var(--domain-medical)",
  finance: "var(--domain-finance)",
  life: "var(--blocked)",
};

interface IntelligenceMapProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export function IntelligenceMap({ nodes, edges }: IntelligenceMapProps) {
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="relative overflow-hidden rounded-xl border border-border/70 bg-muted/15">
      <div className="grid-texture absolute inset-0 opacity-40" aria-hidden />
      <div className="relative aspect-[16/9] w-full min-h-[190px]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {edges.map((edge) => {
            const a = byId.get(edge.from);
            const b = byId.get(edge.to);
            if (!a || !b) return null;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="color-mix(in oklab, var(--border-strong) 90%, transparent)"
                  strokeWidth="0.4"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  className="flow-dash"
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={domainStroke[a.domain]}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.8"
                />
              </g>
            );
          })}
        </svg>

        {nodes.map((node) => (
          <span
            key={node.id}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border bg-background/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase backdrop-blur-sm",
              statusTextClass[node.status],
              "border-current/40",
            )}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            {node.label}
          </span>
        ))}
      </div>
      <p className="relative border-t border-border/60 px-3 py-2 text-[11px] text-muted-foreground">
        Relationship map — arrows show what blocks what.
      </p>
    </div>
  );
}
