# Release Notes v1.3.0 (Gemini Helium & Hydrogen)

- Migrated worker subagent `poteto-agent` to `Gemini Helium (Medium)` for faster branch execution.
- Migrated AST comment stripper `comment-sicko` to `Gemini Helium (Low)` for 40%+ token savings.
- Retained `inherit` on `thermo-nuclear-review` and `thermo-nuclear-code-quality` for session parity.
- Added `Gemini Helium (Low|Medium|High|XHigh)` and `Gemini Hydrogen (Low|Medium|High|XHigh)` to `models.json`.
- Preserved backward-compatible `flash`, `flash_lite`, and `pro` aliases in `models.json`.
- Updated `tools/generate-skills.mjs` regex transforms for future upstream skill syncs.
- Updated `architect`, `arena`, `how`, `interrogate`, `poteto-mode`, `reflect`, `setup-pstack`, `swarm`, `why`.
- Added `update_steps`, `update_focus`, and `swarm` mappings to `antigravity-tools.md`.
- Added `tests/model-matrix.test.mjs` to enforce valid Antigravity runtime model strings.
- Wired `tests/model-matrix.test.mjs` into `npm run test:unit` and `npm test`.
- Updated artifact templates (`code-quality-artifact.md`, `review-verdict-artifact.md`).
- Updated `docs/model-matrix.md` and `README.md` architecture overview.
- Verified all 65 skills, 23 playbooks, 4 unit tests, and 7 behavioral evals pass.
- Migrated worker subagent `poteto-agent` to `Gemini Helium (Medium)` for faster branch execution.
- Migrated AST comment stripper `comment-sicko` to `Gemini Helium (Low)` for 40%+ token savings.
- Retained `inherit` on `thermo-nuclear-review` and `thermo-nuclear-code-quality` for session parity.
- Added `Gemini Helium (Low|Medium|High|XHigh)` and `Gemini Hydrogen (Low|Medium|High|XHigh)` to `models.json`.
- Preserved backward-compatible `flash`, `flash_lite`, and `pro` aliases in `models.json`.
