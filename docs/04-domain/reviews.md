# Reviews

> RF-SITE-26…29, RF-HUB-49, RF-TECH-96. Contract: [`review.schema.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/review.schema.json).

Only people with a finished repair can leave a review, once, and the site shows all of them that are not abusive.

## Life of a review

```mermaid
stateDiagram-v2
  [*] --> Convite: Tech, at delivery
  Convite --> Pendente: client sends the form
  Pendente --> Aprovada: owner, in the Hub
  Pendente --> Removida: owner, with a reason
  Aprovada --> Publicada: next "Publicar site"
  Publicada --> Removida: owner, with a reason
  Removida --> [*]
```

- The link is `https://castrosfix.pt/avaliar#{token}`. The token is 128 random bits. Being in the fragment, it never reaches the page server or its logs.
- The invite holds the device type and the month, copied into the review. The rules refuse a review that says otherwise.
- **One review per invite**: the review uses the token as its id, and visitors can create but not change.
- Invites do not expire. An unused one contains nothing personal.

## Moderation

| Reason | Example |
|---|---|
| `spam` | Advertising, meaningless text |
| `insult` | Offensive language against anyone |
| `personalData` | A phone number, a full name, an address |
| `clientRequest` | The author asks for it |

There is **no reason for "negative"**, in the interface, in the contract or in the rules. The owner cannot edit what a client wrote either.

## On the page

- Heading: "Avaliações de clientes com reparação concluída", with a link to the moderation rules.
- Newest first (month, then publication order). No filter by stars.
- Average of every published review, one decimal, rounded half-up. Hidden below 3 reviews.
- Short name as written by the client, stars with a text alternative ("4 em 5 estrelas"), comment, device type, month.
- No `AggregateRating` markup: search engines do not accept reviews collected by the business itself, and it would present the hobby as one.

## Privacy

The name shown is chosen by the client, and the form suggests a first name and an initial. Withdrawal: [RB-13](https://github.com/castros-labs/castros-hub/blob/main/docs/06-operations/runbooks.md#rb-13--close-the-sites-forms-or-withdraw-something-published). Old published versions contain the review too, so they are deleted with it.
