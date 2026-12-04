/**
 * Operations Command Center assistant — frontend contract.
 *
 * These types describe what the ASSISTANT LAYER renders. They are deliberately
 * independent from the kernel row shapes in `@/types/gary` so the real backend
 * can be wired behind `AssistantAdapter` without touching a single component.
 *
 * No component may construct this data itself — it always arrives from an
 * adapter (see `src/lib/assistant/adapter.ts`).
 */

/** Provenance / confidence level for any material statement. */
export type ConfidenceLevel = "verified" | "document" | "user_reported" | "unknown" | "blocked";

/** Where a statement came from. Rendered by <ProvenanceBadge expandable />. */
export interface Provenance {
  level: ConfidenceLevel;
  documentTitle?: string | null;
  docUid?: string | null;
  page?: number | null;
  reviewEvent?: string | null;
  capturedAt?: string | null;
  note?: string | null;
}

/** Lifecycle of the assistant itself — drives the intelligence indicator. */
export type AssistantState = "idle" | "listening" | "working" | "awaiting_confirmation" | "error";

/** One visible operation step. Never internal reasoning. */
export interface WorkStep {
  id: string;
  label: string;
  state: "pending" | "running" | "done" | "failed";
}

export interface FieldStatus {
  label: string;
  value?: string | null;
  level: ConfidenceLevel;
  provenance?: Provenance;
}

export interface CardAction {
  id: string;
  label: string;
  /** `primary` renders as the recommended path, `danger` for destructive. */
  intent?: "primary" | "secondary" | "danger";
  /** Optional route the frontend may navigate to when wired. */
  to?: string;
}

export interface MatterCardData {
  kind: "matter";
  matterKey: string;
  title: string;
  status: string;
  fields: FieldStatus[];
  recommendedNextAction: string;
  actions: CardAction[];
}

export interface TaskCardData {
  kind: "task";
  taskId: number | string;
  title: string;
  priority: string;
  status: string;
  whyItMatters: string;
  blockingDependency?: string | null;
  recommendedNextAction: string;
  actions: CardAction[];
}

export interface DocumentCardData {
  kind: "document";
  docUid: string;
  title: string;
  docType: string;
  matter?: string | null;
  capturedAt?: string | null;
  verification: ConfidenceLevel;
  actions: CardAction[];
}

export interface FactCardData {
  kind: "fact";
  factId: number | string;
  label: string;
  value: string;
  provenance: Provenance;
  actions: CardAction[];
}

export interface DeadlineCardData {
  kind: "deadline";
  title: string;
  matter?: string | null;
  date: string;
  daysRemaining: number | null;
  risk: "low" | "medium" | "high" | "unknown";
  requiredNextAction: string;
  actions: CardAction[];
}

export interface BlockerCardData {
  kind: "blocker";
  blockedItem: string;
  why: string;
  evidenceNeeded: string[];
  recommendedResolution: string;
  actions: CardAction[];
}

export interface ActionCardData {
  kind: "action";
  actionId: string;
  title: string;
  why: string;
  expectedResult: string;
  actions: CardAction[];
}

export interface ConfirmationCardData {
  kind: "confirmation";
  confirmationId: string;
  headline: string;
  summary: string;
  current: string;
  proposed: string;
  source: Provenance;
  actions: CardAction[];
}

export interface IngestCardData {
  kind: "ingest";
  filename: string;
  steps: WorkStep[];
  reviewRequired: boolean;
  reviewNote?: string | null;
  actions: CardAction[];
}

export type AssistantCard =
  | MatterCardData
  | TaskCardData
  | DocumentCardData
  | FactCardData
  | DeadlineCardData
  | BlockerCardData
  | ActionCardData
  | ConfirmationCardData
  | IngestCardData;

export interface Citation {
  id: string;
  label: string;
  docUid?: string | null;
  page?: number | null;
}

/** A single assistant turn, streamed in pieces. */
export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  /** Prose. Streams in for assistant turns. */
  text: string;
  streaming?: boolean;
  state?: AssistantState;
  steps?: WorkStep[];
  cards?: AssistantCard[];
  citations?: Citation[];
  followUps?: string[];
  error?: string | null;
}

/** Screen context handed to the backend later (route, selected entity, etc.). */
export interface AssistantContext {
  route: string;
  screen: string;
  selection?: { kind: string; id: string | number } | null;
}

/** Incremental update emitted by an adapter while answering. */
export type AssistantChunk =
  | { type: "state"; state: AssistantState }
  | { type: "step"; step: WorkStep }
  | { type: "text"; delta: string }
  | { type: "card"; card: AssistantCard }
  | { type: "citations"; citations: Citation[] }
  | { type: "followUps"; followUps: string[] }
  | { type: "error"; message: string };

export interface AssistantRequest {
  prompt: string;
  context: AssistantContext;
  /** Prior turns; the backend decides how much history it wants. */
  history: AssistantMessage[];
}

/** The single seam Claude Code replaces with the real Operations Command Center bridge. */
export interface AssistantAdapter {
  id: string;
  ask(request: AssistantRequest): AsyncIterable<AssistantChunk>;
  /** Resolve an action button pressed inside a card. */
  resolveAction(actionId: string, cardKind: AssistantCard["kind"]): Promise<AssistantChunk[]>;
}

export interface QuickAction {
  id: string;
  label: string;
  prompt: string;
  icon?: string;
}
