---
title: Por que outliers podem fazer o R² parecer bom demais
nav: R² e outliers
description: O R² compara seu modelo com simplesmente chutar a média. Poucos valores extremos deixam esse chute péssimo, e a nota sobe sem o modelo melhorar.
lang: pt
section: stories
number: 16
slug: why-outliers-make-r2-look-good
icon: divide
permalink: "/pt/stories/why-outliers-make-r2-look-good/"
video: N1Z7GYS16Ug
start: 1442.3
end: 1714.5
moments:
- at: 1442
  label: MAE em uma frase
- at: 1470
  label: A ideia por trás do R²
- at: 1499
  label: Chutar a média ou usar o modelo
- at: 1541
  label: Um modelo perfeito dá 1
- at: 1568
  label: Quando a comparação é injusta
- at: 1647
  label: Outliers são a causa habitual
questions:
- q: O R² cai depois de remover outliers, mas o MAE também cai. Qual versão é melhor?
  a: Provavelmente a nova, porque o erro típico é menor. O R² antigo era alto em parte porque os valores extremos deixavam a média um chute muito ruim. Lembre que as duas versões cobrem linhas diferentes.
- q: O que significa um R² igual a 0?
  a: O modelo não é melhor que sempre prever a média dos dados.
snippets:
- title: R² como fórmula
  lang: text
  code: |
    R² = 1 - (squared error of the model / squared error of the average)

    Error of the model is 0         -> R² = 1
    Same error as the average       -> R² = 0
---
Suponha que você não tenha modelo. Seu melhor chute simples para qualquer venda é a média, 335. Você erraria muitas vezes, e esse erro pode ser medido. O modelo também erra. O R² divide o segundo pelo primeiro e tira o resultado de 1.

Um modelo quase sem erro chega perto de 1. Um modelo tão ruim quanto o chute simples fica em 0.

Agora adicione alguns dias com 3.000 ou 5.000 peças. O chute da média é terrível nessas linhas, e os erros são elevados ao quadrado, então pesam muito. O número pelo qual você divide fica enorme. A fração fica pequena, e o R² sobe. Seu modelo não melhorou. Só tem um adversário mais fraco.

Então trate um R² muito alto, como 0,95, como um aviso. Olhe os outliers e confira também o MAE.

Isso importa mais quando você prevê um número. Em um modelo de sim ou não, você usa outras métricas.
