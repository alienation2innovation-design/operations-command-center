import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { AmbientBackdrop } from "@/components/gary/AmbientBackdrop";
import { AppSidebar } from "@/components/gary/AppSidebar";
import { AssistantDock } from "@/components/gary/assistant/AssistantDock";
import { CommandPalette } from "@/components/gary/CommandPalette";
import { TopBar } from "@/components/gary/TopBar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { navItems } from "@/data/navigation";
import { AssistantProvider } from "@/lib/assistant/store";
import { onOpenCommandPalette } from "@/lib/command-bus";

export function AppShell() {
  return (
    <AssistantProvider>
      <AppShellInner />
    </AssistantProvider>
  );
}

function AppShellInner() {

  const [collapsed, setCollapsed] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const title = navItems.find((i) => i.path === pathname)?.label ?? "Operations Command Center";
  const pageTitle = pathname === "/" ? "Command Center" : title;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    const off = onOpenCommandPalette(() => setCommandOpen(true));
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
    };
  }, []);

  return (
    <div className="flex min-h-screen w-full">
      <AmbientBackdrop />
      <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
        <AppSidebar collapsed={collapsed} onToggleCollapsed={() => setCollapsed((v) => !v)} />
      </aside>

      <Sheet open={mobileNav} onOpenChange={setMobileNav}>
        <SheetContent side="left" className="w-[264px] border-sidebar-border bg-sidebar p-0">
          <SheetTitle className="sr-only">Operations Command Center navigation</SheetTitle>
          <AppSidebar
            collapsed={false}
            onToggleCollapsed={() => setMobileNav(false)}
            onNavigate={() => setMobileNav(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          title={pageTitle}
          onOpenCommand={() => setCommandOpen(true)}
          onOpenMobileNav={() => setMobileNav(true)}
        />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <AssistantDock />
    </div>
  );
}

