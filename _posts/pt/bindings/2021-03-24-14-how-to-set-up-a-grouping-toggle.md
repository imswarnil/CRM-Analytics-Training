---
title: 'Agrupamento dinâmico: monte o toggle'
description: 'Prepare um gráfico que muda o agrupamento: consulta do gráfico, consulta custom com nomes de API dos campos, um toggle e seleção obrigatória.'
lang: pt
section: bindings
number: 14
slug: how-to-set-up-a-grouping-toggle
nav: Toggle de agrupamento
icon: toggle-left
permalink: "/pt/bindings/how-to-set-up-a-grouping-toggle/"
video: gGfPFYeHgh8
start: 37.4
end: 369.2
moments:
- at: 37
  label: O caso de uso
- at: 95
  label: O que queremos criar
- at: 126
  label: Crie a consulta do gráfico
- at: 204
  label: Crie a consulta custom
- at: 230
  label: Use os nomes de API dos campos
- at: 287
  label: Veja as duas consultas no JSON
- at: 331
  label: Torne a seleção obrigatória
questions:
- q: Por que os valores de um agrupamento dinâmico precisam ser nomes de API?
  a: O valor substitui o campo na consulta, e a consulta só conhece nomes de API. O rótulo é só para o toggle que os usuários veem.
- q: Por que o toggle de um agrupamento deve ser seleção única (obrigatória)?
  a: Um gráfico que usa o binding precisa de um agrupamento o tempo todo. Se o usuário pudesse limpar o toggle, o binding não devolveria nada e o gráfico falharia.
snippets:
- title: A consulta custom por trás do toggle
  lang: json
  code: |
    "Group_By_1": {
      "type": "staticflex",
      "label": "Group By",
      "selectMode": "singlerequired",
      "values": [
        { "display": "Type", "value": "AccountId.Type" },
        { "display": "Industry", "value": "AccountId.Industry" }
      ],
      "start": { "display": ["Type"] }
    }
links:
- title: Binding de uma consulta custom com outras
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-static-step.html
---
O objetivo é um gráfico e um toggle. Escolha "Type" e as barras mostram tipos de conta. Escolha "Industry" e o mesmo gráfico mostra setores.

1. Crie uma consulta em um dataset que tenha os dois campos. Agrupe por tipo de conta e dê um nome claro, porque o binding vai usar o ID dela.
2. Crie uma consulta custom para as opções. O display é o que os usuários leem. O value é o nome de API do campo, por exemplo `AccountId.Type`.
3. Coloque um toggle no dashboard e conecte à consulta custom.
4. Defina o tipo de seleção dessa consulta como seleção única, obrigatória.
5. Salve o dashboard antes de mexer no JSON.

O value precisa bater exatamente com o nome de API, com as mesmas maiúsculas. Um pequeno erro de digitação aqui parece um binding quebrado depois.

Anote o ID de cada consulta. O designer muitas vezes adiciona um número ao nome que você digita, como `_1`.
