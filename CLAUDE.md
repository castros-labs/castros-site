# CLAUDE.md — castros-site

Talk to the owner in **European Portuguese (PT-PT)**. Code, comments, commit messages and READMEs are in English. Page texts are in PT-PT, the default, and in English.

## What this repo is

- The **public site** `castrosfix.pt`: Astro + TypeScript, static output. Only the forms, the tracking page and the visit counter talk to Firestore, and only to the **public** Firebase project ([ADR-0015](https://github.com/castros-labs/castros-hub/blob/main/docs/adr/0015-public-site-separate-project.md)).
- Contents, prices, photos and moderation are managed in the Site module of castros-hub. The rules of the public project are in `../castros-hub/firebase/public/`.
- **The documentation is the specification.** If code and docs disagree, ask the owner; when the decision changes, the docs change in the same PR.

## Where to look (read only what the current slice needs)

| Topic | File |
|---|---|
| User stories and RF-SITE-xx | `docs/01-requirements.md` |
| Gherkin scenarios | `docs/02-gherkin.md` |
| Contact messages, publishing, quote requests, reviews, tracking, statistics | `docs/04-domain/` |
| Repo layout, Firestore calls, CSP, contact file, CI | `docs/05-architecture.md` |
| Pages | `docs/06-screens.md` |
| Fictitious content for development | `docs/07-seed-data.md` |
| Logo and design | `../castros-hub/brand/README.md` |
| Contracts and hash vectors | `../castros-hub/contracts/README.md`, `../castros-hub/contracts/test-vectors/public-tracking.json` |

## How we work

1. Phases: **S0** (static site in two languages) now, **S1** after R0, **S2** after R2. One slice (a few RFs) per session. The site never blocks another release.
2. Start every slice in **plan mode**: read the RFs, Gherkin and domain docs of the slice, propose the plan, and wait for the owner's OK before writing code.
3. Implement until it **builds and opens in the browser**, on a phone width first. Typecheck and lint must be clean.
4. **No automated tests during the slices.** Everything is tested in the **Grande teste final** after R6. Do not add test files unless the owner asks.
5. One PR per slice, small commits, Conventional Commits. List the RF ids in the PR description.
6. **Never `git push`, deploy or publish without asking.**

## Rules that are never broken

- **The home address never appears**: not in pages, metadata, comments, commits or examples. Only the area.
- **The brand is always `castro's`**, in lowercase, also at the start of a sentence or title.
- **Never mention "fatura", "IVA" or "NIF"**, and never present the hobby as a company.
- **Quotes are always free.** Prices are final client prices, "a partir de". Never costs or margins.
- **No cookies, no browser storage, no third-party scripts, fonts or analytics.** The CSP enforces it.
- **Every page of the menu exists in Portuguese and in English** (`src/content/site.ts`, `src/i18n.ts`). Change both languages together.
- **Photos are files of this repository**, with author and source in `src/assets/photos/credits.json`. A stock photo is never presented as the owner's work.
- **The owner's real contacts live only in `src/config/contacts.json`.** Documentation, fixtures and examples use fictitious data ("Cliente A", "Localidade A").
- **Quote requests, reviews and tracking stay closed in production until the final test passes** (`site/settings.formsOpen`): a real request is real client data. The only exception is the message form of the contact page ([ADR-0016](https://github.com/castros-labs/castros-hub/blob/main/docs/adr/0016-contact-messages-before-final-test.md)), with its own switch.
- **Scripts only where `scripts/check-site.ts` and `firebase.json` allow them**: today, the two contact pages.
- **Negative reviews are never hidden.** The average counts every approved review.
- Text from visitors is shown as plain text, never as HTML.
- **0 €**: Firebase Spark, no Cloud Functions, no Cloud Storage. The domain is the only expense.
- **No stored keys.** Deploys use GitHub OIDC. Actions pinned by SHA; no `pull_request_target`.
- **Generated contract types are never edited here.** Change the schema in castros-hub and pull them again.
- **Design**: minimalist, simple and intuitive, following [`castros-hub/brand/README.md`](https://github.com/castros-labs/castros-hub/blob/main/brand/README.md) (logo, black `#050505` and white, Inter, WCAG AA).
