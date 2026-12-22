# Repair tracking

> RF-SITE-22…25, RF-TECH-94…95. Contract: [`public-tracking.schema.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/public-tracking.schema.json) · Vectors: [`public-tracking.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/test-vectors/public-tracking.json).

The client opens the link received by WhatsApp or e-mail, confirms a contact, and sees the state of the repair.

## Lookup

1. **Normalise the number**: trim, upper case, complete it (`42`, `wo-42` → `WO-0042`).
2. **Normalise the contact**: an e-mail is trimmed and lower-cased; a phone becomes E.164 (`00` → `+`, 9 Portuguese digits get `+351`).
3. `id = SHA-256("WO-0042|+351910000001")`, in hexadecimal, computed with the browser's Web Crypto.
4. `get publicTracking/{id}`: one read. Lists are refused by the rules.

The link carries only the number (`/acompanhar?wo=WO-0042`). The contact is typed by the client, never placed in the address and never sent: only the hash leaves the browser. There is one document per contact of the client, so both the phone and the e-mail work.

## Public labels

| `status` | Label | Explanation |
|---|---|---|
| `received` | Recebido | O equipamento deu entrada. |
| `diagnosing` | Em diagnóstico | Estamos a descobrir a causa da avaria. |
| `awaitingApproval` | À espera da sua resposta | O orçamento foi enviado. |
| `awaitingParts` | A aguardar peças | As peças estão encomendadas. |
| `awaitingRepair` | Na fila para reparação | Já temos tudo para começar. |
| `repairing` | Em reparação | O equipamento está na bancada. |
| `ready` | Pronto a levantar | Combine a entrega por mensagem. |
| `delivered` | Entregue | Com a data do fim da garantia, quando existe. |
| `closed` | Processo terminado | Sem reparação. Contacte-nos se tiver dúvidas. |
| `inWarranty` | Em garantia | O equipamento voltou e está a ser revisto. |

Under the label: device type, date of arrival, date of the last change. After delivery, "Garantia até {data}".

## What it never shows

Name, contact, fault, diagnosis, price, model, serial number, photos. None of it is in the document, so a mistake in the page cannot reveal it.

**Accepted risk.** Someone who knows a client's phone or e-mail can try work order numbers until one answers, and would learn the state, the dates and the device type. The page says the same thing for a wrong number, a wrong contact and a deleted repair, so a failed try teaches nothing.

## Freshness and retention

Castro's Tech and the Hub write the document on each change of state. If the phone is offline, the page shows the previous state until it syncs. Documents are deleted 90 days after the warranty ends (or after delivery or closure without a warranty), and at once when the client is anonymised.
