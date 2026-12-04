import type { StatusKind, TaskRow } from "@/types/gary";

/** Shared presentation helpers for kernel rows. Pure functions only. */

export function statusForTask(task: TaskRow): StatusKind {
  const s = task.status?.toLowerCase() ?? "";
  if (s.includes("block")) return "blocked";
  if (s.includes("done") || s.includes("complete")) return "healthy";
  if (s.includes("progress") || s.includes("active")) return "active";
  if (s.includes("wait") || s.includes("hold")) return "warning";
  return "unknown";
}

export function statusForConfidence(confidence: string | null | undefined): StatusKind {
  const c = (confidence ?? "").toLowerCase();
  if (c === "high" || c === "verified" || c === "confirmed") return "healthy";
  if (c === "medium" || c === "likely") return "warning";
  if (c === "low" || c === "weak") return "urgent";
  return "unknown";
}

export function statusForSeverity(severity: string | null | undefined): StatusKind {
  const s = (severity ?? "").toLowerCase();
  if (s === "critical" || s === "high" || s === "hard") return "urgent";
  if (s === "medium" || s === "moderate") return "warning";
  if (s === "low" || s === "soft") return "unknown";
  return "unknown";
}

export function statusForCheck(level: string | null | undefined): StatusKind {
  const l = (level ?? "").toLowerCase();
  if (l === "ok" || l === "pass" || l === "healthy") return "healthy";
  if (l === "warn" || l === "warning") return "warning";
  if (l === "fail" || l === "error" || l === "critical") return "urgent";
  return "unknown";
}

export function ownerOf(task: TaskRow): "gary" | "claude" {
  return (task.owner ?? "").toLowerCase().includes("claude") ? "claude" : "gary";
}

export function titleCase(value: string): string {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export function domainAccent(domain: string): string {
  const d = domain.toLowerCase();
  if (d.includes("legal")) return "text-domain-legal";
  if (d.includes("medical") || d.includes("health")) return "text-domain-medical";
  if (d.includes("finance") || d.includes("money")) return "text-domain-finance";
  if (d.includes("ai") || d.includes("barrios")) return "text-domain-ai";
  return "text-muted-foreground";
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return "Unverified";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toISOString().slice(0, 10);
}
