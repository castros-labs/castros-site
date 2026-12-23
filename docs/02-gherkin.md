# Critérios de aceitação em Gherkin

Seis fluxos críticos: **mensagem de contacto**, **pedido de orçamento**, **avaliação com convite**, **acompanhamento**, **publicação** e **tetos diários**. Os identificadores do acompanhamento coincidem com `public-tracking.json` em `castros-hub/contracts/test-vectors/`. Todos os dados são fictícios.

## Funcionalidade: Enviar mensagem

```gherkin
# language: pt
Funcionalidade: Enviar uma mensagem pela página Contactos
  Como visitante
  Quero escrever ao técnico sem sair do site
  Para não depender do WhatsApp

  Contexto:
    Dado que o dono ligou "Receber mensagens do site"
    E hoje foram recebidas 3 mensagens

  Esquema do Cenário: MSG-01 — um só campo para o contacto
    Quando preencho o nome "Cliente A", o contacto "<escrito>" e a mensagem "Reparam colunas?"
    E aceito a política de privacidade
    E envio a mensagem
    Então a mensagem é gravada com o contacto "<gravado>" e o estado "por responder"
    E o contador do dia passa a 4
    E vejo "Mensagem enviada"

    Exemplos:
      | escrito               | gravado               |
      | 910 000 001           | +351910000001         |
      | 0034 600 000 001      | +34600000001          |
      | Cliente.A@Example.com | cliente.a@example.com |

  Cenário: MSG-02 — campos por corrigir
    Quando envio sem preencher nada
    Então nada é gravado
    E cada campo mostra o seu erro
    E o foco fica no nome

  Cenário: MSG-03 — mensagens desligadas
    Dado que o dono desligou "Receber mensagens do site"
    Quando envio uma mensagem válida
    Então a gravação é recusada
    E o texto continua no formulário
    E a página propõe o WhatsApp com a mensagem já escrita

  Cenário: MSG-04 — a resposta perde-se no caminho
    Dado que a mensagem foi gravada mas a resposta não chegou ao telemóvel
    Quando envio de novo
    Então continua a existir uma só mensagem
    E a página diz que a mensagem pode já ter chegado
```

## Funcionalidade: Pedir orçamento

```gherkin
# language: pt
Funcionalidade: Pedir um orçamento gratuito pelo site
  Como visitante
  Quero enviar a descrição da avaria
  Para receber um orçamento sem criar conta

  Contexto:
    Dado que os formulários estão abertos
    E hoje foram recebidos 3 pedidos

  Cenário: ORC-01 — pedido válido por WhatsApp
    Quando preencho o nome "Cliente A", o contacto WhatsApp "910 000 001", o tipo "Telemóvel" e a avaria "Ecrã partido"
    E aceito a política de privacidade
    E envio o pedido
    Então o pedido é gravado com o telefone "+351910000001" e o estado "recebido"
    E o contador do dia passa a 4
    E vejo o que acontece a seguir e um botão para enviar fotos por WhatsApp

  Cenário: ORC-02 — sem consentimento não envia
    Quando preencho tudo menos o consentimento
    E envio o pedido
    Então nada é gravado
    E a mensagem aparece junto à caixa do consentimento

  Esquema do Cenário: ORC-03 — só pede o contacto escolhido
    Quando escolho o contacto preferido "<preferido>"
    Então o campo obrigatório é "<campo>"

    Exemplos:
      | preferido | campo    |
      | WhatsApp  | Telefone |
      | Telefone  | Telefone |
      | E-mail    | E-mail   |

  Cenário: ORC-04 — a recolha pede a localidade, nunca a morada
    Quando escolho "Recolha"
    Então a localidade é obrigatória
    E o formulário avisa para não escrever a morada

  Cenário: ORC-05 — um robô preenche o campo-armadilha
    Quando o campo invisível vai preenchido
    Então nada é enviado ao Firestore

  Cenário: ORC-06 — formulários fechados
    Dado que o dono desligou "Formulários abertos"
    Quando carrego em "Pedir orçamento"
    Então abre o WhatsApp com uma mensagem já escrita
    E um pedido enviado diretamente ao Firestore é recusado
```

## Funcionalidade: Avaliar com convite

```gherkin
# language: pt
Funcionalidade: Avaliar uma reparação concluída
  Como cliente
  Quero avaliar pelo link que recebi
  Para dar a minha opinião uma vez

  Contexto:
    Dado que os formulários estão abertos
    E existe um convite para "Telemóvel" de "2026-11"

  Cenário: AVA-01 — avaliação válida fica à espera de moderação
    Quando abro o link, dou 5 estrelas, escrevo o nome "Cliente A." e aceito a publicação
    Então a avaliação é gravada como "pendente" com o tipo e o mês do convite
    E ainda não aparece no site

  Cenário: AVA-02 — o mesmo link não serve duas vezes
    Dado que já enviei a minha avaliação
    Quando abro o link outra vez e envio 1 estrela
    Então a gravação é recusada
    E a primeira avaliação fica igual

  Cenário: AVA-03 — um código inventado não funciona
    Quando abro o link com um código que não existe
    Então vejo que o link não é válido

  Cenário: AVA-04 — uma avaliação negativa também conta
    Dado que há 3 avaliações aprovadas com 5, 5 e 2 estrelas
    Quando o dono publica o site
    Então as três aparecem, da mais recente para a mais antiga
    E a média é 4,0
```

## Funcionalidade: Acompanhar a reparação

```gherkin
# language: pt
Funcionalidade: Acompanhar a reparação sem conta
  Como cliente
  Quero ver o estado com o número da WO e o meu contacto
  Para saber quando posso levantar o equipamento

  Contexto:
    Dado que a "WO-0042" está "Pronta" e tem o telemóvel "+351910000001" e o e-mail "cliente.a@example.com"

  Esquema do Cenário: ACO-01 — várias formas de escrever o mesmo
    Quando procuro "<wo>" com o contacto "<contacto>"
    Então vejo "Pronto a levantar", o tipo de equipamento e as datas
    E não vejo nome, avaria nem preço

    Exemplos:
      | wo      | contacto              |
      | WO-0042 | +351 910 000 001      |
      | 42      | 00351910000001        |
      | wo-0042 | Cliente.A@Example.com |

  Esquema do Cenário: ACO-02 — a mesma resposta para tudo o que falha
    Quando procuro "<wo>" com o contacto "<contacto>"
    Então vejo "Não encontrámos uma reparação com estes dados"

    Exemplos:
      | wo      | contacto    |
      | WO-0042 | 910 000 002 |
      | WO-9999 | 910 000 001 |

  Cenário: ACO-03 — o contacto não sai do equipamento
    Quando faço uma pesquisa
    Então o pedido de rede só contém o hash
    E o endereço da página não contém o contacto
```

## Funcionalidade: Publicação

```gherkin
# language: pt
Funcionalidade: Publicar o que o dono aprovou no Hub
  Como dono
  Quero que a versão publicada chegue sozinha ao site
  Para nunca ter um site partido

  Contexto:
    Dado que o site online tem a versão 7

  Cenário: PUB-01 — versão nova
    Dado que o Hub publicou a versão 8, válida
    Quando o job corre
    Então o site passa à versão 8
    E "version.json" indica 8

  Cenário: PUB-02 — nada mudou
    Quando o job corre
    Então lê um documento e para
    E não há novo deploy

  Cenário: PUB-03 — versão inválida
    Dado que a versão 8 tem um checksum errado
    Quando o job corre
    Então o job falha
    E o site continua na versão 7
```

## Funcionalidade: Tetos diários

```gherkin
# language: pt
Funcionalidade: Limitar o que um visitante anónimo consegue gastar
  Como dono
  Quero tetos impostos pelas regras
  Para um abuso não esgotar a quota gratuita

  Cenário: TET-01 — limite de pedidos
    Dado que hoje já foram recebidos 50 pedidos
    Quando envio outro
    Então a gravação é recusada
    E a página propõe o WhatsApp com o texto que escrevi

  Cenário: TET-05 — as mensagens têm o seu próprio limite
    Dado que hoje já foram recebidas 50 mensagens e nenhum pedido
    Quando envio outra mensagem
    Então a gravação é recusada
    E o contador dos pedidos não muda

  Cenário: TET-02 — uma visita conta uma vez
    Dado que hoje há 10 visitas contadas
    Quando abro a página inicial, espero 5 s, faço scroll e abro mais 3 páginas
    Então o total passa a 11 e a página de entrada é "home"

  Cenário: TET-03 — ninguém soma mais do que um
    Quando alguém tenta somar 100 ao contador
    Então a gravação é recusada

  Cenário: TET-04 — limite de visitas
    Dado que hoje há 2000 visitas contadas
    Quando chega outra
    Então o contador fica em 2000
    E o visitante não nota nada
```
