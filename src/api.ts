/**
 * Operations Command Center data boundary.
 *
 * This is the ONLY place the frontend talks to Operations Command Center. Every method mirrors a
 * named semantic command from the kernel bridge contract. It is currently
 * backed by the redacted contract fixtures (synthetic values, real shapes) and
 * is designed to be swapped for the real bridge implementation without any
 * other file changing.
 *
 * Do not add methods. Do not rename methods. Do not add a backend here.
 */

import fixtures from "@/data/contract-fixtures.json";
import type {
  ApprovalsResponse,
  BrainHealth,
  BrainOverview,
  CaptureParams,
  ChangesResponse,
  ClassifyDocParams,
  ConstraintRow,
  DecisionRow,
  DependencyRow,
  DocumentRow,
  DocumentStats,
  DomainResponse,
  EntityRow,
  EventRow,
  FactRow,
  FactsParams,
  FindDocumentsResponse,
  GoalRow,
  LegalResponse,
  MatterRow,
  MutationResult,
  SetTaskStatusParams,
  SystemHealthResponse,
  SystemInfoResponse,
  TaskListResponse,
  TaskRow,
  TodayResponse,
} from "@/types/gary";

const LATENCY_MS = 120;

function respond<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(value)), LATENCY_MS);
  });
}

function mutation(command: string, detail: string): Promise<MutationResult> {
  return respond({ ok: true, command, detail });
}

const f = fixtures as unknown as {
  get_today: TodayResponse;
  get_changes: ChangesResponse;
  get_brain_overview: BrainOverview;
  get_brain_health: BrainHealth;
  get_brain_facts: FactRow[];
  get_brain_entities: EntityRow[];
  get_brain_goals: GoalRow[];
  get_brain_events: EventRow[];
  get_brain_decisions: DecisionRow[];
  get_brain_dependencies: DependencyRow[];
  get_brain_constraints: ConstraintRow[];
  get_legal: LegalResponse;
  get_domain: DomainResponse;
  list_tasks: TaskListResponse;
  find_documents: FindDocumentsResponse;
  recent_documents: DocumentRow[];
  document_review_queue: DocumentRow[];
  document_stats: DocumentStats;
  get_approvals: ApprovalsResponse;
  get_system_info: SystemInfoResponse;
  get_system_health: SystemHealthResponse;
};

export const api = {
  /* ── Daily command surface ─────────────────────────────────── */
  today: (): Promise<TodayResponse> => respond(f.get_today),

  changes: (days?: number): Promise<ChangesResponse> =>
    respond({ ...f.get_changes, window_days: days ?? f.get_changes.window_days }),

  /* ── Personal brain ────────────────────────────────────────── */
  brainOverview: (): Promise<BrainOverview> => respond(f.get_brain_overview),

  brainHealth: (): Promise<BrainHealth> => respond(f.get_brain_health),

  facts: (p?: FactsParams): Promise<FactRow[]> =>
    respond(
      f.get_brain_facts.filter(
        (fact) =>
          (p?.entity_id === undefined || fact.entity_id === p.entity_id) &&
          (p?.predicate === undefined || fact.predicate === p.predicate),
      ),
    ),

  entities: (search?: string): Promise<EntityRow[]> =>
    respond(
      search
        ? f.get_brain_entities.filter((e) =>
            e.name.toLowerCase().includes(search.toLowerCase()),
          )
        : f.get_brain_entities,
    ),

  goals: (): Promise<GoalRow[]> => respond(f.get_brain_goals),

  events: (limit?: number): Promise<EventRow[]> =>
    respond(f.get_brain_events.slice(0, limit ?? f.get_brain_events.length)),

  decisions: (): Promise<DecisionRow[]> => respond(f.get_brain_decisions),

  dependencies: (): Promise<DependencyRow[]> => respond(f.get_brain_dependencies),

  constraints: (): Promise<ConstraintRow[]> => respond(f.get_brain_constraints),

  searchBrain: (
    query: string,
  ): Promise<{
    query: string;
    entities: EntityRow[];
    facts: FactRow[];
    events: EventRow[];
  }> => {
    const q = query.toLowerCase();
    return respond({
      query,
      entities: f.get_brain_entities.filter((e) => e.name.toLowerCase().includes(q)),
      facts: f.get_brain_facts.filter(
        (x) => x.predicate.toLowerCase().includes(q) || x.value.toLowerCase().includes(q),
      ),
      events: f.get_brain_events.filter((e) => e.title.toLowerCase().includes(q)),
    });
  },

  whyBlocked: (
    kind: string,
    rowId: number,
  ): Promise<{ kind: string; row_id: number; blockers: DependencyRow[] }> =>
    respond({
      kind,
      row_id: rowId,
      blockers: f.get_brain_dependencies.filter(
        (d) => d.from_type === kind && d.from_id === rowId,
      ),
    }),

  /* ── Domains & matters ─────────────────────────────────────── */
  legal: (domain?: string): Promise<LegalResponse> =>
    respond({ ...f.get_legal, domain: domain ?? f.get_legal.domain }),

  matter: (key: string): Promise<MatterRow | null> =>
    respond(f.get_legal.matters.find((m) => m.key === key) ?? null),

  domain: (name: string): Promise<DomainResponse> =>
    respond({ ...f.get_domain, domain: name }),

  /* ── Tasks ─────────────────────────────────────────────────── */
  tasks: (view: string, domain?: string): Promise<TaskListResponse> =>
    respond({
      ...f.list_tasks,
      view,
      domain: domain ?? null,
      tasks: domain
        ? f.list_tasks.tasks.filter((t) => t.domain === domain)
        : f.list_tasks.tasks,
    }),

  task: (id: number): Promise<TaskRow | null> =>
    respond(f.list_tasks.tasks.find((t) => t.id === id) ?? null),

  setTaskStatus: (p: SetTaskStatusParams): Promise<MutationResult> =>
    mutation("set_task_status", `Task ${p.task_id} → ${p.status}`),

  /* ── Documents ─────────────────────────────────────────────── */
  findDocs: (query: string, limit?: number): Promise<FindDocumentsResponse> => {
    const q = query.toLowerCase();
    const results = f.find_documents.results
      .filter((d) => d.title.toLowerCase().includes(q) || q.length === 0)
      .slice(0, limit ?? f.find_documents.results.length);
    return respond({ ...f.find_documents, query, results, count: results.length });
  },

  doc: (docUid: string): Promise<DocumentRow | null> =>
    respond(
      f.find_documents.results.find((d) => d.doc_uid === docUid) ??
        f.recent_documents.find((d) => d.doc_uid === docUid) ??
        null,
    ),

  recentDocs: (limit?: number): Promise<DocumentRow[]> =>
    respond(f.recent_documents.slice(0, limit ?? f.recent_documents.length)),

  reviewQueue: (): Promise<DocumentRow[]> => respond(f.document_review_queue),

  relatedDocs: (docUid: string): Promise<DocumentRow[]> =>
    respond(f.recent_documents.filter((d) => d.doc_uid !== docUid)),

  docStats: (): Promise<DocumentStats> => respond(f.document_stats),

  capture: (p: CaptureParams): Promise<MutationResult> =>
    mutation("capture_document", `Captured ${p.path}`),

  openDoc: (docUid: string, pageNo?: number): Promise<MutationResult> =>
    mutation("open_document", `Opened ${docUid}${pageNo ? ` page ${pageNo}` : ""}`),

  classifyDoc: (p: ClassifyDocParams): Promise<MutationResult> =>
    mutation("classify_document", `Classified ${p.doc_uid} as ${p.domain}`),

  addAlias: (docUid: string, alias: string): Promise<MutationResult> =>
    mutation("add_document_alias", `Alias "${alias}" added to ${docUid}`),

  /* ── Approvals ─────────────────────────────────────────────── */
  approvals: (): Promise<ApprovalsResponse> => respond(f.get_approvals),

  decideApprovals: (
    ids: number[],
    decision: string,
    notes?: string,
  ): Promise<MutationResult> =>
    mutation(
      "decide_approvals",
      `${ids.length} approval(s) ${decision}${notes ? ` — ${notes}` : ""}`,
    ),

  /* ── System ────────────────────────────────────────────────── */
  systemInfo: (): Promise<SystemInfoResponse> => respond(f.get_system_info),

  systemHealth: (): Promise<SystemHealthResponse> => respond(f.get_system_health),

  platformSuite: (): Promise<{ suites: unknown[]; count: number }> =>
    respond({ suites: [], count: 0 }),

  runHealthCheck: (): Promise<SystemHealthResponse> => respond(f.get_system_health),
};

export type GaryApi = typeof api;
