---
name: contract-semver-check
description: Classifies schema diffs in grocery-shared-contracts as PATCH, MINOR, or BREAKING MAJOR and identifies impacted consumer repos. Do not trigger when authoring new feature code.
---

# Contract SemVer Check
- **PATCH:** Docs, comments, or internal refactors with identical validation/types.
- **MINOR:** Backward-compatible additions (new optional fields, new exported schemas, widened inputs).
- **BREAKING MAJOR:** Removing/renaming fields, tightening validation, changing enum values, or narrowing optional -> required.
- Always explicitly list impacted consumers: `grocery-api`, `grocery-customer-web`, `grocery-store-admin`.
