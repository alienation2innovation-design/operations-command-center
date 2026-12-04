/**
 * Semantic domain types for the Operations Command Center frontend.
 * These describe data as the interface needs it — not how the backend stores it.
 * Later these will be produced by a secure Operations Command Center adapter (frontend → adapter → kernel).
 */

export type StatusKind = "healthy" | "warning" | "urgent" | "blocked" | "unknown" | "active";

export type OwnerKind = "gary" | "claude";

export interface Priority {
  id: string;
  domain: string;
  headline: string;
  tier: number;
  status: StatusKind;
  statusLabel: string;
  reasoning: string;
}

export interface Task {
  id: string;
  title: string;
  nextAction: string;
  owner: OwnerKind;
  doneWhen: string;
}

export interface TaskSummary {
  id: string;
  title: string;
  owner: OwnerKind;
}

export interface MatterEvidence {
  total: number | null;
  held: number | null;
  missing: number;
  blocking: number;
}

export interface Matter {
  id: string;
  name: string;
  status: string;
  statusKind: StatusKind;
  caseNumber: string | null;
  caseNumberConfidence: string | null;
  evidence: MatterEvidence;
}

export interface Deadline {
  id: string;
  title: string;
  due: string | null;
  verified: boolean;
}

export interface Dependency {
  id: string;
  goal: string;
  relation: "blocked-by" | "requires";
  items: string[];
}

export interface KnowledgeWarningItem {
  id: string;
  count: number;
  label: string;
  kind: "unknown" | "warning" | "urgent";
}

export interface SystemHealthEntry {
  id: string;
  label: string;
  value: string;
  status: StatusKind;
}

export interface Activity {
  id: string;
  label: string;
  icon: "fact" | "entity" | "event" | "document" | "workflow";
  timestamp: string;
}

export type AiState = "idle" | "thinking" | "reading" | "running" | "waiting" | "blocked" | "done";

export interface AiActivity {
  state: AiState;
  headline: string;
  detail: string;
}

/* ── Stage 1.5 additions ─────────────────────────────────────────── */

export interface PulseItem {
  id: string;
  label: string;
  value: string;
  status: StatusKind;
  icon: "life" | "brain" | "claude" | "audit" | "documents" | "approvals";
}

export interface AiContext {
  domain: string;
  brainLoaded: boolean;
  pendingTasks: number;
}

export type QueueState = "ready" | "queued" | "blocked";

export interface AiQueueItem extends TaskSummary {
  queueState: QueueState;
}

export interface EvidenceStat {
  id: string;
  count: number | null;
  label: string;
  kind: StatusKind;
}

export interface ExecutionState {
  now: string;
  next: string;
  waiting: string;
}

export interface GraphNode {
  id: string;
  label: string;
  domain: "legal" | "medical" | "finance" | "life";
  x: number;
  y: number;
  status: StatusKind;
}

export interface GraphEdge {
  from: string;
  to: string;
  kind: "blocks" | "requires";
}

export interface SystemEvent {
  id: string;
  time: string;
  channel: "Brain" | "Documents" | "Security" | "Workflow" | "Legal";
  label: string;
}

/* ── Operations Command Center kernel contract types ───────────────────────────────────
 * Shapes mirror CONTRACT.redacted.json exactly (snake_case, kernel enums).
 * src/api.ts is the only data boundary and imports these.
 */

export type Iso = string;

export interface ClockStatus {
  verdict: string;
  detail: string;
  reliable: boolean;
}

export interface CurrentPriority {
  domain: string;
  rank: number;
  label: string;
}

export interface TaskRow {
  id: number;
  title: string;
  domain: string;
  priority: number;
  status: string;
  owner: string;
  next_action: string | null;
  done_when: string | null;
  blocked_reason: string | null;
  due_date: string | null;
  due_in: string | null;
  evidence_path: string | null;
  domain_label?: string;
  mission_tier?: number;
  domain_rank?: number;
  dependency_blockers?: unknown[];
}

export interface DecisionInputs {
  task_id: number;
  title: string;
  domain: string;
  domain_priority_rank: number;
  legal_consequence: boolean;
  health_consequence: boolean;
  disability_impact: boolean;
  cash_impact: boolean;
  revenue_impact: boolean;
  relocation_impact: boolean;
  education_impact: boolean;
  due_date: string | null;
  days_remaining: number | null;
  deadline_confidence: string;
  dependency_blocked: boolean;
  blocked_by: unknown[];
  gary_required: boolean;
  claude_autonomous: boolean;
  status: string;
  evidence_defined: boolean;
  evidence_held: boolean;
  information_confidence: string;
}

export interface MatterRow {
  id: number;
  key: string;
  title: string;
  type: string;
  domain: string;
  case_number: string | null;
  case_number_confidence: string | null;
  jurisdiction: string | null;
  status: string;
  never_merge: boolean;
  [extra: string]: unknown;
}

export interface GraphBlocker {
  goal: string;
  goal_id: number;
  relation: string;
  blocked_by: string;
  blocked_by_type: string;
  blocked_by_id: number;
}

export interface OpenObligation {
  matter_key: string;
  matter_title: string;
  missing: number;
  blocking: number;
}

export interface KnowledgeWarning {
  kind: string;
  count: number;
  text: string;
}

export interface RecentChangeCounts {
  new_facts: number;
  superseded_facts: number;
  new_conflicts: number;
  new_entities: number;
  new_events: number;
  new_documents: number;
  task_changes: number;
  workflow_changes: number;
}

export interface TodayCounts {
  claude_can_handle: number;
  gary_required: number;
  blocked: number;
  approvals: number;
  yellow: number;
  deadlines: number;
  matters: number;
}

export interface TodayResponse {
  generated_at: Iso;
  clock: ClockStatus;
  mission_interrupt: string | null;
  current_priority: CurrentPriority;
  one_task: TaskRow | null;
  done_when: string | null;
  why_this_is_first: string;
  decision_inputs: DecisionInputs;
  deadlines: DeadlineRow[];
  matters: MatterRow[];
  claude_can_handle: TaskRow[];
  gary_required: TaskRow[];
  blocked: TaskRow[];
  pending_approvals: ApprovalRow[];
  queued_yellow: ApprovalRow[];
  graph_blockers: GraphBlocker[];
  open_obligations: OpenObligation[];
  knowledge_warnings: KnowledgeWarning[];
  active_workflows: WorkflowRun[];
  recent_changes: RecentChangeCounts;
  recent_changes_quiet: boolean;
  counts: TodayCounts;
}

export interface DeadlineRow {
  id?: number;
  title?: string;
  due_date?: string | null;
  [extra: string]: unknown;
}

export interface ApprovalRow {
  id?: number;
  [extra: string]: unknown;
}

export interface WorkflowRun {
  id: number;
  workflow: string;
  run_key: string;
  started_at: string;
  finished_at: string | null;
  result: string | null;
  current_step: string | null;
  steps_total: number;
  steps_completed: number;
  files_created: string | null;
  actions_performed: string | null;
  blockers: string | null;
  human_intervention: string | null;
  errors: string | null;
  approval_id: number | null;
  notes: string | null;
}

export interface FactRow {
  id: number;
  predicate: string;
  value: string;
  value_type: string;
  unit: string | null;
  entity_id: number;
  entity_name: string;
  authority: string;
  confidence: string;
  state: string;
  source: string;
  evidence_document_id: number | null;
  authority_note: string | null;
  asserted_at: string;
  last_verified_at: string | null;
  freshness_days: number | null;
  material: boolean;
  superseded_by: number | null;
  source_trust: string;
}

export interface EntityRow {
  id: number;
  key: string;
  type: string;
  name: string;
  domain: string;
  status: string;
  authority: string;
  confidence: string;
  fact_count: number;
  aliases: string[];
}

export interface GoalRow {
  id: number;
  key: string;
  title: string;
  domain: string;
  mission_step: number;
  status: string;
  success_condition: string;
  authority: string;
  confidence: string;
  blocked_by: unknown[];
  blocked: boolean;
}

export interface EventRow {
  id: number;
  type: string;
  title: string;
  occurred_on: string;
  date_confidence: string;
  domain: string;
  authority: string;
  confidence: string;
  what_changed: string;
  notes: string | null;
}

export interface DecisionRow {
  id: number;
  decision_key: string;
  title: string;
  domain: string;
  state: string;
  rationale: string;
  decided_on: string | null;
  decided_by: string;
  supersedes: number | null;
  superseded_by: number | null;
  asserted_by: string;
  asserted_at: string;
  evidence_document_id: number | null;
  confidence: string;
  created_at: string;
  notes: string | null;
}

export interface DependencyRow {
  id: number;
  from_type: string;
  from_id: number;
  relation: string;
  to_type: string;
  to_id: number;
  satisfied: number;
  rationale: string;
  asserted_by: string;
  asserted_at: string;
  created_at: string;
}

export interface ConstraintRow {
  id: number;
  constraint_key: string;
  title: string;
  constraint_type: string;
  domain: string;
  detail: string;
  severity: string;
  active: number;
  asserted_by: string;
  asserted_at: string;
  evidence_document_id: number | null;
  confidence: string;
  created_at: string;
  notes: string | null;
}

export interface EvidenceItem {
  id: number;
  matter_id: number;
  goal_id: number | null;
  requirement: string;
  detail: string;
  required: number;
  status: string;
  held_document_id: number | null;
  source_form: string | null;
  requested_on: string | null;
  due_on: string | null;
  blocking: number;
  created_at: string;
  updated_at: string;
  notes: string | null;
  matter_title?: string;
  matter_key?: string;
}

export interface DocumentPage {
  page_no: number;
  original_name: string;
  type: string;
  quality: string;
  size_bytes: number;
  sha256_short: string;
  exists: boolean;
}

export interface DocumentRow {
  doc_uid: string;
  id: number;
  title: string;
  domain: string;
  document_type: string;
  issuing_source: string | null;
  document_date: string | null;
  date_confidence: string;
  case_reference: string | null;
  page_count: number;
  classification: string;
  classify_method: string;
  status: string;
  authority: string;
  source_trust: string;
  matter: string | null;
  aliases: string[];
  tags: string[];
  captured_at: string;
  pages: DocumentPage[];
  score?: number;
  matched_on?: string[];
  exists_on_disk?: boolean;
  is_best?: boolean;
}

export interface FindDocumentsResponse {
  query: string;
  explanation: string;
  confident: boolean;
  best_doc_uid: string | null;
  results: DocumentRow[];
  count: number;
}

export interface DocumentStats {
  total: number;
  filed: number;
  needs_review: number;
  captures: number;
  aliases: number;
  by_domain: Record<string, number>;
}

export interface ApprovalsResponse {
  yellow: ApprovalRow[];
  yellow_count: number;
  red_pending: ApprovalRow[];
  red_count: number;
  red_note: string;
  note: string;
}

export interface BrainCounts {
  entities: number;
  relationships: number;
  facts_current: number;
  facts_superseded: number;
  events: number;
  goals: number;
  constraints: number;
  matters: number;
  decisions: number;
  dependencies: number;
}

export interface BrainOverview {
  counts: BrainCounts;
  authority_distribution: Record<string, number>;
  confidence_distribution: Record<string, number>;
  authority_order: string[];
  authority_definitions: Record<string, string>;
}

export interface BrainHealth {
  counts: BrainCounts;
  authority_distribution: Record<string, number>;
  confidence_distribution: Record<string, number>;
  coverage: {
    domain: string;
    entities: number;
    facts: number;
    evidence_gaps: number;
    conflicts: number;
    unknown_material: number;
  }[];
  conflicts: unknown[];
  stale: unknown[];
  unknown_material: { predicate: string; domain: string; why_it_matters: string }[];
  weak_material: FactRow[];
  missing_evidence: EvidenceItem[];
  unverified_deadlines: unknown[];
  no_jurisdiction: unknown[];
  external_text_count: number;
  headline: { kind: string; count: number; label: string }[];
}

export interface LegalResponse {
  domain: string;
  matters: (MatterRow & {
    deadlines: DeadlineRow[];
    evidence: { total: number; held: number; missing: number; blocking: number; items: EvidenceItem[] };
    documents: { doc_uid: string; title: string; type: string; status: string }[];
    tasks: TaskRow[];
    blocked_by: string[];
  })[];
  count: number;
  never_merge_note: string;
  totals: {
    evidence_missing: number;
    evidence_blocking: number;
    evidence_held: number;
    deadlines: number;
    open_tasks: number;
  };
}

export interface DomainResponse {
  domain: string;
  configured: boolean;
  matters: MatterRow[];
  tasks: TaskRow[];
  documents: DocumentRow[];
  facts_count: number;
  metrics: unknown[];
  events: EventRow[];
  evidence_missing: number;
}

export interface TaskListResponse {
  view: string;
  domain: string | null;
  tasks: TaskRow[];
  count: number;
  counts: Record<string, number>;
  filters: string[];
}

export interface ChangesResponse {
  window_days: number;
  since: string;
  quiet: boolean;
  new_facts: unknown[];
  superseded_facts: unknown[];
  new_conflicts: unknown[];
  new_entities: unknown[];
  new_events: unknown[];
  new_documents: unknown[];
  task_changes: unknown[];
  deadline_changes: unknown[];
  workflow_changes: WorkflowRun[];
  approvals: unknown[];
  attention_queue: unknown[];
}

export interface SystemHealthResponse {
  checks: { name: string; level: string; detail: string; fix: string | null }[];
  failures: number;
  warnings: number;
  ok: boolean;
  summary: string;
}

export interface SystemInfoResponse {
  gary_os_version: string;
  python_version: string;
  claude_code_version: string;
  life_mode: { ready: boolean; reason: string };
  data_root: string;
  source_root: string;
  database: Record<string, unknown>;
  audit: Record<string, unknown>;
  clock: { verdict: string; drift_seconds: number; source: string; checked_at: string };
  timezone: Record<string, unknown>;
  enforcement: Record<string, unknown>;
  counts: Record<string, number>;
}

/* Command parameter payloads */

export interface FactsParams {
  entity_id?: number;
  predicate?: string;
  include_history?: boolean;
}

export interface SetTaskStatusParams {
  task_id: number;
  status: string;
  reason?: string;
  evidence?: string;
  next_action?: string;
}

export interface CaptureParams {
  path: string;
  source?: string;
  session?: string;
  sequence_no?: number;
  title?: string;
  domain?: string;
  matter_id?: number;
  aliases?: string[];
}

export interface ClassifyDocParams {
  doc_uid: string;
  domain: string;
  document_type?: string;
  confirm?: boolean;
}

export interface MutationResult {
  ok: boolean;
  command: string;
  detail: string;
}
