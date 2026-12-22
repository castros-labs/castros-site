# Seed data

> Fictitious content for development and examples. The full version is [`site-content.example.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/examples/site-content.example.json), used by local builds and by the CI, so nobody needs a Firebase project to run the site.

## Contacts

`Técnico A` · `+351910000001` · `contacto@example.com` · `Localidade A e arredores` (`Localidade A and nearby` in English). The CI and local builds may use the real contact file; examples and screenshots in the documentation may not.

## Prices

| Category | Repair | Price |
|---|---|---|
| Telemóveis | Substituição de ecrã | a partir de 60,00 € |
| Telemóveis | Substituição de bateria | a partir de 35,00 € |
| Telemóveis | Danos por água | Sob orçamento |
| Portáteis | Limpeza e pasta térmica | a partir de 25,00 € |

## Travel

| Distance | Fee |
|---|---|
| Até 5 km | Grátis |
| De 5 a 15 km | 5,00 € |

## Reviews

| Name | Stars | Comment | Device | Month |
|---|---|---|---|---|
| Cliente A. | 5 | Rápido e explicou tudo. | Telemóvel | 2026-11 |
| Cliente B. | 2 | Demorou mais do que o previsto. | Portátil | 2026-10 |

The negative one is there on purpose: the page must always be designed with it.

## Messages, requests and tracking

- Messages: [`site-message.example.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/examples/site-message.example.json) (Cliente A by phone, in Portuguese; Cliente C by e-mail, in English).
- Requests: [`lead.example.json`](https://github.com/castros-labs/castros-hub/blob/main/contracts/examples/lead.example.json) (Cliente A by WhatsApp, recommended by Cliente B; Cliente C by e-mail, with pick-up in Localidade A).
- Tracking: `WO-0042` with `+351 910 000 001` or `cliente.a@example.com`, state "Pronto a levantar" ([vectors](https://github.com/castros-labs/castros-hub/blob/main/contracts/test-vectors/public-tracking.json)).
