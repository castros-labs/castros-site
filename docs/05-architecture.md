# Architecture

> Static pages first. JavaScript only where a visitor writes or looks something up.

## Overview

```mermaid
flowchart LR
  subgraph build["GitHub Actions (castros-site)"]
    J["Publishing job<br/>Astro build"]
  end
  subgraph pub["Firebase public project"]
    P[("site/published<br/>versions · gallery")]
    F[("messages · leads · reviews<br/>publicTracking · siteStats")]
    H["Hosting castrosfix"]
  end
  V(["Visitor"])
  HUB["Castro's Hub"] -- "publishes version n" --> P
  P -- "read, no account" --> J
  J -- "OIDC, no key" --> H
  H -- "HTML, CSS, images" --> V
  V -- "5 small scripts, REST" --> F
```

## Repository layout

```
castros-site/
├── src/
│   ├── config/contacts.json      # the owner's real public contacts, and nothing else
│   ├── config/contacts.ts        # validates the file above and builds the links
│   ├── content/site.ts           # every text in Portuguese and English (S0; steps, services and area move to the Hub in S1)
│   ├── content/photos.ts         # which photo goes where
│   ├── assets/photos/            # original photos and credits.json
│   ├── i18n.ts                   # languages and the address of each page in each one
│   ├── config/firestore.ts       # public project; the emulator in `npm run dev`
│   ├── content/load.ts           # reads and validates the published version (build time only)
│   ├── contracts/                # generated in castros-hub, copied by contracts:pull
│   ├── domain/                   # pure functions: message (S0); trackingId, labels, visit source
│   ├── layouts/  components/  views/
│   ├── pages/                    # one line per address: Portuguese at the root, English in en/
│   └── scripts/                  # contact.ts (S0); quote.ts, review.ts, tracking.ts, visit.ts
├── public/                       # logo, favicon, Inter (subset, woff2), robots.txt
├── scripts/                      # contracts:pull, check-site (size budget, forbidden words)
├── firebase.json                 # Hosting only: headers, redirects, clean URLs
└── .github/workflows/            # ci, deploy, keepalive
```

In **S0** there is no `load.ts` or `contracts/`: the pages are built from the texts and photos of this repository, and `domain/message.ts` follows the `site-message` contract by hand. The only script is `contact.ts` (3 KB).

## Languages

- Portuguese is the default, at the root. English lives under `/en`, with translated addresses (`/servicos` ↔ `/en/services`). The table is in `src/i18n.ts`.
- The switch is a plain link to the same page in the other language. There is no detection, redirect, script or cookie, so the printed QR always opens Portuguese.
- The English texts have the type of the Portuguese ones, so a missing translation fails `astro check`. `hreflang` links and the sitemap tell search engines about both.
- The 404 page is one for both languages, because Hosting serves a single file.
- **S1**: the `site-content` contract has one language. It gets an English version of each text before the Hub starts publishing the site.

## Photos

`<Photo>` generates WebP files in several widths at build time, and the browser picks one. Only the photo at the top loads immediately. The dark shade over it keeps the text at AA contrast even over a white photo. To use another photo, replace the file and keep its name.

## Contact file

`src/config/contacts.json` is the only place with real data. The build validates it, and `site:check` refuses to pass with a fictitious value.

| Field | Example (fictitious) | Rule |
|---|---|---|
| `name` | `Técnico A` | Shown on the privacy page only |
| `phoneE164` | `+351910000001` | E.164 |
| `whatsappE164` | `+351910000001` | E.164. May differ from the phone |
| `email` | `contacto@example.com` | |
| `area.pt`, `area.en` | `Localidade A e arredores`, `Localidade A and nearby` | S0 only. From S1 on it comes from the published version. Never an address |
| `whatsappText.pt`, `whatsappText.en` | `Olá! Queria pedir um orçamento.` | Initial message, in the language of the page |

## Contracts

The Zod types are generated in castros-hub. `npm run contracts:pull` copies `src/contracts/*` from a **pinned commit** written in `contracts.lock.json`, and the CI fails when the copy differs from that commit. Changing a contract is two steps: merge it in castros-hub, then move the pin here.

## Firestore access

- **At build time**: plain `GET` on public documents.
- **In the browser**: `documents/{path}` to read one tracking document or one invite, and `documents:commit` for a message, a request, a review or a visit, with `REQUEST_TIME` and `increment` transforms. The Firebase SDK would add more weight than the whole page.
- No API key: Firestore accepts anonymous calls without one, and the rules decide.
- `npm run dev` always talks to the emulator (`demo-castros-public`, port 8180). `PUBLIC_FIRESTORE_HOST` and `PUBLIC_FIRESTORE_PROJECT` point a build there too, and `site:check` refuses such a build.
- Each script is loaded only on its page. `visit.ts` is on every page, waits for the signals of a person and uses `fetch` with `keepalive`.

## Security headers

| Header | Value |
|---|---|
| `Content-Security-Policy` | `default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'; upgrade-insecure-requests`. Pages with a script add `script-src 'self'; connect-src https://firestore.googleapis.com` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | camera, microphone, geolocation and payment off |
| `X-Content-Type-Options` | `nosniff` |
| `Strict-Transport-Security` | One year |

Today only `/contactos` and `/en/contact` have a script. Each has its own rule in `firebase.json`, after the general one: Hosting sends the last value that matches. `site:check` compares those rules with the pages that do have a script. A new page with a script needs one plain rule, because a pattern with a slash inside brackets matches nothing. Astro is configured not to inline styles or scripts, so no `unsafe-inline` is needed.

## Domain and hosting

- `castrosfix.pt` is the main address. `www.castrosfix.pt` is added to the same Hosting site as a redirect. HTTPS certificates are issued by Firebase.
- Clean URLs without a trailing slash. Assets with a hash in the name are cached for a year, pages for 5 minutes, `version.json` never.

## CI and deploy

| Workflow | Trigger | Steps |
|---|---|---|
| `ci.yml` | PR, push | `astro check`, lint, build with the seed content, `site:check` (both size budgets, forbidden words, languages, links, titles), contracts copy from S1 on |
| `deploy.yml` | Merge, and from S1 on every hour and by hand | [Publishing job](04-domain/publishing.md), signed in with GitHub OIDC as `hosting-deployer` of the public project ([RB-11](https://github.com/castros-labs/castros-hub/blob/main/docs/06-operations/runbooks.md)) |
| `keepalive.yml` | Weekly, from S1 on | Keeps the schedule enabled |

The GitHub environment `production` accepts only `main` and has no reviewer: the owner has already approved the content in the Hub and the code in the pull request. `dev` publishes to `castrosfix-dev` from S1 on.
