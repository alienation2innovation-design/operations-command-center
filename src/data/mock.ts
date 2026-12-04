import type {
  Activity, AiActivity, Deadline, Dependency, KnowledgeWarningItem, Matter,
  Priority, SystemHealthEntry, Task, TaskSummary, PulseItem, AiContext,
  AiQueueItem, EvidenceStat, ExecutionState, GraphNode, GraphEdge, SystemEvent,
} from "@/types/gary";

/**
 * Independently authored fictional Operations Command Center demo data.
 * No real person, client, case, document or system is represented.
 * Legacy owner keys remain solely for compatibility with the original UI types.
 */
export const currentPriority: Priority = {
  id: "demo-priority-supplier", domain: "Legal",
  headline: "Demo: complete supplier onboarding review", tier: 1,
  status: "active", statusLabel: "Demo review",
  reasoning: "The fictional supplier review unlocks the example project handoff.",
};

export const oneTask: Task = {
  id: "1001", title: "Demo: review supplier scope", owner: "gary",
  nextAction: "Compare the fictional scope with the demo checklist.",
  doneWhen: "Demo scope review is recorded.",
};

export const urgentDeadlines: Deadline[] = [];
export const garyRequired: TaskSummary[] = [
  { id: "1001", title: "Demo: review supplier scope", owner: "gary" },
  { id: "1003", title: "Demo: review launch budget", owner: "gary" },
];
export const claudeCanHandle: TaskSummary[] = [
  { id: "1002", title: "Demo: draft supplier checklist", owner: "claude" },
  { id: "1004", title: "Demo: prepare project handoff", owner: "claude" },
];
export const openMatters: Matter[] = [
  {
    id: "5001", name: "Demo supplier onboarding", status: "Demo review",
    statusKind: "warning", caseNumber: "DEMO-REVIEW-001",
    caseNumberConfidence: "ESTIMATE",
    evidence: { total: 1, held: 0, missing: 1, blocking: 1 },
  },
  {
    id: "5002", name: "Demo launch readiness", status: "Demo review",
    statusKind: "warning", caseNumber: "DEMO-REVIEW-002",
    caseNumberConfidence: "ESTIMATE",
    evidence: { total: 1, held: 0, missing: 1, blocking: 1 },
  },
];
export const dependencies: Dependency[] = [
  { id: "7001", goal: "Demo supplier ready", relation: "blocked-by", items: ["Demo: review supplier scope"] },
  { id: "7002", goal: "Demo launch ready", relation: "blocked-by", items: ["Demo: review launch budget"] },
];
export const knowledgeHealth: KnowledgeWarningItem[] = [
  { id: "demo-unknown", count: 2, label: "Missing fictional signoffs", kind: "unknown" },
  { id: "demo-facts", count: 4, label: "Synthetic example facts", kind: "warning" },
];
export const systemHealth: SystemHealthEntry[] = [
  { id: "demo-mode", label: "Mode", value: "Fictional demo", status: "active" },
  { id: "demo-brain", label: "Knowledge", value: "Synthetic", status: "active" },
  { id: "demo-db", label: "Database", value: "Not connected", status: "unknown" },
  { id: "demo-audit", label: "Audit", value: "Not checked", status: "unknown" },
  { id: "demo-assistant", label: "Assistant", value: "Simulated", status: "active" },
];
export const recentActivity: Activity[] = [
  { id: "demo-facts", label: "4 fictional facts added", icon: "fact", timestamp: "Demo timeline" },
  { id: "demo-entities", label: "2 fictional projects added", icon: "entity", timestamp: "Demo timeline" },
  { id: "demo-event", label: "Demo workspace initialized", icon: "event", timestamp: "Demo timeline" },
  { id: "demo-docs", label: "4 fictional documents indexed", icon: "document", timestamp: "Demo timeline" },
];
export const aiActivity: AiActivity = {
  state: "idle", headline: "Demo assistant is idle",
  detail: "Simulated responses only; no live AI service is connected.",
};
export const priorityScore = 120;
export const systemPulse: PulseItem[] = [
  { id: "demo-mode", label: "Mode", value: "Demo", status: "active", icon: "life" },
  { id: "demo-brain", label: "Knowledge", value: "Synthetic", status: "active", icon: "brain" },
  { id: "demo-ai", label: "Assistant", value: "Simulated", status: "active", icon: "claude" },
  { id: "demo-audit", label: "Audit", value: "Not checked", status: "unknown", icon: "audit" },
  { id: "demo-docs", label: "Documents", value: "4 demo records", status: "active", icon: "documents" },
  { id: "demo-approvals", label: "Approvals", value: "None connected", status: "unknown", icon: "approvals" },
];
export const aiContext: AiContext = { domain: "Legal", brainLoaded: true, pendingTasks: 2 };
export const claudeQueue: AiQueueItem[] = [
  { id: "1002", title: "Demo: draft supplier checklist", owner: "claude", queueState: "ready" },
  { id: "1004", title: "Demo: prepare project handoff", owner: "claude", queueState: "blocked" },
];
export const evidenceStats: EvidenceStat[] = [
  { id: "demo-docs", count: 4, label: "Fictional documents indexed", kind: "active" },
  { id: "demo-missing", count: 2, label: "Fictional signoffs missing", kind: "warning" },
  { id: "demo-held", count: 0, label: "Real source files included", kind: "unknown" },
  { id: "demo-review", count: 1, label: "Demo records needing review", kind: "warning" },
];
export const executionState: ExecutionState = {
  now: "Demo: review supplier scope", next: "Demo: review launch budget",
  waiting: "Fictional scope and budget signoffs",
};
export const knowledgeState = { state: "Demo", reason: "Independent fictional records only" } as const;
export const graphNodes: GraphNode[] = [
  { id: "demo-scope", label: "Demo scope", domain: "legal", x: 18, y: 18, status: "warning" },
  { id: "demo-budget", label: "Demo budget", domain: "finance", x: 82, y: 30, status: "warning" },
  { id: "demo-handoff", label: "Demo handoff", domain: "life", x: 50, y: 72, status: "blocked" },
];
export const graphEdges: GraphEdge[] = [
  { from: "demo-scope", to: "demo-handoff", kind: "blocks" },
  { from: "demo-budget", to: "demo-handoff", kind: "blocks" },
];
export const systemEvents: SystemEvent[] = [
  { id: "demo-event-1", time: "09:00", channel: "Brain", label: "4 fictional facts loaded" },
  { id: "demo-event-2", time: "09:00", channel: "Documents", label: "4 fictional records indexed" },
  { id: "demo-event-3", time: "09:00", channel: "Security", label: "Offline demo; no backend connected" },
  { id: "demo-event-4", time: "09:00", channel: "Legal", label: "Fictional supplier review initialized" },
];
