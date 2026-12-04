import { CircleDashed, CircleAlert, CircleCheck, Ban, HelpCircle, Activity } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { statusRingClass, statusTextClass } from "@/lib/status";
import type { StatusKind } from "@/types/gary";

const icons: Record<StatusKind, LucideIcon> = {
  healthy: CircleCheck,
  warning: CircleAlert,
  urgent: CircleAlert,
  blocked: Ban,
  unknown: HelpCircle,
  active: Activity,
};

interface StatusBadgeProps {
  status: StatusKind;
  label: string;
  className?: string;
  size?: "sm" | "md";
  icon?: LucideIcon;
}

export function StatusBadge({ status, label, className, size = "sm", icon }: StatusBadgeProps) {
  const Icon = icon ?? icons[status] ?? CircleDashed;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        statusRingClass[status],
        statusTextClass[status],
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm",
        className,
      )}
    >
      <Icon className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden />
      {label}
    </span>
  );
}
