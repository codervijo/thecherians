import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ExternalLink } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { type CustomApp, getCustomApp, getIcon } from "@/lib/custom-apps";

export const Route = createFileRoute("/apps/custom/$id")({
  component: CustomAppPage,
  notFoundComponent: () => (
    <div className="p-8 text-center text-muted-foreground">App not found.</div>
  ),
});

function CustomAppPage() {
  const { id } = Route.useParams();
  const [app, setApp] = useState<CustomApp | undefined>(undefined);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setApp(getCustomApp(id));
    setLoaded(true);
  }, [id]);

  if (loaded && !app) throw notFound();
  if (!app) return null;

  const Icon = getIcon(app.iconName);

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
        <h1 className="mb-6 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {app.title}
        </h1>
        <div className="rounded-2xl bg-card p-6 text-center shadow-sm ring-1 ring-border">
          <Icon className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-4 text-sm text-muted-foreground">
            {app.subtitle || "Custom app placeholder."}
          </p>
          {app.url && (
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              Open link
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
