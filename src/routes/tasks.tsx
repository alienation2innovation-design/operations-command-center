import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ListChecks } from "lucide-react";

import { api } from "@/api";
import { EmptyState } from "@/components/gary/EmptyState";
import { PageHeader } from "@/components/gary/PageHeader";
import { StatTile } from "@/components/gary/StatTile";
import { TaskRowItem } from "@/components/gary/TaskRowItem";
import { ownerOf, statusForTask, titleCase } from "@/lib/kernel-view";
import { cn } from "@/lib/utils";
import type { TaskListResponse } from "@/types/gary";

export const Route = createFileRoute("/tasks")({
  loader: () => api.tasks("all"),
  head: () => ({
    meta: [
      { title: "Tasks — Operations Command Center" },
      {
        name: "description",
        content:
          "Every Operations Command Center task in one queue: owner, domain, next action, completion criteria and blockers.",
      },
      { property: "og:title", content: "Tasks — Operations Command Center" },
      {
        property: "og:description",
        content: "Filter the full task queue by owner, domain and execution state.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TasksPage,
});

type Filter = "all" | "gary" | "claude" | "blocked";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "gary", label: "Operator required" },
  { id: "claude", label: "Claude can handle" },
  { id: "blocked", label: "Blocked" },
];

function TasksPage() {
  const data: TaskListResponse = Route.useLoaderData();
  const [filter, setFilter] = useState<Filter>("all");
  const [domain, setDomain] = useState<string>("all");

  const domains = useMemo(
    () => Array.from(new Set(data.tasks.map((t) => t.domain).filter(Boolean))),
    [data.tasks],
  );

  const visible = data.tasks.filter((task) => {
    if (domain !== "all" && task.domain !== domain) return false;
    if (filter === "gary") return ownerOf(task) === "gary";
    if (filter === "claude") return ownerOf(task) === "claude";
    if (filter === "blocked") return statusForTask(task) === "blocked";
    return true;
  });

  const garyCount = data.tasks.filter((t) => ownerOf(t) === "gary").length;
  const claudeCount = data.tasks.filter((t) => ownerOf(t) === "claude").length;
  const blockedCount = data.tasks.filter((t) => statusForTask(t) === "blocked").length;

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5">
      <PageHeader
        title="Tasks"
        subtitle="The full execution queue across every domain, with owner and completion criteria."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Total tasks" value={data.count} icon={ListChecks} tone="violet" />
        <StatTile label="Operator required" value={garyCount} />
        <StatTile label="Claude can handle" value={claudeCount} tone="teal" />
        <StatTile
          label="Blocked"
          value={blockedCount}
          tone={blockedCount > 0 ? "urgent" : "healthy"}
        />
      </div>

      <div className="panel flex flex-col gap-3 p-4">
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                filter === item.id
                  ? "border-primary/50 bg-primary/15 text-primary-glow"
                  : "border-border bg-muted/25 text-muted-foreground hover:border-border-strong",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", ...domains].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setDomain(item)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs transition-colors",
                domain === item
                  ? "border-teal/50 bg-teal/15 text-teal"
                  : "border-border bg-muted/25 text-muted-foreground hover:border-border-strong",
              )}
            >
              {item === "all" ? "All domains" : titleCase(item)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 xl:grid-cols-2">
        {visible.length === 0 ? (
          <EmptyState
            icon={ListChecks}
            title="No tasks match this filter"
            description="Change owner or domain filters to widen the queue."
            tone="unknown"
          />
        ) : (
          visible.map((task) => <TaskRowItem key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}
