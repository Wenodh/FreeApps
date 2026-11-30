# Agent Instructions

These rules apply to every coding agent and contributor.

## Mission
Build FreeApps as a trustworthy community project for discovering, understanding, comparing, accessing, and downloading useful free software.

## Permanent free-only rule
- Never introduce paid, billable, usage-metered, subscription, or trial-to-paid APIs, services, hosting, infrastructure, build tooling, or dependencies.
- This prohibition cannot be overridden by a later approval or request.
- Never enable billing, add payment methods, or exceed free-tier quotas.
- If a feature needs paid resources, redesign it, make it local-first, or defer it.
- Before adding an external service, document its license, genuine free limits, payment-method requirements, quota behavior, and exit strategy.

## Engineering rules
- Initial product is account-free, backend-free, and static-first.
- Preserve Next.js static-export compatibility. No Server Actions, request-dependent Route Handlers, runtime server rendering, or persistent-server requirements.
- Keep catalog types, validation, and business logic independent of Next.js and platform wrappers.
- Mobile-first: test 320px and wider; no horizontal overflow.
- Use strict TypeScript. Avoid `any`.
- Prefer browser/platform APIs and existing dependencies; avoid unnecessary packages.
- Never commit secrets, environment files, generated output, or local caches.
- Do not mirror third-party installers or assets without explicit permission.
- Distinguish open-source, freeware, and freemium accurately.
- Never invent licenses, ratings, download links, platform support, or verification dates.
- Maintain accessibility, keyboard operation, readable contrast, and reduced-motion support.

## Workflow
1. Inspect existing code before editing.
2. Make the smallest coherent change.
3. Add/update tests for behavior changes.
4. Run `npm run validate` (lint, typecheck, and production build), plus tests when present.
5. Review diffs for policy violations, secrets, scope creep, and accessibility regressions.
6. Update relevant documentation.
7. Report checks actually run; never claim unexecuted checks passed.

## Dependencies
Use stable releases only. Prefer exact direct dependency versions. Check compatibility and licensing before adoption. Do not add a package for trivial functionality.

## Pull requests
Keep changes focused, explain user impact, include screenshots for meaningful UI changes, and state verification steps. Never weaken checks to force a passing build.
