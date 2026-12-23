# Matriz de rastreabilidade — site público

> Tipos: **U** unitário · **V** vetor partilhado · **R** regras Firestore (emulador do projeto público) · **I** integração do job de publicação · **E** smoke E2E (Playwright + axe) · **CI** verificação estática no CI · **G** Gherkin · **M** manual. Tudo corre no Grande teste final. Cada RF tem pelo menos o caso `TC-SITE-NN`.

| US | RF | Resumo | Caso de teste | Tipo | Gherkin / vetor |
|---|---|---|---|---|---|
| US-SITE-01 | RF-SITE-01 | WhatsApp e Ligar no primeiro ecrã e em todas as páginas, sem JavaScript | TC-SITE-01 | E | — |
| US-SITE-01 | RF-SITE-02 | Três formas de contacto que abrem a app certa | TC-SITE-02 | M | — |
| US-SITE-01 | RF-SITE-03 | Zona em texto; nenhuma morada no HTML publicado | TC-SITE-03 | CI | — |
| US-SITE-02 | RF-SITE-04 | HTTPS; `www` e `http` redirecionam | TC-SITE-04 | M | — |
| US-SITE-02 | RF-SITE-05 | Contactos num só ficheiro, validado no build | TC-SITE-05 | CI | — |
| US-SITE-03 | RF-SITE-06 | Cabeçalho com abas e rodapé; só páginas ligadas | TC-SITE-06 | E | — |
| US-SITE-03 | RF-SITE-07 | Início com todos os blocos | TC-SITE-07 | E | — |
| US-SITE-04 | RF-SITE-08 | Preços "a partir de" e "Sob orçamento" | TC-SITE-08 | U+E | — |
| US-SITE-03 | RF-SITE-09 | Como funciona, pela ordem do Hub | TC-SITE-09 | E | — |
| US-SITE-05 | RF-SITE-10 | Contactos, zona e taxas conforme `travel.offered` | TC-SITE-10 | U+E | — |
| US-SITE-03 | RF-SITE-11 | 404, sitemap, robots, metadados | TC-SITE-11 | CI | — |
| US-SITE-06 | RF-SITE-12 | Build sem credenciais, contrato e checksum | TC-SITE-12 | I+G | PUB-01 |
| US-SITE-06 | RF-SITE-13 | Execução horária, manual e por merge | TC-SITE-13 | M | — |
| US-SITE-06 | RF-SITE-14 | Versão inválida não substitui o site | TC-SITE-14 | I+G | PUB-03 |
| US-SITE-06 | RF-SITE-15 | `version.json` e paragem quando nada mudou | TC-SITE-15 | I+G | PUB-02 |
| US-SITE-07 | RF-SITE-16 | Campos do formulário conforme as escolhas | TC-SITE-16 | E+G | ORC-01, 03, 04 |
| US-SITE-07 | RF-SITE-17 | Validação pelo contrato `lead` | TC-SITE-17 | U+G | ORC-01 |
| US-SITE-07 | RF-SITE-18 | Consentimento obrigatório | TC-SITE-18 | R+G | ORC-02 |
| US-SITE-07 | RF-SITE-19 | Confirmação; duplo toque cria um só pedido | TC-SITE-19 | E+G | ORC-01 |
| US-SITE-08 | RF-SITE-20 | Campo-armadilha, teto de 50 e alternativa WhatsApp | TC-SITE-20 | R+G | ORC-05, TET-01 |
| US-SITE-08 | RF-SITE-21 | Formulários fechados | TC-SITE-21 | R+G | ORC-06 |
| US-SITE-09 | RF-SITE-22 | Número da WO em várias formas; contacto fora do endereço | TC-SITE-22 | U+G | ACO-01, 03 |
| US-SITE-09 | RF-SITE-23 | SHA-256 no browser | TC-SITE-23 | V+G | `public-tracking.json`, ACO-03 |
| US-SITE-09 | RF-SITE-24 | Etiqueta, tipo e datas; nada mais | TC-SITE-24 | E+G | ACO-01 |
| US-SITE-09 | RF-SITE-25 | Mesma resposta para tudo o que falha | TC-SITE-25 | E+G | ACO-02 |
| US-SITE-10 | RF-SITE-26 | Formulário de avaliação pelo link | TC-SITE-26 | E+G | AVA-01 |
| US-SITE-10 | RF-SITE-27 | Uma avaliação por link | TC-SITE-27 | R+G | AVA-02, 03 |
| US-SITE-11 | RF-SITE-28 | Lista e média com todas as aprovadas | TC-SITE-28 | U+G | AVA-04 |
| US-SITE-11 | RF-SITE-29 | Texto sobre a origem e a moderação | TC-SITE-29 | E | — |
| US-SITE-12 | RF-SITE-30 | Página de trabalhos só quando existem | TC-SITE-30 | E | — |
| US-SITE-12 | RF-SITE-31 | Fotos estáticas sem EXIF, com dimensões e texto alternativo | TC-SITE-31 | CI | — |
| US-SITE-13 | RF-SITE-32 | Uma contagem por visita, com sinais de pessoa | TC-SITE-32 | E+G | TET-02 |
| US-SITE-13 | RF-SITE-33 | Só contadores no documento | TC-SITE-33 | R | — |
| US-SITE-13 | RF-SITE-34 | Somar só 1, até 2000 por dia | TC-SITE-34 | R+G | TET-03, 04 |
| US-SITE-14 | RF-SITE-35 | Página de privacidade com os prazos das regras | TC-SITE-35 | M | — |
| US-SITE-14 | RF-SITE-36 | Sem cookies, armazenamento nem terceiros | TC-SITE-36 | E | — |
| US-SITE-15 | RF-SITE-37 | WCAG 2.1 AA | TC-SITE-37 | E | — |
| US-SITE-15 | RF-SITE-38 | ≤ 150 KB por página sem fotografias; Início ≤ 500 KB com elas; Lighthouse | TC-SITE-38 | CI | — |
| US-SITE-14 | RF-SITE-39 | Palavras proibidas nos textos publicados | TC-SITE-39 | CI | — |
| US-SITE-03 | RF-SITE-40 | Sobre, só com a marca | TC-SITE-40 | M | — |
| US-SITE-03 | RF-SITE-41 | Fotografias no próprio site, com créditos e contraste do texto | TC-SITE-41 | CI+M | — |
| US-SITE-16 | RF-SITE-42 | Páginas equivalentes em português e inglês, ligadas entre si | TC-SITE-42 | CI | — |
| US-SITE-17 | RF-SITE-43 | Formulário de mensagem; repetir o envio cria uma só | TC-SITE-43 | U+E+G | MSG-01, 02, 04 |
| US-SITE-17 | RF-SITE-44 | Interruptor, teto de 50, armadilha e WhatsApp; scripts só nos contactos | TC-SITE-44 | R+CI+G | MSG-03, TET-05 |

## Cobertura por RNF

| RNF | Como se verifica aqui |
|---|---|
| RNF-01 | Projetos públicos em Spark, sem conta de faturação (checklist do [castros-hub](https://github.com/castros-labs/castros-hub/blob/main/docs/06-operations/environments.md)) |
| RNF-12 | Testes de regras do projeto público: cada linha da matriz de acesso, permitido e negado |
| RNF-13 | Nenhum segredo no repositório; deploy por OIDC |
| RNF-14 | CSP; o site não usa nenhuma chave, só o Hub, com restrição por *referrer* |
| RNF-17 | Só o ficheiro de contactos tem dados reais, e são públicos |
| RNF-20 | TC-SITE-37 |
| RNF-25 | O CI confirma que a cópia dos contratos é a do commit fixado |
