---
title: 'Linha de referência dinâmica: consulta escondida'
description: Troque uma meta fixa de 5 milhões por uma média ao vivo. Crie uma consulta que não está em nenhum widget, anote ID e campo e ache a meta no JSON.
lang: pt
section: bindings
number: 17
slug: how-to-calculate-a-hidden-average
nav: Consulta escondida
icon: target
permalink: "/pt/bindings/how-to-calculate-a-hidden-average/"
video: gGfPFYeHgh8
start: 1132
end: 1402
moments:
- at: 1132
  label: Uma meta que segue a seleção
- at: 1181
  label: Qual dashboard usar
- at: 1232
  label: Crie a consulta da média
- at: 1271
  label: Confira o nome da medida
- at: 1300
  label: Por que é um binding de result
- at: 1312
  label: Ache a linha de referência no JSON
questions:
- q: Uma consulta não está em nenhum widget. Outros widgets ainda podem usá-la?
  a: Sim. Ela roda com o dashboard, e um binding de result pode usar as linhas dela.
- q: Como achar o nome exato de uma medida para um binding?
  a: Abra a visão SAQL da consulta e olhe o apelido depois de as. A média de Amount normalmente é avg_Amount.
snippets:
- title: A consulta por trás da meta
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by all;
    q = foreach q generate avg('Amount') as 'avg_Amount';
    q = limit q 2000;
links:
- title: Defina a linha de referência e o rótulo
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-set-reference-line.html
---
Uma linha de referência com valor fixo diz o mesmo para todo setor. Uma linha melhor mostra a média do que está selecionado agora.

Você precisa de uma consulta que calcule isso:

1. Crie uma consulta no mesmo dataset do gráfico. O faceting então a mantém em sintonia com as seleções.
2. Escolha a média do valor, sem agrupamento. Ela devolve uma linha.
3. Abra a visão SAQL e anote o nome da medida, como `avg_Amount`.
4. Deixe a consulta fora da página. 

Ninguém pode clicar em uma consulta que não está na página, então o binding precisa usar `.result`.

Depois busque no JSON o texto da sua linha de referência. Se você a adicionou no widget do gráfico, ela aparece uma vez, sob o widget. Se adicionou enquanto montava a consulta, aparece na consulta também. A que está sob o widget é a que os usuários veem.

Hoje você também pode criar uma linha de referência dinâmica sem código.
