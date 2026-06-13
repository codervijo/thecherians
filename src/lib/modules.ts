import type { ComponentType } from "react";
import { StickyNote, CalendarDays, Baby, Wallet } from "lucide-react";
import NotesModule from "../modules/NotesModule";
import CalendarModule from "../modules/CalendarModule";
import KidsModule from "../modules/KidsModule";
import FinanceModule from "../modules/FinanceModule";

export type ModuleTone = "tile-1" | "tile-2" | "tile-3" | "tile-4" | "tile-5" | "tile-6";

export interface ModuleDef {
  slug: string;
  title: string;
  subtitle: string;
  icon: ComponentType<{ className?: string }>;
  tone: ModuleTone;
  component: ComponentType;
}

export const modules: ModuleDef[] = [
  {
    slug: "notes",
    title: "Notes & Shares",
    subtitle: "Quick notes and links between us",
    icon: StickyNote,
    tone: "tile-1",
    component: NotesModule,
  },
  {
    slug: "calendar",
    title: "Calendar",
    subtitle: "Plans, events, reminders",
    icon: CalendarDays,
    tone: "tile-2",
    component: CalendarModule,
  },
  {
    slug: "kids",
    title: "Kids",
    subtitle: "Chores, schedules, milestones",
    icon: Baby,
    tone: "tile-3",
    component: KidsModule,
  },
  {
    slug: "finance",
    title: "Finance",
    subtitle: "Budgets, bills, savings",
    icon: Wallet,
    tone: "tile-4",
    component: FinanceModule,
  },
];

export const getModule = (slug: string) => modules.find((m) => m.slug === slug);
