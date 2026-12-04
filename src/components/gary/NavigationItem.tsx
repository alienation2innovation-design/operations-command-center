import { Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface NavigationItemProps {
  label: string;
  path: string;
  icon: LucideIcon;
  ready: boolean;
  badge?: string | undefined;
  collapsed?: boolean | undefined;
  onNavigate?: (() => void) | undefined;

}

export function NavigationItem({
  label,
  path,
  icon: Icon,
  ready,
  badge,
  collapsed,
  onNavigate,
}: NavigationItemProps) {
  return (
    <Link
      to={path}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      activeOptions={{ exact: path === "/" }}
      className={cn(
        "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-colors",
        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        "focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none",
        collapsed && "justify-center px-0",
      )}
      activeProps={{
        className:
          "bg-sidebar-accent text-sidebar-accent-foreground shadow-[inset_0_0_24px_-10px_var(--primary-glow)] before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-0.5 before:rounded-full before:bg-primary-glow",
      }}
    >
      <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden />
      {!collapsed && <span className="min-w-0 flex-1 truncate">{label}</span>}
      {!collapsed && badge ? (
        <span className="shrink-0 rounded-full border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
          {badge}
        </span>
      ) : null}
      {!collapsed && !ready && !badge ? (
        <span className="shrink-0 rounded-full border border-border px-1.5 py-0.5 text-[10px] tracking-wide text-muted-foreground uppercase">
          Soon
        </span>
      ) : null}
    </Link>
  );
}
