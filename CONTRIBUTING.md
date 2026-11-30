# Contributing to FreeApps

Thanks for helping build FreeApps in the open. Contributions of all sizes are welcome: bug reports, ideas, documentation, accessibility, responsive UI, code, tests, translations, and verified catalog research.

## Before contributing
1. Read the [README](README.md), [project overview](docs/PROJECT.md), and [architecture](docs/ARCHITECTURE.md).
2. Read the [permanent free-only policy](docs/FREE_ONLY_POLICY.md).
3. Search existing issues and pull requests.
4. Discuss substantial changes before implementation.

## Local development
Requirements: Node.js 24 LTS recommended, npm, and Git.

```bash
git clone https://github.com/Wenodh/FreeApps.git
cd FreeApps
npm install
npm run dev
```

Checks: `npm run lint`, `npm run typecheck`, and `npm run build`.

## Pull request expectations
- Use a clear title and explain the problem solved.
- Keep the change focused.
- Add/update tests where appropriate.
- Update documentation when behavior or architecture changes.
- Confirm no paid/billable service or dependency was introduced.
- Preserve static-export compatibility.
- Include screenshots for meaningful UI changes.
- State checks run and their results.

## Catalog contributions
Follow [Catalog Verification Guidelines](docs/CATALOG_GUIDELINES.md). Prefer official primary sources. Do not submit claims based only on search snippets, old reviews, or unverified community posts.

## Code style
Use strict TypeScript, semantic HTML, accessible labels, small components, and mobile-first layouts. Avoid unnecessary dependencies and abstractions.

## Community
Be respectful and constructive. Critique code and ideas, not people. Harassment, discrimination, spam, and personal attacks are not acceptable.

Contributions are provided under the repository's MIT License unless explicitly stated otherwise.
