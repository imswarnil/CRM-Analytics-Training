---
title: Adicione um campo de contagem aos casos no dataflow
nav: Campo de contagem
description: Dê a cada caso um campo com o valor 1. Quando os casos forem somados na conta deles, a soma desses uns é o número de casos.
lang: pt
section: multi-value-fields
number: 3
slug: how-to-add-a-count-flag
icon: list-plus
permalink: "/pt/multi-value-fields/how-to-add-a-count-flag/"
video: pjW57Q8pi70
start: 278.6
end: 463.5
moments:
- at: 278
  label: 'O objetivo: casos por conta'
- at: 319
  label: Carregue contas e casos
- at: 361
  label: Adicione uma compute expression
- at: 402
  label: Por que o valor é sempre 1
- at: 444
  label: Escala, padrão e salvar
questions:
- q: Como você conta registros filhos se um lookup só consegue somar números?
  a: Adicione um campo numérico com o valor 1 a cada linha filha. Somar os uns dá o número de linhas.
- q: Qual é a diferença entre computeExpression e computeRelative em um dataflow?
  a: computeExpression trabalha com os campos de uma linha. computeRelative pode olhar outras linhas do mesmo grupo, por exemplo o valor anterior.
snippets:
- title: O campo de contagem como um nó do dataflow
  lang: json
  code: |
    "Add_Case_Count": {
      "action": "computeExpression",
      "parameters": {
        "source": "Load_Cases",
        "mergeWithSource": true,
        "computedFields": [
          {
            "name": "CaseCount",
            "label": "Case Count",
            "type": "Numeric",
            "precision": 18,
            "scale": 0,
            "defaultValue": "1",
            "saqlExpression": "1"
          }
        ]
      }
    }
---
O objetivo é um dataset de contas em que cada conta sabe quantos casos tem. O lookup consegue somar números, mas não consegue contar, então primeiro damos a ele algo para somar.

1. Crie um dataflow novo.
2. Adicione um nó **edgemart** que carrega o dataset Accounts e um segundo para Cases. Os dois vêm do app Sales Analytics. Procure pelo nome de API, que pode ser diferente do rótulo.
3. Adicione um nó **computeExpression** com os casos como origem.
4. Adicione um campo numérico, por exemplo `CaseCount`, com a expressão `1`.
5. Defina a escala como 0 e o padrão como 1 e salve.

Agora cada linha de caso carrega um um. Se a conta A1 tem três casos, três uns vão se encontrar em A1 e somar três.

Em uma receita, você pode fazer o mesmo com um campo de fórmula, ou pular o campo e usar um nó **Aggregate** que conta as linhas por conta.
