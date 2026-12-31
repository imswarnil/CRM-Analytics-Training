---
title: Checklist antes de implantar um modelo do Einstein Discovery
nav: Antes de implantar
description: 'Confira granularidade, outliers, campos vazados e métricas. Depois reúna o que o assistente de implantação pede: objeto, campos e estado final.'
lang: pt
section: deploy-predictions
number: 2
slug: what-to-check-first
icon: clipboard-check
permalink: "/pt/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 221
end: 555
moments:
- at: 235
  label: Campos que você prepara nos dados
- at: 309
  label: O que uma linha representa
- at: 348
  label: Outliers no valor dos negócios
- at: 397
  label: Um campo que entrega a resposta
- at: 462
  label: O que a implantação pede
- at: 501
  label: O estado final de um registro
questions:
- q: Que erros você deve descartar antes de implantar um modelo?
  a: Granularidade errada, campos preenchidos depois do resultado, valores extremos e métricas que ninguém conferiu. Todos são mais baratos de corrigir antes de os usuários verem uma pontuação.
- q: Que informações você precisa ter prontas para a implantação em si?
  a: O objeto, um campo para cada variável do modelo, os segmentos, os campos que os usuários podem mudar e a regra que diz quando um registro está finalizado.
---
A implantação leva alguns minutos. As verificações antes dela decidem se a previsão presta.

**Os dados**

- Uma linha precisa ser uma coisa sobre a qual você prevê. Para churn, é um cliente; para negócios, uma oportunidade.
- Olhe os valores extremos. Se a maioria dos negócios está entre 100.000 e 1 milhão, um de 3 milhões é incomum.
- Remova campos que contêm a resposta, como o motivo do churn.
- Compare as métricas das suas versões e escolha uma.

**A implantação**

- Qual objeto recebe a previsão, ou nenhum?
- Qual campo desse objeto corresponde a cada coluna do modelo?
- Há um modelo, ou um por segmento?
- Você quer guardar a pontuação em um campo?
- Quando um registro está finalizado? Uma oportunidade fechada não precisa de mais previsões.

A última resposta é fácil de esquecer. Ela evita pontuações inúteis e permite comparar a previsão com o resultado real depois.

Depois você acompanha a previsão no Model Manager.
