import {
  Home,
  MessageSquare,
  CalendarCheck,
  FileText,
  BrainCircuit,
  Scale,
  Accessibility,
  HeartPulse,
  Wallet,
  MapPinned,
  Briefcase,
  ListChecks,
  ShieldCheck,
  Cpu,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  group: "Command" | "Knowledge" | "Life" | "Operations" | "System";
  ready: boolean;
  badge?: string;
}

export const navItems: NavItem[] = [
  { label: "Home", path: "/", icon: Home, group: "Command", ready: true },
  { label: "Chat", path: "/chat", icon: MessageSquare, group: "Command", ready: true },
  { label: "Today", path: "/today", icon: CalendarCheck, group: "Command", ready: true },
  {
    label: "Documents",
    path: "/documents",
    icon: FileText,
    group: "Knowledge",
    ready: true,
    badge: "4",
  },
  { label: "Brain", path: "/brain", icon: BrainCircuit, group: "Knowledge", ready: true },
  { label: "Legal", path: "/legal", icon: Scale, group: "Life", ready: true },
  { label: "Disability", path: "/disability", icon: Accessibility, group: "Life", ready: true },
  { label: "Medical", path: "/medical", icon: HeartPulse, group: "Life", ready: true },
  { label: "Finance", path: "/finance", icon: Wallet, group: "Life", ready: true },
  { label: "Relocation", path: "/relocation", icon: MapPinned, group: "Life", ready: true },
  { label: "Barrios A2I", path: "/barrios-a2i", icon: Briefcase, group: "Life", ready: true },
  { label: "Tasks", path: "/tasks", icon: ListChecks, group: "Operations", ready: true, badge: "4" },
  {
    label: "Approvals",
    path: "/approvals",
    icon: ShieldCheck,
    group: "Operations",
    ready: true,
    badge: "0",
  },
  { label: "System", path: "/system", icon: Cpu, group: "System", ready: true },
];

export const navGroups = ["Command", "Knowledge", "Life", "Operations", "System"] as const;

export function findNavItem(slug: string) {
  return navItems.find((item) => item.path === `/${slug}`);
}
