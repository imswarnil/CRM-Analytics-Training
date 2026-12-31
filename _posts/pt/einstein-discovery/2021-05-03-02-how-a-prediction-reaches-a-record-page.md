---
title: Como uma previsão chega a uma página de registro
nav: Dos dados à página
description: Siga o caminho do dataset ao modelo e à pontuação na página da conta, com os motivos da pontuação e o que o usuário pode fazer para melhorá-la.
lang: pt
section: einstein-discovery
number: 2
slug: how-a-prediction-reaches-a-record-page
icon: panel-right
permalink: "/pt/einstein-discovery/how-a-prediction-reaches-a-record-page/"
video: R1xLX3gdl0Q
start: 332.2
end: 592.0
moments:
- at: 332
  label: Parte do CRM Analytics
- at: 359
  label: Implante ou pontue um dataset
- at: 389
  label: Misture dados do Salesforce e de fora
- at: 426
  label: O que o usuário vê
- at: 482
  label: A pontuação e suas causas
- at: 545
  label: Coloque o modelo para trabalhar
questions:
- q: Por que mostrar os motivos ao lado de uma pontuação de previsão?
  a: Um número puro é difícil de confiar e não dá próximo passo. Os principais motivos e as melhorias sugeridas dizem ao usuário o que mudar neste registro.
- q: Onde um modelo implantado do Einstein Discovery pode ser usado?
  a: Em páginas de registro Lightning, em receitas que pontuam um dataset inteiro, em automações como flows, no Tableau e em outros sistemas pela API.
links:
- title: 'Trailhead: implante um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
O Einstein Discovery é uma camada do CRM Analytics, não um sistema separado. O caminho é assim:

1. Traga dados para um dataset, do Salesforce, de fora ou de ambos.
2. Prepare: junte as fontes e adicione os campos que precisar.
3. Crie uma história, que tem um modelo por trás.
4. Implante o modelo como uma previsão.
5. Mostre o resultado onde as pessoas trabalham ou grave as pontuações de volta em um dataset.

Agora olhe do lado do usuário. Um vendedor abre uma conta. Ao lado dos campos e dashboards há uma pontuação, por exemplo 77, com as principais causas e algumas formas de melhorar.

É assim que o conhecimento de especialista se espalha. Um vendedor novo vê dicas que antes só um colega experiente daria e pode agir sem mandar um e-mail e esperar.

A parte que mais dá errado é o último passo. Um bom modelo que nunca chega a uma página, uma lista ou um processo não muda nada, então planeje onde a pontuação vai aparecer antes de começar a criar.
