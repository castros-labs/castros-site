# Publishing

> RF-SITE-12…15, RF-HUB-44…50. Full sequence: [seq-site-publish.md](https://github.com/castros-labs/castros-hub/blob/main/docs/04-flows/seq-site-publish.md). Contract: [`site-content.schema.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/site-content.schema.json).

The owner edits a draft in the Hub and publishes numbered, immutable versions. The site only knows versions.

## What decides whether a page exists

| Switch in the version | Effect when off |
|---|---|
| `features.quoteRequests` | No form. "Pedir orçamento" opens WhatsApp |
| `features.tracking` | No tracking page and no link to it |
| `features.reviews` | No reviews block, page or link |
| `features.works` | No works page or link. Also absent when `works` is empty |
| `travel.offered` | No mention of pick-up, visits or fees |

Two switches act on the forms, at different speeds:

- `features.*` is part of a version, so it needs a publication. It decides the **pages**.
- `site/settings.formsOpen` is read by the rules at the moment of writing. It decides whether anything is **accepted**, at once. A page that is still up falls back to WhatsApp when the write is refused.

## The job

1. Read `site/published`. Compare its `latestVersion` and the current commit with the online `version.json`. Equal: stop.
2. Read `site/published/versions/{n}` and each photo it names.
3. Validate with the generated Zod schema. Recompute the checksum: SHA-256 of the canonical JSON without `checksum` and `publishedAt`, the same rule as the test catalog.
4. Refuse forbidden words (RF-SITE-39) and photos that are missing, not WebP or over 200 KB.
5. Build, write `version.json`, check the size budget, deploy.

Any failure stops the job before the deploy. The site keeps the previous version, and GitHub notifies the owner by e-mail.

## Timing

Hourly at minute 37, away from the full hour, when GitHub's queue is busiest and scheduled runs are often late. "Run workflow" publishes at once. GitHub disables schedules after 60 days without repository activity; the weekly `keepalive` job prevents it.
