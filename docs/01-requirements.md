# Requisitos — site público (`US-SITE` / `RF-SITE`)

> Âmbito: as páginas de `castrosfix.pt` e o job que as publica. O que o dono faz no backoffice (conteúdos, preços, moderação, pedidos) está no [castros-hub](https://github.com/castros-labs/castros-hub/blob/main/docs/01-requirements/cross-cutting-requirements.md) (`RF-HUB-44…55`) e o que acontece na bancada está na [Castro's Tech](https://github.com/castros-labs/castros-tech/blob/main/docs/01-requirements.md) (`RF-TECH-92…97`). Os RNF globais (`RNF-01…32`) também se aplicam aqui.
>
> **Prioridade:** `M` Must · `S` Should · `C` Could. As regras detalhadas estão em [04-domain](04-domain/). **IDs estáveis:** um requisito nunca muda de número.
>
> **Princípio:** o site é de um **hobby**. Os orçamentos são sempre gratuitos, a morada nunca aparece e o visitante nunca precisa de conta nem de aceitar cookies.

## Resumo por épico

| Épico | US | RF | Fase |
|---|---|---|---|
| E1 — Contactos | US-SITE-01…02, 17 | RF-SITE-01…05, 43…44 | S0 |
| E2 — Páginas e preços | US-SITE-03…05, 16 | RF-SITE-06…11, 40…42 | S0 (06, 07, 09, 10, 11, 40…42, com textos no repositório); S1 (08 e textos vindos do Hub) |
| E3 — Publicação | US-SITE-06 | RF-SITE-12…15 | S1 |
| E4 — Pedir orçamento | US-SITE-07…08 | RF-SITE-16…21 | S2 |
| E5 — Acompanhar a reparação | US-SITE-09 | RF-SITE-22…25 | S2 |
| E6 — Avaliações | US-SITE-10…11 | RF-SITE-26…29 | S2 |
| E7 — Trabalhos | US-SITE-12 | RF-SITE-30…31 | S2 |
| E8 — Estatísticas | US-SITE-13 | RF-SITE-32…34 | S2 |
| E9 — Privacidade, acessibilidade e desempenho | US-SITE-14…15 | RF-SITE-35…39 | S0 |

---

## E1 — Contactos

### US-SITE-01 — Falar com quem repara a partir do cartão · `M` · S0

**Como** visitante, **quero** ler o QR do cartão e ver logo como falar com o técnico **para** pedir ajuda em segundos.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-01** | **Contacto sempre à mão**: o endereço do cartão abre o Início, que diz logo o que é reparado e que os orçamentos são gratuitos. Num telemóvel, uma barra fixa em baixo tem WhatsApp e Ligar em todas as páginas. | • Num telemóvel de 360 px, o título, "orçamentos gratuitos" e os dois botões cabem no primeiro ecrã.<br>• Funciona com o JavaScript desligado. |
| **RF-SITE-02** | **Três formas de contacto**: WhatsApp (com uma mensagem inicial já escrita, na língua da página), Ligar e E-mail. | • Cada botão abre a app certa no Android e no iOS.<br>• Alvos de toque ≥ 48 px, com nome acessível. |
| **RF-SITE-03** | **Zona de atuação** em texto (localidade ou região). A **morada nunca aparece**, nem nos metadados. | • Uma pesquisa no HTML publicado não encontra morada nem coordenadas. |

### US-SITE-02 — Ter o endereço do cartão sempre a funcionar · `M` · S0

**Como** dono, **quero** que o endereço já impresso nos cartões abra o site **para** não perder contactos.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-04** | `https://castrosfix.pt/` serve o site por HTTPS. `www.castrosfix.pt` e `http://` redirecionam para esse endereço. | • O QR impresso abre a página.<br>• Os quatro endereços acabam em `https://castrosfix.pt/`. |
| **RF-SITE-05** | **Os contactos vivem num só ficheiro** (`src/config/contacts.json`). Todas as páginas os leem daí. | • Mudar o telefone altera uma linha.<br>• Um contacto com formato inválido faz falhar o build. |

### US-SITE-17 — Escrever sem sair do site · `M` · S0

**Como** visitante, **quero** enviar uma mensagem a partir da página Contactos **para** falar com o técnico sem ter WhatsApp nem abrir o meu e-mail.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-43** | **Formulário de mensagem** na página Contactos, nas duas línguas: nome, e-mail ou telemóvel num só campo, mensagem até 1000 caracteres e consentimento por caixa desmarcada, com link para a privacidade. Ver [regras](04-domain/contact-messages.md). | • Os erros aparecem junto ao campo, o foco vai para o primeiro e nada do que foi escrito se perde.<br>• Um duplo toque em "Enviar", ou enviar de novo depois de uma falha de rede, cria uma só mensagem.<br>• Sem JavaScript, o formulário não aparece e ficam os três contactos.<br>• O texto indica o WhatsApp para casos urgentes. |
| **RF-SITE-44** | **Proteção e alternativa**: campo-armadilha, 50 mensagens por dia nas regras e interruptor próprio (`messagesOpen`). Quando o envio é recusado ou falha, a página propõe o WhatsApp com a mensagem já escrita. | • A 51.ª mensagem do dia não é gravada e o visitante vê a alternativa.<br>• Só as duas páginas de contactos têm script e ligação ao Firestore; o CI falha se outra tiver. |

## E2 — Páginas e preços

### US-SITE-03 — Perceber o serviço sem jargão · `M` · S0/S1

**Como** visitante, **quero** perceber o que é reparado e como funciona **para** decidir se vale a pena.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-06** | **Cabeçalho e rodapé comuns**, pretos com o logótipo branco: abas Início, Serviços, Como funciona, Sobre e Contactos, escolha da língua, "Pedir orçamento" em destaque e contactos no rodapé. Até ao S2, "Pedir orçamento" abre o WhatsApp. A partir do S1, as páginas opcionais só aparecem no menu quando estão ligadas em `features`. | • O menu funciona com teclado e sem JavaScript.<br>• Num telemóvel, a fila de abas desliza para o lado.<br>• Uma página desligada não é gerada nem tem links. |
| **RF-SITE-07** | **Início**: fotografia grande com título e introdução, quatro garantias, categorias com fotografia, os passos do "Como funciona", um resumo do "Sobre" e, no S2, as avaliações mais recentes. | • Cada bloco leva à página respetiva. |
| **RF-SITE-09** | **Como funciona**: diagnóstico gratuito → orçamento → reparação → **90 dias de garantia**, com o relatório de diagnóstico de antes e depois, e perguntas frequentes. Quando a avaria não é evidente, o valor só é dado depois do diagnóstico. Uma avaria que volte dentro da garantia é tratada sem custos **depois de validada**. | • S0: os textos estão em `src/content/site.ts`.<br>• S1: os passos vêm da versão publicada, pela ordem do Hub. |
| **RF-SITE-11** | **404** com caminho de volta, `sitemap.xml`, `robots.txt`, título e descrição por página e imagem de partilha. As páginas de acompanhar e avaliar não são indexadas. | • Cada página tem título e descrição próprios.<br>• Um endereço inexistente responde com o código 404. |
| **RF-SITE-40** | **Sobre**: o que é o castro's e como trabalha. Fala só da marca, sem nome nem fotografia do dono. | • O nome do dono só aparece na página de privacidade. |
| **RF-SITE-41** | **Fotografias** guardadas no próprio site, em WebP e em vários tamanhos. Até haver fotografias do dono, são de licença livre, com autor e origem em `src/assets/photos/credits.json`. | • Nenhuma fotografia é apresentada como uma reparação feita pelo castro's.<br>• Trocar uma fotografia é substituir o ficheiro com o mesmo nome.<br>• O texto por cima cumpre o contraste AA com qualquer fotografia. |

### US-SITE-16 — Ler o site em inglês · `M` · S0

**Como** visitante que não fala português, **quero** mudar o site para inglês **para** perceber o serviço e pedir ajuda.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-42** | **Português por defeito e inglês em `/en`**, com a escolha PT / EN no cabeçalho de todas as páginas. A escolha é uma ligação para a mesma página na outra língua: não há deteção automática nem cookies. | • Todas as páginas do menu existem nas duas línguas e apontam uma para a outra (`hreflang`).<br>• Uma tradução em falta faz falhar o typecheck.<br>• A mensagem inicial do WhatsApp vai na língua da página. |

### US-SITE-04 — Ter uma ideia do preço · `M` · S1

**Como** visitante, **quero** ver preços indicativos **para** não pedir um orçamento às cegas.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-08** | **Serviços e preços** por tipo de equipamento, com "a partir de" e nota. Sem preço, "Sob orçamento". | • Preços em euros no formato PT-PT.<br>• A página explica que o preço final é dado no orçamento gratuito. |

### US-SITE-05 — Saber como entregar o equipamento · `M` · S0/S1

**Como** visitante, **quero** saber se levo o equipamento ou se o vêm buscar, e quanto custa **para** combinar sem surpresas.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-10** | **Contactos**: as três formas de contacto, a zona, a nota sobre recolha e entrega, o que ajuda dizer no primeiro contacto e, a partir do S1, a tabela de taxas por distância. | • No S0, o texto diz que pode haver taxa e que é dita antes.<br>• Sem deslocações, não há referência a recolhas nem a taxas.<br>• Uma taxa de 0 € aparece como "Grátis". |

## E3 — Publicação

### US-SITE-06 — Publicar a partir do Hub · `M` · S1

**Como** dono, **quero** que o que publico no Hub apareça sozinho no site **para** não mexer em código.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-12** | O build lê a **versão publicada** do projeto público, sem credenciais, e valida-a pelo contrato e pelo checksum. | • O job não tem segredos.<br>• O site nunca lê `site/draft`. |
| **RF-SITE-13** | O job corre **de hora a hora**, à mão e em cada merge. | • Uma alteração publicada no Hub fica online em ≤ 1 h. |
| **RF-SITE-14** | **Uma versão inválida nunca substitui o site**: o job falha e mantém o que está online. | • Checksum errado, campo a mais ou foto em falta fazem falhar o job. |
| **RF-SITE-15** | `version.json` com a versão do conteúdo e o commit. Se nada mudou, o job para sem gerar nem publicar. | • Uma hora sem alterações custa 1 leitura do Firestore. |

## E4 — Pedir orçamento

### US-SITE-07 — Pedir um orçamento sem criar conta · `M` · S2

**Como** visitante, **quero** descrever a avaria num formulário curto **para** receber um orçamento gratuito.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-16** | **Formulário**: nome, contacto preferido (WhatsApp, telefone, e-mail), tipo de equipamento, marca/modelo, avaria, trazer ou recolha (com localidade) e "Como nos conheceu?". | • Só pede o telefone ou o e-mail, conforme o contacto escolhido.<br>• A recolha só aparece se o dono fizer deslocações.<br>• Nunca pede morada, código de desbloqueio nem número de série. |
| **RF-SITE-17** | **Validação** no browser pelo contrato `lead`, com mensagens junto ao campo. | • Os números nacionais ganham o indicativo +351.<br>• Um erro não apaga o que já foi escrito. |
| **RF-SITE-18** | **Consentimento** por caixa desmarcada, com link para a página de privacidade. | • Sem consentimento, o pedido não é enviado. |
| **RF-SITE-19** | **Confirmação** com o que acontece a seguir e um botão para enviar fotos por WhatsApp. | • Um duplo toque em "Enviar" cria um só pedido. |

### US-SITE-08 — Ter sempre uma alternativa · `S` · S2

**Como** visitante, **quero** conseguir falar com o técnico mesmo que o formulário falhe **para** não ficar sem resposta.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-20** | **Proteção contra abuso**: campo-armadilha invisível e limite de 50 pedidos por dia nas regras. Quando o envio é recusado ou não há rede, a página propõe o WhatsApp com o texto já escrito. | • O 51.º pedido do dia não é gravado e o visitante vê a alternativa.<br>• Um envio com o campo-armadilha preenchido não chega ao Firestore. |
| **RF-SITE-21** | **Formulários fechados**: enquanto `site/settings.formsOpen` estiver desligado, "Pedir orçamento" abre o WhatsApp. | • Em produção, fica fechado até ao Grande teste final. |

## E5 — Acompanhar a reparação

### US-SITE-09 — Saber em que ponto está a reparação · `M` · S2

**Como** cliente, **quero** ver o estado da reparação sem telefonar **para** saber quando posso levantar o equipamento.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-22** | **Página "Acompanhar"** com o número da WO e o telemóvel ou e-mail. O link enviado pelo dono (`/acompanhar?wo=WO-0042`) já traz o número. | • "42", "wo-42" e "WO-0042" são o mesmo número.<br>• O contacto nunca vai no endereço. |
| **RF-SITE-23** | O identificador do documento é calculado **no browser** (SHA-256). O contacto não sai do equipamento. | • Os casos de `public-tracking.json` dão o mesmo resultado.<br>• Na rede só se vê o hash. |
| **RF-SITE-24** | **Resultado**: etiqueta simples do estado, tipo de equipamento, data de entrada, data da última mudança e, depois da entrega, o fim da garantia. | • Nunca mostra nome, avaria, preço nem número de série. |
| **RF-SITE-25** | **Sem resultado**: a mesma mensagem para número errado, contacto errado e reparação já apagada, com os contactos. | • A resposta não revela se o número existe. |

## E6 — Avaliações

### US-SITE-10 — Avaliar a reparação que recebi · `S` · S2

**Como** cliente, **quero** deixar a minha opinião por um link **para** ajudar outros a decidir.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-26** | **Página de avaliação** aberta pelo link único: estrelas de 1 a 5, comentário opcional, nome curto (ex.: "Cliente A.") e consentimento para publicar. | • O código do link vai no fragmento do endereço e não chega ao servidor de páginas.<br>• Explica que a avaliação é publicada depois de moderada. |
| **RF-SITE-27** | **Uma avaliação por link.** | • Um link inválido, já usado ou sem formulários abertos mostra uma mensagem clara. |

### US-SITE-11 — Confiar nas avaliações que leio · `S` · S2

**Como** visitante, **quero** ver avaliações verdadeiras, boas e más **para** decidir com confiança.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-28** | **Lista** com nome curto, estrelas, comentário, tipo de equipamento e mês, da mais recente para a mais antiga, e a média de **todas** as aprovadas. | • Não há filtro nem ordem que esconda as negativas.<br>• Com menos de 3 avaliações, não mostra média. |
| **RF-SITE-29** | A página diz **"Avaliações de clientes com reparação concluída"** e explica as regras da moderação. | • O texto indica que só se removem spam, insultos, dados pessoais e pedidos do próprio cliente. |

## E7 — Trabalhos

### US-SITE-12 — Ver o resultado de reparações reais · `C` · S2

**Como** visitante, **quero** ver fotos de antes e depois **para** avaliar a qualidade do trabalho.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-30** | **Trabalhos**: pares antes/depois com título, tipo de equipamento e mês. | • Sem trabalhos publicados, a página não existe. |
| **RF-SITE-31** | As fotos são ficheiros estáticos gerados no build, com dimensões, texto alternativo e carregamento só quando ficam visíveis. | • A página não dá saltos ao carregar.<br>• Os ficheiros publicados não têm EXIF. |

## E8 — Estatísticas

### US-SITE-13 — Saber se o site é visitado, sem vigiar ninguém · `C` · S2

**Como** dono, **quero** saber quantas visitas há e de onde vêm **para** perceber se os cartões e as redes funcionam.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-32** | **Uma contagem por visita**: página de entrada e origem (direta, pesquisa, redes sociais, outra). Só conta depois de 5 s com a página visível e de um toque, scroll ou tecla. | • Navegar para outra página do site, recarregar ou voltar atrás não conta outra vez.<br>• Browsers automatizados e crawlers conhecidos não contam. |
| **RF-SITE-33** | **Nada identifica o visitante**: sem cookies, sem armazenamento, sem IP guardado, sem endereço de origem completo. | • O documento do dia só contém contadores. |
| **RF-SITE-34** | **Teto de 2000 contagens por dia** nas regras. Uma contagem recusada é ignorada em silêncio. | • A 2001.ª visita não altera o documento nem mostra erro. |

## E9 — Privacidade, acessibilidade e desempenho

### US-SITE-14 — Saber o que acontece aos meus dados · `M` · S0

**Como** visitante, **quero** saber que dados são guardados e durante quanto tempo **para** decidir se os dou.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-35** | **Página de privacidade**: responsável (nome e e-mail), dados, finalidade, prazos e direitos, nas duas línguas. No S0 fala das mensagens de contacto (90 dias). No S2 junta os pedidos (até 90 dias), as avaliações (enquanto publicadas) e o acompanhamento (até 90 dias depois do fim). | • Todos os formulários têm link para ela.<br>• Os prazos são os mesmos das regras de limpeza. |
| **RF-SITE-36** | **Sem cookies, sem armazenamento no browser e sem conteúdo de terceiros**, garantido pela CSP. Por isso não há aviso de cookies. | • Uma visita completa não deixa nada guardado no browser.<br>• Todos os pedidos de rede vão para o próprio site ou para o Firestore. |
| **RF-SITE-39** | **Linguagem**: o site nunca fala em fatura, IVA ou NIF (nem *invoice* ou *VAT*, em inglês), nem se apresenta como empresa. A marca escreve-se sempre **castro's**, em minúsculas, também no início de uma frase. | • O CI falha se um texto publicado contiver uma dessas palavras ou a marca com maiúscula. |

### US-SITE-15 — Usar o site em qualquer telemóvel · `M` · S0

**Como** visitante, **quero** um site rápido e fácil de ler **para** o usar com rede fraca ou com um leitor de ecrã.

| RF | Descrição | Critérios de aceitação |
|---|---|---|
| **RF-SITE-37** | **WCAG 2.1 AA** (RNF-20): contraste, teclado, foco visível, rótulos, zoom a 200% e respeito por "reduzir movimento". | • 0 violações graves no axe em todas as páginas. |
| **RF-SITE-38** | **Rápido e leve**: cada página transfere ≤ 150 KB sem contar fotografias. O Início completo num telemóvel, com todas as fotografias, fica em ≤ 500 KB. | • O CI falha acima de qualquer dos dois limites.<br>• Lighthouse em telemóvel: desempenho ≥ 95, acessibilidade ≥ 95. |
