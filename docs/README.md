# Documentation — public site

| # | Document | Language | Content |
|---|---|---|---|
| 01 | [Requirements](01-requirements.md) | PT | 17 user stories (`US-SITE`), 44 functional requirements (`RF-SITE`) |
| 02 | [Gherkin](02-gherkin.md) | PT | Contact message · quote request · review by invite · repair tracking · publication · daily caps |
| 03 | [Traceability](03-traceability.md) | PT | `US → RF → test case`, RNF coverage |
| 04 | [Domain rules](04-domain/) | EN | [Contact messages](04-domain/contact-messages.md) · [Publishing](04-domain/publishing.md) · [Quote requests](04-domain/quote-requests.md) · [Reviews](04-domain/reviews.md) · [Repair tracking](04-domain/repair-tracking.md) · [Statistics](04-domain/statistics.md) |
| 05 | [Architecture](05-architecture.md) | EN | Astro, repo layout, Firestore calls, CSP, contact file, CI |
| 06 | [Screens](06-screens.md) | EN | The eleven pages, on a phone and on a computer |
| 07 | [Seed data](07-seed-data.md) | EN | Fictitious contacts, prices, reviews and requests |

## Related documents in castros-hub

| Topic | Link |
|---|---|
| Why contact messages open before the final test | [ADR-0016](https://github.com/castros-labs/castros-hub/blob/main/docs/adr/0016-contact-messages-before-final-test.md) |
| Why a separate project, no App Check, no cookies | [ADR-0015](https://github.com/castros-labs/castros-hub/blob/main/docs/adr/0015-public-site-separate-project.md) |
| Schema of the public project | [firestore-schema.md](https://github.com/castros-labs/castros-hub/blob/main/docs/03-data/firestore-schema.md#public-project) |
| Who can read and write what | [security-rules.md](https://github.com/castros-labs/castros-hub/blob/main/docs/03-data/security-rules.md#public-project) |
| Publication flow | [seq-site-publish.md](https://github.com/castros-labs/castros-hub/blob/main/docs/04-flows/seq-site-publish.md) |
| Request → WO → tracking → review | [seq-lead-to-wo.md](https://github.com/castros-labs/castros-hub/blob/main/docs/04-flows/seq-lead-to-wo.md) |
| Site module of the Hub (RF-HUB-44…55) | [cross-cutting-requirements.md](https://github.com/castros-labs/castros-hub/blob/main/docs/01-requirements/cross-cutting-requirements.md) |
| Requests, tracking and invites in the Tech app | [castros-tech public-site](https://github.com/castros-labs/castros-tech/blob/main/docs/04-domain/public-site.md) |
| Contracts (`site-message`, `site-content`, `lead`, `review`, `public-tracking`) | [contracts/](https://github.com/castros-labs/castros-hub/tree/main/contracts) |
| Brand and design | [brand/](https://github.com/castros-labs/castros-hub/blob/main/brand/README.md) |

## Shared test vectors (`castros-hub/contracts/test-vectors/`)

| File | Rule |
|---|---|
| `public-tracking.json` | Normalisation of the WO number and the contact, and the SHA-256 document id |

## Future ideas

| Idea | Notes |
|---|---|
| Price simulator | Brand → model → fault, fed by the price book of Castro's Tech. Client prices only |
