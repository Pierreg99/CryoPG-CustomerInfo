# ASTRA V5 — Project Intelligence Workspace

![ASTRA V5](../assets/brand/astra-v5.svg)

[Workspace source](../workspace.html) · [200-phase continuation](../ROADMAP-V5.md) · [Deutsch](de/workspace.md) · [English](en/workspace.md)

## Architecture and data boundaries

`workspace.html` loads local CSS and two scripts. The versioned core is deterministic and independent of browser storage. The UI holds project state in memory only. Explicit import and export use JSON; text export and clipboard are separate actions. Refresh clears state unless the visitor has exported a file. There is no model API, account, backend or automatic sending. The CSP disables network connections from this page; the hosting provider may still process ordinary page requests. The public repository is not a private customer workspace.

| Field | Contract |
|---|---|
| version | integer 1 |
| project | name 100, objective 1500, success 1000, budget 100, timeline 100 characters |
| scope | six integers from 0 to 3 |
| tasks | at most 50, unique integer IDs, 140-character titles |
| priority | must / should / could |
| status | todo / doing / done |

Invalid imports leave state unchanged. Valid imports replace it; export before importing if you need to keep the current plan. The file is not encrypted. Never enter credentials or sensitive personal data. Scope score is a simple sum, not a quotation, risk score, timeline or AI assessment.

## Validation and release

- `python3 scripts/check.py` validates references, SVGs and the three roadmap sequences.
- `node tests/workspace.test.cjs` validates the core including invalid input.
- `node tests/workspace-browser.test.cjs` runs Chromium after the pinned Playwright dependency is installed. It exercises three viewport widths, task moves, JSON export/import, localization, no-script mode and privacy invariants.
- Manual review: real mobile devices, assistive technology, print/PDF layout and clipboard permissions.
- Owner review: business identification, privacy notices, commercial terms and publishing permissions.
- Production release: configure hosting, test actual deployment and review all owner gates.

No external Astra/Codex execution is claimed. No live hosting or legal compliance certification is implied. Rollback by reverting the V5 feature PR.
