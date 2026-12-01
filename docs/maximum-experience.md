# Maximum Experience V3

## Implementation evidence

| Area | Source | Status |
|---|---|---|
| Illustrated project gallery | [DE](de/projects.md), [EN](en/projects.md) | Source implemented |
| Project search and category filters | [maximum.js](../assets/maximum.js) | Source implemented |
| Inquiry package and deliverable selection | [index.html](../index.html) | Source implemented |
| Live preview, copy, download | [proposal.js](../assets/proposal.js) | Source implemented |
| Shared brief formatting | [brief-core.js](../assets/brief-core.js) | Source implemented |
| Customer templates | [toolkit](toolkit.md) | Source implemented |
| Automated tests | [brief.test.cjs](../tests/brief.test.cjs) | Run locally or in CI |

## State matrix

| Component | States | Manual acceptance |
|---|---|---|
| Gallery | all, category, query, empty, JS unavailable | keyboard + touch + language |
| Brief | empty, partial, valid, preview, copy failure, download, mailto | verify no automatic sending |
| Templates | German, English | matching fields and no confidential data |

No storage or automatic email dispatch. Copy and download are explicit visitor actions. No invented pricing or completed client references. Existing 100-phase matrix remains in [ROADMAP](../ROADMAP.md).
