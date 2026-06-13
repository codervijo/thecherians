import { Baby } from "lucide-react";

export default function KidsModule() {
  return (
    <div className="rounded-2xl bg-card p-6 text-center shadow-sm ring-1 ring-border">
      <Baby className="mx-auto h-10 w-10 text-muted-foreground" />
      <h2 className="mt-4 text-lg font-semibold text-foreground">Kids</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Chores, milestones, schedules — coming soon.
      </p>
    </div>
  );
}
