---
title: Remova colunas duplicadas com as melhorias do modelo
nav: Colunas duplicadas
description: Duas colunas com a mesma informação dividem um efeito ao meio. Use as sugestões de melhoria para achá-las e decida você o que remover.
lang: pt
section: advanced-models
number: 8
slug: how-to-remove-duplicate-columns
icon: wand-sparkles
permalink: "/pt/advanced-models/how-to-remove-duplicate-columns/"
video: OIrIw3kVJ9c
start: 1010.1
end: 1169.6
moments:
- at: 1010
  label: Dois meios efeitos em uma previsão
- at: 1040
  label: Por que a execução demorou tanto
- at: 1065
  label: O exemplo de Chicago e Illinois
- at: 1089
  label: Abra a lista de melhorias
- at: 1132
  label: Decida o que remover
questions:
- q: Colunas duplicadas sempre prejudicam a própria previsão?
  a: 'Normalmente não muito, porque os efeitos divididos ainda se somam. O que sofre é a explicação: cada coluna parece mais fraca do que é, e os resultados mudam facilmente entre execuções.'
- q: Você deve aceitar toda sugestão da ferramenta sobre suas colunas?
  a: Não. Ela vê estatística, não o seu negócio. Remova cópias exatas, mas pense antes de tirar uma coluna sobre a qual as pessoas podem agir ou que explica algo diferente.
links:
- title: 'Trailhead: crie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Peça uma previsão à história e olhe as barras. Vertical e VCode mostram cada um mais ou menos o mesmo efeito pequeno, -0,35 e -0,31. Na verdade é um efeito cortado em dois.

Isso torna os números difíceis de explicar. Digamos que o modelo dê +5 para Chicago e +5 para Illinois. Se alguém perguntar quanto vale um cliente de Chicago, a resposta certa é 10, porque Chicago fica em Illinois. Leia um número sozinho e você erra pela metade.

O botão **Improvements** (melhorias) lista esses problemas para você:

- VCode e vertical são idênticos
- região e executivo de conta são 99,9% parecidos
- amount e promotion são relacionados, talvez porque as promoções vão para negócios maiores

Hoje o mesmo tipo de conselho aparece como alertas na página do modelo.

A decisão ainda é sua. O exemplo remove VCode, porque vertical é mais fácil de ler. Mantém região, amount e promotion e cria uma nova história. Agora há dois bons candidatos, e você precisa de um jeito justo de compará-los.
