---
title: 'JSON do dashboard: como ler'
description: Abra o JSON por trás de um dashboard do CRM Analytics e ache widgets, consultas, filtros globais e fontes conectadas, onde os bindings ficam.
lang: pt
section: bindings
number: 1
slug: how-to-read-dashboard-json
nav: JSON do dashboard
icon: braces
permalink: "/pt/bindings/how-to-read-dashboard-json/"
video: vVw8j_tw7KQ
start: 14.7
end: 365.7
moments:
- at: 14
  label: Abra o JSON de um dashboard
- at: 77
  label: O que acontece quando o dashboard carrega
- at: 126
  label: Consultas que vão à fonte ao vivo
- at: 230
  label: Um passeio por um arquivo real
- at: 283
  label: Steps e widgets
- at: 333
  label: Como um widget nomeia sua consulta
questions:
- q: Onde olhar no JSON quando um gráfico mostra dados errados?
  a: Ache o widget primeiro e leia a propriedade step dele. Depois ache esse nome em steps, que guarda a consulta, os filtros e o tipo.
- q: Qual é a diferença entre um step e um widget?
  a: Um step é a consulta que busca os dados. Um widget é o que o usuário vê, como um gráfico ou uma tabela, e aponta para um step.
- q: Como reconhecer um filtro global no JSON do dashboard?
  a: Ele fica na seção filters no nível do nó state, não dentro da consulta de um step.
snippets:
- title: As partes de um arquivo de dashboard
  lang: json
  code: |
    {
      "label": "Sales overview",
      "state": {
        "dataSourceLinks": [],
        "filters": [],
        "steps": {
          "Amount_by_Stage_1": { "type": "aggregateflex" }
        },
        "widgets": {
          "chart_1": {
            "type": "chart",
            "parameters": { "step": "Amount_by_Stage_1" }
          }
        }
      },
      "datasets": []
    }
links:
- title: Dashboard JSON Developer Guide
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
---
Todo dashboard é guardado como um arquivo JSON. No modo de edição, aperte Ctrl+E, ou Cmd+E no Mac, para abri-lo. Você precisa de permissão de edição no dashboard.

Estas partes importam para bindings:

- **steps**: as consultas. A tela hoje diz "query", mas o arquivo ainda diz "step".
- **widgets**: gráficos, tabelas, toggles e textos, cada um com as próprias configurações.
- **filters**: os filtros globais do dashboard.
- **dataSourceLinks**: as conexões entre datasets.
- **datasets**: o nome e o ID de cada dataset em uso.

Um widget não guarda dados. A propriedade step dá o nome de uma consulta, e esse nome leva você ao lugar certo em steps. A maioria das mudanças começa com essa pequena busca.

Rótulos, formatos de número e cores também podem vir do XMD do dataset, então não espere achar tudo neste arquivo.

Salve o dashboard antes de mudar o JSON. Uma vírgula faltando já basta para quebrá-lo.
