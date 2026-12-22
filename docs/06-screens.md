# Screens

> Eleven pages. Those of S0 exist in Portuguese and English. Phone first (360 px). Content is at most 1200 px wide. Design: [brand](https://github.com/castros-labs/castros-hub/blob/main/brand/README.md): black `#050505` header and footer with the white logo, large dark repair photos with white text, then white and black sections, Inter, one main action per page.

## Common parts

- **Header** (black, always visible): white logo, tabs ("Início", "Serviços", "Como funciona", "Sobre", "Contactos"; "Trabalhos" and "Avaliações" join in S2, when they have content), PT / EN, button "Pedir orçamento". Up to 900 px, the tabs go to a second row, which slides sideways on a phone. No JavaScript.
- **Contact bar** (phone): WhatsApp and Ligar, fixed at the bottom of every page.
- **Footer** (black): area, pages, the three contacts, "Privacidade" and, later, "Acompanhar reparação" (S2).
- **Focus** visible on every control, "Saltar para o conteúdo" as the first link.

## Pages

| # | Page | Address | Content | Main action | Phase |
|---|---|---|---|---|---|
| 1 | Início | `/` · `/en` | Photo with the headline, four guarantees, device tiles, the four steps, about. **S2:** plus the latest reviews | Pedir orçamento | S0 |
| 2 | Serviços | `/servicos` · `/en/services` | **S0:** one block per category with photo and common faults. **S1:** plus "a partir de 35 €" or "Sob orçamento" and note | Pedir orçamento | S0 |
| 3 | Como funciona | `/como-funciona` · `/en/how-it-works` | Numbered steps, 90-day warranty, six frequent questions | Pedir orçamento | S0 |
| 4 | Trabalhos | `/trabalhos` | Before/after pairs: side by side on a computer, stacked on a phone, labelled "Antes" and "Depois" | — | S2 |
| 5 | Avaliações | `/avaliacoes` | Origin and moderation text, average, list | — | S2 |
| 6 | Pedir orçamento | `/orcamento` | Form in one column, about two minutes. Confirmation on the same page | Enviar pedido | S2 |
| 7 | Acompanhar reparação | `/acompanhar` | Number and contact, then the state card | Ver estado | S2 |
| 8 | Contactos | `/contactos` · `/en/contact` | Three contact cards, message form, area, pick-up and delivery note, what to say first. **S1:** plus travel fees | WhatsApp | S0 |
| 9 | Privacidade | `/privacidade` · `/en/privacy` | Controller, data, purposes, terms, rights. In the footer and beside the consent, not in the menu | — | S0 |
| 10 | 404 | — | "Esta página não existe", in both languages, with a link to each home page | Ir para o início | S0 |
| 11 | Sobre | `/sobre` · `/en/about` | The brand and the way of working, without the owner's name or face | WhatsApp | S0 |

`/avaliar` (the review form) is reached only by its link. It is not in the menu or in the sitemap.

## Home page

```
Phone                          Computer
┌──────────────────────────┐   ┌────────────────────────────────────────────────┐
│ castro's          PT│EN  │   │ castro's   Início Serviços … PT│EN  [Orçamento] │
│ Início Serviços Como fu… │   ├────────────────────────────────────────────────┤
├──────────────────────────┤   │ Avariou?                                       │
│        (photo)           │   │ Nós reparamos.               (photo)           │
│ Avariou?                 │   │ [Pedir orçamento] [Ligar]                      │
│ Nós reparamos.           │   ├────────────────────────────────────────────────┤
│ Telemóveis, portáteis…   │   │ Gratuito │ 90 dias │ Preço antes │ Recolha     │
├──────────────────────────┤   ├────────────────────────────────────────────────┤
│ [ WhatsApp ]  [ Ligar ]  │   │ (photo) Telemóveis │ (photo) Portáteis │ …      │
└──────────────────────────┘   └────────────────────────────────────────────────┘
```

Below, on both: the six device tiles, the four steps on black, "Reparar antes de deitar fora" and a closing call to action with a photo.

## States

| Page | Loading | Empty or not found | Error |
|---|---|---|---|
| Contactos (message) | Button "A enviar…" | "Mensagem enviada", in place of the form | The text stays; WhatsApp with the message already written |
| Pedir orçamento | Button "A enviar…", disabled | — | The text stays; WhatsApp with the request already written |
| Acompanhar | "A procurar…" | "Não encontrámos uma reparação com estes dados" and the contacts | "Não foi possível consultar agora", contacts |
| Avaliar | Button disabled | "Este link não é válido ou já foi usado" | The text stays, "Tentar de novo" |

Messages are announced to screen readers (`aria-live`), and focus moves to the first field with an error.
