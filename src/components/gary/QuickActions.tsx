import { Bot, CalendarDays, FileUp, ListChecks, Stethoscope } from "lucide-react";

import { Button } from "@/components/ui/button";

const actions = [
  { label: "Add Document", icon: FileUp },
  { label: "Open Today", icon: CalendarDays },
  { label: "View My Tasks", icon: ListChecks },
  { label: "Run Health Check", icon: Stethoscope },
];

export function QuickActions({ onAsk }: { onAsk: () => void }) {
  return (
    <section aria-label="Quick actions" className="panel p-4">
      <p className="label-eyebrow text-[0.62rem]">Quick Actions</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" className="shadow-[var(--shadow-glow)]" onClick={onAsk}>
          <Bot className="h-4 w-4" aria-hidden />
          Ask Operations Command Center
        </Button>
        {actions.map((action) => (
          <Button key={action.label} size="sm" variant="secondary">
            <action.icon className="h-4 w-4" aria-hidden />
            {action.label}
          </Button>
        ))}
      </div>
    </section>
  );
}
