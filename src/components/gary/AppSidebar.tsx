import { PanelLeftClose, PanelLeftOpen, Hexagon } from "lucide-react";

import { NavigationItem } from "@/components/gary/NavigationItem";
import { navGroups, navItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface AppSidebarProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  onNavigate?: (() => void) | undefined;
}

export function AppSidebar({ collapsed, onToggleCollapsed, onNavigate }: AppSidebarProps) {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        "flex h-full flex-col border-r border-sidebar-border bg-sidebar/95 backdrop-blur-xl",
        collapsed ? "w-[76px]" : "w-[264px]",
      )}
    >
      <div className={cn("flex items-center gap-3 px-4 pt-5 pb-4", collapsed && "justify-center px-0")}>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-primary/40 bg-primary/15">
          <Hexagon className="h-4.5 w-4.5 text-primary-glow" aria-hidden />
        </span>
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-display text-sm font-bold tracking-[0.18em]">OPERATIONS</p>
            <p className="truncate text-xs text-muted-foreground">Synthetic business demo</p>
          </div>
        )}
      </div>

      <div className={cn("px-4 pb-4", collapsed && "px-3")}>
        <div
          className={cn(
            "flex items-center gap-2 rounded-lg border border-healthy/25 bg-healthy/8 px-2.5 py-2 text-healthy",
            collapsed && "justify-center px-0",
          )}
        >
          <span className="status-dot pulse-soft" aria-hidden />
          {!collapsed && (
            <span className="truncate text-[11px] font-semibold tracking-[0.14em] uppercase">
              Demo mode · offline
            </span>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {navGroups.map((group) => (
          <div key={group} className="mb-4">
            {!collapsed && <p className="label-eyebrow px-2 pb-2">{group}</p>}
            <div className="space-y-1">
              {navItems
                .filter((item) => item.group === group)
                .map((item) => (
                  <NavigationItem
                    key={item.path}
                    {...item}
                    collapsed={collapsed}
                    onNavigate={onNavigate}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-sidebar-border p-3">
        <button
          type="button"
          onClick={onToggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none",
            collapsed && "justify-center px-0",
          )}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4.5 w-4.5" aria-hidden />
          ) : (
            <PanelLeftClose className="h-4.5 w-4.5" aria-hidden />
          )}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </nav>
  );
}
