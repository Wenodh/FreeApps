# Permanent Free-Only Policy

This is a foundational constraint for maintainers, contributors, agents, build tooling, dependencies, deployment, and all future features.

## Absolute prohibition
FreeApps must never introduce, activate, or rely on:
- Paid or billable APIs.
- Paid hosting, compute, storage, databases, or infrastructure.
- Usage-based services that can generate charges.
- Paid subscriptions or developer tooling.
- Free trials that require conversion to a paid plan.
- Services requiring a payment method to retain core functionality.
- Paid dependencies, SDKs, plugins, or proprietary hosted features.

This rule cannot be overridden by a later approval or request. If a feature requires a violation, redesign, replace, or defer it.

## External service evaluation
Before any external service is considered, document its provider, product, license/terms, no-cost limits, payment-method requirements, quota behavior, exit strategy, and local/self-hosted alternatives.

A free tier is acceptable only within documented limits. Never exceed those limits.

## Preferred approach
Static hosting and export; local-first functionality; version-controlled data; browser-native APIs; open-source dependencies with compatible licenses; no mandatory third-party accounts; no paid AI/search APIs; no required backend initially.

## Build and deployment
Do not enable billing or paid add-ons. Use only verified free allowances and stop or redesign before any quota could cause charges.

## Third-party software
Listings may describe third-party products with paid tiers if limitations are accurately disclosed. FreeApps itself must not depend on purchasing them. Self-hosting open-source software may still have operating costs; never imply otherwise.

## Enforcement
Reject changes that violate this policy. Review dependencies, lockfiles, and deployment configuration for unexpected additions.
