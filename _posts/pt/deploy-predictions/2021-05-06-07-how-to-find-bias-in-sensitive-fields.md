---
title: Marque campos sensíveis para achar viés no modelo
nav: Verificar viés
description: Um código postal pode substituir algo que você não pode usar, como etnia. Marque um campo como sensível e veja quais outros agem como proxy dele.
lang: pt
section: deploy-predictions
number: 7
slug: how-to-find-bias-in-sensitive-fields
icon: shield-alert
permalink: "/pt/deploy-predictions/how-to-find-bias-in-sensitive-fields/"
video: yS1hQtdjGr4
start: 1443.8
end: 1544.6
moments:
- at: 1443
  label: O viés pede uma decisão
- at: 1454
  label: Marque o campo como sensível
- at: 1467
  label: O escudo ao lado de um insight
- at: 1480
  label: Campos que fazem as vezes dele
- at: 1504
  label: Limpe versões antigas
questions:
- q: O que é uma variável proxy?
  a: Um campo que parece inofensivo, mas carrega quase a mesma informação de um sensível. Um código postal, por exemplo, pode revelar muito sobre renda ou etnia.
- q: A ferramenta marca um campo como proxy de um sensível. Você precisa removê-lo?
  a: Não automaticamente. Veja quão forte é a ligação, se o campo é necessário e o que diz a equipe jurídica ou de ética. Para decisões sobre pessoas, como empréstimos, remova se tiver dúvida.
---
Alguns campos não podem decidir o que acontece com uma pessoa: idade, gênero, etnia. Deixá-los de fora é o primeiro passo, mas nem sempre basta.

Pense em um banco que aprova empréstimos. O modelo não tem campo de etnia, mas tem o código postal. Em algumas cidades, o código postal diz quase a mesma coisa. O modelo poderia tratar pessoas de forma injusta sem ninguém notar. Um campo assim se chama proxy.

O Einstein Discovery ajuda a procurar:

1. Abra as configurações e clique no campo sensível.
2. Ligue a verificação de viés.
3. Rode o modelo de novo.

Agora um escudo marca os insights que usam o campo. A ferramenta também avisa sobre outros campos que se comportam como ele.

A ferramenta só mostra o risco. Pessoas precisam decidir se o campo fica, e é bom anotar o motivo.

Depois dessa verificação, apague as versões que não precisa. Aí você implanta a certa.
