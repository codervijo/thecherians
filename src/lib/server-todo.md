# Dropped server-side code (TanStack Start → Astro static)

The source at `genai/` was a TanStack Start app (SSR via Nitro/Cloudflare).
Astro here is configured for `output: 'static'`, so the framework-specific
server entry and SSR plumbing do not translate. They were intentionally
dropped during the port. Listed below for traceability.

## Dropped files

- `genai/src/server.ts` — TanStack Start SSR error-wrapper entry.
  TODO: Astro static has no custom server entry. If SSR is ever needed,
  add an Astro adapter (`@astrojs/cloudflare`) and re-introduce as
  middleware — do not port verbatim.
- `genai/src/start.ts` — TanStack Start client/server bootstrap.
  TODO: not applicable to Astro; islands are mounted per-page via
  `client:load` instead.
- `genai/src/router.tsx` — TanStack Router + React Query client wiring.
  TODO: replaced by Astro file-based routing. React Query was only used
  to provide a `QueryClient` context that the ported pages never query;
  dropped.
- `genai/src/routeTree.gen.ts` — generated TanStack route tree. N/A.
- `genai/src/routes/__root.tsx` — root shell, `<head>` management, 404 &
  error boundaries. Ported: the `<head>` meta moved into
  `src/layouts/Layout.astro` + `src/pages/index.astro`; the 404 copy moved
  to `src/pages/404.astro`. The runtime error boundary (Lovable error
  reporting) was dropped.
- `genai/src/lib/config.server.ts` — server-only config. TODO: re-add as
  build-time env if any server config is reintroduced.
- `genai/src/lib/api/example.functions.ts` — TanStack server functions.
  TODO: port to Astro endpoints (`src/pages/**/*.ts`) or an external API
  if/when real server logic is needed.
- `genai/src/lib/lovable-error-reporting.ts`,
  `genai/src/lib/error-capture.ts`,
  `genai/src/lib/error-page.ts` — Lovable/host-specific error telemetry.
  Dropped (vendor tooling, not operator-visible content).

## Not ported (unused by operator-visible pages)

- `genai/src/components/ui/**` — full shadcn/ui kit. None of the ported
  pages/modules import from it (they use raw elements + lucide icons), so
  the kit was not copied. Re-add per-component via shadcn if needed.
- `genai/src/hooks/use-mobile.tsx` — only consumed by the unused ui kit.
