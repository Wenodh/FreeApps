# Release Readiness Checklist

A release is ready only when the relevant platform-specific checks pass. Do not claim a platform is released merely because another platform builds.

## Product
- [ ] Initial scope and known limitations documented.
- [ ] All published catalog entries independently verified.
- [ ] No placeholder listing presented as verified.
- [ ] Official links checked.
- [ ] Freeware, open-source, and freemium labels accurate.

## Web
- [ ] Static export build succeeds.
- [ ] All routes work from a static host.
- [ ] Mobile, tablet, and desktop layouts checked.
- [ ] Keyboard navigation and visible focus checked.
- [ ] Reduced-motion preference respected.
- [ ] Metadata, manifest, and icons checked.
- [ ] Offline behavior tested if advertised.

## Desktop
- [ ] Windows, macOS, and Linux packaging checked on supported build environments.
- [ ] External links open safely.
- [ ] No unnecessary native permissions.
- [ ] Install, launch, update, and uninstall paths tested.

## Android
- [ ] Install and launch tested on a physical device.
- [ ] Back navigation and status bar behavior checked.
- [ ] External links and downloads behave correctly.
- [ ] App permissions are minimal and documented.

## Engineering
- [ ] Lint passes.
- [ ] Type checking passes.
- [ ] Automated tests pass.
- [ ] Production builds pass for each release target.
- [ ] Dependency and license review completed.
- [ ] No secrets, debug artifacts, or generated files committed.

## Permanent free-only policy
- [ ] No paid or billable service, API, dependency, or infrastructure introduced.
- [ ] No billing or payment method enabled.
- [ ] Free-tier limits and quotas reviewed.
- [ ] No feature depends on a paid trial or future upgrade.

## Release communication
- [ ] Changelog and known limitations prepared.
- [ ] Contribution and support links work.
- [ ] Release notes are accurate and do not overstate functionality.
