---
title: 'Quando um modelo não basta: negócios e churn'
nav: Quando dividir o modelo
description: Negócios no começo e no fim têm dados diferentes, e churn pode significar muitas coisas. Saiba quando criar vários modelos em vez de um só.
lang: pt
section: einstein-discovery
number: 9
slug: when-one-model-is-not-enough
icon: split
permalink: "/pt/einstein-discovery/when-one-model-is-not-enough/"
video: 8j8znCSR_SU
start: 399.3
end: 763.1
moments:
- at: 399
  label: A versão simples da pontuação de negócios
- at: 462
  label: Os negócios não são todos iguais
- at: 508
  label: Três modelos para três fases
- at: 552
  label: Divida por valor ou tipo de conta
- at: 618
  label: O que churn significa aqui?
- at: 723
  label: O especialista decide
questions:
- q: Por que criar modelos separados para oportunidades no começo e no fim do processo?
  a: Negócios no fim têm atividades, membros da equipe e descontos que os do começo ainda não têm. Um modelo misturaria os dois grupos e usaria campos vazios em muitas linhas.
- q: Qual é o risco de dividir os dados em modelos demais?
  a: Cada modelo recebe menos linhas, e o Einstein Discovery precisa de pelo menos 400 linhas com resultado conhecido. Você também tem mais modelos para acompanhar e atualizar.
---
"Me diga se este negócio vai fechar" soa como um dataset e um modelo. Olhe mais de perto.

Uma oportunidade nova tem poucas atividades e quase nenhum desconto. Um negócio no meio do processo pode ter 20 ou 30 campos preenchidos a mais. Um perto do fim tem ainda mais. Então pode ser melhor criar um modelo para cada grupo de estágios.

O churn tem um problema parecido. Antes de prevê-lo, pergunte:

- O cliente saiu de vez ou cancelou um produto?
- Quantos produtos cancelados contam como churn?
- Esperamos ele sair ou já reagimos quando o uso cai?

Cada resposta dá uma coluna de resultado diferente e talvez um modelo diferente.

Uma pessoa experiente de vendas ou atendimento vê essas diferenças mais rápido que qualquer ferramenta, então traga uma para o projeto cedo. Mas não divida só porque pode. Cada grupo precisa de linhas suficientes, e cada modelo extra é mais uma coisa para manter.
