---
title: Checklist antes de implantar um modelo do Einstein Discovery
nav: Antes de implantar
description: 'O que o assistente de implantação pede: nome, destino, mapeamento de campos, segmentos e estado final do registro. Depois acompanhe no Model Manager.'
lang: pt
section: deploy-predictions
number: 3
slug: what-to-check-first
icon: clipboard-check
permalink: "/pt/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 459.9
end: 565.0
moments:
- at: 459
  label: O que a implantação pede
- at: 482
  label: Modelos e mapeamento de campos
- at: 501
  label: O estado final de um registro
- at: 532
  label: Acompanhe no Model Manager
questions:
- q: Que informações você precisa ter prontas para a implantação em si?
  a: O objeto, um campo para cada variável do modelo, os segmentos, os campos que os usuários podem mudar e a regra que diz quando um registro está finalizado.
- q: O que você pode fazer no Model Manager depois da implantação?
  a: Ver uso e estatísticas, editar os modelos de uma previsão, criar o modelo de acompanhamento de precisão e pontuar registros em massa.
---
A implantação é o último passo e o mais curto. Junte suas respostas antes de abrir o assistente, e confira primeiro os dados e as métricas do modelo.

- Como se chama a previsão?
- Ela vai para um objeto do Salesforce, ou é usada fora de um, em um dataflow ou por API?
- Quais modelos ela usa?
- Qual campo do objeto corresponde a cada coluna do modelo?
- Há um modelo, ou um por segmento, como um por região?
- Você quer guardar a pontuação em um campo?
- Quando um registro está finalizado? Uma oportunidade fechada não precisa de mais previsões.

A última resposta é fácil de esquecer. Ela evita pontuações inúteis e permite comparar a previsão com o resultado real depois.

Depois você acompanha a previsão no Model Manager. Ali você vê o uso, edita os modelos, confere a precisão e pontua registros em massa.
