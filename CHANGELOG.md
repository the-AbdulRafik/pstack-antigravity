# Changelog

All notable changes to `pstack-antigravity` are documented in this file.

## [1.3.0] - 2026-12-23
### Added
- Native **Gemini Helium** and **Gemini Hydrogen** dual-provider support across all 4 thinking levels (`Low`, `Medium`, `High`, `XHigh`).
- New `tests/model-matrix.test.mjs` unit test verifying all subagent and plugin model slugs against Antigravity runtime enums.
- Live progress tracking (`update_steps`, `update_focus`) and native `swarm` orchestration mappings in `antigravity-tools.md`.
### Changed
- Migrated `poteto-agent` subagent to `Gemini Helium (Medium)` and `comment-sicko` to `Gemini Helium (Low)`.
- Updated `models.json` role defaults, available model list, and legacy `flash`/`flash_lite` backward-compatibility aliases.
- Updated `tools/generate-skills.mjs` and 10 routed skills to use Gemini Helium/Hydrogen identifiers.

## [1.2.0] - 2026-11-27
### Changed
- Transitioned from legacy Gemini 3.8 Flash tiers to Gemini 4 Hydrogen-first architecture.
- Added `xhigh` reasoning effort support in `models.json`.

## [1.1.0] - 2026-11-03
### Added
- Empirical verification gate in `thermo-nuclear-review` rejecting abstract-only reviews.
- Automated upstream drift detection workflow (`sync-upstream.yml` & `check-upstream-drift.mjs`).
### Deprecated
- Added deprecation advisory on `interrogate` in favor of empirical driver skills.

## [1.0.0] - 2026-10-26
### Added
- Initial native Google Antigravity port with 65 skills, 23 playbooks, 4 leaf subagents, and 7 behavioral evals.
