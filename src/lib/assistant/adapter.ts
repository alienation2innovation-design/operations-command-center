/**
 * Operations Command Center fictional assistant adapter.
 *
 * FICTIONAL DEMO ONLY. No real people, records or live AI service. Example copy lives
 * in this file — components never invent data. Replace `mockAssistantAdapter`
 * with a real bridge implementing `AssistantAdapter` and the UI is unchanged.
 */

import { api } from "@/api";
import { formatDate, titleCase } from "@/lib/kernel-view";
import type {
  AssistantAdapter,
  AssistantCard,
  AssistantChunk,
  AssistantRequest,
  QuickAction,
  WorkStep,
} from "@/types/assistant";

const TICK = 260;

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function step(id: string, label: string, state: WorkStep["state"] = "done"): WorkStep {
  return { id, label: `Demo: ${label}`, state };
}

async function* stream(text: string): AsyncGenerator<AssistantChunk> {
  const words = text.split(/(\s+)/);
  let buffer = "";
  for (const word of words) {
    buffer += word;
    if (buffer.length > 12) {
      yield { type: "text", delta: buffer };
      buffer = "";
      await wait(18);
    }
  }
  if (buffer) yield { type: "text", delta: buffer };
}

export const defaultQuickActions: QuickAction[] = [
  {
    id: "next",
    label: "What should I do next?",
    prompt: "What should I do next?",
    icon: "compass",
  },
  { id: "blockers", label: "Show my blockers", prompt: "Show my blockers", icon: "ban" },
  { id: "tomorrow", label: "Prepare tomorrow", prompt: "Prepare tomorrow", icon: "sunrise" },
  { id: "find-doc", label: "Find a document", prompt: "Find a document", icon: "fileSearch" },
  { id: "deadlines", label: "Check deadlines", prompt: "Check deadlines", icon: "alarm" },
];

function classify(prompt: string) {
  const p = prompt.toLowerCase();
  if (p.includes("blocker") || p.includes("blocked")) return "blockers" as const;
  if (p.includes("deadline")) return "deadlines" as const;
  if (p.includes("document") || p.includes("file")) return "documents" as const;
  if (p.includes("tomorrow") || p.includes("prepare")) return "prepare" as const;
  if (p.includes("matter") || p.includes("case") || /demo-review-\d{3}/i.test(p))
    return "matter" as const;
  if (p.includes("change") || p.includes("fact") || p.includes("update")) return "fact" as const;
  return "next" as const;
}

async function* askMock(request: AssistantRequest): AsyncGenerator<AssistantChunk> {
  const intent = classify(request.prompt);
  yield { type: "state", state: "working" };

  const today = await api.today();
  const legal = await api.legal();

  const plan: string[] = {
    next: ["Read current priority", "Checked open obligations", "Ranked by risk and deadline"],
    blockers: ["Scanned dependency graph", "Checked evidence requirements", "Grouped by matter"],
    deadlines: ["Loaded deadline window", "Checked days remaining", "Assessed risk"],
    documents: ["Searched document index", "Checked provenance", "Ranked by relevance"],
    prepare: ["Read the fictional planning fixture", "Checked blocked work", "Drafted a running order"],
    matter: ["Identified matter", "Checked evidence requirements", "Located supporting documents"],
    fact: ["Located the stored fact", "Checked authority level", "Compared against the source"],
  }[intent];

  for (const [i, label] of plan.entries()) {
    yield { type: "step", step: step(`s${i}`, label, "running") };
    await wait(TICK);
    yield { type: "step", step: step(`s${i}`, label, "done") };
  }
  yield { type: "step", step: step("final", "Determining next action", "running") };
  await wait(TICK);
  yield { type: "step", step: step("final", "Determining next action", "done") };

  const priority = today.current_priority;
  const matter = legal.matters[0];
  const matterKey = matter?.case_number ?? matter?.key ?? "DEMO-REVIEW-001";

  const cards: AssistantCard[] = [];
  let prose = "";
  let followUps: string[] = [];

  if (intent === "blockers") {
    prose = `Two fictional signoffs illustrate blocked project reviews. This is demonstration data only.`;
    cards.push({
      kind: "blocker",
      blockedItem: matter?.title ?? "Demo supplier onboarding",
      why: "The fictional supplier review is waiting for a demo scope signoff.",
      evidenceNeeded: ["Demo scope signoff"],
      recommendedResolution: "Review the fictional scope and record a demo signoff.",
      actions: [
        { id: "prepare-request", label: "Prepare request", intent: "primary" },
        { id: "open-matter", label: "Open matter", to: "/legal" },
      ],
    });
    cards.push({
      kind: "action",
      actionId: "demo-review-checklist",
      title: "Prepare a fictional review checklist",
      why: "The example supplier and launch reviews each need a fictional signoff.",
      expectedResult: "Shows a possible workflow without changing any record.",
      actions: [
        { id: "proceed", label: "Proceed", intent: "primary" },
        { id: "not-now", label: "Not now", intent: "secondary" },
        { id: "details", label: "View details", intent: "secondary" },
      ],
    });
    followUps = ["Show the demo documents", "What else is missing on this matter?"];
  } else if (intent === "deadlines") {
    prose = `${today.deadlines.length} deadline${today.deadlines.length === 1 ? "" : "s"} sit inside the current window.`;
    today.deadlines.slice(0, 3).forEach((d, i) => {
      cards.push({
        kind: "deadline",
        title: d.title ?? "Untitled deadline",
        matter: matter?.title ?? null,
        date: formatDate(d.due_date ?? null),
        daysRemaining: 7 * (i + 1),
        risk: i === 0 ? "high" : "medium",
        requiredNextAction: "Review the fictional project package.",
        actions: [{ id: "open-deadline", label: "Open", to: "/legal" }],
      });
    });
    followUps = ["Which one is riskiest?", "Prepare tomorrow"];
  } else if (intent === "documents") {
    const docs = await api.recentDocs(2);
    prose = "Fictional document metadata only. No original files are attached or available.";
    docs.forEach((d) => {
      cards.push({
        kind: "document",
        docUid: d.doc_uid,
        title: d.title,
        docType: titleCase(d.document_type),
        matter: d.matter ?? matter?.title ?? null,
        capturedAt: formatDate(d.captured_at),
        verification: "unknown",
        actions: [
          { id: "open-original", label: "Open original", intent: "primary" },
          { id: "view-facts", label: "View facts" },
          { id: "view-provenance", label: "View provenance" },
        ],
      });
    });
    followUps = ["Show facts extracted from these", "What documents are still missing?"];
  } else if (intent === "fact") {
    const facts = await api.facts();
    const fact = facts[0];
    prose = "This is a fictional example fact. It is not evidence about any person or client.";
    cards.push({
      kind: "fact",
      factId: fact?.id ?? 0,
      label: titleCase(fact?.predicate ?? "demo review stage"),
      value: fact?.value ?? matterKey,
      provenance: {
        level: "unknown",
        note: "Independent fictional fixture; no source document or verification exists.",
      },
      actions: [{ id: "open-source", label: "Open source", intent: "primary" }],
    });
    cards.push({
      kind: "confirmation",
      confirmationId: "fact-change",
      headline: "Confirm action",
      summary: "Operations Command Center is demonstrating a confirmation card; no fact will be changed.",
      current: fact?.value ?? matterKey,
      proposed: `${fact?.value ?? matterKey} (corrected)`,
      source: { level: "unknown", note: "Fictional preview only; no update is performed" },
      actions: [
        { id: "confirm", label: "Confirm", intent: "danger" },
        { id: "cancel", label: "Cancel", intent: "secondary" },
      ],
    });
    followUps = ["Show the original document", "What else cites this fact?"];
  } else if (intent === "matter") {
    prose = `Here is fictional review ${matterKey}. Its example signoff remains missing.`;
    cards.push({
      kind: "matter",
      matterKey,
      title: matter?.title ?? "Demo project review",
      status: (matter?.status ?? "active").toUpperCase(),
      fields: [
        { label: "Demo review ID", value: matterKey, level: "unknown" },
        { label: "Data source", value: "Independent fictional fixture", level: "unknown" },
        { label: "Demo scope signoff", value: null, level: "unknown" },
      ],
      recommendedNextAction: "Inspect the fictional scope before a simulated signoff.",
      actions: [
        { id: "prepare-request", label: "Prepare request", intent: "primary" },
        { id: "open-matter", label: "Open matter", to: "/legal" },
        { id: "view-sources", label: "View sources" },
      ],
    });
    followUps = ["Prepare the request", "What is blocked on this matter?"];
  } else if (intent === "prepare") {
    prose =
      "This example plan starts with supplier review. No calendar or live schedule is connected.";
    cards.push({
      kind: "task",
      taskId: today.one_task?.id ?? 1,
      title: today.one_task?.title ?? priority.label,
      priority: `Rank ${priority.rank}`,
      status: titleCase(today.one_task?.status ?? "ready"),
      whyItMatters: today.why_this_is_first,
      blockingDependency: null,
      recommendedNextAction: today.done_when ?? "Complete and record the outcome.",
      actions: [
        { id: "start", label: "Start", intent: "primary" },
        { id: "open", label: "Open", to: "/tasks" },
        { id: "view-source", label: "View source" },
      ],
    });
    followUps = ["What can you handle without me?", "Check deadlines"];
  } else {
    prose = `${priority.label} is first. ${today.why_this_is_first}`;
    cards.push({
      kind: "task",
      taskId: today.one_task?.id ?? 1,
      title: today.one_task?.title ?? priority.label,
      priority: `Rank ${priority.rank} · ${titleCase(priority.domain)}`,
      status: titleCase(today.one_task?.status ?? "ready"),
      whyItMatters: today.why_this_is_first,
      blockingDependency: today.one_task?.blocked_reason ?? null,
      recommendedNextAction: today.done_when ?? "Complete and record the outcome.",
      actions: [
        { id: "start", label: "Start", intent: "primary" },
        { id: "open", label: "Open", to: "/tasks" },
        { id: "view-source", label: "View source" },
      ],
    });
    followUps = ["Why is this first?", "Show my blockers", "Check deadlines"];
  }

  yield { type: "state", state: "idle" };
  for await (const chunk of stream(prose)) yield chunk;
  for (const card of cards) {
    await wait(120);
    yield { type: "card", card };
  }
  yield {
    type: "citations",
    citations: [
      { id: "c1", label: "Demo fixture · current_priority" },
      { id: "c2", label: "Demo fixture · project reviews" },
    ],
  };
  yield { type: "followUps", followUps };
}

export const mockAssistantAdapter: AssistantAdapter = {
  id: "mock",
  ask: (request) => askMock(request),
  async resolveAction(actionId) {
    await wait(400);
    if (actionId === "cancel" || actionId === "not-now") {
      return [{ type: "text", delta: "Understood — nothing changed." }];
    }
    return [
      { type: "step", step: step("ack", "Simulated action acknowledged", "done") },
      {
        type: "text",
        delta: `Demo action \`${actionId}\` acknowledged. No backend is connected and no record changed.`,
      },
    ];
  },
};

/** Mock ingest sequence for the "I just added a document" experience. */
export function mockIngestCard(filename: string): AssistantCard {
  return {
    kind: "ingest",
    filename,
    steps: [
      step("orig", "Original preservation preview; no file stored"),
      step("dupe", "Duplicate-check preview; no check performed"),
      step("text", "Extraction preview; no file read"),
    ],
    reviewRequired: true,
    reviewNote: "Illustrative ingest card only; no document was captured or analyzed.",
    actions: [{ id: "review-document", label: "Review document", intent: "primary" }],
  };
}
