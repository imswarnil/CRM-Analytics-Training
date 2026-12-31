---
title: 'Binding de result: filtre do detalhe ao pai'
description: A família de produto só existe no dataset de produtos. Uma consulta escondida e um binding de result devolvem as oportunidades aos gráficos.
lang: pt
section: bindings
number: 20
slug: what-is-a-result-binding
nav: Binding de result
icon: waypoints
permalink: "/pt/bindings/what-is-a-result-binding/"
video: _PUHjhqmH9I
start: 0.5
end: 189.8
moments:
- at: 0
  label: Quando conexões não bastam
- at: 57
  label: A família só existe nos produtos
- at: 97
  label: A consulta escondida como ponte
- at: 140
  label: O limite de 10.000 linhas
questions:
- q: Por que Connect Data Sources não passa um clique em família de produto para um gráfico de oportunidades?
  a: O dataset de oportunidades não tem campo de família de produto, então não há o que conectar. Você precisa de um campo que os dois datasets tenham, como o ID da oportunidade.
- q: Quais são os riscos de um binding de result?
  a: Ele só passa as linhas que a consulta devolve, então um limite de linhas pode cortar a lista sem aviso. Uma lista muito longa também pode fazer o filtro falhar ou deixar o dashboard lento.
snippets:
- title: A consulta escondida no dataset de produtos
  lang: json
  code: |
    "Result_Step_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["count", "*"]],
        "groups": ["Opportunity.Name"],
        "limit": 10000
      }
    }
links:
- title: Binding de consultas de datasets diferentes
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-different-datasets.html
---
Você tem oportunidades em um dataset e produtos em outro. Conectar os dois pelo nome da oportunidade ou pelo setor funciona, porque os dois têm esses campos. A família de produto é diferente. Só existe no lado dos produtos.

Um binding de result constrói uma ponte em duas partes:

1. Uma consulta escondida no dataset de produtos, agrupada por oportunidade. Quando alguém clica em "Accessories", o faceting deixa só as oportunidades com acessórios.
2. Um filtro em cada gráfico de oportunidades que pega essa lista de oportunidades do result.

O ponto fraco é o tamanho da lista. Mais de 10.000 valores não funcionam. O limite da consulta escondida também importa: uma consulta feita no designer normalmente para em 2.000 linhas, então aumente o limite se a lista puder ser maior.

Antes de criar, pergunte o que o usuário quer. Se a pergunta é mesmo sobre produtos, um link para um dashboard de produtos costuma ser a melhor resposta.
