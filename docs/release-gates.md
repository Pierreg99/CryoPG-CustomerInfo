# Release gates / Freigabepunkte

| Gate | Owner | Evidence |
|---|---|---|
| SVG and link integrity | Engineering | python3 scripts/check.py |
| Brief core syntax and behavior | Engineering | node tests/brief.test.cjs |
| Mobile and desktop rendering | Reviewer | 320, 768, 1440 px screenshot comparison |
| Keyboard and screen reader | Reviewer | Both languages, filter, live status and form |
| Mailto and local exports | Reviewer | Explicit action, no automatic sending |
| Privacy and provider notices | Owner | Complete applicable legal and business information |
| Hosting | Owner | GitHub Pages configuration and smoke test |

No release claim until required manual and owner gates are complete. Rollback: revert the feature PR; the original roadmap and contact address are preserved.
