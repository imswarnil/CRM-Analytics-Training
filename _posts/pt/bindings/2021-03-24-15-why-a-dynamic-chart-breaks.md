---
title: 'columnMap: por que um gráfico dinâmico quebra'
description: Um gráfico lembra os campos no columnMap. Limpe-o no widget e na consulta antes do binding do agrupamento, ou ele procura os campos antigos.
lang: pt
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: Limpe o column map
icon: table-2
permalink: "/pt/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: Qual consulta precisa da mudança
- at: 422
  label: Column map na consulta
- at: 460
  label: Ache o widget que usa a consulta
- at: 496
  label: Column map no widget
- at: 508
  label: Por que está em dois lugares
questions:
- q: O que é o columnMap no JSON do dashboard?
  a: Ele diz a um gráfico qual campo vai em qual parte, como as barras, o eixo ou o trellis. O designer o escreve para você quando monta o gráfico.
- q: Dá para colocar um binding no columnMap?
  a: Não, binding não é aceito ali. Remova o map, para o gráfico definir as colunas pelo resultado novo da consulta.
snippets:
- title: 'No vídeo: sem map'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: 'No guia da Salesforce: lista columns vazia'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: Interactions de grupo
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
Um gráfico guarda um pequeno mapa dos campos: este no eixo, aquele como barra. Ele se chama `columnMap`. Se um binding muda o agrupamento, o mapa ainda nomeia o campo antigo, e o gráfico não funciona.

Não dá para fazer binding no mapa, então você o limpa, só no gráfico que vai mudar:

1. Abra o JSON e ache sua consulta em steps.
2. Role até o `columnMap` dela, recolha, apague o conteúdo e digite `null`.
3. Busque o ID da consulta para achar o widget que a usa.
4. Faça o mesmo ali.

O widget é o lugar que conta. A consulta tem uma cópia porque o designer a usa quando alguém arrasta a consulta para a página de novo. Limpe os dois e o problema não volta.

O guia da Salesforce mostra um segundo jeito para o widget: troque `columnMap` por uma lista `columns` vazia. Nos dois casos, o gráfico mapeia os campos de novo sozinho.
