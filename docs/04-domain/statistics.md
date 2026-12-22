# Statistics

> RF-SITE-32…34, RF-HUB-52. Stored in `siteStats/{UTC day}` of the public project.

The owner wants to know whether the printed cards and social networks bring people. That needs counts, not people.

## What counts as a visit

One write per visit, for the page where it **started**. All of these must be true:

1. The page was opened by navigation (`PerformanceNavigationTiming.type === 'navigate'`), not by reload or by going back.
2. The visitor did not come from another page of the site (`document.referrer` has another origin, or is empty).
3. The page has been visible for 5 seconds in total.
4. There was at least one touch, scroll, click or key.
5. `navigator.webdriver` is not true and the user agent is not a known crawler.

Nothing is stored in the browser to remember the visit. The price is some imprecision: whoever types the address twice counts twice.

## What is written

| Counter | Values |
|---|---|
| `total` | +1 |
| `pages.{page}` | +1 on one of `home`, `services`, `how`, `works`, `reviews`, `quote`, `tracking`, `contact`, `privacy` |
| `sources.{source}` | +1 on one of `direct`, `search`, `social`, `other` |
| `lastPage`, `lastSource` | The pair just counted, which lets the rules check that only those two moved |

`source` is worked out in the browser from the host of the referrer and a short fixed list. The referrer itself is never sent. An empty one is `direct`: typed addresses, messaging apps and **the QR of the business cards**. The cards were printed with the plain address, so their visits cannot be told apart. "Como nos conheceu?" in the quote form answers that question better.

## Why it cannot exhaust the quota

| Measure | Effect |
|---|---|
| One write per visit, not per page | Browsing the site costs nothing more |
| Signals of a person before writing | Most crawlers and link previews never write |
| Rules accept only +1, on fixed names, for today | A script cannot inflate a day with one request, or create other documents |
| **2000 a day** in the rules | 10% of the daily write quota. Beyond it, writes are refused and ignored |
| No `get()` in this rule | A refused count costs no extra read |

A deliberate attack can still spend the quota with refused requests, because rules cannot limit by IP. It would stop the forms and the tracking until the next day. The static pages and the owner's apps are not affected ([ADR-0015](https://github.com/castros-labs/castros-hub/blob/main/docs/adr/0015-public-site-separate-project.md)).

## Reading them

The Hub shows 30 days with 30 reads. A day at 2000 is shown as "2000 ou mais". Days are UTC, so in summer the visits between midnight and 01:00 in Lisbon count for the previous day.
