import { createFileRoute, Link } from "@tanstack/react-router";
import { Settings as SettingsIcon } from "lucide-react";
import { modules } from "@/lib/modules";
import { getIcon, useCustomApps } from "@/lib/custom-apps";
import ThemeToggle from "@/components/ThemeToggle";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Family Hub" }] }),
  component: Home,
});

const toneClass: Record<string, string> = {
  "tile-1": "bg-tile-1",
  "tile-2": "bg-tile-2",
  "tile-3": "bg-tile-3",
  "tile-4": "bg-tile-4",
  "tile-5": "bg-tile-5",
  "tile-6": "bg-tile-6",
};

function Card({
  tone,
  Icon,
  title,
  subtitle,
}: {
  tone: string;
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${toneClass[tone]} text-foreground`}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div className="min-w-0">
        <h2 className="truncate text-base font-semibold text-foreground sm:text-lg">
          {title}
        </h2>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground sm:text-sm">
          {subtitle}
        </p>
      </div>
    </>
  );
}

const cardClass =
  "group flex aspect-square flex-col justify-between rounded-3xl bg-card p-4 shadow-sm ring-1 ring-border transition active:scale-[0.98] sm:p-5";

function Home() {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const { apps: customApps } = useCustomApps();

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-8">
        <header className="mb-10 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-muted-foreground">{today}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              The Cherians
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              Your little corner of the internet.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/settings"
              aria-label="Settings"
              className="rounded-full bg-card p-2.5 text-foreground shadow-sm ring-1 ring-border transition hover:bg-accent"
            >
              <SettingsIcon className="h-5 w-5" />
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {modules.map((m) => (
            <Link
              key={m.slug}
              to="/apps/$name"
              params={{ name: m.slug }}
              className={cardClass}
            >
              <Card tone={m.tone} Icon={m.icon} title={m.title} subtitle={m.subtitle} />
            </Link>
          ))}

          {customApps.map((a) => {
            const Icon = getIcon(a.iconName);
            const subtitle = a.subtitle || (a.url ? "Open link" : "Custom app");
            return a.url ? (
              <a
                key={a.id}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                <Card tone={a.tone} Icon={Icon} title={a.title} subtitle={subtitle} />
              </a>
            ) : (
              <Link
                key={a.id}
                to="/apps/custom/$id"
                params={{ id: a.id }}
                className={cardClass}
              >
                <Card tone={a.tone} Icon={Icon} title={a.title} subtitle={subtitle} />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
