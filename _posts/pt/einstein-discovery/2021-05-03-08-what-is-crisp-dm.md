---
title: 'CRISP-DM: os seis passos de um projeto de previsão'
nav: O método CRISP-DM
description: O CRISP-DM divide um projeto de previsão em seis passos, do entendimento do negócio à implantação. Veja o que fazer no Einstein Discovery em cada um.
lang: pt
section: einstein-discovery
number: 8
slug: what-is-crisp-dm
icon: refresh-cw
permalink: "/pt/einstein-discovery/what-is-crisp-dm/"
video: 8j8znCSR_SU
start: 134.6
end: 399.6
moments:
- at: 134
  label: Comece pelo negócio
- at: 196
  label: O método CRISP-DM
- at: 247
  label: Entenda e prepare os dados
- at: 277
  label: Crie vários modelos
- at: 302
  label: Avalie antes de implantar
- at: 338
  label: Teste em silêncio com poucos usuários
questions:
- q: Quais são os seis passos do CRISP-DM?
  a: Entendimento do negócio, entendimento dos dados, preparação dos dados, modelagem, avaliação e implantação. Muitas vezes você volta a um passo anterior.
- q: O que é um dark launch (lançamento discreto) de uma previsão?
  a: O modelo roda em registros reais, mas só poucas pessoas veem as pontuações, ou ninguém. Depois de algumas semanas, você compara o previsto com o real antes de liberar para todos.
links:
- title: 'Trailhead: avalie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
O CRISP-DM é um jeito antigo e conhecido de conduzir projetos de dados.

1. **Entendimento do negócio.** Reduza todos os desejos a um resultado.
2. **Entendimento dos dados.** Veja que campos você tem e quais faltam.
3. **Preparação dos dados.** Junte fontes e crie campos, normalmente em uma receita.
4. **Modelagem.** Rode várias versões e compare.
5. **Avaliação.** Confira a qualidade, se possível com um cientista de dados.
6. **Implantação.** Entregue as previsões aos usuários.

Repare como pouco disso é sobre o modelo: só os passos 4 e 5. O resto depende de quão bem você conhece o negócio e os dados.

Entre a avaliação e a implantação, pense em um teste silencioso. Deixe alguns usuários experientes verem as pontuações, ou pontue registros em segundo plano, e compare com o que acontece de verdade depois de algumas semanas.

A implantação não é o fim. O comportamento muda, e um modelo envelhece. Acompanhe a precisão no Model Manager. Muitas equipes planejam a criação e esquecem essa parte, e aí ninguém percebe quando as pontuações deixam de estar certas.
