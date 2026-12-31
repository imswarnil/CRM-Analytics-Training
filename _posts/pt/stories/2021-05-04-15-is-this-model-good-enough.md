---
title: 'R² e MAE: este modelo de vendas é bom o bastante?'
nav: Avalie R² e MAE
description: Um erro médio de 129 pode servir para uma loja e não para outra. Leia R², MAE e as linhas de exemplo e defina um máximo para a próxima versão.
lang: pt
section: stories
number: 15
slug: is-this-model-good-enough
icon: gauge
permalink: "/pt/stories/is-this-model-good-enough/"
video: N1Z7GYS16Ug
start: 1050.6
end: 1397.1
moments:
- at: 1050
  label: R² como primeira verificação
- at: 1126
  label: 'MAE: 129 peças para mais ou menos'
- at: 1199
  label: Bom para lojas grandes, ruim para pequenas
- at: 1236
  label: Quatro execuções com resultados parecidos
- at: 1291
  label: Linhas previstas contra reais
- at: 1317
  label: Defina um máximo de 1.100
questions:
- q: Um modelo tem MAE de 129. Isso é bom?
  a: Não dá para dizer sem o tamanho habitual do resultado. É cerca de 10% para uma loja que vende 1.300 peças e mais de 100% para uma que vende 100.
- q: Por que olhar linhas individuais se você já tem as métricas?
  a: Métricas são médias de todas as linhas. Linhas individuais mostram onde o modelo falha, por exemplo sempre em uma cidade ou em valores muito grandes.
links:
- title: 'Trailhead: avalie um modelo'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: Como avalio a qualidade do meu modelo?
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
A primeira versão tem um R² de cerca de 0,76. Parece bom, mas um número não basta.

**MAE** é o erro absoluto médio: quão longe, em média, uma previsão está do valor real. Aqui são 129 peças. Compare com o tamanho dos seus números. A maioria das lojas vende entre 0 e 600 por dia, então é um erro de 20% ou mais. Para uma loja que vende 1.300, pode ser aceitável. Para uma que vende 100, a previsão é inútil.

**Cross-validation** (validação cruzada) repete o treino quatro vezes em partes diferentes dos dados. Os resultados são próximos, então o modelo não depende de uma divisão sortuda.

**Prediction examination** (exame das previsões) mostra uma amostra de linhas. Uma tem valor real 206 e previsão 353. Clique em algumas e procure um padrão.

Este modelo precisa de trabalho. A primeira ideia é definir um máximo de 1.100 para a quantidade diária e rodar de novo. Você verá o resultado um pouco adiante.
