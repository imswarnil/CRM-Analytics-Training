---
title: Quando usar joins
nav: Quando o join faz sentido
description: Mantenha datasets base limpos para quem explora e use joins em dashboards fixos ou passos intermediários. Veja como escolher e o que documentar.
lang: pt
section: datasets
number: 18
slug: when-to-use-a-join
icon: scale
permalink: "/pt/datasets/when-to-use-a-join/"
video: y75FIZalPHU
start: 1951.1
end: 2213.7
moments:
- at: 1951
  label: Dois assuntos em um dashboard
- at: 1973
  label: Datasets base para quem explora
- at: 2028
  label: Uma linha cada para previsões
- at: 2058
  label: Onde datasets com join se encaixam
- at: 2126
  label: Datasets muito grandes
- at: 2183
  label: Documente o que se repete
questions:
- q: Como mostrar oportunidades e casos em um dashboard sem juntá-los?
  a: Mantenha dois datasets e use connected data sources para que um filtro em um filtre também o outro. Também dá para ligar a um dashboard de casos separado ou combinar os dois em SAQL.
- q: Por que o Einstein Discovery precisa de uma linha por resultado?
  a: O modelo aprende com cada linha como um exemplo. Se uma oportunidade aparece várias vezes, ela conta mais que as outras e os resultados ficam enviesados.
---
Pergunte primeiro quem vai usar o resultado.

**Mantenha uma linha por registro** quando as pessoas exploram os dados sozinhas ou quando várias equipes compartilham o dataset. Se um dashboard precisa de um segundo assunto, conecte os dois datasets ali, ligue a outro dashboard ou combine-os em SAQL.

O Einstein Discovery precisa da mesma coisa. Para prever se um negócio fecha, cada negócio deve ser uma linha.

**Use um dataset com join** quando:

- é um passo intermediário, que você agrega depois
- responde a uma pergunta especial, como todas as contas e todas as oportunidades juntas
- o dashboard é fixo, e quem o monta sabe quais medidas se repetem
- um dataset grande deixa as consultas mais simples que vários

Nesses casos, pense em desligar a exploração para quem vê, para ninguém somar um valor repetido sem querer.

Sempre descreva um dataset com join: o que foi juntado, o que é uma linha e quais medidas precisam de média.
