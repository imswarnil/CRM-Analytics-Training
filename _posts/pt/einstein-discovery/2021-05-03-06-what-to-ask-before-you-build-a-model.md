---
title: Seis perguntas antes de criar um modelo
nav: Seis perguntas
description: Planeje um projeto de Einstein Discovery com seis perguntas sobre o problema, o resultado, o nível de detalhe, o período e as entradas.
lang: pt
section: einstein-discovery
number: 6
slug: what-to-ask-before-you-build-a-model
icon: list-checks
permalink: "/pt/einstein-discovery/what-to-ask-before-you-build-a-model/"
video: R1xLX3gdl0Q
start: 1300.1
end: 1612.2
moments:
- at: 1300
  label: Por que usar um modelo pronto
- at: 1334
  label: '1 e 2: problema e variável'
- at: 1392
  label: '3: a variável é sólida?'
- at: 1477
  label: '4: uma linha por quê?'
- at: 1506
  label: '5: até onde voltar?'
- at: 1532
  label: '6: quais entradas?'
questions:
- q: Como escolher quantos anos de histórico usar no treino?
  a: Use o período que ainda se parece com o negócio de hoje. Se o produto, os preços ou o processo mudaram há dois anos, linhas mais antigas podem ensinar ao modelo regras que não valem mais.
- q: Por que um dataset de churn de clientes deve ter uma linha por cliente?
  a: O modelo trata cada linha como uma observação. Se um cliente aparece muitas vezes, ele pesa mais que os outros e o resultado deixa de ser sobre clientes.
links:
- title: 'Trailhead: conheça o Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Responda a estas seis perguntas no papel antes de abrir a ferramenta:

1. **Que problema queremos resolver?** Combine um, mesmo que a reunião traga dez.
2. **Que variável o acompanha?** Para clientes perdidos, pode ser uma flag de churn.
3. **Há algo errado com essa variável?** Todo cliente sai um dia, então uma flag sem prazo diz pouco. "Saiu em até um ano" é melhor. Para uma promoção, decida se você mede depois de um dia ou de uma semana.
4. **O que uma linha representa?** Um cliente ou uma oportunidade, sem repetições.
5. **De quanto histórico precisamos?** Deixe de fora anos em que o negócio funcionava de outro jeito.
6. **Que entradas fazem sentido?** Use só o que é conhecido no momento da previsão.

A última pergunta pega muita gente. O motivo da perda é preenchido depois que o negócio fecha. Com esse campo, o modelo parece quase perfeito nos testes e não serve para negócios abertos, em que o campo ainda está vazio.
