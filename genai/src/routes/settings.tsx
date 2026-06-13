import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, Plus, Trash2, ExternalLink } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import {
  ICON_CHOICES,
  TONE_CHOICES,
  getIcon,
  useCustomApps,
} from "@/lib/custom-apps";
import { modules } from "@/lib/modules";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · Family Hub" }] }),
  component: Settings,
});

const toneClass: Record<string, string> = {
  "tile-1": "bg-tile-1",
  "tile-2": "bg-tile-2",
  "tile-3": "bg-tile-3",
  "tile-4": "bg-tile-4",
  "tile-5": "bg-tile-5",
  "tile-6": "bg-tile-6",
};

function Settings() {
  const { apps, add, remove } = useCustomApps();
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [url, setUrl] = useState("");
  const [iconName, setIconName] = useState<string>(ICON_CHOICES[0]);
  const [tone, setTone] = useState(TONE_CHOICES[0]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    add({
      title: title.trim(),
      subtitle: subtitle.trim(),
      iconName,
      tone,
      url: url.trim() || undefined,
    });
    setTitle("");
    setSubtitle("");
    setUrl("");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-5 pb-16 pt-6 sm:px-8 sm:pt-10">
        <header className="mb-6 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="-ml-2 inline-flex items-center gap-1 rounded-xl px-2 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
            Home
          </Link>
          <ThemeToggle />
        </header>

        <h1 className="mb-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Settings
        </h1>
        <p className="mb-8 text-sm text-muted-foreground">
          Add custom app cards to the dashboard. Built-in apps live in code.
        </p>

        <section className="mb-10">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Add a new app
          </h2>
          <form
            onSubmit={submit}
            className="space-y-3 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border"
          >
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title (e.g. Recipes)"
              className="w-full rounded-xl bg-muted px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Short subtitle"
              className="w-full rounded-xl bg-muted px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Optional link URL"
              inputMode="url"
              className="w-full rounded-xl bg-muted px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />

            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">Icon</p>
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-9">
                {ICON_CHOICES.map((name) => {
                  const Icon = getIcon(name);
                  const active = iconName === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setIconName(name)}
                      className={`flex aspect-square items-center justify-center rounded-xl ring-1 transition ${
                        active
                          ? "bg-primary text-primary-foreground ring-primary"
                          : "bg-muted text-foreground ring-border hover:bg-accent"
                      }`}
                      aria-label={name}
                    >
                      <Icon className="h-5 w-5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">Color</p>
              <div className="flex flex-wrap gap-2">
                {TONE_CHOICES.map((t) => {
                  const active = tone === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTone(t)}
                      className={`h-9 w-9 rounded-full ring-2 transition ${toneClass[t]} ${
                        active ? "ring-foreground" : "ring-transparent"
                      }`}
                      aria-label={t}
                    />
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-semibold text-primary-foreground transition active:scale-[0.99]"
            >
              <Plus className="h-5 w-5" /> Add app
            </button>
          </form>
        </section>

        <section className="mb-10">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Your custom apps
          </h2>
          {apps.length === 0 ? (
            <p className="rounded-2xl bg-card p-6 text-center text-sm text-muted-foreground ring-1 ring-border">
              None yet. Add one above.
            </p>
          ) : (
            <ul className="space-y-2">
              {apps.map((a) => {
                const Icon = getIcon(a.iconName);
                return (
                  <li
                    key={a.id}
                    className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-sm ring-1 ring-border"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${toneClass[a.tone]} text-foreground`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-foreground">{a.title}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {a.url ? (
                          <span className="inline-flex items-center gap-1">
                            <ExternalLink className="h-3 w-3" />
                            {a.url}
                          </span>
                        ) : (
                          a.subtitle || "Placeholder page"
                        )}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(a.id)}
                      aria-label="Delete"
                      className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Built-in apps
          </h2>
          <ul className="space-y-2">
            {modules.map((m) => {
              const Icon = m.icon;
              return (
                <li
                  key={m.slug}
                  className="flex items-center gap-3 rounded-2xl bg-card p-3 ring-1 ring-border"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${toneClass[m.tone]} text-foreground`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-foreground">{m.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{m.subtitle}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
