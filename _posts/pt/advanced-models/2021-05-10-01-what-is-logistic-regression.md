---
title: Regressão logística para previsões de sim ou não
nav: Prever sim ou não
description: Use regressão logística quando o resultado é ganho ou perdido, não um número. Veja por que serve, como definir o objetivo e agrupar colunas numéricas.
lang: pt
section: advanced-models
number: 1
slug: what-is-logistic-regression
icon: toggle-right
permalink: "/pt/advanced-models/what-is-logistic-regression/"
video: OIrIw3kVJ9c
start: 6.7
end: 184.3
moments:
- at: 6
  label: Quando o resultado não é um número
- at: 37
  label: Por que uma linha reta falha
- at: 77
  label: O exemplo de vendas
- at: 114
  label: Defina o objetivo como Is Won = true
- at: 141
  label: Agrupe números em buckets
questions:
- q: Por que não usar regressão linear para prever ganho ou perdido?
  a: Uma linha reta não tem limites, então pode prever 110% ou menos de 0%. A regressão logística gera uma curva em forma de S que fica sempre entre 0 e 1, e o resultado pode ser lido como probabilidade.
- q: Qual é a diferença entre buckets de contagem igual e de largura igual?
  a: Contagem igual coloca mais ou menos o mesmo número de linhas em cada bucket, então cada média se baseia em uma quantidade parecida de evidência. Largura igual dá a cada bucket a mesma faixa de números, mas a quantidade de linhas pode variar muito.
links:
- title: 'Trailhead: crie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Muitas perguntas de negócio têm só duas respostas. Vamos ganhar este negócio? Este cliente vai sair? Para essas, o Einstein Discovery usa regressão logística por padrão quando você escolhe uma coluna de sim ou não como resultado.

Uma linha reta não funciona aqui. Pense em horas de estudo e passar em uma prova: depois de horas suficientes, a linha prometeria mais de 100%. Uma curva logística achata perto de 0 e perto de 1.

O exemplo prevê oportunidades ganhas:

1. Crie uma história a partir do dataset de oportunidades.
2. Mude o objetivo. A ferramenta sugere primeiro Amount, porque pega a primeira coluna que pode ser um resultado.
3. Escolha maximizar **Is Won: true**. Minimizar "false" é a mesma matemática, mas os insights ficam mais difíceis de ler.

Colunas numéricas são cortadas em dez grupos com mais ou menos o mesmo número de linhas cada. Mantenha assim para começar. Em uma coluna como idade, grupos de largura igual podem ser mais fáceis de ler, mas aí algumas barras têm muito poucas linhas.
