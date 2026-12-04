import type { StatusKind } from "@/types/gary";

export const statusTextClass: Record<StatusKind, string> = {
  healthy: "text-healthy",
  warning: "text-warning",
  urgent: "text-urgent",
  blocked: "text-blocked",
  unknown: "text-unknown",
  active: "text-primary-glow",
};

export const statusRingClass: Record<StatusKind, string> = {
  healthy: "border-healthy/40 bg-healthy/10",
  warning: "border-warning/40 bg-warning/10",
  urgent: "border-urgent/40 bg-urgent/10",
  blocked: "border-blocked/40 bg-blocked/10",
  unknown: "border-border-strong bg-muted/50",
  active: "border-primary/50 bg-primary/15",
};
