---
title: Mostre dados ao vivo do Salesforce com um step SOQL
nav: Dados ao vivo com SOQL
description: Um step SOQL lê o Salesforce direto, e o dashboard mostra os casos de hoje antes do próximo trabalho de dados. Use só para um ou dois números.
lang: pt
section: technical-terms
number: 5
slug: how-to-show-live-salesforce-data
icon: zap
permalink: "/pt/technical-terms/how-to-show-live-salesforce-data/"
video: gIba679YfL0
start: 437.6
end: 506.2
moments:
- at: 437
  label: Por que números do dataset envelhecem
- at: 456
  label: Consulte o Salesforce direto
- at: 480
  label: Cuide do desempenho
questions:
- q: Um dashboard precisa mostrar casos criados na última hora. O dataset atualiza à noite. O que você sugere?
  a: Adicione um step SOQL para esse número, para ele ler o Salesforce direto. Deixe o resto no dataset, porque muitos steps SOQL deixam o dashboard lento.
- q: Como um step SOQL se comporta com faceting?
  a: Ele não tem suporte a isso. Se um clique em outro lugar precisa filtrar o resultado, você tem que passar a seleção com um binding.
snippets:
- title: Contar os casos abertos hoje
  lang: json
  code: |
    "CasesToday": {
      "type": "soql",
      "query": "SELECT count(Id) total FROM Case WHERE CreatedDate = TODAY",
      "strings": [],
      "numbers": ["total"],
      "groups": [],
      "selectMode": "none"
    }
links:
- title: 'Salesforce Developers: tipo de step soql'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
---
Um dataset é uma cópia. Se o último trabalho rodou à meia-noite, um caso aberto hoje de manhã não está nele. Para a maioria dos gráficos, tudo bem. Para um número como "casos abertos hoje para esta conta", não.

Um **step SOQL** resolve. Ele pula o dataset e pergunta direto ao Salesforce cada vez que o dashboard carrega. A consulta é escrita em SOQL, a mesma linguagem que desenvolvedores Salesforce usam, e fica no JSON do dashboard.

Saiba três coisas antes de usar:

- Todo campo da consulta também precisa estar listado como string, número ou grupo.
- Quem vê precisa ter acesso ao objeto e aos campos, e recebe só os registros que o Salesforce permite ver.
- Ele não faz faceting com os outros gráficos.

Ele também coloca trabalho no sistema em produção e é mais lento que uma consulta a dataset. Um ou dois por dashboard está bem. Se a maioria dos seus gráficos precisa de dados ao vivo, um relatório do Salesforce provavelmente é a ferramenta melhor.
