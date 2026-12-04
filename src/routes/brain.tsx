import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Activity,
  BrainCircuit,
  CircleSlash,
  GitBranch,
  Landmark,
  Search,
  Sparkles,
  Target,
} from "lucide-react";

import { api } from "@/api";
import { EmptyState } from "@/components/gary/EmptyState";
import { PageHeader } from "@/components/gary/PageHeader";
import { SectionHeader } from "@/components/gary/SectionHeader";
import { StatTile } from "@/components/gary/StatTile";
import { StatusBadge } from "@/components/gary/StatusBadge";
import {
  formatDate,
  statusForConfidence,
  statusForSeverity,
  titleCase,
} from "@/lib/kernel-view";
import { cn } from "@/lib/utils";
import type {
  BrainHealth,
  BrainOverview,
  ConstraintRow,
  DecisionRow,
  DependencyRow,
  EntityRow,
  EventRow,
  FactRow,
  GoalRow,
} from "@/types/gary";

export const Route = createFileRoute("/brain")({
  loader: async () => ({
    overview: await api.brainOverview(),
    health: await api.brainHealth(),
    facts: await api.facts(),
    entities: await api.entities(),
    goals: await api.goals(),
    events: await api.events(),
    decisions: await api.decisions(),
    dependencies: await api.dependencies(),
    constraints: await api.constraints(),
  }),
  head: () => ({
    meta: [
      { title: "Personal Brain — Operations Command Center" },
      {
        name: "description",
        content:
          "Entities, facts, goals, decisions, dependencies and constraints held in the Operations Command Center personal brain.",
      },
      { property: "og:title", content: "Personal Brain — Operations Command Center" },
      {
        property: "og:description",
        content: "Knowledge coverage, authority distribution and material unknowns.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BrainPage,
});

type Tab = "facts" | "entities" | "goals" | "events" | "decisions" | "dependencies" | "constraints";

const tabs: { id: Tab; label: string }[] = [
  { id: "facts", label: "Facts" },
  { id: "entities", label: "Entities" },
  { id: "goals", label: "Goals" },
  { id: "events", label: "Events" },
  { id: "decisions", label: "Decisions" },
  { id: "dependencies", label: "Dependencies" },
  { id: "constraints", label: "Constraints" },
];

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-muted/25 p-4 transition-colors hover:border-border-strong">
      {children}
    </div>
  );
}

function BrainPage() {
  const data = Route.useLoaderData() as {
    overview: BrainOverview;
    health: BrainHealth;
    facts: FactRow[];
    entities: EntityRow[];
    goals: GoalRow[];
    events: EventRow[];
    decisions: DecisionRow[];
    dependencies: DependencyRow[];
    constraints: ConstraintRow[];
  };

  const [tab, setTab] = useState<Tab>("facts");
  const [query, setQuery] = useState("");
  const counts = data.overview.counts;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (value: string) => q.length === 0 || value.toLowerCase().includes(q);
    return {
      facts: data.facts.filter((f) => match(`${f.predicate} ${f.value} ${f.entity_name}`)),
      entities: data.entities.filter((e) => match(`${e.name} ${e.type} ${e.domain}`)),
      goals: data.goals.filter((g) => match(`${g.title} ${g.domain}`)),
      events: data.events.filter((e) => match(`${e.title} ${e.type}`)),
      decisions: data.decisions.filter((d) => match(`${d.title} ${d.rationale}`)),
      dependencies: data.dependencies.filter((d) => match(`${d.relation} ${d.rationale}`)),
      constraints: data.constraints.filter((c) => match(`${c.title} ${c.detail}`)),
    };
  }, [data, query]);

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5">
      <PageHeader
        title="Personal Brain"
        subtitle="Everything Operations Command Center knows, where it came from, and how much of it is verified."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatTile label="Entities" value={counts.entities} icon={Landmark} tone="violet" />
        <StatTile label="Current facts" value={counts.facts_current} icon={Sparkles} tone="teal" />
        <StatTile label="Goals" value={counts.goals} icon={Target} />
        <StatTile label="Dependencies" value={counts.dependencies} icon={GitBranch} />
        <StatTile
          label="Superseded facts"
          value={counts.facts_superseded}
          tone={counts.facts_superseded > 0 ? "warning" : "healthy"}
        />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="panel p-5">
          <SectionHeader title="Coverage by domain" icon={BrainCircuit} />
          <div className="mt-4 flex flex-col gap-2">
            {data.health.coverage.map((row) => (
              <div
                key={row.domain}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border bg-muted/25 px-3 py-2"
              >
                <span className="truncate text-sm font-medium">{titleCase(row.domain)}</span>
                <span className="flex flex-wrap justify-end gap-2 text-xs text-muted-foreground">
                  <span>{row.entities} entities</span>
                  <span>{row.facts} facts</span>
                  {row.evidence_gaps > 0 ? (
                    <span className="text-warning">{row.evidence_gaps} gaps</span>
                  ) : null}
                  {row.unknown_material > 0 ? (
                    <span className="text-unknown">{row.unknown_material} unknown</span>
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel-active p-5">
          <SectionHeader title="Material unknowns" icon={CircleSlash} hint="Knowledge Operations Command Center needs" />
          <div className="mt-4 flex flex-col gap-2">
            {data.health.unknown_material.length === 0 ? (
              <EmptyState icon={CircleSlash} title="No material unknowns" />
            ) : (
              data.health.unknown_material.map((item) => (
                <Row key={`${item.domain}-${item.predicate}`}>
                  <p className="text-sm font-medium">{titleCase(item.predicate)}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.why_it_matters}</p>
                  <span className="mt-2 inline-block rounded-full border border-border bg-muted/30 px-2.5 py-1 text-xs text-muted-foreground">
                    {titleCase(item.domain)}
                  </span>
                </Row>
              ))
            )}
          </div>
        </section>
      </div>

      <section className="panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  tab === item.id
                    ? "border-primary/50 bg-primary/15 text-primary-glow"
                    : "border-border bg-muted/25 text-muted-foreground hover:border-border-strong",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="relative flex min-w-[220px] items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-muted-foreground" aria-hidden />
            <span className="sr-only">Search the personal brain</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search knowledge…"
              className="w-full rounded-lg border border-border-strong bg-muted/30 py-2 pr-3 pl-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60"
            />
          </label>
        </div>

        <div className="mt-4 grid gap-3 xl:grid-cols-2">
          {tab === "facts" &&
            filtered.facts.map((fact) => (
              <Row key={fact.id}>
                <p className="text-sm font-semibold">
                  {fact.entity_name} · {titleCase(fact.predicate)}
                </p>
                <p className="mt-1 text-sm text-foreground/85">
                  {fact.value}
                  {fact.unit ? ` ${fact.unit}` : ""}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StatusBadge
                    status={statusForConfidence(fact.confidence)}
                    label={`${titleCase(fact.confidence)} confidence`}
                  />
                  <span className="rounded-full border border-border bg-muted/30 px-2.5 py-1 text-xs text-muted-foreground">
                    {titleCase(fact.authority)}
                  </span>
                  <span className="rounded-full border border-border bg-muted/30 px-2.5 py-1 text-xs text-muted-foreground">
                    {titleCase(fact.state)}
                  </span>
                </div>
              </Row>
            ))}

          {tab === "entities" &&
            filtered.entities.map((entity) => (
              <Row key={entity.id}>
                <p className="text-sm font-semibold">{entity.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {titleCase(entity.type)} · {titleCase(entity.domain)} · {entity.fact_count} facts
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StatusBadge
                    status={statusForConfidence(entity.confidence)}
                    label={titleCase(entity.status)}
                  />
                  {entity.aliases.map((alias, aliasIndex) => (
                    <span
                      key={`${alias}-${aliasIndex}`}
                      className="rounded-full border border-teal/35 bg-teal/10 px-2.5 py-1 text-xs text-teal"
                    >
                      {alias}
                    </span>
                  ))}
                </div>
              </Row>
            ))}

          {tab === "goals" &&
            filtered.goals.map((goal) => (
              <Row key={goal.id}>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold">{goal.title}</p>
                  <StatusBadge
                    status={goal.blocked ? "blocked" : "active"}
                    label={goal.blocked ? "Blocked" : titleCase(goal.status)}
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{goal.success_condition}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Mission step {goal.mission_step} · {titleCase(goal.domain)}
                </p>
              </Row>
            ))}

          {tab === "events" &&
            filtered.events.map((event) => (
              <Row key={event.id}>
                <p className="text-sm font-semibold">{event.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatDate(event.occurred_on)} · {titleCase(event.type)} ·{" "}
                  {titleCase(event.domain)}
                </p>
                <p className="mt-2 text-sm text-foreground/85">{event.what_changed}</p>
              </Row>
            ))}

          {tab === "decisions" &&
            filtered.decisions.map((decision) => (
              <Row key={decision.id}>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold">{decision.title}</p>
                  <StatusBadge status="active" label={titleCase(decision.state)} />
                </div>
                <p className="mt-2 text-sm text-foreground/85">{decision.rationale}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {formatDate(decision.decided_on)} · {titleCase(decision.decided_by)}
                </p>
              </Row>
            ))}

          {tab === "dependencies" &&
            filtered.dependencies.map((dep) => (
              <Row key={dep.id}>
                <p className="text-sm font-semibold">
                  {titleCase(dep.from_type)} #{dep.from_id} {titleCase(dep.relation)}{" "}
                  {titleCase(dep.to_type)} #{dep.to_id}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">{dep.rationale}</p>
                <StatusBadge
                  className="mt-2"
                  status={dep.satisfied ? "healthy" : "blocked"}
                  label={dep.satisfied ? "Satisfied" : "Outstanding"}
                />
              </Row>
            ))}

          {tab === "constraints" &&
            filtered.constraints.map((constraint) => (
              <Row key={constraint.id}>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold">{constraint.title}</p>
                  <StatusBadge
                    status={statusForSeverity(constraint.severity)}
                    label={titleCase(constraint.severity)}
                  />
                </div>
                <p className="mt-2 text-sm text-foreground/85">{constraint.detail}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {titleCase(constraint.constraint_type)} · {titleCase(constraint.domain)}
                </p>
              </Row>
            ))}
        </div>

        {Object.values(filtered).every((list) => list.length === 0) ? (
          <EmptyState
            className="mt-4"
            icon={Activity}
            title="Nothing matches that search"
            tone="unknown"
          />
        ) : null}
      </section>
    </div>
  );
}
