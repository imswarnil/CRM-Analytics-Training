---
title: Corrija erros de filtro em bindings
description: Um filtro compacto quer uma lista simples. Veja por que column com asObject funciona, row dá erro e asString devolve nada sem avisar.
lang: pt
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: Erros column e row
icon: triangle-alert
permalink: "/pt/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: column com asObject funciona
- at: 634
  label: O que o filtro espera
- at: 663
  label: row com asObject dá erro
- at: 707
  label: column com asString não acha nada
- at: 796
  label: row com asString não acha nada
questions:
- q: Que binding usar em um filtro com vários valores selecionados em uma consulta compacta?
  a: Use column com asObject. Devolve uma lista simples, que é o que o operador in espera.
- q: Um binding não dá erro, mas o gráfico está sempre vazio. O que pode estar errado?
  a: A lista provavelmente virou texto com asString. O filtro então procura esse texto, com colchetes e aspas, e não acha nada.
- q: Quais são os dois tipos de erro de binding?
  a: Erros de validação vêm de sintaxe errada, como aspas sem escape. Erros de execução aparecem durante a execução, quando falta uma coluna ou os dados têm o formato errado.
snippets:
- title: Certo e errado para um filtro compacto
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: Erros de interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
O filtro de uma consulta compacta aceita uma lista de valores. O dashboard de prática testa quatro combinações nele.

- **column + asObject** funciona. Três linhas selecionadas dão uma lista com três IDs.
- **row + asObject** dá erro assim que você clica. O resultado é uma lista dentro de outra, um colchete a mais.
- **column + asString** não dá erro nem linhas. A lista vira um único texto, com colchetes e aspas, e nenhum registro tem esse ID.
- **row + asString** termina do mesmo jeito.

Os casos silenciosos custam mais tempo, porque o dashboard parece saudável. Quando um gráfico estiver vazio, abra Show Details e olhe o valor na consulta final. Se vir barras invertidas antes das aspas, uma lista virou texto.

A regra para filtros compactos é curta: `column` para os valores, `asObject` para o formato.
