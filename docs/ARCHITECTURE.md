# Architecture

## Overview
FreeApps uses a static-first Next.js application with a shared TypeScript core. The first release requires no database, authentication provider, API server, or paid external service.

## Technology
- Next.js App Router with static export.
- React and TypeScript.
- Tailwind CSS.
- Version-controlled catalog data and Zod validation (when catalog implementation begins).
- Browser-local storage / IndexedDB for preferences.
- PWA capabilities.
- Tauri desktop packaging and Capacitor Android packaging.
- Vitest and Playwright when test suites are introduced.

## Boundaries
- **Presentation:** Next.js routes, layouts, accessible components, responsive styles.
- **Feature logic:** search, filtering, sorting, comparison, alternatives, local personalization.
- **Domain core:** application/category types, validation, normalization, business rules; no Next.js or platform-specific imports.
- **Data:** repository catalog at build time; local user preferences on-device.

## Static export constraints
The public web app must build with Next.js `output: "export"`. Avoid Server Actions, request-dependent Route Handlers, runtime server rendering, middleware requiring a server, server-side auth/database access, and image optimization requiring a Next.js image server. Generate known app/category routes at build time.

## Cross-platform
Reuse the same web UI and domain core:
- Web: static Next.js output.
- Desktop: Tauri shell around the static frontend.
- Android: Capacitor shell around the static frontend.

Isolate native capabilities behind small platform adapters. Do not fork core business logic.

## Data integrity
Validate catalog records. Every published listing needs a last-checked date and evidence URLs. Never infer licensing or platform support.

## Dependencies
Keep dependencies minimal. Review use case, maintenance, license, compatibility, and free-only compliance before adding any package or service.
