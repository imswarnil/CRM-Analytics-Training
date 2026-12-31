---
title: coalesce e flatten em bindings
description: Use coalesce para recorrer a um resultado quando nada está selecionado, e flatten para transformar a lista de listas do row em lista simples.
lang: pt
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce e flatten
icon: combine
permalink: "/pt/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: coalesce com um resultado como reserva
- at: 1077
  label: Como a parte vazia é substituída
- at: 1096
  label: flatten e row juntos
- at: 1133
  label: O mesmo resultado com column
questions:
- q: O coalesce pode usar o resultado de uma consulta como padrão?
  a: Sim. Coloque a seleção primeiro e um valor de .result em segundo. O dashboard então mostra um registro sensato antes de qualquer clique.
- q: O que acontece se usar flatten em uma lista simples?
  a: Você recebe um erro. A função só aceita uma lista de listas.
snippets:
- title: A seleção, senão a primeira linha do resultado
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: Remova um nível de colchetes
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: Funções de manipulação de dados
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Duas funções auxiliares consertam valores antes de chegarem à consulta.

O **coalesce** devolve o primeiro valor que não é vazio. O segundo valor não precisa ser texto fixo. No exemplo, ele vem da mesma consulta, mas de `.result` em vez de `.selection`. Antes de um clique, o gráfico mostra a terceira linha da tabela. Depois do clique, mostra a linha que o usuário escolheu. A mesma ideia serve para mostrar a maior conta quando a página abre.

O **flatten** remove um nível de colchetes. O `row` devolve uma lista de listas, que um filtro não aceita. Depois do `flatten`, é uma lista simples e o filtro funciona.

Para um campo só, `column` dá essa lista simples direto e é mais fácil de ler. Deixe o `flatten` para quando você precisa mesmo de valores de várias linhas e colunas em uma lista.

A ordem importa: escolha os dados, conserte e depois formate com `asObject` ou `asString`.
