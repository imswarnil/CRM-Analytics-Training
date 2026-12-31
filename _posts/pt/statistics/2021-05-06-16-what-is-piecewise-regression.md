---
title: 'Regressão por partes: como o modelo segue curvas'
nav: Regressão por partes
description: Dados de negócio raramente são uma reta. Veja como cortar uma coluna em dez grupos segue uma curva e por que você ainda deve revisar cada história.
lang: pt
section: statistics
number: 16
slug: what-is-piecewise-regression
icon: spline
permalink: "/pt/statistics/what-is-piecewise-regression/"
video: o2_2j4X1KQI
start: 1020.4
end: 1238.5
moments:
- at: 1020
  label: Nem tudo é uma reta
- at: 1051
  label: De perto parece plano
- at: 1078
  label: Temperatura e consumo de energia
- at: 1118
  label: Uma reta não pega a curva
- at: 1130
  label: Duas partes, depois dez grupos
- at: 1186
  label: Por que você deve revisar a história
questions:
- q: Como um modelo linear pode descrever uma curva?
  a: Corte a entrada em faixas e deixe cada faixa ter o próprio efeito. Muitos degraus ou retas curtas juntos seguem a curva de perto.
- q: Por que uma pessoa deve revisar um modelo com boas métricas?
  a: Ele pode ter aprendido algo que você não queria, como uma coluna preenchida depois do resultado. As métricas não mostram isso, mas quem conhece o processo percebe.
---
Um modelo linear parece simples demais para a vida real. O truque é trabalhar em pedaços. Em pé em um campo, o chão parece plano. Corte uma curva em partes curtas, e cada parte é quase reta.

O exemplo é o consumo de eletricidade contra a temperatura em uma casa em Chicago. O RMSE é o erro típico, então quanto menor, melhor:

- sempre chutar a média: 8,8
- uma linha reta: 7,45
- duas partes, cortadas em 50 graus, quando o ar-condicionado começa: 5,37
- dez grupos, do jeito que o Einstein Discovery faz: 5,40

A versão de duas partes precisou de alguém que conhece a casa. Os dez grupos chegaram perto sem conhecimento nenhum.

Então por que ler a história você mesmo? A ferramenta sabe matemática, e você conhece o negócio. Se um insight parecer estranho, há três opções: adicionar dados que o expliquem, remover a coluna que o causa ou aceitar que a sua própria ideia estava errada. Confira, mude e rode de novo antes de basear uma decisão nisso.
