# ASTRA V4 / Customer platform

[← Customer center](../README.md) · [Expansion matrix](../ROADMAP-V4.md)

## Architecture

- Static progressive enhancement: the original site, SVG assets and bilingual content remain usable without a server.
- Advisor core: deterministic goal × domain lookup, 4 × 7 choices; does not use a model or claim individualized professional advice.
- Explicit apply action changes service and package, leaving customer text unchanged.
- Light/dark presentation is session-only. No automatic storage or dispatch of project briefs.
- Long email drafts fall back to existing copy and download tools. The 1,800-character threshold is a conservative compatibility heuristic, not a universal mail-client guarantee.
- Browser smoke suite checks responsive widths, language switch, filtering, advisor, export, theme, reset and no-script behavior.

## Validation

Run `python3 scripts/check.py`, `node tests/brief.test.cjs`, and `node tests/advisor.test.cjs`. For the browser test, install the pinned Playwright version used by CI, install Chromium, then run `node tests/browser.test.cjs`. The browser runner needs Python, Node and local port 8765. No production service or model API is used.

## Boundaries

Astra design/engineering guidance is not an external Codex run. A separate Codex-Environment handoff is not executed. Commercial terms, hosting, complete legal disclosures and manual assistive-technology validation remain owner/reviewer gates.
