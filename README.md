# FreeApps

**Discover. Access. Download.**

FreeApps is a community-driven project to make useful free software easier to discover, understand, access, and compare across the web, desktop, and mobile.

> **Project status:** Early foundation / actively being built. The initial release is not yet available.

## What we're building

FreeApps is intended to be a trustworthy directory and discovery experience for useful software. It will help people:

- Discover applications by category, task, platform, and use case.
- Find alternatives to expensive or restrictive products.
- Understand whether an application is open-source, freeware, or freemium.
- Compare capabilities, limitations, platform support, and licensing.
- Visit official web applications and official download pages.
- Save useful applications locally without creating an account.
- Gradually access selected open-source tools through integrations where licensing and infrastructure permit.

The initial catalog target is **75 verified applications across 25 categories**. The web, desktop, and Android experiences are planned together, with a shared core and staged validation.

## What FreeApps is not

- It is not an installer mirror or an unauthorized software redistribution site.
- It does not claim that every listed product is fully free or open-source.
- It does not promise free hosted access to software that requires paid infrastructure.
- It is not an attempt to recreate mature products such as office suites, image editors, or design tools.
- It will not require accounts for the initial experience.

## Project principles

1. **Free-only, permanently.** No paid or billable APIs, hosting, infrastructure, subscriptions, trials that convert to paid plans, or dependencies. This restriction remains in force even if someone later suggests approving a paid service.
2. **Trust over quantity.** Listings must be checked against official sources and show their limitations clearly.
3. **Official sources first.** Link to publishers' official websites and download destinations. Do not mirror installers without explicit redistribution rights.
4. **Privacy by default.** No account is required for the initial product; local preferences stay on the user's device.
5. **Mobile-first.** Every core screen must work on phones, tablets, and desktops.
6. **Open collaboration.** Clear documentation, contribution guidelines, transparent decisions, and reviewable changes.
7. **Small, maintainable steps.** Build a useful foundation first and expand only when the current layer is reliable.

## Current technical direction

- Next.js App Router, React, and TypeScript.
- Static-first architecture that can be exported and hosted without a server.
- Tailwind CSS for styling; keep the initial component system lightweight.
- Version-controlled catalog data with schema validation.
- Browser-local storage for favorites and preferences.
- PWA support, with Tauri desktop and Capacitor Android packaging planned.
- Automated checks and tests using free/open-source tooling.

Exact dependency versions are maintained in `package.json` and should be updated deliberately after compatibility checks.

## Getting started

### Requirements

- Node.js 24 LTS recommended (Next.js requires Node.js 20.9 or newer).
- npm (included with Node.js).
- Git.

### Install and run

```bash
git clone https://github.com/Wenodh/FreeApps.git
cd FreeApps
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful commands

```bash
npm run dev       # Start the development server
npm run build     # Create the production static export
npm run start     # Run the Next.js production server locally (development verification only)
npm run lint      # Run ESLint
npm run typecheck # Run TypeScript checks
```

The production build is configured for static export and writes the deployable site to `out/`. Features that require a persistent Next.js server are intentionally out of scope for the initial architecture.

## Documentation

- [Project overview](docs/PROJECT.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Free-only policy](docs/FREE_ONLY_POLICY.md)
- [Catalog verification guidelines](docs/CATALOG_GUIDELINES.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Agent and contributor instructions](AGENTS.md)

## Contributing

Contributions are welcome: ideas, bug reports, accessibility improvements, documentation, design feedback, code, and verified catalog research.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Be respectful, explain the problem a change solves, and keep pull requests focused.

## License

The project source code is licensed under the MIT License. See [LICENSE](LICENSE). Third-party applications listed by FreeApps retain their own names, trademarks, assets, and licenses.
