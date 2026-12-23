# castro's — public site

> The public site of the **castros-labs** repair hobby, at `castrosfix.pt`: what is repaired, how it works, contacts, prices, free quote requests, repair tracking, reviews and before/after photos. Static, in Portuguese and English, without cookies. From phase S1 on, its content is edited and published from [Castro's Hub](https://github.com/castros-labs/castros-hub).

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Status](https://img.shields.io/badge/status-specification-orange)
![Stack](https://img.shields.io/badge/stack-Astro%20%2B%20TypeScript-BC52EE)
![Cookies](https://img.shields.io/badge/cookies-none-success)
![Cost](https://img.shields.io/badge/running%20cost-0%E2%82%AC-success)

## What it does

| Area | Highlights | Phase |
|---|---|---|
| **Pages** | Home behind the QR of the business cards, services, how it works, about and contacts, in Portuguese and English | S0 |
| **Contact messages** | Form on the contact page, read and answered in the Hub. Privacy page | S0 |
| **Prices** | Prices "a partir de", travel fees | S1 |
| **Publishing** | The Hub writes an immutable version; an hourly job builds static pages and deploys them without any stored key | S1 |
| **Quote requests** | Short form, no account. The request reaches Castro's Tech and becomes a client and a work order | S2 |
| **Repair tracking** | WO number + phone or e-mail. Shows the state and the dates, nothing else | S2 |
| **Reviews** | Only from finished repairs, one per link, negative ones included | S2 |
| **Statistics** | One anonymous count per visit, no cookies, no identifiers, no third parties | S2 |

## Documentation

Start at **[docs/README.md](docs/README.md)**.

- Requirements: [US / RF](docs/01-requirements.md) · [Gherkin](docs/02-gherkin.md) · [Traceability](docs/03-traceability.md)
- Domain: [contact messages](docs/04-domain/contact-messages.md) · [publishing](docs/04-domain/publishing.md) · [quote requests](docs/04-domain/quote-requests.md) · [reviews](docs/04-domain/reviews.md) · [repair tracking](docs/04-domain/repair-tracking.md) · [statistics](docs/04-domain/statistics.md)
- [Architecture](docs/05-architecture.md) · [Screens](docs/06-screens.md) · [Seed data](docs/07-seed-data.md)

The decision to keep public data in its own Firebase project ([ADR-0015](https://github.com/castros-labs/castros-hub/blob/main/docs/adr/0015-public-site-separate-project.md)), its security rules, the contracts and the Site module of the Hub live in [`castros-hub`](https://github.com/castros-labs/castros-hub).

## Tech stack

Astro (static output) · TypeScript · plain CSS · Inter, self-hosted · Zod types generated from the castros-hub contracts · Firestore REST API for the few dynamic parts (no Firebase SDK) · Firebase Hosting.

## Getting started

Node 26. No Firebase project or account is needed. In development, the message form talks to the emulator of the public project: run `npx firebase emulators:start --only auth,firestore --project demo-castros-public --config firebase/public/firebase.json` in castros-hub. Without it, the form offers WhatsApp.

```bash
npm ci
npm run dev          # http://localhost:4321
npm run build        # static files in dist/
npm run site:check   # forbidden words, address, scripts, languages, links and size of dist/
npm run typecheck && npm run lint
```

The owner's contacts are in `src/config/contacts.json`. A wrong format fails the build, and a fictitious value fails `site:check`. The texts of both languages are in `src/content/site.ts`.

The photos in `src/assets/photos` are from Unsplash, under the [Unsplash License](https://unsplash.com/license) and not the MIT one. Authors and sources: [credits.json](src/assets/photos/credits.json).

## Conventions

Trunk-based development, Conventional Commits, English code and docs, PT-PT requirements and pages. No secrets: the deploy is keyless. **No real people, shops or devices** in documentation, fixtures or screenshots. The only real data in this repository is the owner's public contact file.

## License

[MIT](LICENSE)
