/**
 * Presentation mapping: kernel `get_today` payload → Command Center view models.
 * No data lives here — every value is derived from the api.today() response.
 */

import type {
  Activity,
  AiActivity,
  AiContext,
  AiQueueItem,
  Deadline,
  Dependency,
  EvidenceStat,
  ExecutionState,
  GraphEdge,
  GraphNode,
  KnowledgeWarningItem,
  Matter,
  Priority,
  PulseItem,
  StatusKind,
  SystemEvent,
  SystemHealthEntry,
  Task,
  TaskSummary,
  TaskRow,
  TodayResponse,
} from "@/types/gary";

const titleCase = (v: string) =>
  v
    .toLowerCase()
    .split(/[_\s]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const owner = (row: TaskRow): "gary" | "claude" => (row.owner === "CLAUDE" ? "claude" : "gary");

const missionTier = (rank: number) => Math.max(1, Math.floor(rank / 100));

export function toPriority(today: TodayResponse): Priority {
  const blocked = today.decision_inputs.dependency_blocked;
  const status: StatusKind = blocked ? "blocked" : today.counts.deadlines > 0 ? "urgent" : "active";
  return {
    id: String(today.decision_inputs.task_id),
    domain: titleCase(today.current_priority.domain),
    headline: today.current_priority.label,
    tier: missionTier(today.current_priority.rank),
    status,
    statusLabel: blocked ? "Blocked" : titleCase(today.decision_inputs.status),
    reasoning: today.why_this_is_first,
  };
}

export function toOneTask(today: TodayResponse): Task {
  const t = today.one_task;
  return {
    id: String(t?.id ?? 0),
    title: t?.title ?? "No task selected",
    nextAction: t?.next_action ?? "Awaiting kernel instruction",
    owner: t ? owner(t) : "gary",
    doneWhen: today.done_when ?? t?.done_when ?? "Completion evidence not defined",
  };
}

export function toTaskSummaries(rows: TaskRow[]): TaskSummary[] {
  return rows.map((r) => ({ id: String(r.id), title: r.title, owner: owner(r) }));
}

export function toAiQueue(rows: TaskRow[]): AiQueueItem[] {
  return rows.map((r) => ({
    id: String(r.id),
    title: r.title,
    owner: owner(r),
    queueState: r.blocked_reason ? "blocked" : r.status === "IN_PROGRESS" ? "ready" : "queued",
  }));
}

export function toMatters(today: TodayResponse): Matter[] {
  const byKey = new Map(today.open_obligations.map((o) => [o.matter_key, o]));
  const byTitle = new Map(today.open_obligations.map((o) => [o.matter_title, o]));
  return today.matters.map((m, i) => {
    const ob = byKey.get(m.key) ?? byTitle.get(m.title) ?? today.open_obligations[i];
    const missing = ob?.missing ?? 0;
    const blocking = ob?.blocking ?? 0;
    return {
      id: String(m.id),
      name: m.title,
      status: titleCase(m.status),
      statusKind: (blocking ? "blocked" : missing ? "warning" : "healthy") as StatusKind,
      caseNumber: m.case_number,
      caseNumberConfidence: m.case_number_confidence,
      evidence: { total: null, held: null, missing, blocking },
    };
  });
}

export function toDeadlines(today: TodayResponse): Deadline[] {
  return today.deadlines.map((d, i) => ({
    id: String(d.id ?? i),
    title: String(d.title ?? "Untitled deadline"),
    due: (d.due_date as string | null) ?? null,
    verified: Boolean(d["verified"]),
  }));
}

export function toDependencies(today: TodayResponse): Dependency[] {
  const groups = new Map<number, Dependency>();
  for (const b of today.graph_blockers) {
    const key = b.goal_id;
    const relation = b.relation === "REQUIRES" ? "requires" : "blocked-by";
    const existing = groups.get(key);
    if (existing) {
      if (!existing.items.includes(b.blocked_by)) existing.items.push(b.blocked_by);
    } else {
      groups.set(key, {
        id: String(key),
        goal: b.goal,
        relation,
        items: [b.blocked_by],
      });
    }
  }
  return [...groups.values()];
}

const domainClass = (domain: string): GraphNode["domain"] => {
  const d = domain.toUpperCase();
  if (d.includes("MEDICAL") || d.includes("DISABILITY")) return "medical";
  if (d.includes("FINANCE")) return "finance";
  if (d.includes("LEGAL")) return "legal";
  return "life";
};

export function toGraph(today: TodayResponse): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes = new Map<string, GraphNode>();
  const edges: GraphEdge[] = [];

  const place = (index: number, total: number) => {
    const angle = (index / Math.max(1, total)) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(angle) * 34, y: 50 + Math.sin(angle) * 34 };
  };

  const blockers = today.graph_blockers.slice(0, 8);
  blockers.forEach((b, i) => {
    const goalId = `goal-${b.goal_id}`;
    const blockerId = `blk-${b.blocked_by_id}`;
    if (!nodes.has(goalId)) {
      nodes.set(goalId, {
        id: goalId,
        label: b.goal,
        domain: domainClass(today.current_priority.domain),
        status: "blocked",
        ...place(i, blockers.length),
      });
    }
    if (!nodes.has(blockerId)) {
      nodes.set(blockerId, {
        id: blockerId,
        label: b.blocked_by,
        domain: domainClass(b.blocked_by_type),
        status: "urgent",
        ...place(i + 0.5, blockers.length),
      });
    }
    if (!edges.some((e) => e.from === blockerId && e.to === goalId)) {
      edges.push({
        from: blockerId,
        to: goalId,
        kind: b.relation === "REQUIRES" ? "requires" : "blocks",
      });
    }
  });

  return { nodes: [...nodes.values()], edges };
}

export function toEvidenceStats(today: TodayResponse): EvidenceStat[] {
  const matters = toMatters(today);
  const missing = matters.reduce((n, m) => n + m.evidence.missing, 0);
  const blocking = matters.reduce((n, m) => n + m.evidence.blocking, 0);
  const held = matters.every((m) => m.evidence.held !== null)
    ? matters.reduce((n, m) => n + (m.evidence.held ?? 0), 0)
    : null;
  return [
    { id: "matters", count: matters.length, label: "Matters tracked", kind: "active" },
    {
      id: "missing",
      count: missing,
      label: "Evidence missing",
      kind: missing ? "warning" : "healthy",
    },
    {
      id: "blocking",
      count: blocking,
      label: "Evidence blocking",
      kind: blocking ? "urgent" : "healthy",
    },
    { id: "held", count: held, label: "Evidence held", kind: held ? "healthy" : "unknown" },
  ];
}

export function toKnowledgeWarnings(today: TodayResponse): KnowledgeWarningItem[] {
  return today.knowledge_warnings.map((w, i) => ({
    id: `${w.kind}-${i}`,
    count: w.count,
    label: w.text,
    kind: w.kind === "CONFLICT" ? "urgent" : w.kind === "UNKNOWN_MATERIAL" ? "unknown" : "warning",
  }));
}

export function toKnowledgeState(today: TodayResponse) {
  const total = today.knowledge_warnings.reduce((n, w) => n + w.count, 0);
  return {
    state: total === 0 ? "Verified" : "Incomplete",
    reason:
      total === 0
        ? "No material gaps reported by the kernel"
        : `${total} material knowledge gap${total === 1 ? "" : "s"} open`,
  };
}

export function toExecutionState(today: TodayResponse): ExecutionState {
  return {
    now: today.one_task?.next_action ?? today.current_priority.label,
    next: today.gary_required[1]?.title ?? today.claude_can_handle[0]?.title ?? "Queue clear",
    waiting:
      today.blocked[0]?.title ??
      today.open_obligations[0]?.matter_title ??
      (today.counts.approvals ? "Pending approvals" : "Nothing waiting"),
  };
}

export function toPulse(today: TodayResponse): PulseItem[] {
  const gaps = today.knowledge_warnings.reduce((n, w) => n + w.count, 0);
  return [
    {
      id: "life",
      label: "Demo mode",
      value: today.mission_interrupt ? "Simulated interrupt" : "Offline",
      status: today.mission_interrupt ? "urgent" : "healthy",
      icon: "life",
    },
    {
      id: "brain",
      label: "Brain",
      value: gaps ? `${gaps} gaps` : "Clean",
      status: gaps ? "warning" : "healthy",
      icon: "brain",
    },
    {
      id: "claude",
      label: "Claude",
      value: today.counts.claude_can_handle ? `${today.counts.claude_can_handle} queued` : "Idle",
      status: today.counts.claude_can_handle ? "active" : "healthy",
      icon: "claude",
    },
    {
      id: "audit",
      label: "Clock / audit",
      value: today.clock.verdict,
      status: today.clock.reliable ? "healthy" : "warning",
      icon: "audit",
    },
    {
      id: "documents",
      label: "Documents",
      value: `${today.recent_changes.new_documents} new`,
      status: "active",
      icon: "documents",
    },
    {
      id: "approvals",
      label: "Approvals",
      value: today.counts.approvals ? `${today.counts.approvals} pending` : "Clear",
      status: today.counts.approvals ? "warning" : "healthy",
      icon: "approvals",
    },
  ];
}

export function toAiActivity(today: TodayResponse): AiActivity {
  const queued = today.counts.claude_can_handle;
  const workflow = today.active_workflows[0];
  return {
    state: workflow ? "running" : "idle",
    headline: workflow
      ? (workflow.workflow ?? "Workflow active")
      : "Idle",
    detail: queued
      ? `${queued} task${queued === 1 ? "" : "s"} Claude can act on without Gary`
      : "No tasks assigned to Claude",
  };
}

export function toAiContext(today: TodayResponse): AiContext {
  return {
    domain: titleCase(today.current_priority.domain),
    brainLoaded: today.clock.reliable,
    pendingTasks: today.counts.claude_can_handle,
  };
}

export function toSystemHealth(today: TodayResponse): SystemHealthEntry[] {
  const gaps = today.knowledge_warnings.reduce((n, w) => n + w.count, 0);
  return [
    {
      id: "clock",
      label: "Clock",
      value: `${today.clock.verdict} — ${today.clock.detail}`,
      status: today.clock.reliable ? "healthy" : "warning",
    },
    {
      id: "blocked",
      label: "Blocked tasks",
      value: String(today.counts.blocked),
      status: today.counts.blocked ? "blocked" : "healthy",
    },
    {
      id: "approvals",
      label: "Approvals waiting",
      value: String(today.counts.approvals + today.counts.yellow),
      status: today.counts.approvals ? "warning" : "healthy",
    },
    {
      id: "knowledge",
      label: "Material knowledge gaps",
      value: String(gaps),
      status: gaps ? "unknown" : "healthy",
    },
    {
      id: "sync",
      label: "Kernel snapshot",
      value: new Date(today.generated_at).toLocaleString("en-US", {
        timeZone: "UTC",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      status: "active",
    },
  ];
}

export function toEventStream(today: TodayResponse): SystemEvent[] {
  const time = new Date(today.generated_at).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });
  const c = today.recent_changes;
  const rows: { id: string; channel: SystemEvent["channel"]; label: string; count: number }[] = [
    { id: "facts", channel: "Brain", label: "new facts recorded", count: c.new_facts },
    { id: "entities", channel: "Brain", label: "new entities created", count: c.new_entities },
    { id: "events", channel: "Brain", label: "new events logged", count: c.new_events },
    { id: "documents", channel: "Documents", label: "documents ingested", count: c.new_documents },
    { id: "tasks", channel: "Workflow", label: "task changes applied", count: c.task_changes },
    {
      id: "workflows",
      channel: "Workflow",
      label: "workflow runs updated",
      count: c.workflow_changes,
    },
    {
      id: "superseded",
      channel: "Security",
      label: "facts superseded",
      count: c.superseded_facts,
    },
  ];
  return rows
    .filter((r) => r.count > 0)
    .map((r) => ({
      id: r.id,
      time,
      channel: r.channel,
      label: `${r.count} ${r.label}`,
    }));
}

export function toActivity(today: TodayResponse): Activity[] {
  return toEventStream(today).map((e) => ({
    id: e.id,
    label: e.label,
    icon: "event",
    timestamp: e.time,
  }));
}
