import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { getModule } from "@/lib/modules";
import ThemeToggle from "@/components/ThemeToggle";

export const Route = createFileRoute("/apps/$name")({
  component: AppPage,
  notFoundComponent: () => (
    <div className="p-8 text-center text-muted-foreground">Module not found.</div>
  ),
  loader: ({ params }) => {
    const mod = getModule(params.name);
    if (!mod) throw notFound();
    return { title: mod.title };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData?.title ? `${loaderData.title} · Family Hub` : "Family Hub" }],
  }),
});

function AppPage() {
  const { name } = Route.useParams();
  const mod = getModule(name);
  if (!mod) return null;
  const Component = mod.component;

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
          {mod.title}
        </h1>
        <Component />
      </div>
    </div>
  );
}
