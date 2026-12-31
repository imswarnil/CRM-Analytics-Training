---
title: Por que colunas com códigos atrapalham o Einstein Discovery
nav: Evite códigos
description: Códigos como CP ou PSEC deixam os insights ilegíveis, e um código ao lado do rótulo conta a mesma coisa duas vezes. Veja o que conferir antes do treino.
lang: pt
section: advanced-models
number: 7
slug: why-coded-columns-are-hard-to-read
icon: tags
permalink: "/pt/advanced-models/why-coded-columns-are-hard-to-read/"
video: OIrIw3kVJ9c
start: 887.6
end: 1010.3
moments:
- at: 887
  label: Barras demais para ler
- at: 911
  label: Um insight que ninguém entende
- at: 937
  label: VCode explica 0,6%
- at: 966
  label: Vertical também explica 0,6%
questions:
- q: Um dataset tem o código e o nome do setor. Qual você mantém?
  a: O nome. Os dois guardam a mesma informação, mas só o nome faz sentido para quem lê os insights.
- q: Como você lida com uma coluna de texto com centenas de valores?
  a: Agrupe valores raros em Other ou use um nível mais alto, como país em vez de cidade. Deixe a coluna de fora se ela for na verdade um ID.
links:
- title: 'Trailhead: crie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
A história agora fala de VCode. Um insight diz que certo código vai pior em março. Talvez você consiga adivinhar o que o código significa, mas a maioria dos leitores não, e eles não vão agir com base em algo que não entendem.

Mais abaixo, VCode explica 0,6% da variação. Um pouco depois, vertical também explica 0,6%. Os valores também batem: CP é consumer products (produtos de consumo), PSEC é public sector (setor público). O dataset tem um código e o rótulo dele, que é o mesmo fato duas vezes.

Este é um padrão que você pode aprender a ver. Quando dois insights próximos têm a mesma porcentagem, compare as colunas por trás deles.

Antes de treinar um modelo:

- troque códigos por rótulos na receita
- mantenha uma coluna para cada fato
- agrupe valores que aparecem poucas vezes

O último ponto também mantém os gráficos legíveis. Com quase cem barras, mal dá para apontar o mouse na certa.
