---
title: Cole um binding na consulta do gráfico e teste
description: Copie o binding pronto para os grupos do gráfico, adicione as aspas duplas, limpe o column map na consulta e no widget e teste o toggle.
lang: pt
section: bindings
number: 27
slug: how-to-paste-and-test-a-binding
nav: Colar e testar
icon: clipboard-check
permalink: "/pt/bindings/how-to-paste-and-test-a-binding/"
video: "-PB3oVmmQy8"
start: 999.6
end: 1187.9
moments:
- at: 999
  label: Copie o binding
- at: 1013
  label: Troque o grupo e adicione aspas
- at: 1036
  label: Column map na consulta
- at: 1072
  label: Column map no widget
- at: 1119
  label: Por que nos dois lugares
- at: 1171
  label: Teste o toggle
questions:
- q: Você cola um binding e o editor diz que o JSON é inválido. O que esqueceu?
  a: Normalmente as aspas duplas em volta. O binding inteiro precisa ser um valor de texto no JSON.
- q: Quando importa o column map da consulta, e não o do widget?
  a: Quando alguém apaga o gráfico e arrasta a consulta para a página de novo. O widget novo copia o mapa da consulta.
snippets:
- title: Antes e depois
  lang: json
  code: |
    "groups": ["Name"]

    "groups": "{{column(Static_1.selection, [\"group_by\"]).asObject()}}"
links:
- title: Interactions de grupo
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
O editor escreve o binding, mas você ainda precisa colocá-lo no lugar certo.

1. Copie o binding.
2. Na consulta, ache `groups` e apague o valor inteiro, com os colchetes. O binding já devolve uma lista.
3. Digite um par de aspas duplas e cole o binding entre elas. O editor não as adiciona para você.
4. Role até `columnMap` na consulta e troque o conteúdo por `null`.
5. Abra a parte do widget e faça o mesmo lá.
6. Salve, abra a prévia e clique nas duas opções.

Por enquanto só o agrupamento muda, e a medida continua a soma do valor. É o que você quer agora: uma mudança, um teste.

Se o gráfico mostrar um erro, olhe primeiro o column map do widget. É fácil limpar o da consulta e esquecer o outro. O mapa antigo ainda nomeia um campo que não está mais no resultado.
