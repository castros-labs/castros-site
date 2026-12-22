# Quote requests

> RF-SITE-16…21, RF-HUB-51, 53, RF-TECH-92…93. Contract: [`lead.schema.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/lead.schema.json). What happens after the request arrives: [castros-tech public-site](https://github.com/castros-labs/castros-tech/blob/main/docs/04-domain/public-site.md).

## Fields

| Field | Page label | Rule |
|---|---|---|
| `name` | Nome | 1–80 characters |
| `contactBy` | Como prefere ser contactado? | WhatsApp, telefone or e-mail. Decides which contact is required |
| `phoneE164` | Telefone | Normalised to E.164. 9 digits starting with 2, 3 or 9 get `+351`; other countries need the prefix |
| `email` | E-mail | Trimmed, lower case |
| `deviceCategory` | Equipamento | The eight categories of the contracts |
| `brandModel` | Marca e modelo | Optional, ≤ 80 |
| `problem` | O que se passa? | 1–1000 |
| `handover` | Entrega | "Levo o equipamento" or, when `travel.offered`, "Preciso de recolha" |
| `locality` | Localidade | Required for pick-up. The help text says: only the town, not the address |
| `source` | Como nos conheceu? | Cartão de visita, recomendação, redes sociais, pesquisa, já sou cliente, outro |
| `referredByName` | Quem recomendou? | Optional, shown for "recomendação" |
| `consent` | Li e aceito a política de privacidade | Must be ticked by the visitor |

The page never asks for an address, an unlock code, a serial number or photos. Photos go by WhatsApp after the request, because the public project has no file storage.

## Sending

One atomic commit writes `leads/{leadId}` and moves `leadLimits/{UTC day}` by one. The rules accept neither without the other.

1. Generate `leadId` (20 random characters) **once per form**, not per click. A retry after a network error reuses it, so it can never create a second request.
2. Read nothing: visitors cannot read the counter. The commit increments it on the server.
3. On success, show the confirmation. On refusal or no network, keep the text and offer WhatsApp with the request already written in the message.

| Answer | Meaning | What the visitor sees |
|---|---|---|
| Accepted | Recorded | "Pedido recebido" and what happens next |
| Refused | Forms closed, daily cap reached, or invalid data | "Não foi possível enviar por aqui. Envie por WhatsApp." |
| Refused on a retry | The first attempt had arrived | Same as above: the page cannot tell the difference, because it cannot read requests |
| No answer | Offline, or quota exhausted | Same message, plus "Tentar de novo" |

## Abuse

- **Honeypot**: a field that people do not see and screen readers skip. If it is filled, the page pretends to succeed and sends nothing.
- **50 requests a day**, enforced by the rules.
- **`formsOpen`** closes everything at once ([RB-13](https://github.com/castros-labs/castros-hub/blob/main/docs/06-operations/runbooks.md#rb-13--close-the-sites-forms-or-withdraw-something-published)).
- No CAPTCHA: it would bring cookies and third-party scripts.

## Retention

A request is deleted when it becomes a work order, when the owner discards it, or 90 days after it was made. The Hub and Castro's Tech do the cleaning when they open.
