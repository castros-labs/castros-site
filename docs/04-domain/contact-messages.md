# Contact messages

> RF-SITE-43, 44, RF-HUB-55. Contract: [`site-message.schema.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/site-message.schema.json). Decision to open them before the final test: [ADR-0016](https://github.com/castros-labs/castros-hub/blob/main/docs/adr/0016-contact-messages-before-final-test.md).

A message is a question to the owner. It is not a [quote request](quote-requests.md): it has no device and never becomes a work order by itself.

## Fields

| Field | Page label | Rule |
|---|---|---|
| `name` | Nome | 1–80 characters |
| `contactBy` + `email` or `phoneE164` | E-mail ou telemóvel | **One field**. With an `@` it is an e-mail (lower case, ≤ 254). Otherwise a phone: spaces, dots, dashes and brackets are ignored, `00` becomes `+`, and 9 digits starting with 2, 3 or 9 get `+351`. Any other country needs its prefix |
| `message` | Mensagem | 1–1000 characters |
| `consent` | Li e aceito a política de privacidade | Must be ticked by the visitor |
| `lang` | — | Language of the page, so that the owner answers in it |

The help text asks not to write passwords or unlock codes. The page never asks for an address.

## Sending

One atomic commit writes `messages/{messageId}` and moves `messageLimits/{UTC day}` by one. It goes by REST, without an API key: the rules decide. The id has 20 random characters and is generated **once per visit to the page**, so sending again can never create a second message.

| Answer | Meaning | What the visitor sees |
|---|---|---|
| Accepted | Recorded | "Mensagem enviada", in place of the form |
| Refused | Closed, daily cap reached, or invalid data | The text stays, "não conseguimos receber mensagens por aqui" and "Enviar por WhatsApp" with the message already written |
| No answer in 15 s, or an error of the service | Offline, or quota exhausted | The text stays, "tente de novo", and the same WhatsApp button |
| Refused after an attempt without an answer | The first one may have arrived | "A mensagem pode já ter chegado", and the same WhatsApp button |

Without JavaScript the form is not shown, and the three contacts of the page are enough.

## Abuse

- **Honeypot**, as in the quote requests: if it is filled, the page pretends to succeed and sends nothing.
- **50 messages a day**, enforced by the rules and counted apart from the quote requests.
- **`site/settings.messagesOpen`**, the switch "Receber mensagens do site" of the Hub. Off, or missing, everything is refused at once.

## Retention

A message is deleted by the owner, or 90 days after it was sent, when the owner opens the page Mensagens of the Hub. It is never part of a backup.
